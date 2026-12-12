import { supabase, isCloudConfigured } from './supabase';
import {
  SEED_MODULES,
  SEED_REVIEWERS,
  SEED_SPECIAL_TASKS,
  SEED_WEEKLY_QUIZ
} from '../data/curriculumSeed';
import type {
  CurriculumModule,
  PendingSyncItem,
  ReviewerTopic,
  SpecialTask,
  SpecialTaskSubmission,
  StudentProfile,
  WeeklyQuiz,
  XpAdjustment
} from '../types';

const KEYS = {
  STUDENT: 'cq_rdn_student_v2',
  MODULES: 'cq_rdn_modules_v2',
  REVIEWERS: 'cq_rdn_reviewers_v2',
  QUIZ: 'cq_rdn_weekly_quiz_v2',
  SPECIAL_TASKS: 'cq_rdn_special_tasks_v2',
  MY_STASK_SUBS: 'cq_rdn_my_stask_subs_v2',
  CREDITED_STASKS: 'cq_rdn_credited_stasks_v2',
  SEEN_ADJUSTMENTS: 'cq_rdn_seen_adjustments_v2',
  QUEUE: 'cq_rdn_sync_queue_v2',
  COMPLETED: 'cq_rdn_completed_ids_v2',
  LEADERBOARD: 'cq_rdn_leaderboard_v2'
};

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
    localStorage.setItem(KEYS.QUIZ, JSON.stringify(SEED_WEEKLY_QUIZ));
    return SEED_WEEKLY_QUIZ;
  }
  return JSON.parse(raw);
}

export function saveLocalQuiz(quiz: WeeklyQuiz): void {
  localStorage.setItem(KEYS.QUIZ, JSON.stringify(quiz));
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

export function getCachedLeaderboard(): StudentProfile[] {
  const raw = localStorage.getItem(KEYS.LEADERBOARD);
  return raw ? JSON.parse(raw) : [];
}

export async function syncWithCloud(): Promise<{
  ok: boolean;
  message: string;
  newAdjustments: XpAdjustment[];
  newlyApprovedTasks: SpecialTaskSubmission[];
}> {
  if (!isCloudConfigured || !supabase) {
    return {
      ok: false,
      message: 'Offline/Local Mode',
      newAdjustments: [],
      newlyApprovedTasks: []
    };
  }
  if (!navigator.onLine) {
    return {
      ok: false,
      message: 'Offline — progress queued safely on device',
      newAdjustments: [],
      newlyApprovedTasks: []
    };
  }

  try {
    let student = getLocalStudent();
    const queue = getPendingQueue();

    // 1. Push queued offline quiz/quest submissions
    if (queue.length > 0) {
      const payload = queue.map((q) => ({
        client_sync_id: q.client_sync_id,
        student_id: q.student_id,
        activity_type: q.activity_type,
        reference_id: q.reference_id,
        score: q.score,
        xp_earned: q.xp_earned,
        response_text: q.response_text || null,
        image_data: q.image_data || null,
        created_at: q.created_at
      }));
      const { error: subErr } = await supabase
        .from('submissions')
        .upsert(payload, { onConflict: 'client_sync_id' });
      if (!subErr) {
        localStorage.setItem(KEYS.QUEUE, JSON.stringify([]));
      }
    }

    // 2. Push any locally queued special task submissions
    const myLocalSubs = getMySpecialTaskSubmissions();
    if (myLocalSubs.length > 0) {
      await supabase.from('special_task_submissions').upsert(myLocalSubs, {
        onConflict: 'id',
        ignoreDuplicates: true
      });
    }

    // 3. Check for new Teacher Bonus / Penalties & Approved Special Tasks
    const newAdjustments: XpAdjustment[] = [];
    const newlyApprovedTasks: SpecialTaskSubmission[] = [];

    if (student) {
      const seenAdjIds = new Set<string>(
        JSON.parse(localStorage.getItem(KEYS.SEEN_ADJUSTMENTS) || '[]')
      );
      const { data: adjRows } = await supabase
        .from('xp_adjustments')
        .select('*')
        .eq('student_id', student.id)
        .eq('is_seen', false)
        .order('created_at', { ascending: true });

      if (adjRows && adjRows.length > 0) {
        let updatedXp = student.xp;
        for (const row of adjRows as XpAdjustment[]) {
          if (!seenAdjIds.has(row.id)) {
            updatedXp = Math.max(0, updatedXp + row.xp_delta);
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

      // Sync student's special task submission statuses
      const { data: remoteMySubs } = await supabase
        .from('special_task_submissions')
        .select('*')
        .eq('student_id', student.id);

      if (remoteMySubs) {
        saveMySpecialTaskSubmissions(remoteMySubs as SpecialTaskSubmission[]);
        const creditedIds = new Set<string>(
          JSON.parse(localStorage.getItem(KEYS.CREDITED_STASKS) || '[]')
        );
        let updatedXp = student.xp;
        let statUpdates = { ...student };
        for (const sub of remoteMySubs as SpecialTaskSubmission[]) {
          if (sub.status === 'approved' && !creditedIds.has(sub.id)) {
            updatedXp += sub.xp_reward;
            const st = sub.stat_focus;
            statUpdates = {
              ...statUpdates,
              [st]: Math.min(100, statUpdates[st] + Math.ceil(sub.xp_reward / 20))
            };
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

      // 4. Update student's latest XP & stats in cloud (preserves pin_code)
      await supabase
        .from('students')
        .update({
          full_name: student.full_name,
          section: student.section,
          guild: student.guild,
          xp: student.xp,
          streak: student.streak,
          kaalaman: student.kaalaman,
          pagsusuri: student.pagsusuri,
          pakikiisa: student.pakikiisa,
          pagkilos: student.pagkilos,
          updated_at: new Date().toISOString()
        })
        .eq('id', student.id);
    }

    // 5. Pull teacher-controlled Modules
    const { data: remoteModules } = await supabase
      .from('modules')
      .select('*')
      .order('sort_order', { ascending: true });

    if (remoteModules && remoteModules.length > 0) {
      saveLocalModules(remoteModules as CurriculumModule[]);
    } else {
      await supabase.from('modules').upsert(SEED_MODULES);
    }

    // 6. Pull teacher-controlled Reviewers
    const { data: remoteReviewers } = await supabase
      .from('reviewers')
      .select('*')
      .order('sort_order', { ascending: true });

    if (remoteReviewers && remoteReviewers.length > 0) {
      saveLocalReviewers(remoteReviewers as ReviewerTopic[]);
    } else {
      await supabase.from('reviewers').upsert(SEED_REVIEWERS);
    }

    // 7. Pull teacher-controlled Weekly Quiz
    const { data: remoteQuiz } = await supabase
      .from('weekly_quizzes')
      .select('*')
      .eq('id', 'active-weekly-quiz')
      .maybeSingle();

    if (remoteQuiz) {
      saveLocalQuiz(remoteQuiz as WeeklyQuiz);
    } else {
      await supabase.from('weekly_quizzes').upsert(SEED_WEEKLY_QUIZ);
    }

    // 8. Pull active Special Tasks
    const { data: remoteTasks } = await supabase
      .from('special_tasks')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false });

    if (remoteTasks && remoteTasks.length > 0) {
      saveLocalSpecialTasks(remoteTasks as SpecialTask[]);
    } else {
      await supabase.from('special_tasks').upsert(SEED_SPECIAL_TASKS);
    }

    // 9. Pull Top 50 Leaderboard
    const { data: leaders } = await supabase
      .from('students')
      .select('*')
      .order('xp', { ascending: false })
      .limit(50);

    if (leaders) {
      localStorage.setItem(KEYS.LEADERBOARD, JSON.stringify(leaders));
    }

    return {
      ok: true,
      message: 'Synced with classroom server',
      newAdjustments,
      newlyApprovedTasks
    };
  } catch {
    return {
      ok: false,
      message: 'Sync paused — offline cache active',
      newAdjustments: [],
      newlyApprovedTasks: []
    };
  }
}

export async function acknowledgeAdjustments(ids: string[]): Promise<void> {
  if (!isCloudConfigured || !supabase || !navigator.onLine || ids.length === 0)
    return;
  await supabase
    .from('xp_adjustments')
    .update({ is_seen: true })
    .in('id', ids);
}

/* ================= MULTI-DEVICE AUTH HELPERS ================= */

export async function authenticateStudentAccount(params: {
  mode: 'login' | 'register';
  studentCode: string;
  pinCode: string;
  fullName?: string;
  section?: string;
  guild?: string;
}): Promise<{ ok: boolean; error?: string; student?: StudentProfile }> {
  const cleanCode = params.studentCode.trim().toLowerCase();
  const cleanPin = params.pinCode.trim();

  if (!cleanCode || cleanPin.length < 4) {
    return { ok: false, error: 'Enter your Student ID and a 4-digit PIN.' };
  }

  // Fallback if testing purely offline without Supabase configured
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
      section: params.section || '11-HUMSS',
      guild: params.guild || 'Bayanihan Squad',
      xp: 50,
      streak: 1,
      kaalaman: 15,
      pagsusuri: 10,
      pakikiisa: 10,
      pagkilos: 10
    };
    saveLocalStudent(localProfile);
    return { ok: true, student: localProfile };
  }

  const { data, error } = await supabase.rpc('authenticate_student', {
    p_mode: params.mode,
    p_student_code: cleanCode,
    p_pin_code: cleanPin,
    p_full_name: params.fullName || '',
    p_section: params.section || '11-HUMSS',
    p_guild: params.guild || 'Bayanihan Squad'
  });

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

export function logoutLocalStudent(): void {
  localStorage.removeItem(KEYS.STUDENT);
  localStorage.removeItem(KEYS.COMPLETED);
  localStorage.removeItem(KEYS.MY_STASK_SUBS);
  localStorage.removeItem(KEYS.CREDITED_STASKS);
  localStorage.removeItem(KEYS.SEEN_ADJUSTMENTS);
  localStorage.removeItem(KEYS.QUEUE);
}

export async function teacherResetStudentPin(
  studentId: string,
  newPin: string
): Promise<boolean> {
  if (!isCloudConfigured || !supabase || !navigator.onLine) return false;
  const { error } = await supabase
    .from('students')
    .update({ pin_code: newPin.trim() })
    .eq('id', studentId);
  return !error;
}

/* ================= TEACHER CLOUD HELPERS ================= */

export async function teacherSaveModule(
  mod: CurriculumModule
): Promise<CurriculumModule[]> {
  const updated = getLocalModules().map((m) => (m.id === mod.id ? mod : m));
  saveLocalModules(updated);
  if (isCloudConfigured && supabase && navigator.onLine) {
    await supabase.from('modules').upsert(mod);
  }
  return updated;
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
    await supabase.from('reviewers').upsert(rev);
  }
  return updated;
}

export async function teacherSaveWeeklyQuiz(
  quiz: WeeklyQuiz
): Promise<WeeklyQuiz> {
  const stamped: WeeklyQuiz = {
    ...quiz,
    id: 'active-weekly-quiz',
    updated_at: new Date().toISOString()
  };
  saveLocalQuiz(stamped);
  if (isCloudConfigured && supabase && navigator.onLine) {
    await supabase.from('weekly_quizzes').upsert(stamped);
  }
  return stamped;
}

export async function teacherCreateSpecialTask(
  task: SpecialTask
): Promise<SpecialTask[]> {
  const updated = [task, ...getLocalSpecialTasks()];
  saveLocalSpecialTasks(updated);
  if (isCloudConfigured && supabase && navigator.onLine) {
    await supabase.from('special_tasks').upsert(task);
  }
  return updated;
}

export async function teacherFetchAllSpecialTaskSubs(): Promise<
  SpecialTaskSubmission[]
> {
  if (!isCloudConfigured || !supabase || !navigator.onLine) {
    return getMySpecialTaskSubmissions();
  }
  const { data } = await supabase
    .from('special_task_submissions')
    .select('*')
    .order('created_at', { ascending: false });
  return (data as SpecialTaskSubmission[]) || [];
}

export async function teacherReviewSpecialTaskSub(
  subId: string,
  status: 'approved' | 'rejected'
): Promise<void> {
  if (isCloudConfigured && supabase && navigator.onLine) {
    await supabase
      .from('special_task_submissions')
      .update({ status })
      .eq('id', subId);
  }
}

export async function teacherCreateXpAdjustment(
  adj: XpAdjustment
): Promise<void> {
  if (isCloudConfigured && supabase && navigator.onLine) {
    await supabase.from('xp_adjustments').insert(adj);
  }
}

export async function teacherExportGradebookCsv(): Promise<void> {
  let students: StudentProfile[] = getCachedLeaderboard();
  let submissions: Array<{
    student_id: string;
    activity_type: string;
    reference_id: string;
    score: number;
  }> = [];

  if (isCloudConfigured && supabase && navigator.onLine) {
    const { data: stData } = await supabase
      .from('students')
      .select('*')
      .order('full_name', { ascending: true });
    if (stData) students = stData as StudentProfile[];

    const { data: subData } = await supabase
      .from('submissions')
      .select('student_id, activity_type, reference_id, score');
    if (subData) submissions = subData;
  }

  const totalQuizItems = Math.max(1, getLocalQuiz().questions.length);

  const headers = [
    'Name',
    'Section',
    'Guild',
    'Total XP',
    'Quiz Average (%)',
    'Completed Modules',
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

    const completedModulesCount = new Set(
      mySubs
        .filter((sub) => sub.activity_type === 'task')
        .map((sub) => sub.reference_id)
    ).size;

    const escapeCsv = (val: string | number) =>
      `"${String(val).replace(/"/g, '""')}"`;

    return [
      escapeCsv(s.full_name),
      escapeCsv(s.section),
      escapeCsv(s.guild),
      s.xp,
      avgPct,
      completedModulesCount,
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