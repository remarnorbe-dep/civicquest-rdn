import { supabase, isCloudConfigured } from './supabase';
import { fetchClassroomNationLeaderboard, syncNationWithCloud } from './nationClient';
import {
  SEED_MODULES,
  SEED_REVIEWERS,
  SEED_SPECIAL_TASKS,
  SEED_WEEKLY_QUIZ
} from '../data/curriculumSeed';
import type {
  ClassroomInfo,
  CurriculumModule,
  PendingSyncItem,
  QuizHistoryItem,
  QuestSubmission,
  ReviewerTopic,
  SpecialTask,
  SpecialTaskSubmission,
  StudentProfile,
  TeacherAnnouncement,
  TeacherStudentProfile,
  WeeklyQuiz,
  XpAdjustment
} from '../types';

export const DEFAULT_GUILDS = [
  'Group 1',
  'Group 2',
  'Group 3',
  'Group 4',
  'Group 5',
  'Group 6',
  'Group 7',
  'Group 8'
];

export const DEFAULT_CLASSROOM: ClassroomInfo = {
  id: 'default',
  class_code: 'RDN-DEFAULT',
  class_name: 'CivicQuest Main Class',
  subject: 'Araling Panlipunan / Civic Education',
  teacher_name: 'Teacher RDN',
  guild_names: [...DEFAULT_GUILDS],
  quiz_timer_sec: 45,
  is_lifetime_free: true,
  access_status: 'lifetime',
  is_locked: false
};

export function computeClassroomAccess(info: ClassroomInfo): {
  access_status: 'lifetime' | 'active' | 'trial' | 'locked';
  access_expires_at: string | null;
  is_locked: boolean;
} {
  if (info.id === 'default' || info.is_lifetime_free) {
    return { access_status: 'lifetime', access_expires_at: null, is_locked: false };
  }
  const now = Date.now();
  if (info.paid_until) {
    const paidMs = new Date(info.paid_until).getTime();
    if (!Number.isNaN(paidMs) && paidMs > now) {
      return { access_status: 'active', access_expires_at: info.paid_until, is_locked: false };
    }
  }
  if (info.trial_ends_at) {
    const trialMs = new Date(info.trial_ends_at).getTime();
    if (!Number.isNaN(trialMs) && trialMs > now) {
      return { access_status: 'trial', access_expires_at: info.trial_ends_at, is_locked: false };
    }
  }
  // If server explicitly returned billing fields and neither is in the future, it's locked
  if (info.is_locked === true || info.access_status === 'locked' || info.trial_ends_at || info.paid_until) {
    return {
      access_status: 'locked',
      access_expires_at: info.paid_until || info.trial_ends_at || null,
      is_locked: true
    };
  }
  // Legacy classroom before supabase_billing_v6.sql is applied
  return { access_status: 'lifetime', access_expires_at: null, is_locked: false };
}

export async function refreshClassroomAccess(
  classroomId?: string
): Promise<{ ok: boolean; classroom?: ClassroomInfo; error?: string }> {
  const id = (classroomId || getLocalClassroom().id || 'default').toLowerCase();
  if (!isCloudConfigured || !supabase || !navigator.onLine) {
    return { ok: false, error: 'Internet connection is required to verify class status.' };
  }
  try {
    const { data, error } = await supabase.rpc('get_classroom_access_status', {
      p_classroom_id: id
    });
    if (error) return { ok: false, error: error.message };
    const res = data as { ok?: boolean; classroom?: ClassroomInfo; error?: string } | null;
    if (!res?.ok || !res.classroom) {
      return { ok: false, error: res?.error || 'Could not load class status.' };
    }
    saveLocalClassroom(res.classroom);
    return { ok: true, classroom: res.classroom };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Status check failed.' };
  }
}

export async function redeemAccessCode(
  classroomId: string,
  code: string
): Promise<{ ok: boolean; classroom?: ClassroomInfo; message?: string; error?: string }> {
  const cleanCode = code.trim().toUpperCase();
  if (!cleanCode) return { ok: false, error: 'Please enter an unlock code.' };
  if (!isCloudConfigured || !supabase || !navigator.onLine) {
    return { ok: false, error: 'Internet connection is required to activate an unlock code.' };
  }
  try {
    const { data, error } = await supabase.rpc('redeem_access_code', {
      p_classroom_id: classroomId,
      p_code: cleanCode
    });
    if (error) return { ok: false, error: error.message };
    const res = data as {
      ok?: boolean;
      classroom?: ClassroomInfo;
      message?: string;
      error?: string;
    } | null;
    if (!res?.ok || !res.classroom) {
      return { ok: false, error: res?.error || 'Invalid or already-used unlock code.' };
    }
    saveLocalClassroom(res.classroom);
    return { ok: true, classroom: res.classroom, message: res.message };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Activation failed.' };
  }
}

export function getLocalClassroom(): ClassroomInfo {
  try {
    const raw = localStorage.getItem(KEYS.CLASSROOM);
    if (!raw) return DEFAULT_CLASSROOM;
    const parsed = JSON.parse(raw) as ClassroomInfo;
    if (!parsed?.id || !parsed?.class_code) return DEFAULT_CLASSROOM;
    return parsed;
  } catch {
    return DEFAULT_CLASSROOM;
  }
}

export function saveLocalClassroom(info: ClassroomInfo): void {
  localStorage.setItem(KEYS.CLASSROOM, JSON.stringify(info));
  if (Array.isArray(info.guild_names) && info.guild_names.length > 0) {
    saveLocalGuildNames(info.guild_names);
  }
  if (typeof info.quiz_timer_sec === 'number' && info.quiz_timer_sec >= 15) {
    saveLocalQuizTimer(info.quiz_timer_sec);
  }
}

export function clearClassroomContentCache(): void {
  localStorage.removeItem(KEYS.MODULES);
  localStorage.removeItem(KEYS.REVIEWERS);
  localStorage.removeItem(KEYS.QUIZ);
  localStorage.removeItem(KEYS.QUIZ_ARCHIVE);
  localStorage.removeItem(KEYS.SPECIAL_TASKS);
  localStorage.removeItem(KEYS.ANNOUNCEMENTS);
  localStorage.removeItem(KEYS.LEADERBOARD);
  localStorage.removeItem('cq_rdn_nation_leaderboard_v1');
}

const EMPTY_QUIZ: WeeklyQuiz = {
  id: 'empty-quiz',
  week_label: 'Week 1',
  title: 'No Active Quiz Yet',
  xp_per_question: 10,
  questions: []
};

export async function lookupClassroomByCode(
  classCode: string
): Promise<{ ok: boolean; classroom?: ClassroomInfo; error?: string }> {
  const clean = classCode.trim().toUpperCase();
  if (!clean) return { ok: false, error: 'Enter a Class Code.' };
  if (clean === 'RDN-DEFAULT' || clean === 'DEFAULT') {
    return { ok: true, classroom: DEFAULT_CLASSROOM };
  }
  if (!isCloudConfigured || !supabase || !navigator.onLine) {
    return { ok: false, error: 'Internet connection is required to verify a Class Code.' };
  }
  const { data, error } = await supabase.rpc('lookup_classroom_public', {
    p_class_code: clean
  });
  if (error) {
    return { ok: false, error: error.message };
  }
  const res = data as { ok?: boolean; classroom?: ClassroomInfo; error?: string } | null;
  if (!res?.ok || !res.classroom) {
    return { ok: false, error: res?.error || 'Class Code not found.' };
  }
  return { ok: true, classroom: res.classroom };
}

export async function registerNewClassroom(params: {
  classCode: string;
  className: string;
  subject: string;
  teacherName: string;
  teacherPin: string;
}): Promise<{ ok: boolean; classroom?: ClassroomInfo; error?: string }> {
  if (!isCloudConfigured || !supabase || !navigator.onLine) {
    return { ok: false, error: 'Internet connection is required to create a new classroom.' };
  }
  const { data, error } = await supabase.rpc('register_classroom', {
    p_class_code: params.classCode.trim().toUpperCase(),
    p_class_name: params.className.trim(),
    p_subject: params.subject.trim(),
    p_teacher_name: params.teacherName.trim(),
    p_teacher_pin: params.teacherPin.trim()
  });
  if (error) {
    return { ok: false, error: error.message };
  }
  const res = data as { ok?: boolean; classroom?: ClassroomInfo; error?: string } | null;
  if (!res?.ok || !res.classroom) {
    return { ok: false, error: res?.error || 'Could not create classroom.' };
  }
  clearClassroomContentCache();
  saveLocalClassroom(res.classroom);
  return { ok: true, classroom: res.classroom };
}

export async function loginTeacherClassroom(
  classCode: string,
  teacherPin: string
): Promise<{ ok: boolean; classroom?: ClassroomInfo; error?: string }> {
  const cleanCode = classCode.trim().toUpperCase();
  const cleanPin = teacherPin.trim();
  const defaultPin = (import.meta.env.VITE_TEACHER_PIN as string) || '2026';

  if (!isCloudConfigured || !supabase || !navigator.onLine) {
    if ((cleanCode === 'RDN-DEFAULT' || cleanCode === 'DEFAULT' || !cleanCode) && cleanPin === defaultPin) {
      saveLocalClassroom(DEFAULT_CLASSROOM);
      return { ok: true, classroom: DEFAULT_CLASSROOM };
    }
    return { ok: false, error: 'Incorrect PIN (or connect online to sign in to a custom classroom).' };
  }

  const { data, error } = await supabase.rpc('verify_teacher_login', {
    p_class_code: cleanCode || 'RDN-DEFAULT',
    p_teacher_pin: cleanPin
  });

  if (error) {
    // Graceful fallback if supabase_multiclass_v4.sql hasn't been executed yet
    if ((cleanCode === 'RDN-DEFAULT' || cleanCode === 'DEFAULT' || !cleanCode) && cleanPin === defaultPin) {
      saveLocalClassroom(DEFAULT_CLASSROOM);
      return { ok: true, classroom: DEFAULT_CLASSROOM };
    }
    return { ok: false, error: error.message };
  }

  const res = data as { ok?: boolean; classroom?: ClassroomInfo; error?: string } | null;
  if (!res?.ok || !res.classroom) {
    return { ok: false, error: res?.error || 'Invalid Class Code or Teacher PIN.' };
  }

  const prev = getLocalClassroom();
  if (prev.id !== res.classroom.id) {
    clearClassroomContentCache();
  }
  saveLocalClassroom(res.classroom);
  return { ok: true, classroom: res.classroom };
}

const KEYS = {
  STUDENT: 'cq_rdn_student_v2',
  MODULES: 'cq_rdn_modules_v2',
  REVIEWERS: 'cq_rdn_reviewers_v2',
  QUIZ: 'cq_rdn_weekly_quiz_v2',
  QUIZ_ARCHIVE: 'cq_rdn_quiz_archive_v1',
  QUIZ_SCORES: 'cq_rdn_quiz_scores_v2',
  QUIZ_HISTORY: 'cq_rdn_quiz_history_v1',
  QUIZ_TIMER: 'cq_rdn_quiz_timer_v1',
  GUILDS: 'cq_rdn_guild_names_v1',
  ANNOUNCEMENTS: 'cq_rdn_announcements_v1',
  SEEN_ANNOUNCEMENTS: 'cq_rdn_seen_announcements_v1',
  SPECIAL_TASKS: 'cq_rdn_special_tasks_v2',
  MY_STASK_SUBS: 'cq_rdn_my_stask_subs_v2',
  CREDITED_STASKS: 'cq_rdn_credited_stasks_v2',
  SEEN_ADJUSTMENTS: 'cq_rdn_seen_adjustments_v2',
  QUEUE: 'cq_rdn_sync_queue_v2',
  COMPLETED: 'cq_rdn_completed_ids_v2',
  LEADERBOARD: 'cq_rdn_leaderboard_v2',
  CLASSROOM: 'cq_rdn_classroom_v1'
};

export function getQuizRefId(quiz: WeeklyQuiz): string {
  return `${quiz.id}-${quiz.week_label}`;
}

export function getLocalQuizArchive(): WeeklyQuiz[] {
  try {
    const raw = localStorage.getItem(KEYS.QUIZ_ARCHIVE);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as WeeklyQuiz[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveLocalQuizArchive(quizzes: WeeklyQuiz[]): void {
  localStorage.setItem(KEYS.QUIZ_ARCHIVE, JSON.stringify(quizzes));
}

export function getLocalGuildNames(): string[] {
  try {
    const raw = localStorage.getItem(KEYS.GUILDS);
    if (!raw) return [...DEFAULT_GUILDS];
    const parsed = JSON.parse(raw) as string[];
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : [...DEFAULT_GUILDS];
  } catch {
    return [...DEFAULT_GUILDS];
  }
}

export function saveLocalGuildNames(names: string[]): void {
  const cleaned = Array.from(
    new Set(names.map((n) => n.trim()).filter(Boolean))
  );
  localStorage.setItem(
    KEYS.GUILDS,
    JSON.stringify(cleaned.length > 0 ? cleaned : [...DEFAULT_GUILDS])
  );
}

export function getLocalAnnouncements(): TeacherAnnouncement[] {
  try {
    const raw = localStorage.getItem(KEYS.ANNOUNCEMENTS);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as TeacherAnnouncement[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveLocalAnnouncements(items: TeacherAnnouncement[]): void {
  localStorage.setItem(KEYS.ANNOUNCEMENTS, JSON.stringify(items));
}

export function getSeenAnnouncementIds(): string[] {
  try {
    const raw = localStorage.getItem(KEYS.SEEN_ANNOUNCEMENTS);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as string[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function markAnnouncementSeen(id: string): void {
  const set = new Set(getSeenAnnouncementIds());
  set.add(id);
  localStorage.setItem(KEYS.SEEN_ANNOUNCEMENTS, JSON.stringify(Array.from(set)));
}

export function getLocalStudent(): StudentProfile | null {
  const raw = localStorage.getItem(KEYS.STUDENT);
  return raw ? JSON.parse(raw) : null;
}

export function saveLocalStudent(student: StudentProfile): void {
  localStorage.setItem(KEYS.STUDENT, JSON.stringify(student));
}

export function getLocalModules(): CurriculumModule[] {
  const raw = localStorage.getItem(KEYS.MODULES);
  if (!raw) {
    localStorage.setItem(KEYS.MODULES, JSON.stringify(SEED_MODULES));
    return SEED_MODULES;
  }
  return JSON.parse(raw);
}

export function saveLocalModules(modules: CurriculumModule[]): void {
  localStorage.setItem(KEYS.MODULES, JSON.stringify(modules));
}

export function getLocalReviewers(): ReviewerTopic[] {
  const raw = localStorage.getItem(KEYS.REVIEWERS);
  if (!raw) {
    localStorage.setItem(KEYS.REVIEWERS, JSON.stringify(SEED_REVIEWERS));
    return SEED_REVIEWERS;
  }
  return JSON.parse(raw);
}

export function saveLocalReviewers(reviewers: ReviewerTopic[]): void {
  localStorage.setItem(KEYS.REVIEWERS, JSON.stringify(reviewers));
}

export function getLocalQuiz(): WeeklyQuiz {
  const raw = localStorage.getItem(KEYS.QUIZ);
  if (!raw) {
    if (getLocalClassroom().id !== 'default') {
      return EMPTY_QUIZ;
    }
    localStorage.setItem(KEYS.QUIZ, JSON.stringify(SEED_WEEKLY_QUIZ));
    return SEED_WEEKLY_QUIZ;
  }
  return JSON.parse(raw);
}

export function saveLocalQuiz(quiz: WeeklyQuiz): void {
  localStorage.setItem(KEYS.QUIZ, JSON.stringify(quiz));
}

export function getSavedQuizScores(): Record<string, number> {
  const raw = localStorage.getItem(KEYS.QUIZ_SCORES);
  return raw ? JSON.parse(raw) : {};
}

export function saveQuizScore(referenceId: string, score: number): void {
  const scores = getSavedQuizScores();
  scores[referenceId] = score;
  localStorage.setItem(KEYS.QUIZ_SCORES, JSON.stringify(scores));
}

export function getQuizHistory(): QuizHistoryItem[] {
  try {
    const raw = localStorage.getItem(KEYS.QUIZ_HISTORY);
    if (raw) {
      const parsed = JSON.parse(raw) as QuizHistoryItem[];
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Ignore corrupted cache data.
  }
  return [];
}

export function saveQuizHistory(items: QuizHistoryItem[]): void {
  localStorage.setItem(KEYS.QUIZ_HISTORY, JSON.stringify(items));
}

export function recordLocalQuizHistory(
  entry: QuizHistoryItem
): QuizHistoryItem[] {
  const existing = getQuizHistory().filter(
    (historyItem) => historyItem.reference_id !== entry.reference_id
  );
  const updated = [entry, ...existing];
  saveQuizHistory(updated);
  return updated;
}

export function mergeQuizHistory(remote: QuizHistoryItem[]): QuizHistoryItem[] {
  const map = new Map<string, QuizHistoryItem>();
  for (const item of getQuizHistory()) {
    map.set(item.reference_id, item);
  }
  for (const item of remote) {
    const local = map.get(item.reference_id);
    map.set(item.reference_id, {
      reference_id: item.reference_id,
      title:
        item.title && item.title !== item.reference_id
          ? item.title
          : local?.title || item.reference_id,
      score: item.score ?? local?.score ?? 0,
      total_questions:
        item.total_questions || local?.total_questions || 0,
      xp_earned: item.xp_earned || local?.xp_earned || 0,
      created_at:
        item.created_at || local?.created_at || new Date().toISOString(),
      missed_topics:
        item.missed_topics && item.missed_topics.length > 0
          ? item.missed_topics
          : local?.missed_topics
    });
  }
  const merged = Array.from(map.values()).sort(
    (a, b) =>
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
  saveQuizHistory(merged);
  return merged;
}

export function getLocalQuizTimer(): number {
  const seconds = Number(localStorage.getItem(KEYS.QUIZ_TIMER));
  return Number.isFinite(seconds) && seconds >= 15 && seconds <= 180
    ? Math.round(seconds)
    : 45;
}

export function saveLocalQuizTimer(seconds: number): void {
  const clamped = Math.max(15, Math.min(180, Math.round(seconds)));
  localStorage.setItem(KEYS.QUIZ_TIMER, String(clamped));
}

export async function teacherSetQuizTimer(seconds: number): Promise<number> {
  const clamped = Math.max(15, Math.min(180, Math.round(seconds)));
  saveLocalQuizTimer(clamped);
  if (isCloudConfigured && supabase && navigator.onLine) {
    const { error } = await supabase.rpc('set_quiz_timer', {
      p_seconds: clamped
    });
    if (error) alert(`Timer sync error: ${error.message}`);
  }
  return clamped;
}

export function getLocalSpecialTasks(): SpecialTask[] {
  const raw = localStorage.getItem(KEYS.SPECIAL_TASKS);
  if (!raw) {
    localStorage.setItem(
      KEYS.SPECIAL_TASKS,
      JSON.stringify(SEED_SPECIAL_TASKS)
    );
    return SEED_SPECIAL_TASKS;
  }
  return JSON.parse(raw);
}

export function saveLocalSpecialTasks(tasks: SpecialTask[]): void {
  localStorage.setItem(KEYS.SPECIAL_TASKS, JSON.stringify(tasks));
}

export function getMySpecialTaskSubmissions(): SpecialTaskSubmission[] {
  const raw = localStorage.getItem(KEYS.MY_STASK_SUBS);
  return raw ? JSON.parse(raw) : [];
}

export function saveMySpecialTaskSubmissions(
  subs: SpecialTaskSubmission[]
): void {
  localStorage.setItem(KEYS.MY_STASK_SUBS, JSON.stringify(subs));
}

export function getPendingQueue(): PendingSyncItem[] {
  const raw = localStorage.getItem(KEYS.QUEUE);
  return raw ? JSON.parse(raw) : [];
}

export function enqueueAction(item: PendingSyncItem): void {
  const queue = getPendingQueue();
  queue.push(item);
  localStorage.setItem(KEYS.QUEUE, JSON.stringify(queue));
}

export function getCompletedIds(): string[] {
  const raw = localStorage.getItem(KEYS.COMPLETED);
  return raw ? JSON.parse(raw) : [];
}

export function markCompletedId(id: string): void {
  const set = new Set(getCompletedIds());
  set.add(id);
  localStorage.setItem(KEYS.COMPLETED, JSON.stringify(Array.from(set)));
}

/** Fixed XP for finishing a lesson. Each lesson pays once per student. */
export const LESSON_XP = 100;

/** Prefixed so a lesson can never share a completed ID with a quest or quiz. */
export function getLessonRefId(lessonId: string): string {
  return `lesson:${lessonId}`;
}

export function getCachedLeaderboard(): StudentProfile[] {
  const raw = localStorage.getItem(KEYS.LEADERBOARD);
  return raw ? JSON.parse(raw) : [];
}

export async function syncWithCloud(): Promise<{
  ok: boolean;
  message: string;
  newAdjustments: XpAdjustment[];
  newlyApprovedTasks: SpecialTaskSubmission[];
  newAnnouncements: TeacherAnnouncement[];
}> {
  if (!isCloudConfigured || !supabase) {
    return {
      ok: false,
      message: 'Offline/Local Mode',
      newAdjustments: [],
      newlyApprovedTasks: [],
      newAnnouncements: []
    };
  }
  if (!navigator.onLine) {
    return {
      ok: false,
      message: 'Offline — progress queued safely on device',
      newAdjustments: [],
      newlyApprovedTasks: [],
      newAnnouncements: []
    };
  }

  try {
    let student = getLocalStudent();
    const queue = getPendingQueue();
    let syncWarning = '';

    // 1. Push any locally queued special task submissions via RPC
    const myLocalSubs = getMySpecialTaskSubmissions();
    if (myLocalSubs.length > 0) {
      for (const sub of myLocalSubs) {
        const { error: stErr } = await supabase.rpc('submit_special_task', {
          p_sub: sub
        });
        if (stErr) syncWarning = stErr.message;
      }
    }

    // 2. Check for new Teacher Bonus / Penalties & Approved Special Tasks via RPC
    const newAdjustments: XpAdjustment[] = [];
    const newlyApprovedTasks: SpecialTaskSubmission[] = [];

    if (student) {
      const seenAdjIds = new Set<string>(
        JSON.parse(localStorage.getItem(KEYS.SEEN_ADJUSTMENTS) || '[]')
      );
      const { data: adjRows } = await supabase.rpc('get_unseen_adjustments', {
        p_student_id: student.id
      });

      if (Array.isArray(adjRows) && adjRows.length > 0) {
        let updatedXp = student.xp;
        for (const row of adjRows as XpAdjustment[]) {
          if (!seenAdjIds.has(row.id)) {
            updatedXp = Math.max(0, Math.floor(updatedXp + row.xp_delta));
            seenAdjIds.add(row.id);
            newAdjustments.push(row);
          }
        }
        student = { ...student, xp: updatedXp };
        saveLocalStudent(student);
        localStorage.setItem(
          KEYS.SEEN_ADJUSTMENTS,
          JSON.stringify(Array.from(seenAdjIds))
        );
      }

      const { data: remoteMySubs } = await supabase.rpc(
        'get_student_special_task_subs',
        { p_student_id: student.id }
      );

      if (Array.isArray(remoteMySubs)) {
        saveMySpecialTaskSubmissions(remoteMySubs as SpecialTaskSubmission[]);
        const creditedIds = new Set<string>(
          JSON.parse(localStorage.getItem(KEYS.CREDITED_STASKS) || '[]')
        );
        let updatedXp = student.xp;
        let statUpdates = { ...student };
        for (const sub of remoteMySubs as SpecialTaskSubmission[]) {
          if (sub.status === 'approved' && !creditedIds.has(sub.id)) {
            updatedXp = Math.max(0, Math.floor(updatedXp + sub.xp_reward));
            const st = sub.stat_focus;
            if (
              st === 'kaalaman' ||
              st === 'pagsusuri' ||
              st === 'pakikiisa' ||
              st === 'pagkilos'
            ) {
              statUpdates = {
                ...statUpdates,
                [st]: Math.min(
                  100,
                  (statUpdates[st] || 0) + Math.ceil(sub.xp_reward / 20)
                )
              };
            }
            creditedIds.add(sub.id);
            newlyApprovedTasks.push(sub);
          }
        }
        if (newlyApprovedTasks.length > 0) {
          student = { ...statUpdates, xp: updatedXp };
          saveLocalStudent(student);
          localStorage.setItem(
            KEYS.CREDITED_STASKS,
            JSON.stringify(Array.from(creditedIds))
          );
        }
      }

      // 3. Atomically sync student XP, queued submissions & pull leaderboard
      let sent = queue;
      let { data: syncData, error: syncErr } = await supabase.rpc(
        'sync_student_progress',
        {
          p_student: student,
          p_submissions: sent
        }
      );

      // If the database does not accept lesson records yet, still save the rest
      // (supabase_lesson_xp_v8.sql adds them). Lessons stay queued and retry later.
      if (
        (syncErr || (syncData && !syncData.ok)) &&
        queue.some((q) => q.activity_type === 'lesson')
      ) {
        sent = queue.filter((q) => q.activity_type !== 'lesson');
        ({ data: syncData, error: syncErr } = await supabase.rpc(
          'sync_student_progress',
          {
            p_student: student,
            p_submissions: sent
          }
        ));
      }

      if (syncErr) {
        syncWarning = syncErr.message;
      } else if (syncData && !syncData.ok) {
        syncWarning = syncData.error || 'Failed to sync student progress.';
      } else if (syncData?.ok) {
        // Remove only what was sent, so work finished during the sync is kept.
        const sentIds = new Set(sent.map((q) => q.client_sync_id));
        localStorage.setItem(
          KEYS.QUEUE,
          JSON.stringify(
            getPendingQueue().filter((q) => !sentIds.has(q.client_sync_id))
          )
        );

        if (Array.isArray(syncData.completed_ids)) {
          const mergedIds = new Set([
            ...getCompletedIds(),
            ...syncData.completed_ids
          ]);
          localStorage.setItem(
            KEYS.COMPLETED,
            JSON.stringify(Array.from(mergedIds))
          );
        }

        if (Array.isArray(syncData.quiz_history)) {
          const mergedHistory = mergeQuizHistory(
            (syncData.quiz_history as QuizHistoryItem[]).filter(
              (item) => !item.reference_id.startsWith('lesson:')
            )
          );
          for (const item of mergedHistory) {
            saveQuizScore(item.reference_id, item.score);
          }
        }

        if (Array.isArray(syncData.leaderboard)) {
          localStorage.setItem(
            KEYS.LEADERBOARD,
            JSON.stringify(syncData.leaderboard)
          );
        }
      }
    }

    const activeClassroomId = getLocalClassroom().id;

    // 3a. Refresh classroom trial/term lock status (gracefully skipped before v6 SQL)
    try {
      await refreshClassroomAccess(activeClassroomId);
    } catch {
      // Optional until supabase_billing_v6.sql is applied
    }

    // 3b. Always pull classroom-scoped leaderboard so new/other classes never see other teachers' students
    {
      const scopedRes = await supabase.rpc('get_classroom_leaderboard', {
        p_classroom_id: activeClassroomId
      });
      if (!scopedRes.error && Array.isArray(scopedRes.data)) {
        localStorage.setItem(KEYS.LEADERBOARD, JSON.stringify(scopedRes.data));
      } else if (activeClassroomId === 'default') {
        const { data: leaders } = await supabase.rpc('get_leaderboard');
        if (Array.isArray(leaders)) {
          localStorage.setItem(KEYS.LEADERBOARD, JSON.stringify(leaders));
        }
      } else {
        // Never leak default/other classroom students into a separate teacher's classroom
        localStorage.setItem(KEYS.LEADERBOARD, JSON.stringify([]));
      }
    }

    // 4. Pull teacher-controlled Modules (Quests) via RPC (bypasses RLS)
    let modRes =
      activeClassroomId !== 'default'
        ? await supabase.rpc('get_classroom_modules', {
            p_classroom_id: activeClassroomId
          })
        : await supabase.rpc('get_all_modules');
    if (modRes.error && activeClassroomId === 'default') {
      modRes = await supabase.rpc('get_all_modules');
    }
    const { data: remoteModules, error: modErr } = modRes;

    if (!modErr && Array.isArray(remoteModules)) {
      if (remoteModules.length > 0) {
        saveLocalModules(remoteModules as CurriculumModule[]);
      } else if (activeClassroomId === 'default') {
        for (const seedMod of SEED_MODULES) {
          await supabase.rpc('save_module', { p_module: seedMod });
        }
      } else {
        saveLocalModules([]);
      }
    } else if (activeClassroomId !== 'default') {
      saveLocalModules([]);
    }

    // 5. Pull teacher-controlled Lessons via RPC (bypasses RLS)
    let revRes =
      activeClassroomId !== 'default'
        ? await supabase.rpc('get_classroom_lessons', {
            p_classroom_id: activeClassroomId
          })
        : await supabase.rpc('get_all_reviewers');
    if (revRes.error && activeClassroomId === 'default') {
      revRes = await supabase.rpc('get_all_reviewers');
    }
    const { data: remoteReviewers, error: revErr } = revRes;

    if (!revErr && Array.isArray(remoteReviewers)) {
      if (remoteReviewers.length > 0) {
        const localById = new Map(getLocalReviewers().map((l) => [l.id, l]));
        const merged = (remoteReviewers as ReviewerTopic[]).map((remote) => {
          const local = localById.get(remote.id);
          return {
            ...remote,
            cover_image: remote.cover_image ?? local?.cover_image ?? null,
            slides:
              Array.isArray(remote.slides) && remote.slides.length > 0
                ? remote.slides
                : local?.slides
          };
        });
        saveLocalReviewers(merged);
      } else if (activeClassroomId === 'default') {
        for (const seedRev of SEED_REVIEWERS) {
          await supabase.rpc('save_lesson', { p_lesson: seedRev });
        }
      } else {
        saveLocalReviewers([]);
      }
    } else if (activeClassroomId !== 'default') {
      saveLocalReviewers([]);
    }

    // 6. Pull teacher-controlled Weekly Quiz via RPC (bypasses RLS)
    let quizRes =
      activeClassroomId !== 'default'
        ? await supabase.rpc('get_classroom_quiz', {
            p_classroom_id: activeClassroomId
          })
        : await supabase.rpc('get_active_quiz');
    if (quizRes.error && activeClassroomId === 'default') {
      quizRes = await supabase.rpc('get_active_quiz');
    }
    const { data: rpcQuiz, error: rpcQuizErr } = quizRes;

    if (!rpcQuizErr && rpcQuiz && typeof rpcQuiz === 'object') {
      saveLocalQuiz(rpcQuiz as WeeklyQuiz);
    } else if (activeClassroomId !== 'default') {
      saveLocalQuiz(EMPTY_QUIZ);
    }

    const { data: timerSec, error: timerErr } =
      await supabase.rpc('get_quiz_timer');
    if (!timerErr && typeof timerSec === 'number') {
      saveLocalQuizTimer(timerSec);
    }

    // 7. Pull active Special Tasks via RPC (classroom-scoped)
    if (activeClassroomId !== 'default') {
      const scopedTasksRes = await supabase.rpc('get_classroom_special_tasks', {
        p_classroom_id: activeClassroomId
      });
      if (!scopedTasksRes.error && Array.isArray(scopedTasksRes.data)) {
        saveLocalSpecialTasks(scopedTasksRes.data as SpecialTask[]);
      } else {
        saveLocalSpecialTasks([]);
      }
    } else {
      const { data: remoteTasks, error: taskErr } = await supabase.rpc(
        'get_active_special_tasks'
      );
      if (!taskErr && Array.isArray(remoteTasks)) {
        if (remoteTasks.length > 0) {
          saveLocalSpecialTasks(remoteTasks as SpecialTask[]);
        } else {
          for (const seedTask of SEED_SPECIAL_TASKS) {
            await supabase.rpc('create_special_task', { p_task: seedTask });
          }
        }
      }
    }

    // 8. Sync Previous Quiz Archive (only pull global archive for default classroom)
    if (activeClassroomId === 'default') {
      try {
        const { data: remoteArchive, error: archErr } = await supabase.rpc(
          'get_quiz_archive'
        );
        if (!archErr && Array.isArray(remoteArchive)) {
          const mergedMap = new Map<string, WeeklyQuiz>();
          for (const q of getLocalQuizArchive()) {
            mergedMap.set(getQuizRefId(q), q);
          }
          for (const q of remoteArchive as WeeklyQuiz[]) {
            mergedMap.set(getQuizRefId(q), q);
          }
          saveLocalQuizArchive(Array.from(mergedMap.values()));
        }
      } catch {
        // Archive RPC optional until SQL migration is applied
      }
    }

    // 9. Sync Guild Names (custom classrooms use their own classroom.guild_names)
    if (activeClassroomId === 'default') {
      try {
        const { data: remoteGuilds, error: guildErr } = await supabase.rpc(
          'get_guild_names'
        );
        if (!guildErr && Array.isArray(remoteGuilds) && remoteGuilds.length > 0) {
          saveLocalGuildNames(remoteGuilds as string[]);
        }
      } catch {
        // Guild names RPC optional until SQL migration is applied
      }
    }

    // 10. Sync Teacher Pop-Up Announcements (classroom-scoped)
    const newAnnouncements: TeacherAnnouncement[] = [];
    try {
      let annRes = await supabase.rpc('get_classroom_announcements', {
        p_classroom_id: activeClassroomId,
        p_active_only: true
      });
      if (annRes.error && activeClassroomId === 'default') {
        annRes = await supabase.rpc('get_active_announcements');
      }
      if (!annRes.error && Array.isArray(annRes.data)) {
        const annList = (annRes.data as TeacherAnnouncement[]).filter(
          (a) =>
            !a.classroom_id ||
            a.classroom_id.trim().toLowerCase() === activeClassroomId.toLowerCase()
        );
        saveLocalAnnouncements(annList);
        const seenAnnIds = new Set(getSeenAnnouncementIds());
        for (const ann of annList) {
          if (ann.is_active && !seenAnnIds.has(ann.id)) {
            newAnnouncements.push(ann);
          }
        }
      } else if (activeClassroomId !== 'default') {
        saveLocalAnnouncements([]);
      }
    } catch {
      if (activeClassroomId !== 'default') saveLocalAnnouncements([]);
    }

    // 11. Sync Nation state, active national events, and classroom-scoped Nation leaderboard
    if (student) {
      await syncNationWithCloud(student.id);
    } else {
      const nationRows = await fetchClassroomNationLeaderboard(activeClassroomId);
      if (nationRows !== null) {
        localStorage.setItem('cq_rdn_nation_leaderboard_v1', JSON.stringify(nationRows));
      }
    }

    if (syncWarning) {
      return {
        ok: false,
        message: `Sync warning: ${syncWarning}`,
        newAdjustments,
        newlyApprovedTasks,
        newAnnouncements
      };
    }

    return {
      ok: true,
      message: 'Synced with classroom server',
      newAdjustments,
      newlyApprovedTasks,
      newAnnouncements
    };
  } catch (err) {
    return {
      ok: false,
      message:
        err instanceof Error
          ? `Sync error: ${err.message}`
          : 'Sync paused — offline cache active',
      newAdjustments: [],
      newlyApprovedTasks: [],
      newAnnouncements: []
    };
  }
}

export async function acknowledgeAdjustments(ids: string[]): Promise<void> {
  if (!isCloudConfigured || !supabase || !navigator.onLine || ids.length === 0)
    return;
  await supabase.rpc('acknowledge_xp_adjustments', { p_ids: ids });
}

/* ================= MULTI-DEVICE AUTH HELPERS ================= */

export async function authenticateStudentAccount(params: {
  mode: 'login' | 'register';
  classroomId?: string;
  studentCode: string;
  pinCode: string;
  fullName?: string;
  section?: string;
  guild?: string;
}): Promise<{ ok: boolean; error?: string; student?: StudentProfile }> {
  const classroomId = (params.classroomId || getLocalClassroom().id || 'default').toLowerCase();
  const cleanCode = params.studentCode.trim().toLowerCase();
  const cleanPin = params.pinCode.trim();

  if (!cleanCode || cleanPin.length < 4) {
    return { ok: false, error: 'Enter your Student ID and a 4-digit PIN.' };
  }

  if (!isCloudConfigured || !supabase || !navigator.onLine) {
    if (params.mode === 'login') {
      return {
        ok: false,
        error:
          'Internet connection is required the first time you log in on a new device.'
      };
    }
    const localProfile: StudentProfile = {
      id: cleanCode,
      student_code: cleanCode,
      full_name: (params.fullName || cleanCode).trim(),
      section: params.section || '',
      guild: params.guild || 'Group 1',
      xp: 0,
      streak: 1,
      kaalaman: 10,
      pagsusuri: 10,
      pakikiisa: 10,
      pagkilos: 10
    };
    saveLocalStudent(localProfile);
    return { ok: true, student: localProfile };
  }

  let rpcRes = await supabase.rpc('authenticate_student_v4', {
    p_classroom_id: classroomId,
    p_mode: params.mode,
    p_student_code: cleanCode,
    p_pin_code: cleanPin,
    p_full_name: params.fullName || '',
    p_section: params.section || '',
    p_guild: params.guild || 'Group 1'
  });

  if (rpcRes.error && classroomId === 'default') {
    // Graceful fallback before supabase_multiclass_v4.sql is applied
    rpcRes = await supabase.rpc('authenticate_student', {
      p_mode: params.mode,
      p_student_code: cleanCode,
      p_pin_code: cleanPin,
      p_full_name: params.fullName || '',
      p_section: params.section || '',
      p_guild: params.guild || 'Group 1'
    });
  }

  const { data, error } = rpcRes;

  if (error || !data) {
    return { ok: false, error: error?.message || 'Unable to verify account.' };
  }

  const result = data as {
    ok: boolean;
    error?: string;
    student?: StudentProfile;
    completed_ids?: string[];
  };

  if (!result.ok || !result.student) {
    return { ok: false, error: result.error || 'Invalid credentials.' };
  }

  saveLocalStudent(result.student);
  if (result.completed_ids) {
    localStorage.setItem(KEYS.COMPLETED, JSON.stringify(result.completed_ids));
  }
  return { ok: true, student: result.student };
}

/* ================= LAUNCH RESET EPOCH GUARD ================= */

/**
 * Bump this string (e.g. 'classroom-s1-2027-01') when resetting Supabase
 * for a fresh classroom/public launch. Any device opening the updated PWA
 * will automatically wipe all cached cq_rdn_* data before syncing.
 */
export const APP_DATA_EPOCH = 'classroom-launch-2026-12-30';
const DATA_EPOCH_KEY = 'cq_rdn_data_epoch_v1';

const STUDENT_SCOPED_KEYS = [
  KEYS.STUDENT,
  KEYS.COMPLETED,
  KEYS.QUIZ_SCORES,
  KEYS.QUIZ_HISTORY,
  KEYS.MY_STASK_SUBS,
  KEYS.CREDITED_STASKS,
  KEYS.SEEN_ADJUSTMENTS,
  KEYS.SEEN_ANNOUNCEMENTS,
  KEYS.QUEUE,
  KEYS.LEADERBOARD,
  'cq_rdn_active_quiz_lock_v1',
  'cq_rdn_nation_state_v2',
  'cq_rdn_pending_ai_v1',
  'cq_rdn_nation_leaderboard_v1',
  'cq_rdn_chatrdn_history_v1',
  'cq_rdn_chatrdn_quota_v1'
];

export function clearAllLocalAppData(): void {
  const keysToRemove: string[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith('cq_rdn_') && key !== DATA_EPOCH_KEY) {
      keysToRemove.push(key);
    }
  }
  for (const key of keysToRemove) {
    localStorage.removeItem(key);
  }
  try {
    sessionStorage.removeItem('cq_mission_accepted');
  } catch {
    // Ignore sessionStorage restrictions
  }
}

export function ensureCurrentDataEpoch(): boolean {
  try {
    const saved = localStorage.getItem(DATA_EPOCH_KEY);
    if (saved === APP_DATA_EPOCH) return false;

    clearAllLocalAppData();
    localStorage.setItem(DATA_EPOCH_KEY, APP_DATA_EPOCH);
    return true;
  } catch {
    return false;
  }
}

export function logoutLocalStudent(): void {
  for (const key of STUDENT_SCOPED_KEYS) {
    localStorage.removeItem(key);
  }
  try {
    sessionStorage.removeItem('cq_mission_accepted');
  } catch {
    // Ignore sessionStorage restrictions
  }
}

export async function teacherResetStudentPin(
  studentId: string,
  newPin: string
): Promise<boolean> {
  if (!isCloudConfigured || !supabase || !navigator.onLine) return false;
  const { data, error } = await supabase.rpc('reset_student_pin', {
    p_student_id: studentId,
    p_new_pin: newPin.trim()
  });
  return !error && Boolean((data as { ok?: boolean } | null)?.ok);
}

export async function teacherDeleteStudent(
  studentId: string
): Promise<{ ok: boolean; error?: string }> {
  if (!isCloudConfigured || !supabase || !navigator.onLine) {
    return {
      ok: false,
      error: 'Internet connection is required to delete a student from the server.'
    };
  }

  const { data, error } = await supabase.rpc('delete_student_account', {
    p_student_id: studentId
  });

  if (error) {
    return { ok: false, error: error.message };
  }

  const result = data as { ok: boolean; error?: string } | null;
  if (!result?.ok) {
    return { ok: false, error: result?.error || 'Could not delete student.' };
  }

  const filteredLeaderboard = getCachedLeaderboard().filter(
    (s) => s.id !== studentId
  );
  localStorage.setItem(KEYS.LEADERBOARD, JSON.stringify(filteredLeaderboard));

  return { ok: true };
}

/* ================= TEACHER CLOUD HELPERS ================= */

export async function teacherSaveModule(
  mod: CurriculumModule
): Promise<CurriculumModule[]> {
  const existing = getLocalModules();
  const exists = existing.some((m) => m.id === mod.id);
  const updated = exists
    ? existing.map((m) => (m.id === mod.id ? mod : m))
    : [...existing, mod];
  saveLocalModules(updated);
  if (isCloudConfigured && supabase && navigator.onLine) {
    const clsId = getLocalClassroom().id;
    const res =
      clsId !== 'default'
        ? await supabase.rpc('save_classroom_module', {
            p_classroom_id: clsId,
            p_module: mod
          })
        : await supabase.rpc('save_module', { p_module: mod });
    if (res.error) alert(`Quest server sync error: ${res.error.message}`);
  }
  return updated;
}

export async function teacherDeleteModule(
  moduleId: string
): Promise<CurriculumModule[]> {
  const updated = getLocalModules().filter((m) => m.id !== moduleId);
  saveLocalModules(updated);
  if (isCloudConfigured && supabase && navigator.onLine) {
    const { error } = await supabase.rpc('delete_module', {
      p_module_id: moduleId
    });
    if (error) alert(`Delete quest server error: ${error.message}`);
  }
  return updated;
}

export async function teacherFetchAllQuestSubs(): Promise<QuestSubmission[]> {
  if (!isCloudConfigured || !supabase || !navigator.onLine) {
    return [];
  }

  const clsId = getLocalClassroom().id;
  const res =
    clsId !== 'default'
      ? await supabase.rpc('get_classroom_quest_submissions', {
          p_classroom_id: clsId
        })
      : await supabase.rpc('get_quest_submissions');
  const { data, error } = res;
  if (error || !Array.isArray(data)) {
    return [];
  }

  return (data as QuestSubmission[]).map((row) => ({
    ...row,
    bonus_xp: row.bonus_xp || 0,
    review_status: row.review_status || 'pending',
    student_name: row.student_name || row.student_id,
    student_section: row.student_section || ''
  }));
}

export async function teacherFetchStudentProfiles(): Promise<{
  ok: boolean;
  rows: TeacherStudentProfile[];
  error?: string;
}> {
  if (!isCloudConfigured || !supabase || !navigator.onLine) {
    return {
      ok: false,
      rows: [],
      error: 'Connect to the internet to load student profiles and progress.'
    };
  }

  const normalizeRow = (raw: Partial<TeacherStudentProfile>): TeacherStudentProfile => ({
    id: String(raw.id || ''),
    student_code: String(raw.student_code || raw.id || ''),
    full_name: String(raw.full_name || 'Unnamed Student'),
    pin_code: String(raw.pin_code || ''),
    section: String(raw.section || ''),
    guild: String(raw.guild || 'Independent'),
    xp: Number(raw.xp || 0),
    streak: Number(raw.streak || 0),
    integrity: Number(raw.integrity || 0),
    malasakit: Number(raw.malasakit || 0),
    foresight: Number(raw.foresight || 0),
    lipunan_index: Number(raw.lipunan_index || 0),
    mamamayan_index: Number(raw.mamamayan_index || 0),
    nation_score: Number(raw.nation_score || 0),
    updated_at: raw.updated_at || null,
    quiz_history: Array.isArray(raw.quiz_history) ? raw.quiz_history : [],
    quiz_avg_pct:
      raw.quiz_avg_pct === null || raw.quiz_avg_pct === undefined
        ? null
        : Number(raw.quiz_avg_pct),
    finished_quests: Array.isArray(raw.finished_quests) ? raw.finished_quests : [],
    special_tasks: Array.isArray(raw.special_tasks) ? raw.special_tasks : [],
    xp_adjustments: Array.isArray(raw.xp_adjustments) ? raw.xp_adjustments : []
  });

  const clsId = getLocalClassroom().id;
  if (clsId !== 'default') {
    const scoped = await supabase.rpc('get_classroom_student_profiles', {
      p_classroom_id: clsId
    });
    if (!scoped.error && Array.isArray(scoped.data)) {
      return {
        ok: true,
        rows: scoped.data.map((r) => normalizeRow(r as Partial<TeacherStudentProfile>))
      };
    }

    // Fallback direct query on students table so new-class students always appear
    const { data: fallbackRows, error: fbErr } = await supabase
      .from('students')
      .select('*')
      .eq('classroom_id', clsId)
      .order('full_name', { ascending: true });
    if (!fbErr && Array.isArray(fallbackRows)) {
      return {
        ok: true,
        rows: fallbackRows.map((r) => normalizeRow(r as Partial<TeacherStudentProfile>))
      };
    }

    return {
      ok: false,
      rows: [],
      error: scoped.error?.message || fbErr?.message || 'Could not load students for this classroom.'
    };
  }
  const { data, error } = await supabase.rpc('get_teacher_student_profiles');
  if (error) {
    return { ok: false, rows: [], error: error.message };
  }
  if (!Array.isArray(data)) {
    return { ok: true, rows: [] };
  }

  return {
    ok: true,
    rows: data.map((r) => normalizeRow(r as Partial<TeacherStudentProfile>))
  };
}

export async function teacherReviewQuestSub(
  sub: QuestSubmission,
  questTitle: string,
  additionalXp: number,
  feedback: string
): Promise<boolean> {
  if (!isCloudConfigured || !supabase || !navigator.onLine) return false;

  const { data, error } = await supabase.rpc('review_quest_submission', {
    p_sub_id: sub.id,
    p_student_id: sub.student_id,
    p_student_name: sub.student_name || sub.student_id,
    p_quest_title: questTitle,
    p_additional_xp: Math.max(0, Math.floor(additionalXp)),
    p_feedback: feedback.trim()
  });

  return !error && Boolean((data as { ok?: boolean } | null)?.ok);
}

export async function teacherSaveReviewer(
  rev: ReviewerTopic
): Promise<ReviewerTopic[]> {
  const existing = getLocalReviewers();
  const exists = existing.some((r) => r.id === rev.id);
  const updated = exists
    ? existing.map((r) => (r.id === rev.id ? rev : r))
    : [...existing, rev];
  saveLocalReviewers(updated);
  if (isCloudConfigured && supabase && navigator.onLine) {
    const clsId = getLocalClassroom().id;
    const v4 = await supabase.rpc('save_classroom_lesson', {
      p_classroom_id: clsId,
      p_lesson: rev
    });
    if (v4.error && clsId === 'default') {
      const { error } = await supabase.rpc('save_lesson', { p_lesson: rev });
      if (error) alert(`Lesson server sync error: ${error.message}`);
    } else if (v4.error) {
      alert(`Lesson server sync error: ${v4.error.message}`);
    }
  }
  return updated;
}

export const teacherSaveLesson = teacherSaveReviewer;

export async function teacherDeleteLesson(
  lessonId: string
): Promise<ReviewerTopic[]> {
  const updated = getLocalReviewers().filter((r) => r.id !== lessonId);
  saveLocalReviewers(updated);
  if (isCloudConfigured && supabase && navigator.onLine) {
    const clsId = getLocalClassroom().id;
    try {
      const v4 = await supabase.rpc('delete_classroom_lesson', {
        p_classroom_id: clsId,
        p_lesson_id: lessonId
      });
      if (v4.error && clsId === 'default') {
        const { error } = await supabase.rpc('delete_lesson', {
          p_lesson_id: lessonId
        });
        if (error) alert(`Delete lesson server error: ${error.message}`);
      } else if (v4.error) {
        alert(`Delete lesson server error: ${v4.error.message}`);
      }
    } catch {
      // Ignore if RPC is not installed yet
    }
  }
  return updated;
}

export async function teacherSaveQuizArchive(
  quizzes: WeeklyQuiz[]
): Promise<{ ok: boolean; error?: string }> {
  saveLocalQuizArchive(quizzes);
  if (!isCloudConfigured || !supabase || !navigator.onLine) {
    return { ok: false, error: 'Saved locally — offline.' };
  }
  try {
    const { error } = await supabase.rpc('save_quiz_archive', {
      p_quizzes: quizzes
    });
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Archive sync failed.'
    };
  }
}

export async function teacherArchiveQuiz(
  quizToArchive: WeeklyQuiz
): Promise<WeeklyQuiz[]> {
  if (!quizToArchive.questions || quizToArchive.questions.length === 0) {
    return getLocalQuizArchive();
  }
  const refId = getQuizRefId(quizToArchive);
  const existing = getLocalQuizArchive().filter(
    (q) => getQuizRefId(q) !== refId
  );
  const updated = [
    {
      ...quizToArchive,
      updated_at: quizToArchive.updated_at || new Date().toISOString()
    },
    ...existing
  ];
  await teacherSaveQuizArchive(updated);
  return updated;
}

export async function teacherDeleteArchivedQuiz(
  refId: string
): Promise<WeeklyQuiz[]> {
  const updated = getLocalQuizArchive().filter(
    (q) => getQuizRefId(q) !== refId
  );
  await teacherSaveQuizArchive(updated);
  return updated;
}

export async function teacherSaveWeeklyQuiz(
  quiz: WeeklyQuiz,
  options?: { archivePrevious?: boolean }
): Promise<{
  quiz: WeeklyQuiz;
  archived?: WeeklyQuiz[];
  synced: boolean;
  error?: string;
}> {
  const prevQuiz = getLocalQuiz();
  let archivedList = getLocalQuizArchive();

  const shouldArchive =
    options?.archivePrevious &&
    prevQuiz.questions.length > 0 &&
    getQuizRefId(prevQuiz) !== getQuizRefId(quiz);

  if (shouldArchive) {
    archivedList = await teacherArchiveQuiz(prevQuiz);
  }

  const stamped: WeeklyQuiz = {
    ...quiz,
    id: 'active-weekly-quiz',
    xp_per_question: Math.max(1, Number(quiz.xp_per_question) || 10),
    updated_at: new Date().toISOString()
  };
  saveLocalQuiz(stamped);

  if (!isCloudConfigured || !supabase) {
    return {
      quiz: stamped,
      archived: archivedList,
      synced: false,
      error: 'Offline/Local Mode — saved only on this device.'
    };
  }

  if (!navigator.onLine) {
    return {
      quiz: stamped,
      archived: archivedList,
      synced: false,
      error: 'Device is offline — saved locally only.'
    };
  }

  const clsId = getLocalClassroom().id;
  if (clsId !== 'default') {
    const v4 = await supabase.rpc('save_classroom_quiz', {
      p_classroom_id: clsId,
      p_quiz: stamped
    });
    if (!v4.error) {
      return { quiz: stamped, archived: archivedList, synced: true };
    }
    return {
      quiz: stamped,
      archived: archivedList,
      synced: false,
      error: v4.error.message || 'Server rejected quiz save.'
    };
  }

  const { data, error } = await supabase.rpc('save_weekly_quiz', {
    p_quiz: stamped
  });

  if (!error && data && (data as { ok?: boolean }).ok) {
    const serverQuiz =
      ((data as { quiz?: WeeklyQuiz }).quiz as WeeklyQuiz) || stamped;
    saveLocalQuiz(serverQuiz);
    return { quiz: serverQuiz, archived: archivedList, synced: true };
  }

  // Fallback direct upsert if RPC isn't present yet
  const { error: upsertErr } = await supabase
    .from('weekly_quizzes')
    .upsert(stamped);

  if (!upsertErr) {
    return { quiz: stamped, archived: archivedList, synced: true };
  }

  return {
    quiz: stamped,
    archived: archivedList,
    synced: false,
    error: error?.message || upsertErr.message || 'Server rejected quiz save.'
  };
}

/* ================= TEACHER GUILD RENAME ================= */

export async function teacherRenameGuild(
  oldName: string,
  newName: string
): Promise<{ ok: boolean; updatedCount: number; error?: string }> {
  const cleanOld = oldName.trim();
  const cleanNew = newName.trim();
  if (!cleanOld || !cleanNew) {
    return {
      ok: false,
      updatedCount: 0,
      error: 'Enter both current and new guild names.'
    };
  }
  if (cleanOld === cleanNew) {
    return {
      ok: false,
      updatedCount: 0,
      error: 'New guild name must be different.'
    };
  }

  const currentNames = getLocalGuildNames();
  const nextNames = currentNames.map((n) => (n === cleanOld ? cleanNew : n));
  if (!nextNames.includes(cleanNew)) nextNames.push(cleanNew);
  saveLocalGuildNames(nextNames);

  const cachedLb = getCachedLeaderboard();
  let localCount = 0;
  const updatedLb = cachedLb.map((s) => {
    if ((s.guild || 'Independent') === cleanOld) {
      localCount++;
      return { ...s, guild: cleanNew };
    }
    return s;
  });
  localStorage.setItem(KEYS.LEADERBOARD, JSON.stringify(updatedLb));

  const localStudent = getLocalStudent();
  if (localStudent && (localStudent.guild || 'Independent') === cleanOld) {
    saveLocalStudent({ ...localStudent, guild: cleanNew });
  }

  if (!isCloudConfigured || !supabase || !navigator.onLine) {
    return { ok: true, updatedCount: localCount };
  }

  try {
    const { data, error } = await supabase.rpc('rename_guild', {
      p_old_name: cleanOld,
      p_new_name: cleanNew,
      p_guild_names: nextNames
    });
    if (!error && data && (data as { ok?: boolean }).ok) {
      const serverCount = Number(
        (data as { updated_count?: number }).updated_count ?? localCount
      );
      return { ok: true, updatedCount: serverCount };
    }
    const { data: fbRows, error: fbErr } = await supabase
      .from('students')
      .update({ guild: cleanNew })
      .eq('classroom_id', getLocalClassroom().id)
      .eq('guild', cleanOld)
      .select('id');
    if (!fbErr) {
      return {
        ok: true,
        updatedCount: Array.isArray(fbRows) ? fbRows.length : localCount
      };
    }
    return {
      ok: false,
      updatedCount: localCount,
      error:
        error?.message || fbErr.message || 'Server could not rename guild.'
    };
  } catch (err) {
    return {
      ok: false,
      updatedCount: localCount,
      error: err instanceof Error ? err.message : 'Rename guild failed.'
    };
  }
}

/* ================= TEACHER ANNOUNCEMENTS (POP-UP MODAL) ================= */

export async function teacherFetchAllAnnouncements(): Promise<
  TeacherAnnouncement[]
> {
  if (!isCloudConfigured || !supabase || !navigator.onLine) {
    return getLocalAnnouncements();
  }
  try {
    const clsId = getLocalClassroom().id;
    let res = await supabase.rpc('get_classroom_announcements', {
      p_classroom_id: clsId,
      p_active_only: false
    });
    if (res.error && clsId === 'default') {
      res = await supabase.rpc('get_all_announcements');
    }
    if (!res.error && Array.isArray(res.data)) {
      const list = (res.data as TeacherAnnouncement[]).filter(
        (a) =>
          !a.classroom_id ||
          a.classroom_id.trim().toLowerCase() === clsId.toLowerCase()
      );
      saveLocalAnnouncements(list);
      return list;
    } else if (clsId !== 'default') {
      saveLocalAnnouncements([]);
      return [];
    }
  } catch {
    // Fall back to local cache
  }
  return getLocalAnnouncements();
}

export async function teacherSaveAnnouncement(
  ann: TeacherAnnouncement
): Promise<{ list: TeacherAnnouncement[]; synced: boolean; error?: string }> {
  const existing = getLocalAnnouncements();
  const exists = existing.some((a) => a.id === ann.id);
  const updated = exists
    ? existing.map((a) => (a.id === ann.id ? ann : a))
    : [ann, ...existing];
  saveLocalAnnouncements(updated);

  if (!isCloudConfigured || !supabase || !navigator.onLine) {
    return {
      list: updated,
      synced: false,
      error: 'Offline — saved locally only.'
    };
  }

  try {
    const clsId = getLocalClassroom().id;
    const scopedAnn = { ...ann, classroom_id: clsId };
    let res = await supabase.rpc('save_classroom_announcement', {
      p_classroom_id: clsId,
      p_announcement: scopedAnn
    });
    if (res.error && clsId === 'default') {
      res = await supabase.rpc('save_teacher_announcement', {
        p_announcement: scopedAnn
      });
    }
    if (res.error) {
      return { list: updated, synced: false, error: res.error.message };
    }
    return { list: updated, synced: true };
  } catch (err) {
    return {
      list: updated,
      synced: false,
      error: err instanceof Error ? err.message : 'Announcement sync failed.'
    };
  }
}

export async function teacherDeleteAnnouncement(
  id: string
): Promise<TeacherAnnouncement[]> {
  const updated = getLocalAnnouncements().filter((a) => a.id !== id);
  saveLocalAnnouncements(updated);
  if (isCloudConfigured && supabase && navigator.onLine) {
    try {
      const clsId = getLocalClassroom().id;
      const res = await supabase.rpc('delete_classroom_announcement', {
        p_classroom_id: clsId,
        p_id: id
      });
      if (res.error && clsId === 'default') {
        await supabase.rpc('delete_teacher_announcement', { p_id: id });
      }
    } catch {
      // Ignore if RPC not yet applied
    }
  }
  return updated;
}

export async function teacherCreateSpecialTask(
  task: SpecialTask
): Promise<SpecialTask[]> {
  const updated = [task, ...getLocalSpecialTasks()];
  saveLocalSpecialTasks(updated);
  if (isCloudConfigured && supabase && navigator.onLine) {
    const { error } = await supabase.rpc('create_special_task', {
      p_task: task
    });
    if (error) alert(`Special task server sync error: ${error.message}`);
  }
  return updated;
}

export async function teacherDeleteSpecialTask(
  taskId: string
): Promise<SpecialTask[]> {
  const updated = getLocalSpecialTasks().filter((task) => task.id !== taskId);
  saveLocalSpecialTasks(updated);
  if (isCloudConfigured && supabase && navigator.onLine) {
    const { error } = await supabase.rpc('delete_special_task', {
      p_task_id: taskId
    });
    if (error) alert(`Delete special task error: ${error.message}`);
  }
  return updated;
}

export async function teacherFetchAllSpecialTaskSubs(): Promise<
  SpecialTaskSubmission[]
> {
  if (!isCloudConfigured || !supabase || !navigator.onLine) {
    return getMySpecialTaskSubmissions();
  }
  const clsId = getLocalClassroom().id;
  const res =
    clsId !== 'default'
      ? await supabase.rpc('get_classroom_special_task_subs', {
          p_classroom_id: clsId
        })
      : await supabase.rpc('get_all_special_task_subs');
  const { data, error } = res;
  if (error || !Array.isArray(data)) {
    return [];
  }
  return data as SpecialTaskSubmission[];
}

export async function teacherReviewSpecialTaskSub(
  subId: string,
  status: 'approved' | 'rejected'
): Promise<void> {
  if (isCloudConfigured && supabase && navigator.onLine) {
    const { error } = await supabase.rpc('review_special_task_sub', {
      p_sub_id: subId,
      p_status: status
    });
    if (error) alert(`Review sync error: ${error.message}`);
  }
}

export async function teacherCreateXpAdjustment(
  adj: XpAdjustment
): Promise<void> {
  if (isCloudConfigured && supabase && navigator.onLine) {
    const { error } = await supabase.rpc('create_xp_adjustment', {
      p_adj: adj
    });
    if (error) alert(`Bonus/Penalty sync error: ${error.message}`);
  }
}

export async function teacherExportGradebookCsv(): Promise<void> {
  let students: StudentProfile[] = getCachedLeaderboard();
  let submissions: Array<{
    student_id: string;
    activity_type: string;
    reference_id: string;
    score: number;
    bonus_xp?: number;
  }> = [];

  if (isCloudConfigured && supabase && navigator.onLine) {
    const activeClassroomId = getLocalClassroom().id;
    const { data: stData } = await supabase
      .from('students')
      .select('*')
      .eq('classroom_id', activeClassroomId)
      .order('full_name', { ascending: true });
    if (stData) students = stData as StudentProfile[];

    const { data: subData } = await supabase
      .from('submissions')
      .select('student_id, activity_type, reference_id, score, bonus_xp')
      .eq('classroom_id', activeClassroomId);
    if (subData) submissions = subData;
  }

  const totalQuizItems = Math.max(1, getLocalQuiz().questions.length);

  const headers = [
    'Name',
    'Section',
    'Guild',
    'Total XP',
    'Quiz Average (%)',
    'Completed Quests',
    'Quest Bonus XP',
    'Kaalaman',
    'Pagsusuri',
    'Pakikiisa',
    'Pagkilos'
  ];

  const rows = students.map((s) => {
    const mySubs = submissions.filter((sub) => sub.student_id === s.id);
    const quizSubs = mySubs.filter((sub) => sub.activity_type === 'quiz');
    const avgPct =
      quizSubs.length > 0
        ? Math.round(
            (quizSubs.reduce((acc, q) => acc + (q.score || 0), 0) /
              (quizSubs.length * totalQuizItems)) *
              100
          )
        : 0;

    const questSubs = mySubs.filter((sub) => sub.activity_type === 'task');
    const completedModulesCount = new Set(
      questSubs.map((sub) => sub.reference_id)
    ).size;
    const questBonusTotal = questSubs.reduce(
      (acc, q) => acc + (q.bonus_xp || 0),
      0
    );

    const escapeCsv = (val: string | number) =>
      `"${String(val).replace(/"/g, '""')}"`;

    return [
      escapeCsv(s.full_name),
      escapeCsv(s.section),
      escapeCsv(s.guild),
      s.xp,
      avgPct,
      completedModulesCount,
      questBonusTotal,
      s.kaalaman,
      s.pagsusuri,
      s.pakikiisa,
      s.pagkilos
    ].join(',');
  });

  const csvContent = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `CivicQuest_RDN_Gradebook_${new Date()
    .toISOString()
    .slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}