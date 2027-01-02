import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react';
import {
  Award,
  BookOpen,
  Bot,
  Camera,
  CheckCircle2,
  ChevronRight,
  Clock,
  Code,
  Compass,
  Copy,
  Crown,
  Download,
  Edit3,
  FileText,
  Flame,
  Gift,
  Globe,
  Heart,
  Home,
  History,
  Lock,
  LogOut,
  Mail,
  Megaphone,
  Medal,
  PlusCircle,
  RefreshCw,
  Shield,
  Sparkles,
  Swords,
  Trash2,
  Trophy,
  Unlock,
  Zap
} from 'lucide-react';
import { LoginMissionModal } from './components/IntroOverlays';
import { CivicQuestSplash } from './components/CivicQuestSplash';
import {
  NationSkylineBanner,
  RankCrestBadge,
  TileProgressRing
} from './components/CivicVisuals';
import {
  NationQuizGame,
  NationReveal,
  NationPreview
} from './components/NationQuizGame';
import type { NationRevealData } from './components/NationQuizGame';
import { NationImpactModal } from './components/NationImpactModal';
import { NationPanel } from './components/NationPanel';
import { TeacherStudentsTab } from './components/TeacherStudentsTab';
import { TeacherAnnouncementModal } from './components/TeacherAnnouncementModal';
import { ClassroomLockModal, TrialStatusBanner } from './components/ClassroomLockModal';
import { PrivacyNotice } from './components/PrivacyNotice';
import { LessonSlideViewer } from './components/LessonSlideViewer';
import { TeacherLessonEditor } from './components/TeacherLessonEditor';
import { MamamayanInboxModal } from './components/MamamayanInboxModal';
import { OnboardingTutorial, TEACHER_ONBOARDING_STEPS, TEACHER_TUTORIAL_STORAGE_PREFIX, TUTORIAL_STORAGE_PREFIX } from './components/OnboardingTutorial';
import { TeacherTemplateLibrary } from './components/TeacherTemplateLibrary';
import { ChatRdnTab } from './components/ChatRdnTab';
import type {
  AnnouncementCategory,
  CivicStatKey,
  ClassroomInfo,
  CurriculumModule,
  ImpactSummary,
  NationLeaderboardRow,
  NationState,
  QuestSubmission,
  QuizQuestion,
  QuizHistoryItem,
  ReviewerTopic,
  SpecialTask,
  SpecialTaskSubmission,
  StudentProfile,
  TeacherAnnouncement,
  WeeklyQuiz,
  XpAdjustment
} from './types';
import { compressImageToDataUrl } from './lib/imageCompressor';
import { getCivicRank, getLevelProgress } from './lib/progression';
import { periodLabel } from './lib/gradingPeriod';
import type { GradingPeriod } from './lib/gradingPeriod';
import { getNationOutcome } from './lib/nationQuizEngine';
import {
  acknowledgeAdjustments,
  authenticateStudentAccount,
  enqueueAction,
  getCachedLeaderboard,
  getCompletedIds,
  getLocalAnnouncements,
  computeClassroomAccess,
  getLocalClassroom,
  getLocalGuildNames,
  loginTeacherClassroom,
  lookupClassroomByCode,
  registerNewClassroom,
  saveLocalClassroom,
  getLocalModules,
  getLocalQuiz,
  getLocalQuizArchive,
  getLocalReviewers,
  getLocalSpecialTasks,
  getLocalStudent,
  getLessonRefId,
  LESSON_XP,
  getLocalQuizTimer,
  getQuizHistory,
  getQuizRefId,
  getMySpecialTaskSubmissions,
  getPendingQueue,
  getSavedQuizScores,
  logoutLocalStudent,
  markAnnouncementSeen,
  markCompletedId,
  recordLocalQuizHistory,
  saveLocalStudent,
  saveMySpecialTaskSubmissions,
  saveQuizScore,
  syncWithCloud,
  teacherArchiveQuiz,
  teacherCreateSpecialTask,
  teacherCreateXpAdjustment,
  teacherDeleteAnnouncement,
  teacherDeleteArchivedQuiz,
  teacherDeleteLesson,
  teacherDeleteModule,
  teacherDeleteSpecialTask,
  teacherDeleteStudent,
  teacherExportGradebookCsv,
  teacherFetchAllAnnouncements,
  teacherFetchAllQuestSubs,
  teacherFetchAllSpecialTaskSubs,
  teacherRenameGuild,
  teacherResetStudentPin,
  teacherReviewQuestSub,
  teacherReviewSpecialTaskSub,
  teacherSaveAnnouncement,
  teacherSaveLesson,
  teacherSaveModule,
  teacherSaveWeeklyQuiz,
  teacherSetQuizTimer
} from './lib/syncEngine';
import {
  getLocalNationLeaderboard,
  getLocalNationState,
  getPendingAiQueue,
  recordQuizNationBoost,
  saveLocalNationState,
  submitCivicActionForNation
} from './lib/nationClient';
import {
  buildChatRdnDigest,
  getMultiplierLabel,
  getStatMultiplier,
  getUnreadMessageCount,
  markAllCitizenMessagesRead,
  markCitizenMessageRead,
  QUIZ_PASS_RATIO
} from './lib/nationEngine';

const AI_QUIZ_PROMPT_TEMPLATE = `Generate a JSON quiz for CivicQuest by RDN. Return ONLY valid JSON (no extra commentary) matching this exact format:

{
  "week_label": "Week 2",
  "title": "Community Profiling & Civic Needs",
  "xp_per_question": 10,
  "questions": [
    {
      "question_text": "Which tool best identifies a barangay's urgent social problems?",
      "options": [
        "Community Needs Assessment",
        "Personal Diary",
        "National Census Only",
        "Campaign Poster"
      ],
      "correct_index": 0,
      "stat_tag": "pagsusuri",
      "explanation": "A Community Needs Assessment gathers local data directly from residents."
    }
  ]
}

Rules:
- Include 10 multiple-choice items in "questions".
- Each item must have exactly 4 choices in "options".
- "correct_index" must be 0, 1, 2, or 3 (matching the index of the right option).
- "stat_tag" must be one of: "kaalaman", "pagsusuri", "pakikiisa", or "pagkilos".

Topic / Lesson Notes to base the quiz on:
[PASTE YOUR TOPIC OR LESSON CONTENT HERE]`;

function parseQuizCodePayload(raw: string): {
  week_label?: string;
  title?: string;
  xp_per_question?: number;
  questions: QuizQuestion[];
} {
  const cleaned = raw
    .trim()
    .replace(/^```(?:json|js|ts|javascript|typescript)?\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim();

  if (!cleaned) {
    throw new Error('Paste the JSON quiz code first.');
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    throw new Error(
      'Invalid JSON format. Make sure you copied the full code block starting with { or [.'
    );
  }

  const isObj =
    typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed);
  const obj = isObj ? (parsed as Record<string, unknown>) : null;
  const rawList = Array.isArray(parsed)
    ? parsed
    : obj && Array.isArray(obj.questions)
      ? obj.questions
      : null;

  if (!rawList || rawList.length === 0) {
    throw new Error('No questions found inside the pasted code.');
  }

  const validStats: CivicStatKey[] = [
    'kaalaman',
    'pagsusuri',
    'pakikiisa',
    'pagkilos'
  ];
  const letterMap: Record<string, number> = { A: 0, B: 1, C: 2, D: 3 };

  const questions: QuizQuestion[] = rawList.map((entry, idx) => {
    const item = (entry || {}) as Record<string, unknown>;
    const qText = String(item.question_text ?? item.question ?? '').trim();
    if (!qText) {
      throw new Error(`Item #${idx + 1} is missing "question_text".`);
    }

    const opts = Array.isArray(item.options)
      ? item.options.map((option) => String(option).trim()).filter(Boolean)
      : [];
    if (opts.length !== 4) {
      throw new Error(
        `Item #${idx + 1} ("${qText.slice(0, 28)}...") must have exactly 4 options.`
      );
    }

    let correctIdx = -1;
    if (typeof item.correct_index === 'number') {
      correctIdx = item.correct_index;
    } else if (typeof item.correct_index === 'string') {
      const upper = item.correct_index.trim().toUpperCase();
      correctIdx =
        upper in letterMap ? letterMap[upper] : Number(item.correct_index);
    } else if (typeof item.answer === 'string') {
      const upper = item.answer.trim().toUpperCase();
      if (upper in letterMap) correctIdx = letterMap[upper];
    }

    if (!Number.isInteger(correctIdx) || correctIdx < 0 || correctIdx > 3) {
      throw new Error(
        `Item #${idx + 1} must have "correct_index" set to 0, 1, 2, or 3.`
      );
    }

    const rawStat = String(item.stat_tag ?? 'kaalaman')
      .trim()
      .toLowerCase() as CivicStatKey;
    const statTag: CivicStatKey = validStats.includes(rawStat)
      ? rawStat
      : 'kaalaman';

    const explanation = String(
      item.explanation ?? 'Aligned with SHS Citizenship & Civic Engagement.'
    ).trim();

    return {
      id: `q-${Date.now()}-${idx}`,
      question_text: qText,
      options: opts,
      correct_index: correctIdx,
      stat_tag: statTag,
      explanation
    };
  });

  return {
    week_label:
      obj && typeof obj.week_label === 'string' && obj.week_label.trim()
        ? obj.week_label.trim()
        : undefined,
    title:
      obj && typeof obj.title === 'string' && obj.title.trim()
        ? obj.title.trim()
        : undefined,
    xp_per_question:
      obj &&
      typeof obj.xp_per_question === 'number' &&
      obj.xp_per_question > 0
        ? Math.floor(obj.xp_per_question)
        : undefined,
    questions
  };
}

function shuffleQuestionsForStudent(
  questions: QuizQuestion[],
  seedKey: string
): QuizQuestion[] {
  if (questions.length <= 1) return questions;

  // FNV-1a hash turns (studentId + quizRefId) into a unique seed per student & quiz
  let hash = 2166136261;
  for (let i = 0; i < seedKey.length; i++) {
    hash ^= seedKey.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  // Mulberry32 PRNG
  let state = hash >>> 0;
  const nextRand = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  const copy = [...questions];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(nextRand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function App() {
  const [student, setStudent] = useState<StudentProfile | null>(() =>
    getLocalStudent()
  );
  const [modules, setModules] = useState<CurriculumModule[]>(() =>
    getLocalModules()
  );
  const [reviewers, setReviewers] = useState<ReviewerTopic[]>(() =>
    getLocalReviewers()
  );
  const [quiz, setQuiz] = useState<WeeklyQuiz>(() => getLocalQuiz());
  const [savedQuizScores, setSavedQuizScores] = useState<
    Record<string, number>
  >(() => getSavedQuizScores());
  const [specialTasks, setSpecialTasks] = useState<SpecialTask[]>(() =>
    getLocalSpecialTasks()
  );
  const [mySpecialSubs, setMySpecialSubs] = useState<SpecialTaskSubmission[]>(
    () => getMySpecialTaskSubmissions()
  );
  const [leaderboard, setLeaderboard] = useState<StudentProfile[]>(() =>
    getCachedLeaderboard()
  );
  const [completedIds, setCompletedIds] = useState<string[]>(() =>
    getCompletedIds()
  );
  const [pendingCount, setPendingCount] = useState<number>(
    () => getPendingQueue().length
  );
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);
  const [syncMsg, setSyncMsg] = useState<string>('Ready');
  const [syncing, setSyncing] = useState<boolean>(false);

  const [showNationView, setShowNationView] = useState(false);
  const [nationState, setNationState] = useState<NationState | null>(null);
  const [impactModal, setImpactModal] = useState<ImpactSummary | null>(null);
  const [nationLeaderboard, setNationLeaderboard] = useState<NationLeaderboardRow[]>(
    getLocalNationLeaderboard()
  );
  const [leaderboardMode, setLeaderboardMode] = useState<'xp' | 'nation'>('xp');
  const [nationToast, setNationToast] = useState('');

  // Bonus / Penalty Pop-Up Queue
  const [popupQueue, setPopupQueue] = useState<XpAdjustment[]>([]);

  // Main Bottom Navigation
  const [tab, setTab] = useState<
    'home' | 'lessons' | 'quiz' | 'quests' | 'hub'
  >('home');
  const [showInboxModal, setShowInboxModal] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false);
  const [showTeacherTutorial, setShowTeacherTutorial] = useState(false);
  const [showChatRdnModal, setShowChatRdnModal] = useState(false);
  const [chatRdnClosing, setChatRdnClosing] = useState(false);
  const closeChatRdn = useCallback(() => {
    if (chatRdnClosing) return;
    setChatRdnClosing(true);
    window.setTimeout(() => {
      setShowChatRdnModal(false);
      setChatRdnClosing(false);
    }, 300);
  }, [chatRdnClosing]);
  const [questSubTab, setQuestSubTab] = useState<'main' | 'special'>('main');
  const [hubSubTab, setHubSubTab] = useState<'ranks' | 'teacher'>('ranks');

  // Student Registration & Multi-Device Login
  const [classroom, setClassroom] = useState<ClassroomInfo>(() => getLocalClassroom());
  const [authMode, setAuthMode] = useState<'register' | 'login' | 'teacher'>('register');
  const [classCodeInput, setClassCodeInput] = useState('');
  const [classLookupMsg, setClassLookupMsg] = useState('');
  const [newClassCode, setNewClassCode] = useState('');
  const [newTeacherName, setNewTeacherName] = useState('');
  const [newTeacherPin, setNewTeacherPin] = useState('');
  const [codeCopied, setCodeCopied] = useState(false);
  const [teacherOnlySession, setTeacherOnlySession] = useState(false);
  const [teacherAuthSubMode, setTeacherAuthSubMode] = useState<'login' | 'create'>('login');
  const [teacherLoginPin, setTeacherLoginPin] = useState('');
  const [instructionsCopied, setInstructionsCopied] = useState(false);
  const [showInvitePreview, setShowInvitePreview] = useState(false);

  const buildStudentInviteText = (classCode: string) => {
    const appUrl = typeof window !== 'undefined' ? window.location.origin : '';
    return [
      'CivicQuest by RDN — Class Join Instructions',
      '',
      `Class Code: ${classCode}`,
      ...(appUrl ? [`App Link: ${appUrl}`] : []),
      '',
      'How to join our class:',
      '1. Open the app link above.',
      '2. Tap "New Student".',
      `3. Enter Class Code: ${classCode} (tap "Check").`,
      '4. Enter the Student ID your teacher gave you (not your LRN) and create a 4-digit PIN.',
      '5. Enter your Full Name, Grade & Section, and choose your Group.',
      '6. Tap "Create Protected Account".'
    ].join('\n');
  };
  const [studentCodeInput, setStudentCodeInput] = useState('');
  const [pinCodeInput, setPinCodeInput] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [nameInput, setNameInput] = useState('');
  const [sectionInput, setSectionInput] = useState('');
  const [guildNames, setGuildNames] = useState<string[]>(() =>
    getLocalGuildNames()
  );
  const [guildInput, setGuildInput] = useState(() =>
    getLocalGuildNames()[0] || 'Group 1'
  );
  const [quizArchive, setQuizArchive] = useState<WeeklyQuiz[]>(() =>
    getLocalQuizArchive()
  );
  const [selectedQuizToPlay, setSelectedQuizToPlay] =
    useState<WeeklyQuiz | null>(null);
  const [announcementQueue, setAnnouncementQueue] = useState<
    TeacherAnnouncement[]
  >([]);
  const [teacherAnnouncements, setTeacherAnnouncements] = useState<
    TeacherAnnouncement[]
  >(() => getLocalAnnouncements());
  const [previewAnnouncement, setPreviewAnnouncement] =
    useState<TeacherAnnouncement | null>(null);

  // Lesson Reading View
  const [activeLesson, setActiveLesson] = useState<ReviewerTopic | null>(null);

  // Single-Attempt Quiz Gameplay
  const [qIndex, setQIndex] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [missedTopics, setMissedTopics] = useState<string[]>([]);
  // Right/wrong result per resolved question. Drives the Nation Quiz map.
  const [quizAnswers, setQuizAnswers] = useState<boolean[]>([]);
  const [quizReveal, setQuizReveal] = useState<NationRevealData | null>(null);
  const [quizFinished, setQuizFinished] = useState(false);
  const QUIZ_LOCK_KEY = 'cq_rdn_active_quiz_lock_v1';
  const MAX_TAB_SWITCHES = 2;
  const [showMissionBriefing, setShowMissionBriefing] = useState(
    () => sessionStorage.getItem('cq_mission_accepted') !== '1'
  );
  const [showIntroSplash, setShowIntroSplash] = useState(true);
  const [quizHistory, setQuizHistory] = useState<QuizHistoryItem[]>(
    () => getQuizHistory()
  );
  const [quizTimerSec, setQuizTimerSec] = useState<number>(
    () => getLocalQuizTimer()
  );
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizSecondsLeft, setQuizSecondsLeft] = useState<number>(
    () => getLocalQuizTimer()
  );
  const [tabSwitchStrikes, setTabSwitchStrikes] = useState(0);
  const [antiCheatNotice, setAntiCheatNotice] = useState('');
  const prevStudentIdRef = useRef<string | null>(null);
  const quizDeadlineRef = useRef<number>(0);

  // Quest & Special Task Submission
  const [activeModule, setActiveModule] = useState<CurriculumModule | null>(
    null
  );
  const [taskAnswer, setTaskAnswer] = useState('');
  const [taskImage, setTaskImage] = useState<string | null>(null);

  const [activeSpecialTask, setActiveSpecialTask] =
    useState<SpecialTask | null>(null);
  const [specialAnswer, setSpecialAnswer] = useState('');
  const [specialImage, setSpecialImage] = useState<string | null>(null);

  // Teacher Command Center State
  const [teacherUnlocked, setTeacherUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [teacherSection, setTeacherSection] = useState<
    | 'quests'
    | 'lessons'
    | 'quiz'
    | 'special'
    | 'bonus'
    | 'students'
    | 'guilds'
    | 'broadcast'
    | 'templates'
  >('quests');

  // Teacher Guild Rename State
  const [renamingGuild, setRenamingGuild] = useState<string | null>(null);
  const [renameGuildValue, setRenameGuildValue] = useState('');
  const [guildRenameBusy, setGuildRenameBusy] = useState(false);
  const [guildRenameStatus, setGuildRenameStatus] = useState('');

  // Teacher Pop-Up Announcement Composer State
  const [annTitle, setAnnTitle] = useState('');
  const [annMessage, setAnnMessage] = useState('');
  const [annCategory, setAnnCategory] =
    useState<AnnouncementCategory>('announcement');
  const [annActionTab, setAnnActionTab] = useState<
    'home' | 'lessons' | 'quiz' | 'quests' | 'hub' | ''
  >('');
  const [annActionLabel, setAnnActionLabel] = useState('');
  const [annBusy, setAnnBusy] = useState(false);

  // Teacher Quest Manager & Submission Review
  const [teacherQuestTab, setTeacherQuestTab] = useState<'manage' | 'review'>(
    'manage'
  );
  const [editingModule, setEditingModule] = useState<CurriculumModule | null>(
    null
  );
  const [allQuestSubs, setAllQuestSubs] = useState<QuestSubmission[]>([]);
  const [questBonusScores, setQuestBonusScores] = useState<
    Record<string, number>
  >({});
  const [questFeedbackNotes, setQuestFeedbackNotes] = useState<
    Record<string, string>
  >({});

  // Teacher Lesson Editor
  const [editingLesson, setEditingLesson] = useState<ReviewerTopic | null>(
    null
  );

  // Teacher Quiz Editor
  const [quizTitleEdit, setQuizTitleEdit] = useState(quiz.title);
  const [quizWeekEdit, setQuizWeekEdit] = useState(quiz.week_label);
  const [quizXpPerQEdit, setQuizXpPerQEdit] = useState<number>(
    quiz.xp_per_question || 10
  );
  const [newQText, setNewQText] = useState('');
  const [newOpts, setNewOpts] = useState(['', '', '', '']);
  const [newCorrect, setNewCorrect] = useState(0);
  const [newStat, setNewStat] = useState<CivicStatKey>('kaalaman');
  const [newExplain, setNewExplain] = useState('');
  const [quizCodeInput, setQuizCodeInput] = useState('');
  const [promptCopied, setPromptCopied] = useState(false);

  // Teacher Special Task Creator & Approval List
  const [stTitle, setStTitle] = useState('');
  const [stDesc, setStDesc] = useState('');
  const [stXp, setStXp] = useState(50);
  const [stAllowImg, setStAllowImg] = useState(true);
  const [allSpecialSubs, setAllSpecialSubs] = useState<SpecialTaskSubmission[]>(
    []
  );

  // Teacher Bonus, Penalties & Student PIN Reset Form
  const [targetStudentId, setTargetStudentId] = useState('');
  const [adjType, setAdjType] = useState<'bonus' | 'penalty'>('bonus');
  const [adjAmount, setAdjAmount] = useState(10);
  const [adjReason, setAdjReason] = useState('');
  const [resetPinValue, setResetPinValue] = useState('1234');

  useEffect(() => {
    if (student?.id && prevStudentIdRef.current !== student.id) {
      prevStudentIdRef.current = student.id;
      setShowIntroSplash(true);
    }
    if (!student?.id) {
      prevStudentIdRef.current = null;
    }
  }, [student?.id]);

  useEffect(() => {
    if (student?.id) {
      setNationState(getLocalNationState(student.id));
      setNationLeaderboard(getLocalNationLeaderboard());
    }
  }, [student?.id]);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      handleSync();
    };
    const handleOffline = () => setIsOnline(false);
    const handleVisible = () => {
      if (document.visibilityState === 'visible' && navigator.onLine) {
        handleSync();
      }
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    document.addEventListener('visibilitychange', handleVisible);
    handleSync();

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      document.removeEventListener('visibilitychange', handleVisible);
    };
  }, []);

  async function handleSync() {
    setSyncing(true);
    const res = await syncWithCloud();
    setSyncMsg(res.message);
    setQuizHistory(getQuizHistory());
    setQuizTimerSec(getLocalQuizTimer());

    const updatedStudent = getLocalStudent();
    if (updatedStudent) setStudent(updatedStudent);

    setModules(getLocalModules());
    setReviewers(getLocalReviewers());
    setSpecialTasks(getLocalSpecialTasks());
    setMySpecialSubs(getMySpecialTaskSubmissions());
    setCompletedIds(getCompletedIds());
    setSavedQuizScores(getSavedQuizScores());

    const latestQuiz = getLocalQuiz();
    setQuiz(latestQuiz);
    setQuizArchive(getLocalQuizArchive());
    setGuildNames(getLocalGuildNames());
    setQuizTitleEdit(latestQuiz.title);
    setQuizWeekEdit(latestQuiz.week_label);
    setQuizXpPerQEdit(latestQuiz.xp_per_question || 10);

    const leaders = getCachedLeaderboard();
    setLeaderboard(leaders);
    if (leaders.length > 0 && !targetStudentId) {
      setTargetStudentId(leaders[0].id);
    }

    setPendingCount(getPendingQueue().length);

    const activeStudentId = updatedStudent?.id || student?.id;
    if (activeStudentId) {
      setNationState(getLocalNationState(activeStudentId));
    }
    setNationLeaderboard(getLocalNationLeaderboard());

    setClassroom(getLocalClassroom());
    if (res.newAdjustments.length > 0) {
      setPopupQueue((prev) => [...prev, ...res.newAdjustments]);
    }
    if (res.newAnnouncements.length > 0) {
      setAnnouncementQueue((prev) => {
        const existingIds = new Set(prev.map((a) => a.id));
        const fresh = res.newAnnouncements.filter(
          (a) => !existingIds.has(a.id)
        );
        return fresh.length > 0 ? [...prev, ...fresh] : prev;
      });
    }
    if (res.newlyApprovedTasks.length > 0) {
      const taskPopups: XpAdjustment[] = res.newlyApprovedTasks.map((t) => ({
        id: `approved-${t.id}`,
        student_id: t.student_id,
        student_name: t.student_name,
        xp_delta: t.xp_reward,
        reason: `completing Special Task: "${t.response_text.slice(0, 45)}..." (Approved by Teacher)`,
        is_seen: true
      }));
      setPopupQueue((prev) => [...prev, ...taskPopups]);
    }

    setSyncing(false);
  }

  function rewardStudent(
    xpGain: number,
    stat: CivicStatKey,
    activityType: 'quiz' | 'task' | 'lesson',
    referenceId: string,
    score = 0,
    responseText?: string,
    imageData?: string | null,
    totalQuestions?: number,
    activityTitle?: string
  ) {
    if (!student) return;
    const updated: StudentProfile = {
      ...student,
      xp: Math.max(0, Math.floor(student.xp + xpGain)),
      [stat]: Math.min(100, student[stat] + Math.ceil(xpGain / 25))
    };
    saveLocalStudent(updated);
    setStudent(updated);

    enqueueAction({
      // A lesson keeps one fixed ID, so a repeat can't be saved as a second record.
      client_sync_id:
        activityType === 'lesson'
          ? `${student.id}-${referenceId}`
          : `${student.id}-${referenceId}-${Date.now()}`,
      student_id: student.id,
      activity_type: activityType,
      reference_id: referenceId,
      score,
      xp_earned: xpGain,
      stat_focus: stat,
      total_questions: totalQuestions,
      activity_title: activityTitle,
      response_text: responseText,
      image_data: imageData || null,
      created_at: new Date().toISOString()
    });
    setPendingCount(getPendingQueue().length);
    if (navigator.onLine) handleSync();
  }

  function completeLesson(lesson: ReviewerTopic) {
    const refId = getLessonRefId(lesson.id);
    if (!student || getCompletedIds().includes(refId)) return;
    markCompletedId(refId);
    setCompletedIds(getCompletedIds());
    rewardStudent(
      LESSON_XP,
      'kaalaman',
      'lesson',
      refId,
      0,
      undefined,
      undefined,
      undefined,
      lesson.title
    );
  }

  async function handlePhotoPick(
    e: React.ChangeEvent<HTMLInputElement>,
    setter: (val: string | null) => void
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageToDataUrl(file);
      setter(compressed);
    } catch {
      alert('Could not process image. Please try another photo.');
    }
  }

  const activePlayQuiz = selectedQuizToPlay || quiz;
  const currentQuizRefId = getQuizRefId(activePlayQuiz);
  const shuffledQuizQuestions = useMemo(
    () =>
      shuffleQuestionsForStudent(
        activePlayQuiz.questions,
        `${student?.id || 'guest'}:${currentQuizRefId}`
      ),
    [activePlayQuiz.questions, student?.id, currentQuizRefId]
  );
  const xpPerItem = activePlayQuiz.xp_per_question || 10;
  const isQuizCompleted = completedIds.includes(currentQuizRefId);
  const unattemptedPreviousQuizzes = useMemo(() => {
    const activeRefId = getQuizRefId(quiz);
    return quizArchive.filter((q) => {
      const refId = getQuizRefId(q);
      return (
        refId !== activeRefId &&
        q.questions.length > 0 &&
        !completedIds.includes(refId)
      );
    });
  }, [quizArchive, quiz, completedIds]);
  const quizLockActive =
    Boolean(student) &&
    quizStarted &&
    !quizFinished &&
    !isQuizCompleted &&
    shuffledQuizQuestions.length > 0;

  useEffect(() => {
    if (!student?.id || isQuizCompleted || quizFinished) return;
    try {
      const raw = localStorage.getItem(QUIZ_LOCK_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw) as {
        studentId: string;
        quizRefId: string;
        qIndex: number;
        quizScore: number;
        deadline: number;
        strikes: number;
        missedTopics?: string[];
        answers?: boolean[];
        selectedOpt?: number | null;
      };
      if (saved.studentId !== student.id) return;
      const matchedArchived = quizArchive.find(
        (q) => getQuizRefId(q) === saved.quizRefId
      );
      if (saved.quizRefId === currentQuizRefId || matchedArchived) {
        if (matchedArchived && getQuizRefId(quiz) !== saved.quizRefId) {
          setSelectedQuizToPlay(matchedArchived);
        }
        setTab('quiz');
        setQuizStarted(true);
        setQIndex(saved.qIndex);
        setQuizScore(saved.quizScore);
        // Locks saved before the Nation Quiz have no answers; rebuild them from the score.
        setQuizAnswers(
          Array.isArray(saved.answers)
            ? saved.answers
            : Array.from({ length: saved.qIndex }, (_, i) => i < saved.quizScore)
        );
        // An already-answered question stays answered after a refresh.
        const savedPick =
          typeof saved.selectedOpt === 'number' ? saved.selectedOpt : null;
        setSelectedOpt(savedPick);
        setMissedTopics(Array.isArray(saved.missedTopics) ? saved.missedTopics : []);
        setTabSwitchStrikes(saved.strikes || 0);
        quizDeadlineRef.current = saved.deadline;
        const rem = Math.max(
          0,
          Math.ceil((saved.deadline - Date.now()) / 1000)
        );
        setQuizSecondsLeft(rem);
      }
    } catch {
      // Ignore corrupt quiz locks.
    }
  }, [student?.id, currentQuizRefId, isQuizCompleted, quizFinished, quizArchive, quiz]);

  const persistQuizLock = useCallback(
    (
      nextIndex: number,
      nextScore: number,
      nextDeadline: number,
      nextStrikes: number,
      nextMissedTopics: string[],
      nextAnswers: boolean[],
      nextSelectedOpt: number | null
    ) => {
      if (!student?.id) return;
      localStorage.setItem(
        QUIZ_LOCK_KEY,
        JSON.stringify({
          studentId: student.id,
          quizRefId: currentQuizRefId,
          qIndex: nextIndex,
          quizScore: nextScore,
          deadline: nextDeadline,
          strikes: nextStrikes,
          missedTopics: nextMissedTopics,
          answers: nextAnswers,
          selectedOpt: nextSelectedOpt
        })
      );
    },
    [student?.id, currentQuizRefId]
  );

  const finalizeQuiz = useCallback(
    (
      finalScore: number,
      finalMissedTopics?: string[],
      revealNotice?: string
    ) => {
      if (!student) return;
      localStorage.removeItem(QUIZ_LOCK_KEY);
      const total = shuffledQuizQuestions.length;
      const earned = finalScore * xpPerItem;
      const recordedMissed = (finalMissedTopics ?? missedTopics).slice(0, 12);

      markCompletedId(currentQuizRefId);
      setCompletedIds(getCompletedIds());
      saveQuizScore(currentQuizRefId, finalScore);
      setSavedQuizScores(getSavedQuizScores());

      const updatedHistory = recordLocalQuizHistory({
        reference_id: currentQuizRefId,
        title: activePlayQuiz.title,
        score: finalScore,
        total_questions: total,
        xp_earned: earned,
        created_at: new Date().toISOString(),
        missed_topics: recordedMissed
      });
      setQuizHistory(updatedHistory);

      rewardStudent(
        earned,
        'kaalaman',
        'quiz',
        currentQuizRefId,
        finalScore,
        undefined,
        undefined,
        total,
        activePlayQuiz.title
      );

      void recordQuizNationBoost(
        student.id,
        finalScore,
        total,
        currentQuizRefId,
        activePlayQuiz.title
      ).then((updatedNation) => {
        setNationState(updatedNation);
      });

      // The boost is saved locally before its cloud push, so the impact is ready
      // now, even offline. The Nation Impact Report opens after the reveal.
      setQuizReveal({
        title: activePlayQuiz.title,
        score: finalScore,
        total,
        xpEarned: earned,
        impact: getLocalNationState(student.id).last_impact_summary,
        notice: revealNotice
      });

      setQuizStarted(false);
      setQuizFinished(true);
    },
    [
      student,
      shuffledQuizQuestions.length,
      xpPerItem,
      currentQuizRefId,
      activePlayQuiz.title,
      missedTopics,
      modules
    ]
  );

  const advanceQuestion = useCallback(
    (
      currentScoreVal: number,
      nextMissed?: string[],
      nextAnswers?: boolean[],
      nextStrikes?: number
    ) => {
      const safeIdx = Math.min(qIndex, shuffledQuizQuestions.length - 1);
      if (safeIdx + 1 < shuffledQuizQuestions.length) {
        const nextIdx = safeIdx + 1;
        const nextDeadline = Date.now() + quizTimerSec * 1000;
        setQIndex(nextIdx);
        setSelectedOpt(null);
        quizDeadlineRef.current = nextDeadline;
        setQuizSecondsLeft(quizTimerSec);
        persistQuizLock(
          nextIdx,
          currentScoreVal,
          nextDeadline,
          // Saved with the new strike, or a sync would reset the count.
          nextStrikes ?? tabSwitchStrikes,
          nextMissed ?? missedTopics,
          nextAnswers ?? quizAnswers,
          null
        );
      } else {
        finalizeQuiz(currentScoreVal, nextMissed ?? missedTopics);
      }
    },
    [
      qIndex,
      shuffledQuizQuestions.length,
      quizTimerSec,
      tabSwitchStrikes,
      persistQuizLock,
      finalizeQuiz,
      missedTopics,
      quizAnswers
    ]
  );

  const latestQuizRef = useRef({
    qIndex,
    quizScore,
    missedTopics,
    quizAnswers,
    selectedOpt,
    tabSwitchStrikes,
    advanceQuestion,
    finalizeQuiz
  });
  latestQuizRef.current = {
    qIndex,
    quizScore,
    missedTopics,
    quizAnswers,
    selectedOpt,
    tabSwitchStrikes,
    advanceQuestion,
    finalizeQuiz
  };

  useEffect(() => {
    if (!quizLockActive) return;

    const interval = window.setInterval(() => {
      if (latestQuizRef.current.selectedOpt !== null) return;
      const rem = Math.max(
        0,
        Math.ceil((quizDeadlineRef.current - Date.now()) / 1000)
      );
      setQuizSecondsLeft(rem);
      if (rem <= 0) {
        const safeIdx = Math.min(
          latestQuizRef.current.qIndex,
          shuffledQuizQuestions.length - 1
        );
        const q = shuffledQuizQuestions[safeIdx];
        if (q) {
          const label = `${q.stat_tag}: ${q.question_text.slice(0, 60)}`;
          const nextMissed = latestQuizRef.current.missedTopics.includes(label)
            ? latestQuizRef.current.missedTopics
            : [...latestQuizRef.current.missedTopics, label];
          setMissedTopics(nextMissed);
          const nextAnswers = [
            ...latestQuizRef.current.quizAnswers.slice(0, safeIdx),
            false
          ];
          setQuizAnswers(nextAnswers);
          persistQuizLock(
            safeIdx,
            latestQuizRef.current.quizScore,
            quizDeadlineRef.current,
            latestQuizRef.current.tabSwitchStrikes,
            nextMissed,
            nextAnswers,
            -1
          );
        }
        setSelectedOpt(-1);
      }
    }, 300);

    return () => window.clearInterval(interval);
  }, [quizLockActive, shuffledQuizQuestions, persistQuizLock]);

  useEffect(() => {
    if (!quizLockActive) return;

    const handleVisibility = () => {
      if (document.visibilityState !== 'hidden') return;
      const safeIdx = Math.min(
        latestQuizRef.current.qIndex,
        shuffledQuizQuestions.length - 1
      );
      const q = shuffledQuizQuestions[safeIdx];
      let nextMissed = latestQuizRef.current.missedTopics;
      let nextAnswers = latestQuizRef.current.quizAnswers;
      if (q && latestQuizRef.current.selectedOpt === null) {
        const label = `${q.stat_tag}: ${q.question_text.slice(0, 60)}`;
        if (!nextMissed.includes(label)) {
          nextMissed = [...nextMissed, label];
          setMissedTopics(nextMissed);
        }
        nextAnswers = [...nextAnswers.slice(0, safeIdx), false];
        setQuizAnswers(nextAnswers);
      }

      const nextStrikes =
        latestQuizRef.current.tabSwitchStrikes + 1;
      setTabSwitchStrikes(nextStrikes);

      if (nextStrikes >= MAX_TAB_SWITCHES) {
        const limitNotice = `Tab switch limit reached (${nextStrikes}/${MAX_TAB_SWITCHES}). Quiz auto-submitted.`;
        setAntiCheatNotice(limitNotice);
        latestQuizRef.current.finalizeQuiz(
          latestQuizRef.current.quizScore,
          nextMissed,
          limitNotice
        );
      } else {
        setAntiCheatNotice(
          `Warning ${nextStrikes}/${MAX_TAB_SWITCHES}: Leaving the quiz app/tab skipped your current question. One more switch auto-submits the quiz.`
        );
        latestQuizRef.current.advanceQuestion(
          latestQuizRef.current.quizScore,
          nextMissed,
          nextAnswers,
          nextStrikes
        );
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () =>
      document.removeEventListener('visibilitychange', handleVisibility);
  }, [quizLockActive, shuffledQuizQuestions]);

  const goToTab = (nextTab: typeof tab) => {
    if (quizLockActive && nextTab !== 'quiz') {
      setAntiCheatNotice(
        'Tabs are locked while your quiz is in progress! Finish the quiz to unlock Lessons and other tabs.'
      );
      return;
    }
    setTab(nextTab);
    if (navigator.onLine) handleSync();
  };

  const ensureTeacherAppAccount = async (cls: ClassroomInfo, pin: string) => {
    const code = cls.class_code.trim().toLowerCase();
    const cleanPin = pin.trim();
    const guild = cls.guild_names?.[0] || 'Group 1';
    const teacherName = (cls.teacher_name || cls.class_code).trim();

    let acct = await authenticateStudentAccount({
      mode: 'login',
      classroomId: cls.id,
      studentCode: code,
      pinCode: cleanPin
    });

    if (!acct.ok || !acct.student) {
      acct = await authenticateStudentAccount({
        mode: 'register',
        classroomId: cls.id,
        studentCode: code,
        pinCode: cleanPin,
        fullName: teacherName,
        section: 'Teacher',
        guild
      });
    }

    if (acct.ok && acct.student) {
      setStudent(acct.student);
      setCompletedIds(getCompletedIds());
      setSavedQuizScores(getSavedQuizScores());
      setTeacherOnlySession(false);
      setTeacherUnlocked(true);
      setHubSubTab('teacher');
      setTab('home');
      if (localStorage.getItem(`${TUTORIAL_STORAGE_PREFIX}${acct.student.id}`) !== '1') {
        setShowTutorial(true);
      }
      return acct.student;
    }

    return null;
  };

  // Register / Log In Screen (Students & Direct Teacher Log In)
  if (!student && !teacherOnlySession) {
    return (
      <div className="app-shell">
        {showIntroSplash && (
          <CivicQuestSplash
            onComplete={() => setShowIntroSplash(false)}
          />
        )}
        {showMissionBriefing && (
          <LoginMissionModal
            onAccept={() => {
              sessionStorage.setItem('cq_mission_accepted', '1');
              setShowMissionBriefing(false);
            }}
          />
        )}
        <div className="card" style={{ marginTop: 20 }}>
          <div className="row-between">
            <span className="badge" style={{ color: '#f59e0b' }}>
              GAMIFYING LEARNING AND ENGAGEMENT
            </span>
            <span className="badge">Multi-Device Sync</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '12px 0 6px' }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 14,
                background: 'rgba(255, 255, 255, 0.95)',
                border: '1.5px solid rgba(251, 191, 36, 0.55)',
                padding: 5,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}
            >
              <img
                src="/civicquest-emblem.png"
                alt="CivicQuest by RDN"
                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              />
            </div>
            <h1 style={{ margin: 0, fontSize: 24 }}>
              CivicQuest <span style={{ color: '#f59e0b' }}>by RDN</span>
            </h1>
          </div>
          <p style={{ color: 'var(--muted)', fontSize: 13, marginTop: 0 }}>
            Log in with your Student ID and 4-digit PIN to save and
            restore your XP across any device.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6, marginBottom: 12 }}>
            <button
              type="button"
              className={`btn ${
                authMode === 'register' ? 'btn-primary' : 'btn-ghost'
              }`}
              style={{ fontSize: 11.5, padding: '8px 6px' }}
              onClick={() => setAuthMode('register')}
            >
              New Student
            </button>
            <button
              type="button"
              className={`btn ${
                authMode === 'login' ? 'btn-primary' : 'btn-ghost'
              }`}
              style={{ fontSize: 11.5, padding: '8px 6px' }}
              onClick={() => setAuthMode('login')}
            >
              Log In
            </button>
            <button
              type="button"
              className={`btn ${
                authMode === 'teacher' ? 'btn-primary' : 'btn-ghost'
              }`}
              style={{ fontSize: 11.5, padding: '8px 6px' }}
              onClick={() => setAuthMode('teacher')}
            >
              Teacher Class
            </button>
          </div>

          {authMode === 'teacher' ? (
            <div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginBottom: 12 }}>
                <button
                  type="button"
                  className={`btn ${teacherAuthSubMode === 'login' ? 'btn-accent' : 'btn-ghost'}`}
                  style={{ fontSize: 11.5, padding: '7px 8px' }}
                  onClick={() => setTeacherAuthSubMode('login')}
                >
                  Teacher Log In
                </button>
                <button
                  type="button"
                  className={`btn ${teacherAuthSubMode === 'create' ? 'btn-accent' : 'btn-ghost'}`}
                  style={{ fontSize: 11.5, padding: '7px 8px' }}
                  onClick={() => setTeacherAuthSubMode('create')}
                >
                  Create New Class
                </button>
              </div>

              {teacherAuthSubMode === 'login' ? (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    setAuthLoading(true);
                    const targetCode = classCodeInput.trim().toUpperCase();
                    const res = await loginTeacherClassroom(targetCode, teacherLoginPin);
                    if (!res.ok || !res.classroom) {
                      setAuthLoading(false);
                      alert(res.error || 'Incorrect Class Code or Teacher PIN.');
                      return;
                    }
                    setAnnouncementQueue([]);
                    setTeacherAnnouncements([]);
                    setPreviewAnnouncement(null);
                    setClassroom(res.classroom);
                    setClassCodeInput('');
                    if (res.classroom.guild_names?.length) {
                      setGuildNames(res.classroom.guild_names);
                    }
                    const teacherAcct = await ensureTeacherAppAccount(
                      res.classroom,
                      teacherLoginPin
                    );
                    if (!teacherAcct) {
                      setTeacherUnlocked(true);
                      setTeacherOnlySession(true);
                      setTab('hub');
                      setHubSubTab('teacher');
                    }
                    setShowIntroSplash(false);
                    setShowMissionBriefing(false);
                    setTeacherLoginPin('');
                    await handleSync();
                    const [qSubs, sSubs] = await Promise.all([
                      teacherFetchAllQuestSubs(),
                      teacherFetchAllSpecialTaskSubs()
                    ]);
                    setAllQuestSubs(qSubs);
                    setAllSpecialSubs(sSubs);
                    setAuthLoading(false);
                  }}
                >
                  <p style={{ fontSize: 12, color: 'var(--muted)', marginTop: 0 }}>
                    Go straight into your Teacher Command Center without creating a student profile.
                  </p>
                  <label style={{ fontSize: 12, fontWeight: 700 }}>
                    Class Code
                  </label>
                  <input
                    className="input"
                    style={{ textTransform: 'uppercase' }}
                    placeholder="e.g., SANTOS-SCI8"
                    value={classCodeInput}
                    onChange={(e) => setClassCodeInput(e.target.value.toUpperCase())}
                    required
                  />
                  <label style={{ fontSize: 12, fontWeight: 700 }}>
                    Teacher Hub PIN
                  </label>
                  <input
                    className="input"
                    type="password"
                    inputMode="numeric"
                    maxLength={8}
                    placeholder="Enter your Teacher PIN"
                    value={teacherLoginPin}
                    onChange={(e) => setTeacherLoginPin(e.target.value)}
                    required
                  />
                  <button className="btn btn-accent" type="submit" disabled={authLoading}>
                    <Unlock size={16} />{' '}
                    {authLoading ? 'Signing In...' : 'Enter Teacher Command Center'}
                  </button>
                </form>
              ) : (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    setAuthLoading(true);
                    const normalizedCode = newClassCode.trim().toUpperCase();
                    const res = await registerNewClassroom({
                      classCode: normalizedCode,
                      className: normalizedCode,
                      subject: 'General',
                      teacherName: newTeacherName,
                      teacherPin: newTeacherPin
                    });
                    if (!res.ok || !res.classroom) {
                      setAuthLoading(false);
                      alert(res.error || 'Could not create classroom.');
                      return;
                    }
                    setAnnouncementQueue([]);
                    setTeacherAnnouncements([]);
                    setPreviewAnnouncement(null);
                    setClassroom(res.classroom);
                    setClassCodeInput('');
                    setGuildNames(res.classroom.guild_names || guildNames);
                    const teacherAcct = await ensureTeacherAppAccount(
                      res.classroom,
                      newTeacherPin
                    );
                    if (!teacherAcct) {
                      setTeacherUnlocked(true);
                      setTeacherOnlySession(true);
                      setTab('hub');
                      setHubSubTab('teacher');
                    }
                    setShowIntroSplash(false);
                    setShowMissionBriefing(false);
                    setShowInvitePreview(true);
                    setNewClassCode('');
                    setNewTeacherName('');
                    setNewTeacherPin('');
                    await handleSync();
                    setAuthLoading(false);
                    alert(
                      teacherAcct
                        ? `Classroom "${res.classroom.class_code}" created!\nYour personal account (${teacherAcct.full_name} • ID: ${res.classroom.class_code.toLowerCase()}) is ready, and your Teacher Command Center is unlocked inside Hub.`
                        : `Classroom "${res.classroom.class_code}" created!\nYou're now logged in to your Teacher Command Center.\nUse "Copy Student Instructions" at the top to share with your students.`
                    );
                  }}
                >
                  <p style={{ fontSize: 12, color: 'var(--muted)', marginTop: 0 }}>
                    Create a separate classroom with its own students, lessons, quizzes, leaderboard, and 20 ready-made Araling Panlipunan 9 and 10 lessons with quizzes.
                  </p>
                  <div className="price-notice">
                    <strong>Free for 7 days, then ₱199 per term</strong>
                    One payment per class code through GCash or Maya, with no
                    auto-debit. You don&apos;t need to pay to create your class.
                  </div>
                  <label style={{ fontSize: 12, fontWeight: 700 }}>
                    Unique Class Code (Share with students)
                  </label>
                  <p style={{ fontSize: 11, color: 'var(--muted)', margin: '2px 0 6px' }}>
                    Create one class code for all your classes for your subject.
                  </p>
                  <input
                    className="input"
                    placeholder="e.g., SANTOS-SCI8"
                    value={newClassCode}
                    onChange={(e) => setNewClassCode(e.target.value.toUpperCase())}
                    required
                  />
                  <label style={{ fontSize: 12, fontWeight: 700 }}>
                    Teacher Name
                  </label>
                  <input
                    className="input"
                    placeholder="e.g., Ma'am Santos"
                    value={newTeacherName}
                    onChange={(e) => setNewTeacherName(e.target.value)}
                    required
                  />
                  <label style={{ fontSize: 12, fontWeight: 700 }}>
                    Teacher Hub PIN (min. 4 digits)
                  </label>
                  <input
                    className="input"
                    type="password"
                    inputMode="numeric"
                    maxLength={8}
                    placeholder="Create your private PIN"
                    value={newTeacherPin}
                    onChange={(e) => setNewTeacherPin(e.target.value)}
                    required
                  />
                  <PrivacyNotice audience="teacher" />
                  <button className="btn btn-accent" type="submit" disabled={authLoading}>
                    <PlusCircle size={16} />{' '}
                    {authLoading ? 'Creating Class...' : 'Create Separate Classroom'}
                  </button>
                </form>
              )}
            </div>
          ) : (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!classCodeInput.trim()) {
                setClassLookupMsg('Enter the Class Code your teacher gave you.');
                return;
              }
              if (authMode === 'register' && !sectionInput.trim()) {
                alert('Enter your Grade & Section.');
                return;
              }
              setAuthLoading(true);
              const lookup = await lookupClassroomByCode(classCodeInput);
              if (!lookup.ok || !lookup.classroom) {
                setAuthLoading(false);
                alert(lookup.error || 'Class Code not found.');
                return;
              }
              saveLocalClassroom(lookup.classroom);
              setClassroom(lookup.classroom);
              if (lookup.classroom.guild_names?.length) {
                setGuildNames(lookup.classroom.guild_names);
              }

              const res = await authenticateStudentAccount({
                mode: authMode,
                classroomId: lookup.classroom.id,
                studentCode: studentCodeInput,
                pinCode: pinCodeInput,
                fullName: nameInput,
                section: sectionInput.trim(),
                guild: guildInput
              });
              setAuthLoading(false);
              if (!res.ok || !res.student) {
                alert(res.error || 'Authentication failed.');
                return;
              }
              // Leave nothing behind for the next person on a shared device.
              setClassCodeInput('');
              setClassLookupMsg('');
              setStudentCodeInput('');
              setPinCodeInput('');
              setNameInput('');
              setSectionInput('');
              setStudent(res.student);
              setCompletedIds(getCompletedIds());
              setSavedQuizScores(getSavedQuizScores());
              setTab('home');
              if (authMode === 'register' && localStorage.getItem(`${TUTORIAL_STORAGE_PREFIX}${res.student.id}`) !== '1') {
                setShowTutorial(true);
              }
              await handleSync();
            }}
          >
            <label style={{ fontSize: 12, fontWeight: 700 }}>
              Class Code (From Your Teacher)
            </label>
            <div style={{ display: 'flex', gap: 6, marginBottom: 4 }}>
              <input
                className="input"
                style={{ marginBottom: 0, flex: 1, textTransform: 'uppercase' }}
                placeholder="e.g., SANTOS-SCI8"
                value={classCodeInput}
                onChange={(e) => {
                  setClassCodeInput(e.target.value.toUpperCase());
                  setClassLookupMsg('');
                }}
                required
              />
              <button
                type="button"
                className="btn btn-ghost"
                style={{ width: 'auto', padding: '0 12px', fontSize: 12 }}
                onClick={async () => {
                  const res = await lookupClassroomByCode(classCodeInput);
                  if (!res.ok || !res.classroom) {
                    setClassLookupMsg(res.error || 'Class Code not found.');
                    return;
                  }
                  saveLocalClassroom(res.classroom);
                  setClassroom(res.classroom);
                  if (res.classroom.guild_names?.length) {
                    setGuildNames(res.classroom.guild_names);
                    setGuildInput(res.classroom.guild_names[0]);
                  }
                  setClassLookupMsg(`✓ Joined: ${res.classroom.class_name} (${res.classroom.subject})`);
                }}
              >
                Check
              </button>
            </div>
            {classLookupMsg && (
              <div style={{ fontSize: 11, color: classLookupMsg.startsWith('✓') ? '#34d399' : '#f87171', marginBottom: 8 }}>
                {classLookupMsg}
              </div>
            )}

            <label style={{ fontSize: 12, fontWeight: 700 }}>
              {authMode === 'register'
                ? 'Student ID (Made-Up, Not Your LRN)'
                : 'Student ID'}
            </label>
            <input
              className="input"
              placeholder="e.g., SCI8-01"
              value={studentCodeInput}
              onChange={(e) => setStudentCodeInput(e.target.value)}
              required
            />
            <p className="field-hint">
              {authMode === 'register'
                ? 'Use the ID your teacher gave you. You will need it to log in.'
                : 'Use the same ID you signed up with, even if it was your LRN.'}
            </p>

            <label style={{ fontSize: 12, fontWeight: 700 }}>
              Secret 4-Digit PIN (Protects Your Account)
            </label>
            <input
              className="input"
              type="password"
              inputMode="numeric"
              maxLength={6}
              placeholder="4-digit PIN (e.g., 2580)"
              value={pinCodeInput}
              onChange={(e) => setPinCodeInput(e.target.value)}
              required
            />

            {authMode === 'register' && (
              <>
                <label style={{ fontSize: 12, fontWeight: 700 }}>
                  Full Name (Last Name, First Name)
                </label>
                <input
                  className="input"
                  placeholder="e.g., Dela Cruz, Juan"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  required
                />
                <label style={{ fontSize: 12, fontWeight: 700 }}>
                  Grade & Section
                </label>
                <input
                  className="input"
                  placeholder="e.g., 9-Rizal"
                  value={sectionInput}
                  onChange={(e) => setSectionInput(e.target.value)}
                  required
                />
                <label style={{ fontSize: 12, fontWeight: 700 }}>
                  Barangay Guild / Squad Name
                </label>
                <select
                  className="select"
                  value={guildInput}
                  onChange={(e) => setGuildInput(e.target.value)}
                >
                  {guildNames.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </>
            )}

            <PrivacyNotice audience={authMode === 'register' ? 'student' : 'login'} />

            <button
              className="btn btn-accent"
              type="submit"
              disabled={authLoading}
            >
              <Shield size={16} />{' '}
              {authLoading
                ? 'Verifying...'
                : authMode === 'register'
                ? 'Create Protected Account'
                : 'Load My Saved Progress'}
            </button>
          </form>
          )}
        </div>
      </div>
    );
  }

  const { level, currentLevelXp, nextLevelXp, progress, isMaxLevel } =
    getLevelProgress(student ? student.xp : 0);
  const rank = getCivicRank(level);
  const unlockedModules = modules.filter((m) => m.is_unlocked);
  const unlockedLessons = reviewers.filter((r) => r.is_unlocked);
  const nextQuest =
    unlockedModules.find((m) => !completedIds.includes(m.id)) ||
    unlockedModules[unlockedModules.length - 1];
  const currentPopup = popupQueue[0] || null;
  const recordedQuizScore =
    savedQuizScores[currentQuizRefId] !== undefined
      ? savedQuizScores[currentQuizRefId]
      : quizFinished
      ? quizScore
      : null;

  const pendingQuestReviewsCount = allQuestSubs.filter(
    (q) => q.review_status !== 'reviewed'
  ).length;

  return (
    <div className="app-shell">
      {showIntroSplash && (
        <CivicQuestSplash onComplete={() => setShowIntroSplash(false)} />
      )}
      {/* 7-DAY TRIAL / ₱199 TERM LOCK SCREEN */}
      {computeClassroomAccess(classroom).is_locked && (
        <ClassroomLockModal
          classroom={classroom}
          isTeacher={teacherUnlocked}
          onClassroomUpdated={(updated) => setClassroom(updated)}
          onSwitchAccount={() => {
            logoutLocalStudent();
            setAnnouncementQueue([]);
            setTeacherAnnouncements([]);
            setPreviewAnnouncement(null);
            setPinCodeInput('');
            setStudent(null);
            setTeacherUnlocked(false);
            setTeacherOnlySession(false);
            setClassroom(getLocalClassroom());
          }}
        />
      )}

      {/* TEACHER POP-UP ANNOUNCEMENT MODAL (OR TEACHER PREVIEW) */}
      {(previewAnnouncement ||
        (!quizLockActive &&
          !quizReveal &&
          announcementQueue.length > 0 &&
          (!announcementQueue[0].classroom_id ||
            announcementQueue[0].classroom_id.trim().toLowerCase() ===
              classroom.id.trim().toLowerCase()))) && (
        <TeacherAnnouncementModal
          announcement={previewAnnouncement || announcementQueue[0]}
          teacherName={classroom.teacher_name}
          isPreview={Boolean(previewAnnouncement)}
          onDismiss={() => {
            if (previewAnnouncement) {
              setPreviewAnnouncement(null);
              return;
            }
            const current = announcementQueue[0];
            if (current) {
              markAnnouncementSeen(current.id);
              setAnnouncementQueue((prev) => prev.slice(1));
            }
          }}
          onNavigate={(nextTab) => goToTab(nextTab)}
        />
      )}

      {/* BONUS / PENALTY POP-UP NOTIFICATION MODAL */}
      {currentPopup && (
        <div className="modal-backdrop">
          <div
            className="modal-card"
            style={{
              borderColor:
                currentPopup.xp_delta >= 0 ? 'var(--success)' : 'var(--danger)'
            }}
          >
            <div style={{ fontSize: 38, marginBottom: 6 }}>
              {currentPopup.xp_delta >= 0 ? '🎉' : '⚠️'}
            </div>
            <div
              style={{
                fontSize: 12,
                fontWeight: 800,
                color: currentPopup.xp_delta >= 0 ? '#34d399' : '#f87171',
                textTransform: 'uppercase'
              }}
            >
              {currentPopup.xp_delta >= 0
                ? 'Teacher Bonus XP Awarded'
                : 'Teacher XP Penalty Notice'}
            </div>
            <h2 style={{ margin: '8px 0', fontSize: 22 }}>
              {currentPopup.xp_delta >= 0
                ? `You received +${currentPopup.xp_delta} XP`
                : `You were penalized ${currentPopup.xp_delta} XP`}
            </h2>
            <p
              style={{
                fontSize: 14,
                color: 'var(--text)',
                background: 'var(--card-alt)',
                padding: 12,
                borderRadius: 12
              }}
            >
              {currentPopup.reason}
            </p>
            <button
              className="btn btn-accent"
              onClick={async () => {
                if (!currentPopup.id.startsWith('approved-')) {
                  await acknowledgeAdjustments([currentPopup.id]);
                }
                setPopupQueue((prev) => prev.slice(1));
              }}
            >
              Acknowledge & Continue
            </button>
          </div>
        </div>
      )}

      {/* DEDICATED BRAND HEADER */}
      <header className="brand-header dashboard-entrance dashboard-entrance-1">
        <div className="brand-lockup">
          <span className="brand-emblem" aria-hidden="true">
            <img
              src="/civicquest-emblem.png"
              alt="CivicQuest by RDN"
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
            />
          </span>
          <span className="brand-wordmark">CIVICQUEST <span>BY RDN</span></span>
        </div>
      <div className="brand-actions">
        <button
          onClick={handleSync}
          className={`badge brand-status ${
            isOnline ? 'badge-online' : 'badge-offline'
          }`}
          style={{ cursor: 'pointer' }}
          aria-label={isOnline ? 'Online. Sync now' : `Offline. ${pendingCount} pending`}
        >
          <span className={`live-dot ${isOnline ? 'live-dot-online' : 'live-dot-offline'}`} />
          <RefreshCw
            size={10}
            style={{ animation: syncing ? 'spin 1s linear infinite' : 'none' }}
          />
          {isOnline
            ? pendingCount > 0
              ? `Sync (${pendingCount})`
              : 'Online'
            : `Offline (${pendingCount})`}
        </button>
        {student && (
        <button
          type="button"
          className="logout-icon-btn"
          data-tour="inbox-btn"
          title="Mamamayan Inbox"
          aria-label="Mamamayan Inbox"
          style={{ position: 'relative', color: '#38bdf8' }}
          onClick={() => setShowInboxModal(true)}
        >
          <Mail size={13} />
          {getUnreadMessageCount(nationState) > 0 && (
            <span
              style={{
                position: 'absolute',
                top: -5,
                right: -5,
                minWidth: 15,
                height: 15,
                padding: '0 4px',
                borderRadius: 999,
                background: '#ef4444',
                color: '#fff',
                fontSize: 9,
                fontWeight: 800,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                lineHeight: 1
              }}
            >
              {getUnreadMessageCount(nationState) > 9
                ? '9+'
                : getUnreadMessageCount(nationState)}
            </span>
          )}
        </button>
        )}
        <button
          className="logout-icon-btn"
          type="button"
          title="Switch Device / Log Out"
          aria-label="Switch Device / Log Out"
          style={{ color: '#f87171' }}
          onClick={async () => {
            if (!student && teacherOnlySession) {
              if (confirm('Log out of Teacher Command Center?')) {
                setTeacherOnlySession(false);
                setTeacherUnlocked(false);
                setPinInput('');
                setTeacherLoginPin('');
                setShowInvitePreview(false);
                setTab('home');
                setAuthMode('teacher');
                setTeacherAuthSubMode('login');
              }
              return;
            }
            if (pendingCount > 0 && navigator.onLine) {
              await handleSync();
            }
            if (
              confirm(
                'Log out of this device? Make sure you are Online first so all XP is saved to the cloud.'
              )
            ) {
              logoutLocalStudent();
              setAnnouncementQueue([]);
              setTeacherAnnouncements([]);
              setPreviewAnnouncement(null);
              setPinCodeInput('');
              setStudent(null);
              setTeacherUnlocked(false);
              setTeacherOnlySession(false);
            }
          }}
        >
          <LogOut size={13} />
        </button>
      </div>
      </header>

      {/* STUDENT IDENTITY & PROGRESS */}
      {student && (
      <div className="card dashboard-entrance dashboard-entrance-1" data-tour="profile">
        <div className="profile-header-row">
          <div className="profile-identity">
            <RankCrestBadge name={student.full_name} level={level} />
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  fontWeight: 800,
                  fontSize: 16,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis'
                }}
              >
                {student.full_name}
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--muted)' }}>
                Lv. {level} • {rank}
              </div>
              <div style={{ fontSize: 10, color: '#64748b', marginTop: 1 }}>
                ID: {student.id}
              </div>
            </div>
          </div>
          <span className="streak-pill tabular-nums">
            <Flame size={12} /> {student.streak}-Day
          </span>
        </div>
        <div className="xp-track">
          <div
            className="xp-fill"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
        <div
          className="row-between tabular-nums"
          style={{ fontSize: 11, color: 'var(--muted)', marginTop: 5 }}
        >
          <span>Total: {student.xp.toLocaleString()} XP</span>
          <span>
            {isMaxLevel
              ? 'MAX LEVEL REACHED (7,000 XP)'
              : `${currentLevelXp} / ${nextLevelXp} XP to Lv. ${level + 1}`}
          </span>
        </div>
      </div>
      )}

      {/* ================= TAB 1: HOME ================= */}
      {student && tab === 'home' && (
        <>
          {showNationView && nationState && (
            <NationPanel
              state={nationState}
              pendingCount={getPendingAiQueue().length}
              onBack={() => setShowNationView(false)}
              onRefresh={() => {
                if (navigator.onLine) handleSync();
              }}
            />
          )}

          {!showNationView && nationState && (
            <div className="card nation-score-card dashboard-entrance dashboard-entrance-2" data-tour="nation-score" style={{ marginBottom: 12 }}>
              <div className="row-between">
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Globe color="#38bdf8" size={17} />
                  <strong style={{ fontSize: 14 }}>Nation Score</strong>
                </div>
                <div className="nation-score-badges tabular-nums">
                  <span className="badge citizen-badge">1,000 Citizens</span>
                  <span className="badge" style={{ color: '#38bdf8' }}>
                    {nationState.nation_score.toFixed(1)} / 2,000
                  </span>
                </div>
              </div>

              <NationSkylineBanner nationScore={nationState.nation_score} />

              <div className="nation-score-track-wrap">
                <div className="nation-score-track">
                  <div className="nation-score-segment nation-score-lipunan" style={{ width: `${(nationState.lipunan_index / 2000) * 100}%` }} />
                  <div className="nation-score-segment nation-score-mamamayan" style={{ width: `${(nationState.mamamayan_index / 2000) * 100}%` }} />
                </div>
                <div className="nation-score-ticks" aria-hidden="true">
                  <span style={{ left: '25%' }} />
                  <span style={{ left: '50%' }} />
                  <span style={{ left: '75%' }} />
                </div>
              </div>
              <div className="row-between nation-score-labels tabular-nums">
                <span className="nation-score-lipunan-text">LIPUNAN: {nationState.lipunan_index.toFixed(1)}</span>
                <span className="nation-score-mamamayan-text">MAMAMAYAN: {nationState.mamamayan_index.toFixed(1)}</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6, marginBottom: 10 }}>
                {[
                  {
                    label: 'Integrity',
                    val: nationState.stats.integrity,
                    barClass: 'stat-bar-integrity',
                    icon: <Shield size={11} color="#60a5fa" />
                  },
                  {
                    label: 'Malasakit',
                    val: nationState.stats.malasakit,
                    barClass: 'stat-bar-malasakit',
                    icon: <Heart size={11} color="#34d399" />
                  },
                  {
                    label: 'Foresight',
                    val: nationState.stats.foresight,
                    barClass: 'stat-bar-foresight',
                    icon: <Compass size={11} color="#c084fc" />
                  }
                ].map((st) => {
                  const m = getStatMultiplier(st.val);
                  const color =
                    m >= 1.7 ? 'var(--success)' : m >= 1.3 ? '#38bdf8' : 'var(--muted)';
                  const statValue = Math.floor(Math.max(0, Math.min(100, st.val)));
                  const isMaxTier = statValue >= 91;
                  const nextThreshold = statValue <= 20
                    ? 21
                    : isMaxTier
                    ? 100
                    : (Math.floor((statValue - 1) / 10) + 1) * 10 + 1;
                  const nextMultiplier = isMaxTier
                    ? '2.0x'
                    : `${getStatMultiplier(nextThreshold).toFixed(1)}x`;
                  return (
                    <div key={st.label} className="nation-stat-card tabular-nums">
                      <div className="stat-card-label">
                        {st.icon}
                        <span>{st.label}</span>
                      </div>
                      <div style={{ fontWeight: 800, fontSize: 13 }}>
                        {Math.round(st.val)}{' '}
                        <span style={{ color, fontSize: 10 }}>({getMultiplierLabel(st.val)})</span>
                      </div>
                      <div className="stat-tier-track" aria-hidden="true">
                        <div
                          className={`stat-tier-fill ${st.barClass}`}
                          style={{ width: `${isMaxTier ? 100 : (statValue / nextThreshold) * 100}%` }}
                        />
                      </div>
                      <div className="stat-tier-hint">
                        {isMaxTier
                          ? 'MAX TIER • 2.0x'
                          : `${statValue} / ${nextThreshold} → ${nextMultiplier}`}
                      </div>
                    </div>
                  );
                })}
              </div>
              {nationToast && (
                <div style={{ background: 'var(--card-alt)', padding: 8, borderRadius: 8, fontSize: 11, color: '#34d399', marginBottom: 8 }}>
                  {nationToast}
                </div>
              )}
              <div className={`nation-actions ${nationState.last_impact_summary ? '' : 'nation-actions-single'}`}>
                {nationState.last_impact_summary && (
                  <button
                    className="btn btn-impact"
                    onClick={() => setImpactModal(nationState.last_impact_summary || null)}
                  >
                    View Impact Report
                  </button>
                )}
                <button className="btn btn-nation-dashboard" onClick={() => setShowNationView(true)}>
                  Nation Dashboard
                </button>
              </div>
            </div>
          )}

          {nextQuest && (
            <div className="card active-quest-card dashboard-entrance dashboard-entrance-3" data-tour="active-quest">
              <div className="row-between">
                <span className="badge" style={{ color: '#60a5fa' }}>
                  GAWAIN • {periodLabel(nextQuest.quarter)} ({nextQuest.week_label})
                </span>
                <span
                  className="tabular-nums"
                  style={{ fontSize: 12, color: '#f59e0b', fontWeight: 700 }}
                >
                  +{nextQuest.xp_reward} XP
                </span>
              </div>
              <div className="quest-title-row">
                <span className="quest-icon-badge" aria-hidden="true">
                  <Compass size={19} />
                </span>
                <div style={{ minWidth: 0 }}>
                  <h3 style={{ margin: 0, fontSize: 16 }}>
                    {nextQuest.title}
                  </h3>
                  <p style={{ fontSize: 12, color: 'var(--muted)', margin: '2px 0 0' }}>
                    {nextQuest.summary}
                  </p>
                </div>
              </div>
              <button
                className="btn btn-primary"
                onClick={() => {
                  setActiveModule(nextQuest);
                  setQuestSubTab('main');
                  setTab('quests');
                }}
              >
                Gawin ang Quest
              </button>
            </div>
          )}

          <div className="grid-2 quick-tile-grid dashboard-entrance dashboard-entrance-4" data-tour="quick-tiles" style={{ marginBottom: 12 }}>
            <button
              className="tile-btn"
              onClick={() => {
                setActiveLesson(null);
                setTab('lessons');
              }}
            >
              <div className="tile-heading">
                <TileProgressRing
                  progress={reviewers.length ? unlockedLessons.length / reviewers.length : 0}
                  color="#38bdf8"
                >
                  <FileText size={17} color="#38bdf8" />
                </TileProgressRing>
                <ChevronRight className="tile-chevron" size={16} />
              </div>
              <div className="tile-title">Lessons</div>
              <div className="tile-subtitle tabular-nums">
                {unlockedLessons.length}/{reviewers.length} Topics Open
              </div>
              <span className={`tile-status ${unlockedLessons.length ? 'tile-status-ready' : 'tile-status-new'}`}>
                {unlockedLessons.length ? 'READY' : 'NEW'}
              </span>
            </button>

            <button
              className="tile-btn"
              onClick={() => {
                if (!isQuizCompleted) {
                  setQIndex(0);
                  setSelectedOpt(null);
                  setQuizScore(0);
                  setQuizFinished(false);
                }
                setTab('quiz');
              }}
            >
              <div className="tile-heading">
                <span className="tile-icon tile-icon-amber"><Zap size={19} color="#f59e0b" /></span>
                <ChevronRight className="tile-chevron" size={16} />
              </div>
              <div className="tile-title">Quiz Arena</div>
              <div className="tile-subtitle tabular-nums">
                {isQuizCompleted
                  ? unattemptedPreviousQuizzes.length > 0
                    ? `${unattemptedPreviousQuizzes.length} Previous Open`
                    : 'Completed ✓'
                  : `${quiz.questions.length} Items • ${xpPerItem} XP/pt`}
              </div>
              <span
                className={`tile-status ${
                  isQuizCompleted && unattemptedPreviousQuizzes.length === 0
                    ? 'tile-status-done'
                    : 'tile-status-new'
                }`}
              >
                {isQuizCompleted && unattemptedPreviousQuizzes.length === 0
                  ? 'DONE'
                  : 'NEW'}
              </span>
            </button>

            <button
              className="tile-btn"
              onClick={() => {
                setQuestSubTab('main');
                setTab('quests');
              }}
            >
              <div className="tile-heading">
                <TileProgressRing
                  progress={modules.length ? unlockedModules.length / modules.length : 0}
                  color="#3b82f6"
                >
                  <BookOpen size={17} color="#3b82f6" />
                </TileProgressRing>
                <ChevronRight className="tile-chevron" size={16} />
              </div>
              <div className="tile-title">Quests</div>
              <div className="tile-subtitle tabular-nums">
                {unlockedModules.length}/{modules.length} Unlocked
              </div>
              <span className="tile-status tile-status-open">{unlockedModules.length} OPEN</span>
            </button>

            <button
              className="tile-btn"
              onClick={() => {
                setQuestSubTab('special');
                setTab('quests');
              }}
            >
              <div className="tile-heading">
                <span className="tile-icon tile-icon-pink"><Sparkles size={19} color="#ec4899" /></span>
                <ChevronRight className="tile-chevron" size={16} />
              </div>
              <div className="tile-title">Special Tasks</div>
              <div className="tile-subtitle tabular-nums">
                {specialTasks.length} Bonus Missions
              </div>
              <span className="tile-status tile-status-special">{specialTasks.length} OPEN</span>
            </button>

            <button
              className="tile-btn"
              onClick={() => {
                setHubSubTab('ranks');
                setTab('hub');
              }}
            >
              <div className="tile-heading">
                <span className="tile-icon tile-icon-green"><Trophy size={19} color="#10b981" /></span>
                <ChevronRight className="tile-chevron" size={16} />
              </div>
              <div className="tile-title">Leaderboard</div>
              <div className="tile-subtitle">
                {student.section} Rankings
              </div>
              <span className="tile-status tile-status-ranks">RANKS</span>
            </button>

            <button
              className="tile-btn"
              onClick={() => {
                setHubSubTab('teacher');
                setTab('hub');
              }}
            >
              <div className="tile-heading">
                <span className="tile-icon tile-icon-purple"><Lock size={19} color="#a855f7" /></span>
                <ChevronRight className="tile-chevron" size={16} />
              </div>
              <div className="tile-title">Teacher Hub</div>
              <div className="tile-subtitle">
                Controls & Gradebook
              </div>
              <span className="tile-status tile-status-tools">TOOLS</span>
            </button>
          </div>

          <div
            style={{
              textAlign: 'center',
              fontSize: 11,
              color: 'var(--muted)'
            }}
          >
            Status: {syncMsg} • <button type="button" onClick={() => setShowTutorial(true)} style={{ background: "none", border: "none", color: "#38bdf8", fontSize: 11, fontWeight: 700, cursor: "pointer", padding: 0, textDecoration: "underline" }}>Replay Tour</button>
          </div>
        </>
      )}

      {/* ================= TAB 2: LESSONS ================= */}
      {student && tab === 'lessons' && (
        <>
          {activeLesson ? (
            <LessonSlideViewer
              lesson={activeLesson}
              onBack={() => setActiveLesson(null)}
              reward={
                activeLesson.slides?.length || activeLesson.content?.trim()
                  ? {
                      xp: LESSON_XP,
                      claimed: completedIds.includes(getLessonRefId(activeLesson.id)),
                      onClaim: () => completeLesson(activeLesson)
                    }
                  : undefined
              }
            />
          ) : (
            <>
              <div className="card" style={{ padding: '10px 14px' }}>
                <div style={{ fontWeight: 800, fontSize: 15 }}>
                  Interactive Lessons
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted)' }}>
                  I-swipe ang bawat slide para makita ang mga concept map, larawan, at mahahalagang punto.
                  Tapusin ang aralin para makakuha ng <strong style={{ color: '#fbbf24' }}>+{LESSON_XP} XP</strong>.
                </div>
              </div>
              {reviewers.map((lesson) => (
                <div
                  key={lesson.id}
                  className="card"
                  style={{ opacity: lesson.is_unlocked ? 1 : 0.6 }}
                >
                  <div className="row-between">
                    <span className="badge">
                      {periodLabel(lesson.quarter)} • {lesson.week_label}
                    </span>
                    {lesson.is_unlocked ? (
                      <span
                        style={{
                          fontSize: 12,
                          color: completedIds.includes(getLessonRefId(lesson.id))
                            ? '#34d399'
                            : '#fbbf24',
                          fontWeight: 700
                        }}
                      >
                        {completedIds.includes(getLessonRefId(lesson.id))
                          ? `✓ Tapos na (+${LESSON_XP} XP)`
                          : `+${LESSON_XP} XP`}
                      </span>
                    ) : (
                      <span style={{ fontSize: 12, color: 'var(--muted)' }}>
                        <Lock size={12} style={{ display: 'inline' }} /> Locked
                      </span>
                    )}
                  </div>
                  <div style={{ fontWeight: 800, marginTop: 6 }}>
                    {lesson.title}
                  </div>
                  {lesson.key_terms && (
                    <div
                      style={{
                        fontSize: 11,
                        color: 'var(--muted)',
                        marginTop: 4,
                        marginBottom: 8
                      }}
                    >
                      Mahahalagang Konsepto: {lesson.key_terms}
                    </div>
                  )}
                  {lesson.is_unlocked && (
                    <button
                      className="btn btn-primary"
                      onClick={() => setActiveLesson(lesson)}
                    >
                      <BookOpen size={15} /> Basahin ang Aralin
                    </button>
                  )}
                </div>
              ))}
            </>
          )}
        </>
      )}

      {/* ================= TAB 3: LOCKED, TIMED QUIZ ARENA + HISTORY ================= */}
      {student && tab === 'quiz' && (() => {
        const currentHistoryEntry = quizHistory.find(
          (h) => h.reference_id === currentQuizRefId
        );
        const displayScore =
          currentHistoryEntry?.score ?? recordedQuizScore ?? null;
        const displayTotal =
          currentHistoryEntry?.total_questions || shuffledQuizQuestions.length;
        const displayXp =
          currentHistoryEntry?.xp_earned ??
          (displayScore !== null ? displayScore * xpPerItem : null);

        return (
          <>
            <div className="card">
              {selectedQuizToPlay && !quizLockActive && (
                <button
                  type="button"
                  className="btn btn-ghost"
                  style={{ padding: '6px 10px', fontSize: 12, marginBottom: 10 }}
                  onClick={() => {
                    setSelectedQuizToPlay(null);
                    setQuizStarted(false);
                    setQuizFinished(false);
                    setSelectedOpt(null);
                    setAntiCheatNotice('');
                  }}
                >
                  ← Back to Current Quiz ({quiz.week_label})
                </button>
              )}
              <div className="row-between">
                <span className="badge" style={{ color: '#f59e0b' }}>
                  {selectedQuizToPlay ? `PREVIOUS • ${activePlayQuiz.week_label}` : activePlayQuiz.week_label}
                </span>
                <span className="badge" style={{ color: '#34d399' }}>
                  {xpPerItem} XP / Correct • {quizTimerSec}s / Item
                </span>
              </div>
              <h3 style={{ margin: '8px 0 12px', fontSize: 16 }}>{activePlayQuiz.title}</h3>

              {antiCheatNotice && (
                <div
                  style={{
                    background: 'rgba(239, 68, 68, 0.14)',
                    border: '1px solid var(--danger)',
                    color: '#fca5a5',
                    padding: 10,
                    borderRadius: 10,
                    fontSize: 12,
                    marginBottom: 10
                  }}
                >
                  {antiCheatNotice}
                </div>
              )}

              {shuffledQuizQuestions.length === 0 ? (
                <p style={{ fontSize: 13, color: 'var(--muted)' }}>
                  No quiz questions published yet. Ask your teacher to add items
                  in Teacher Hub!
                </p>
              ) : isQuizCompleted || quizFinished ? (
                <div style={{ textAlign: 'center', padding: '16px 0' }}>
                  {displayScore !== null ? (
                    <NationPreview score={displayScore} total={displayTotal} />
                  ) : (
                    <Award size={44} color="#f59e0b" />
                  )}
                  <h3 style={{ margin: '10px 0 6px' }}>
                    {displayScore !== null
                      ? `Your Nation: ${getNationOutcome(displayScore, displayTotal).name}`
                      : 'Quiz Completed!'}
                  </h3>
                  {displayScore !== null ? (
                    <>
                      <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>
                        Score: {displayScore} / {displayTotal}{' '}
                        <span style={{ fontSize: 14, color: 'var(--muted)' }}>
                          ({displayTotal > 0 ? Math.round((displayScore / displayTotal) * 100) : 0}%)
                        </span>
                      </div>
                      <p style={{ color: '#34d399', fontWeight: 700, margin: '4px 0 8px' }}>
                        +{displayXp ?? displayScore * xpPerItem} Civic XP Earned
                      </p>
                    </>
                  ) : (
                    <p style={{ color: '#f59e0b', fontSize: 13, fontWeight: 600 }}>
                      Score synced — tap Online/Sync above to refresh your saved result.
                    </p>
                  )}
                  <p style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 0 }}>
                    Your score has been recorded. Retakes are disabled for this quiz.
                  </p>
                  {displayScore !== null && (
                    <button
                      type="button"
                      className="btn btn-ghost"
                      style={{ width: '100%', marginTop: 12 }}
                      onClick={() =>
                        setQuizReveal({
                          title: activePlayQuiz.title,
                          score: displayScore,
                          total: displayTotal,
                          xpEarned: displayXp ?? displayScore * xpPerItem
                        })
                      }
                    >
                      <Globe size={15} /> Visit Your Nation
                    </button>
                  )}
                </div>
              ) : !quizStarted ? (
                <div style={{ textAlign: 'center' }}>
                  <NationPreview score={null} total={shuffledQuizQuestions.length} />
                  <h4 style={{ margin: '10px 0 6px', fontSize: 16 }}>Lead the Philippines</h4>
                  <p style={{ fontSize: 13, lineHeight: 1.5, margin: '0 0 10px' }}>
                    Correct answers build your nation. Wrong answers bring a
                    crisis, and your next correct answer repairs it.
                  </p>
                  <p style={{ fontSize: 12.5, color: 'var(--muted)', lineHeight: 1.5, margin: '0 0 14px' }}>
                    • <strong>{shuffledQuizQuestions.length}</strong> randomized questions<br />
                    • <strong>{quizTimerSec} seconds</strong> per question<br />
                    • <strong>Lessons & other tabs lock</strong> until you finish<br />
                    • Leaving or refreshing skips the current item;{' '}
                    <strong>the {MAX_TAB_SWITCHES}nd time auto-submits</strong><br />
                    • <strong>Below {Math.round(QUIZ_PASS_RATIO * 100)}%</strong> lowers your Nation Score
                  </p>
                  <button
                    className="btn btn-primary"
                    onClick={() => {
                      const deadline = Date.now() + quizTimerSec * 1000;
                      setAntiCheatNotice('');
                      setTabSwitchStrikes(0);
                      setQuizScore(0);
                      setMissedTopics([]);
                      setQuizAnswers([]);
                      setQIndex(0);
                      setSelectedOpt(null);
                      quizDeadlineRef.current = deadline;
                      setQuizSecondsLeft(quizTimerSec);
                      setQuizStarted(true);
                      persistQuizLock(0, 0, deadline, 0, [], [], null);
                    }}
                  >
                    <Lock size={14} /> Start Nation Quiz
                  </button>
                </div>
              ) : (
                (() => {
                  const safeIndex = Math.min(qIndex, shuffledQuizQuestions.length - 1);
                  const currentQuestion = shuffledQuizQuestions[safeIndex];

                  return (
                    <NationQuizGame
                      weekLabel={activePlayQuiz.week_label}
                      question={currentQuestion}
                      questionIndex={safeIndex}
                      totalQuestions={shuffledQuizQuestions.length}
                      answers={quizAnswers}
                      selectedOption={selectedOpt}
                      score={quizScore}
                      xpPerItem={xpPerItem}
                      secondsLeft={quizSecondsLeft}
                      timerSec={quizTimerSec}
                      notice={antiCheatNotice}
                      onDismissNotice={() => setAntiCheatNotice('')}
                      onLockedExit={() => goToTab('home')}
                      onNext={() => {
                        setAntiCheatNotice('');
                        advanceQuestion(quizScore);
                      }}
                      onAnswer={(idx) => {
                        if (selectedOpt !== null) return;
                        setSelectedOpt(idx);
                        const isCorrect = idx === currentQuestion.correct_index;
                        const nextScore = isCorrect ? quizScore + 1 : quizScore;
                        if (nextScore !== quizScore) setQuizScore(nextScore);
                        const nextAnswers = [
                          ...quizAnswers.slice(0, safeIndex),
                          isCorrect
                        ];
                        setQuizAnswers(nextAnswers);
                        let nextMissed = missedTopics;
                        if (!isCorrect) {
                          const label = `${currentQuestion.stat_tag}: ${currentQuestion.question_text.slice(0, 60)}`;
                          if (!missedTopics.includes(label)) {
                            nextMissed = [...missedTopics, label];
                            setMissedTopics(nextMissed);
                          }
                        }
                        persistQuizLock(
                          safeIndex,
                          nextScore,
                          quizDeadlineRef.current,
                          tabSwitchStrikes,
                          nextMissed,
                          nextAnswers,
                          idx
                        );
                      }}
                    />
                  );
                })()
              )}
            </div>

            {unattemptedPreviousQuizzes.length > 0 && !quizLockActive && (
              <div className="card" style={{ marginTop: 12 }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: 12,
                    fontWeight: 800,
                    color: '#f59e0b',
                    marginBottom: 8
                  }}
                >
                  <Clock size={14} /> MISSED PREVIOUS QUIZZES — STILL OPEN
                </div>
                <p style={{ fontSize: 11.5, color: 'var(--muted)', margin: '0 0 8px' }}>
                  You haven&apos;t taken these yet. You can still complete them once for full XP and nation impact!
                </p>
                {unattemptedPreviousQuizzes.map((prevQ) => {
                  const prevRefId = getQuizRefId(prevQ);
                  const isSelected = currentQuizRefId === prevRefId;
                  return (
                    <div
                      key={prevRefId}
                      className="row-between"
                      style={{
                        background: 'var(--card-alt)',
                        border: isSelected
                          ? '1.5px solid #f59e0b'
                          : '1px solid var(--border)',
                        padding: '10px 12px',
                        borderRadius: 10,
                        marginBottom: 6,
                        gap: 8
                      }}
                    >
                      <div style={{ minWidth: 0 }}>
                        <strong style={{ display: 'block', fontSize: 12.5 }}>
                          {prevQ.title}
                        </strong>
                        <span style={{ fontSize: 10.5, color: 'var(--muted)' }}>
                          {prevQ.week_label} • {prevQ.questions.length} items •{' '}
                          {prevQ.xp_per_question || 10} XP/pt
                        </span>
                      </div>
                      <button
                        type="button"
                        className="btn btn-accent"
                        style={{
                          width: 'auto',
                          padding: '6px 12px',
                          fontSize: 11.5,
                          flexShrink: 0
                        }}
                        disabled={isSelected}
                        onClick={() => {
                          setSelectedQuizToPlay(prevQ);
                          setQuizStarted(false);
                          setQuizFinished(false);
                          setQIndex(0);
                          setSelectedOpt(null);
                          setQuizScore(0);
                          setMissedTopics([]);
                          setAntiCheatNotice('');
                        }}
                      >
                        {isSelected ? 'Loaded Above' : 'Take Quiz'}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="card" style={{ marginTop: 12 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: 12,
                  fontWeight: 700,
                  color: 'var(--muted)',
                  marginBottom: 10
                }}
              >
                <History size={14} /> PREVIOUS QUIZZES & SCORES
              </div>
              {quizHistory.length === 0 ? (
                <p style={{ fontSize: 12, color: 'var(--muted)', margin: 0 }}>
                  Completed quizzes and scores will appear here.
                </p>
              ) : (
                quizHistory.map((item) => {
                  const pct =
                    item.total_questions > 0
                      ? Math.round((item.score / item.total_questions) * 100)
                      : null;
                  return (
                    <div
                      key={item.reference_id}
                      className="row-between"
                      style={{
                        background: 'var(--card-alt)',
                        padding: '10px 12px',
                        borderRadius: 10,
                        marginBottom: 6,
                        fontSize: 12
                      }}
                    >
                      <div>
                        <strong style={{ display: 'block' }}>{item.title}</strong>
                        <span style={{ fontSize: 10, color: 'var(--muted)' }}>
                          {new Date(item.created_at).toLocaleDateString()} • +
                          {item.xp_earned} XP
                        </span>
                      </div>
                      <span
                        className="badge"
                        style={{
                          color:
                            pct === null
                              ? '#38bdf8'
                              : pct >= 80
                              ? 'var(--success)'
                              : pct >= 50
                              ? '#f59e0b'
                              : 'var(--danger)',
                          fontWeight: 800
                        }}
                      >
                        {item.total_questions > 0
                          ? `${item.score} / ${item.total_questions} (${pct}%)`
                          : `${item.score} pts`}
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          </>
        );
      })()}

      {/* ================= TAB 4: QUESTS & SPECIAL TASKS ================= */}
      {student && tab === 'quests' && (
        <>
          <div className="pill-bar">
            <button
              className={`pill-btn ${questSubTab === 'main' ? 'active' : ''}`}
              onClick={() => {
                setActiveModule(null);
                setQuestSubTab('main');
              }}
            >
              Quests ({modules.length})
            </button>
            <button
              className={`pill-btn ${
                questSubTab === 'special' ? 'active' : ''
              }`}
              onClick={() => {
                setActiveSpecialTask(null);
                setQuestSubTab('special');
              }}
            >
              ✨ Special Tasks ({specialTasks.length})
            </button>
          </div>

          {questSubTab === 'main' ? (
            activeModule ? (
              <div className="card">
                <button
                  className="btn btn-ghost"
                  style={{ padding: '6px 10px', fontSize: 12, marginBottom: 8 }}
                  onClick={() => {
                    setActiveModule(null);
                    setTaskImage(null);
                  }}
                >
                  ← Back to All Quests
                </button>
                <div className="row-between">
                  <span className="badge">
                    {periodLabel(activeModule.quarter)} • {activeModule.week_label}
                  </span>
                  <span className="badge" style={{ color: '#f59e0b' }}>
                    +{activeModule.xp_reward} XP on Submit
                  </span>
                </div>
                <h3 style={{ margin: '8px 0 4px' }}>{activeModule.title}</h3>
                <p style={{ fontSize: 13, color: 'var(--muted)' }}>
                  {activeModule.summary}
                </p>
                <div
                  style={{
                    background: 'var(--card-alt)',
                    padding: 12,
                    borderRadius: 12,
                    fontSize: 13,
                    marginBottom: 10
                  }}
                >
                  <strong>Performance Task:</strong> {activeModule.task_prompt}
                </div>

                {completedIds.includes(activeModule.id) ? (
                  <div style={{ color: '#34d399', fontWeight: 700 }}>
                    <CheckCircle2 size={16} style={{ display: 'inline' }} />{' '}
                    Quest Submitted (+{activeModule.xp_reward} XP)! Your teacher
                    may award extra bonus XP upon review.
                  </div>
                ) : (
                  <>
                    <textarea
                      className="textarea"
                      rows={4}
                      placeholder="Write your analysis, advocacy pitch, or fieldwork report here (works offline)..."
                      value={taskAnswer}
                      onChange={(e) => setTaskAnswer(e.target.value)}
                    />

                    {activeModule.allow_image && (
                      <div style={{ marginBottom: 10 }}>
                        <label
                          className="btn btn-ghost"
                          style={{ width: '100%', cursor: 'pointer' }}
                        >
                          <Camera size={16} />{' '}
                          {taskImage
                            ? 'Change Attached Photo Proof'
                            : 'Upload / Capture Photo Proof'}
                          <input
                            type="file"
                            accept="image/*"
                            style={{ display: 'none' }}
                            onChange={(e) => handlePhotoPick(e, setTaskImage)}
                          />
                        </label>
                        {taskImage && (
                          <img
                            src={taskImage}
                            alt="Quest proof preview"
                            className="preview-img"
                          />
                        )}
                      </div>
                    )}

                    <button
                      className="btn btn-accent"
                      onClick={() => {
                        if (!taskAnswer.trim()) return;
                        markCompletedId(activeModule.id);
                        setCompletedIds(getCompletedIds());
                        rewardStudent(
                          activeModule.xp_reward,
                          activeModule.stat_focus,
                          'task',
                          activeModule.id,
                          0,
                          taskAnswer.trim(),
                          taskImage,
                          undefined,
                          activeModule.title
                        );
                        void submitCivicActionForNation(student.id, {
                          source_type: 'task',
                          reference_id: `${activeModule.id}:${student.id}`,
                          title: activeModule.title,
                          prompt: activeModule.task_prompt,
                          student_response: taskAnswer.trim()
                        }).then((res) => {
                          setNationState(res.state);
                          if (res.impact) {
                            setImpactModal(res.impact);
                          } else {
                            setNationToast(res.message);
                          }
                        });
                        setTaskAnswer('');
                        setTaskImage(null);
                        setActiveModule(null);
                      }}
                    >
                      Submit Quest & Claim +{activeModule.xp_reward} XP
                    </button>
                  </>
                )}
              </div>
            ) : (
              modules.map((m) => {
                const done = completedIds.includes(m.id);
                return (
                  <div
                    key={m.id}
                    className="card"
                    style={{ opacity: m.is_unlocked ? 1 : 0.6 }}
                  >
                    <div className="row-between">
                      <span className="badge">
                        {periodLabel(m.quarter)} • {m.week_label}
                      </span>
                      {m.is_unlocked ? (
                        <span
                          style={{
                            color: '#f59e0b',
                            fontSize: 12,
                            fontWeight: 700
                          }}
                        >
                          {done ? 'Submitted ✓' : `+${m.xp_reward} XP`}
                        </span>
                      ) : (
                        <span style={{ fontSize: 12, color: 'var(--muted)' }}>
                          <Lock size={12} style={{ display: 'inline' }} />{' '}
                          Locked
                        </span>
                      )}
                    </div>
                    <div style={{ fontWeight: 800, marginTop: 6 }}>
                      {m.title}
                    </div>
                    <p style={{ fontSize: 12, color: 'var(--muted)' }}>
                      {m.summary}
                    </p>
                    {m.allow_image && m.is_unlocked && (
                      <div
                        style={{
                          fontSize: 11,
                          color: '#38bdf8',
                          marginBottom: 8
                        }}
                      >
                        📷 Photo upload enabled for this quest
                      </div>
                    )}
                    {m.is_unlocked && (
                      <button
                        className="btn btn-primary"
                        onClick={() => setActiveModule(m)}
                      >
                        {done ? 'View Submitted Quest' : 'Enter Quest'}
                      </button>
                    )}
                  </div>
                );
              })
            )
          ) : /* SPECIAL TASKS VIEW */
          activeSpecialTask ? (
            <div className="card">
              <button
                className="btn btn-ghost"
                style={{ padding: '6px 10px', fontSize: 12, marginBottom: 8 }}
                onClick={() => {
                  setActiveSpecialTask(null);
                  setSpecialImage(null);
                }}
              >
                ← Back to Special Tasks
              </button>
              <div className="row-between">
                <span className="badge" style={{ color: '#ec4899' }}>
                  SPECIAL MISSION
                </span>
                <span className="badge" style={{ color: '#f59e0b' }}>
                  +{activeSpecialTask.xp_reward} XP (Upon Approval)
                </span>
              </div>
              <h3 style={{ margin: '8px 0 6px' }}>{activeSpecialTask.title}</h3>
              <p style={{ fontSize: 13, color: 'var(--muted)' }}>
                {activeSpecialTask.description}
              </p>
              <textarea
                className="textarea"
                rows={4}
                placeholder="Enter your special task report or reflection..."
                value={specialAnswer}
                onChange={(e) => setSpecialAnswer(e.target.value)}
              />
              {activeSpecialTask.allow_image && (
                <div style={{ marginBottom: 10 }}>
                  <label
                    className="btn btn-ghost"
                    style={{ width: '100%', cursor: 'pointer' }}
                  >
                    <Camera size={16} />{' '}
                    {specialImage
                      ? 'Change Photo Proof'
                      : 'Attach Photo Proof'}
                    <input
                      type="file"
                      accept="image/*"
                      style={{ display: 'none' }}
                      onChange={(e) => handlePhotoPick(e, setSpecialImage)}
                    />
                  </label>
                  {specialImage && (
                    <img
                      src={specialImage}
                      alt="Special task proof"
                      className="preview-img"
                    />
                  )}
                </div>
              )}
              <button
                className="btn btn-accent"
                onClick={() => {
                  if (!specialAnswer.trim()) return;
                  const newSub: SpecialTaskSubmission = {
                    id: `stsub-${student.id}-${activeSpecialTask.id}-${Date.now()}`,
                    task_id: activeSpecialTask.id,
                    student_id: student.id,
                    student_name: student.full_name,
                    response_text: specialAnswer.trim(),
                    image_data: specialImage,
                    status: 'pending',
                    xp_reward: activeSpecialTask.xp_reward,
                    stat_focus: activeSpecialTask.stat_focus,
                    created_at: new Date().toISOString()
                  };
                  const nextSubs = [newSub, ...mySpecialSubs];
                  saveMySpecialTaskSubmissions(nextSubs);
                  setMySpecialSubs(nextSubs);
                  void submitCivicActionForNation(student.id, {
                    source_type: 'special_task',
                    reference_id: newSub.id,
                    title: activeSpecialTask.title,
                    prompt: activeSpecialTask.description,
                    student_response: specialAnswer.trim()
                  }).then((res) => {
                    setNationState(res.state);
                    if (res.impact) {
                      setImpactModal(res.impact);
                    } else {
                      setNationToast(res.message);
                    }
                  });
                  setSpecialAnswer('');
                  setSpecialImage(null);
                  setActiveSpecialTask(null);
                  if (navigator.onLine) handleSync();
                }}
              >
                Submit for Teacher Review
              </button>
            </div>
          ) : (
            specialTasks.map((st) => {
              const existingSub = mySpecialSubs.find(
                (sub) => sub.task_id === st.id
              );
              return (
                <div key={st.id} className="card">
                  <div className="row-between">
                    <span className="badge" style={{ color: '#ec4899' }}>
                      BONUS TASK
                    </span>
                    <span
                      style={{
                        fontSize: 12,
                        color: '#f59e0b',
                        fontWeight: 700
                      }}
                    >
                      +{st.xp_reward} XP
                    </span>
                  </div>
                  <div style={{ fontWeight: 800, marginTop: 6 }}>{st.title}</div>
                  <p style={{ fontSize: 12, color: 'var(--muted)' }}>
                    {st.description}
                  </p>
                  <span className="badge" style={{ color: '#a78bfa' }}>
                    AI-Evaluated Stats &amp; Nation Impact
                  </span>
                  {existingSub ? (
                    <div
                      className="badge"
                      style={{
                        display: 'inline-block',
                        color:
                          existingSub.status === 'approved'
                            ? '#34d399'
                            : existingSub.status === 'rejected'
                            ? '#f87171'
                            : '#fbbf24'
                      }}
                    >
                      Status: {existingSub.status.toUpperCase()}
                    </div>
                  ) : (
                    <button
                      className="btn btn-primary"
                      onClick={() => setActiveSpecialTask(st)}
                    >
                      Accept Special Task
                    </button>
                  )}
                </div>
              );
            })
          )}
        </>
      )}

      {/* ================= TAB 5: HUB (LEADERBOARD + TEACHER COMMAND CENTER) ================= */}
      {tab === 'hub' && (
        <>
          <div className="pill-bar">
            <button
              className={`pill-btn ${hubSubTab === 'ranks' ? 'active' : ''}`}
              onClick={() => setHubSubTab('ranks')}
            >
              🏆 Leaderboard
            </button>
            <button
              className={`pill-btn ${hubSubTab === 'teacher' ? 'active' : ''}`}
              onClick={() => setHubSubTab('teacher')}
            >
              🔐 Teacher Command Center
            </button>
          </div>

          {hubSubTab === 'ranks' ? (
            <>
              <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
                <button
                  className={`btn ${leaderboardMode === 'xp' ? 'btn-primary' : ''}`}
                  style={{ flex: 1, fontSize: 12 }}
                  onClick={() => setLeaderboardMode('xp')}
                >
                  Player XP
                </button>
                <button
                  className={`btn ${leaderboardMode === 'nation' ? 'btn-primary' : ''}`}
                  style={{ flex: 1, fontSize: 12 }}
                  onClick={() => {
                    setLeaderboardMode('nation');
                    setNationLeaderboard(getLocalNationLeaderboard());
                    if (navigator.onLine) handleSync();
                  }}
                >
                  Nation Score
                </button>
              </div>
              {leaderboardMode === 'nation' ? (
                (() => {
                  const displayNationRows: NationLeaderboardRow[] =
                    nationLeaderboard.length > 0
                      ? nationLeaderboard
                      : (leaderboard.length > 0 ? leaderboard : student ? [student] : [])
                          .map((member) => {
                            const isMe = student && member.id === student.id;
                            return {
                              id: member.id,
                              full_name: member.full_name,
                              section: member.section || '',
                              guild: member.guild || 'Independent',
                              xp: member.xp || 0,
                              integrity: isMe ? Number(nationState?.stats.integrity || 0) : 0,
                              malasakit: isMe ? Number(nationState?.stats.malasakit || 0) : 0,
                              foresight: isMe ? Number(nationState?.stats.foresight || 0) : 0,
                              nation_score: isMe ? Number(nationState?.nation_score || 0) : 0,
                              lipunan_index: isMe ? Number(nationState?.lipunan_index || 0) : 0,
                              mamamayan_index: isMe ? Number(nationState?.mamamayan_index || 0) : 0
                            };
                          })
                          .sort((a, b) => b.nation_score - a.nation_score);

                  return displayNationRows.length === 0 ? (
                  <p style={{ fontSize: 12, color: 'var(--muted)' }}>
                    Sync online to load the Nation Score rankings.
                  </p>
                ) : (
                  displayNationRows.map((row, i) => (
                    <div
                      key={row.id}
                      className="row-between"
                      style={{ background: 'var(--card-alt)', padding: '8px 10px', borderRadius: 10, marginBottom: 6, fontSize: 12 }}
                    >
                      <div>
                        <strong>#{i + 1} {row.full_name}</strong>
                        <div style={{ fontSize: 10, color: 'var(--muted)' }}>
                          {row.section} • L: {Number(row.lipunan_index).toFixed(0)} | M: {Number(row.mamamayan_index).toFixed(0)}
                        </div>
                      </div>
                      <span className="badge" style={{ color: '#38bdf8', fontWeight: 700 }}>
                        {Number(row.nation_score).toFixed(1)}
                      </span>
                    </div>
                  ))
                );
                })()
              ) : (
            (() => {
              const rankedList =
                leaderboard.length > 0 ? leaderboard : student ? [student] : [];
              const topXp = Math.max(1, rankedList[0]?.xp || 1);
              const first = rankedList[0];
              const second = rankedList[1];
              const third = rankedList[2];
              const restOfRoster = rankedList.slice(3);

              const guildTotals = new Map<string, number>();
              for (const member of rankedList) {
                const g = member.guild || 'Independent';
                guildTotals.set(g, (guildTotals.get(g) || 0) + member.xp);
              }
              const sortedGuilds = Array.from(guildTotals.entries()).sort(
                (a, b) => b[1] - a[1]
              );
              const topGuildXp = Math.max(1, sortedGuilds[0]?.[1] || 1);

              const renderPodiumCard = (
                entry: StudentProfile | undefined,
                place: 1 | 2 | 3
              ) => {
                if (!entry) {
                  return (
                    <div
                      key={`empty-${place}`}
                      className="podium-slot"
                      style={{ opacity: 0.45 }}
                    >
                      <div style={{ fontSize: 11, color: 'var(--muted)' }}>
                        #{place} Open
                      </div>
                      <div style={{ fontSize: 11, marginTop: 4 }}>—</div>
                    </div>
                  );
                }

                const isMe = Boolean(student && entry.id === student.id);
                const slotClass =
                  place === 1
                    ? 'podium-slot podium-first'
                    : place === 2
                    ? 'podium-slot podium-second'
                    : 'podium-slot podium-third';
                const accent =
                  place === 1
                    ? '#fbbf24'
                    : place === 2
                    ? '#e2e8f0'
                    : '#fb923c';

                return (
                  <div key={entry.id} className={slotClass}>
                    <div style={{ marginBottom: 4 }}>
                      {place === 1 && (
                        <span className="crown-float">
                          <Crown size={24} color="#fbbf24" fill="#f59e0b" />
                        </span>
                      )}
                      {place === 2 && (
                        <Trophy size={20} color="#cbd5e1" />
                      )}
                      {place === 3 && (
                        <Medal size={20} color="#d97706" />
                      )}
                    </div>

                    <div
                      style={{
                        fontSize: 10,
                        fontWeight: 800,
                        color: accent,
                        letterSpacing: 0.5
                      }}
                    >
                      {place === 1
                        ? 'CHAMPION #1'
                        : place === 2
                        ? 'RUNNER-UP #2'
                        : '3RD PLACE'}
                    </div>

                    <div
                      style={{
                        fontWeight: 800,
                        fontSize: place === 1 ? 14 : 12.5,
                        marginTop: 4,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}
                    >
                      {entry.full_name}
                    </div>

                    {isMe && (
                      <span
                        className="badge"
                        style={{
                          fontSize: 9,
                          padding: '1px 6px',
                          color: '#60a5fa',
                          marginTop: 3,
                          display: 'inline-block'
                        }}
                      >
                        YOU
                      </span>
                    )}

                    <div
                      style={{
                        fontSize: 10,
                        color: 'var(--muted)',
                        marginTop: 3
                      }}
                    >
                      Lv. {getLevelProgress(entry.xp).level} • {entry.section}
                    </div>

                    <div
                      style={{
                        marginTop: 6,
                        fontWeight: 800,
                        fontSize: place === 1 ? 13 : 12,
                        color: accent
                      }}
                    >
                      {entry.xp.toLocaleString()} XP
                    </div>
                  </div>
                );
              };

              return (
                <>
                  {sortedGuilds.length > 0 && (
                    <div className="card" style={{ padding: '12px 14px' }}>
                      <div className="row-between" style={{ marginBottom: 8 }}>
                        <span
                          style={{
                            fontSize: 12,
                            fontWeight: 800,
                            color: '#f59e0b',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 6
                          }}
                        >
                          <Swords size={14} /> GUILD WAR SUPREMACY
                        </span>
                        <span style={{ fontSize: 11, color: 'var(--muted)' }}>
                          Combined Squad XP
                        </span>
                      </div>
                      {sortedGuilds.slice(0, 4).map(([guildName, gXp], i) => (
                        <div key={guildName} style={{ marginBottom: 6 }}>
                          <div
                            className="row-between"
                            style={{ fontSize: 11.5 }}
                          >
                            <span>
                              <strong>#{i + 1}</strong> {guildName}
                            </span>
                            <span
                              style={{
                                fontWeight: 700,
                                color: i === 0 ? '#fbbf24' : 'var(--text)'
                              }}
                            >
                              {gXp.toLocaleString()} XP
                            </span>
                          </div>
                          <div
                            className="xp-track"
                            style={{ height: 5, marginTop: 3 }}
                          >
                            <div
                              style={{
                                width: `${Math.max(
                                  6,
                                  (gXp / topGuildXp) * 100
                                )}%`,
                                height: '100%',
                                background:
                                  i === 0
                                    ? 'linear-gradient(90deg, #f59e0b, #fbbf24)'
                                    : '#3b82f6'
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="card">
                    <div className="row-between">
                      <div>
                        <div
                          style={{
                            fontSize: 10,
                            fontWeight: 800,
                            color: '#f59e0b',
                            letterSpacing: 0.6
                          }}
                        >
                          LIVE RANKING ARENA
                        </div>
                        <h3 style={{ margin: '2px 0 0' }}>
                          Classroom Leaderboard
                        </h3>
                      </div>
                      <button
                        className="btn btn-ghost"
                        style={{ width: 'auto', padding: '6px 10px' }}
                        onClick={handleSync}
                      >
                        <RefreshCw size={14} /> Refresh
                      </button>
                    </div>

                    <div className="podium-grid">
                      {renderPodiumCard(second, 2)}
                      {renderPodiumCard(first, 1)}
                      {renderPodiumCard(third, 3)}
                    </div>

                    {restOfRoster.length > 0 && (
                      <div style={{ marginTop: 6 }}>
                        {restOfRoster.map((s, idx) => {
                          const rankNum = idx + 4;
                          const prevStudent = rankedList[rankNum - 2];
                          const gap = prevStudent
                            ? Math.max(0, prevStudent.xp - s.xp)
                            : 0;
                          const isMe = Boolean(student && s.id === student.id);
                          const powerPct = Math.min(
                            100,
                            Math.max(4, (s.xp / topXp) * 100)
                          );

                          return (
                            <div
                              key={s.id}
                              className={`rank-row ${
                                isMe ? 'rank-row-you' : ''
                              }`}
                            >
                              <div
                                className="rank-power-fill"
                                style={{ width: `${powerPct}%` }}
                              />
                              <div
                                className="row-between"
                                style={{ position: 'relative', zIndex: 1 }}
                              >
                                <div>
                                  <div
                                    style={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      gap: 6,
                                      flexWrap: 'wrap'
                                    }}
                                  >
                                    <strong style={{ fontSize: 13.5 }}>
                                      #{rankNum} {s.full_name}
                                    </strong>
                                    {isMe && (
                                      <span
                                        className="badge"
                                        style={{
                                          fontSize: 9.5,
                                          padding: '1px 6px',
                                          color: '#60a5fa'
                                        }}
                                      >
                                        YOU
                                      </span>
                                    )}
                                    {rankNum <= 10 && (
                                      <span
                                        style={{
                                          fontSize: 10,
                                          color: '#fb923c',
                                          fontWeight: 700
                                        }}
                                      >
                                        🔥 Top 10
                                      </span>
                                    )}
                                  </div>
                                  <div
                                    style={{
                                      fontSize: 11,
                                      color: 'var(--muted)',
                                      marginTop: 2
                                    }}
                                  >
                                    {s.section} • {s.guild} • Lv.{' '}
                                    {getLevelProgress(s.xp).level}
                                    {gap > 0 && (
                                      <span style={{ color: '#94a3b8' }}>
                                        {' '}
                                        • {gap} XP behind #{rankNum - 1}
                                      </span>
                                    )}
                                  </div>
                                </div>

                                <span
                                  className="badge"
                                  style={{
                                    color: '#f59e0b',
                                    fontWeight: 800
                                  }}
                                >
                                  {s.xp.toLocaleString()} XP
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </>
              );
            })()
              )}
            </>
          ) : (
            /* TEACHER COMMAND CENTER */
            <div className="card">
              {!teacherUnlocked ? (
                <>
                  <h3>Teacher Command Center</h3>
                  <p style={{ fontSize: 12, color: 'var(--muted)' }}>
                    Enter your Class Code and Teacher PIN to manage your class,
                    students, lessons, AP 9 and AP 10 templates, quizzes, and CSV
                    gradebook.
                  </p>
                  <input
                    className="input"
                    style={{ textTransform: 'uppercase' }}
                    placeholder={`Class Code (blank = ${classroom.class_code})`}
                    value={classCodeInput}
                    onChange={(e) => setClassCodeInput(e.target.value.toUpperCase())}
                  />
                  <input
                    className="input"
                    type="password"
                    placeholder="Enter Teacher PIN"
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value)}
                  />
                  <button
                    className="btn btn-primary"
                    onClick={async () => {
                      const res = await loginTeacherClassroom(
                        classCodeInput || classroom.class_code || 'RDN-DEFAULT',
                        pinInput
                      );
                      if (res.ok && res.classroom) {
                        setClassroom(res.classroom);
                        setTeacherUnlocked(true);
                        await handleSync();
                        const [qSubs, sSubs] = await Promise.all([
                          teacherFetchAllQuestSubs(),
                          teacherFetchAllSpecialTaskSubs()
                        ]);
                        setAllQuestSubs(qSubs);
                        setAllSpecialSubs(sSubs);
                      } else {
                        alert(res.error || 'Incorrect Class Code or Teacher PIN');
                      }
                    }}
                  >
                    Unlock Teacher Controls
                  </button>
                </>
              ) : (
                <>
                  <TrialStatusBanner
                    classroom={classroom}
                    onClassroomUpdated={(updated) => setClassroom(updated)}
                  />
                  <div className="row-between" style={{ marginBottom: 10 }}>
                    <div>
                      <div
                        style={{
                          fontSize: 11,
                          color: '#34d399',
                          fontWeight: 800
                        }}
                      >
                        RDN ADMIN VERIFIED
                      </div>
                      <h3 style={{ margin: 0 }}>Teacher Command Center</h3>
                      <div data-tour="teacher-header" style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 3, flexWrap: 'wrap' }}>
                        <span className="badge" style={{ color: '#38bdf8', fontSize: 10.5 }}>
                          {classroom.class_name} • Code: {classroom.class_code}
                        </span>
                        <button
                          type="button"
                          className="btn btn-ghost"
                          style={{ width: 'auto', padding: '2px 7px', fontSize: 10 }}
                          onClick={async () => {
                            try {
                              await navigator.clipboard.writeText(classroom.class_code);
                              setCodeCopied(true);
                              setTimeout(() => setCodeCopied(false), 2000);
                            } catch {
                              alert(`Class Code: ${classroom.class_code}`);
                            }
                          }}
                        >
                          <Copy size={10} /> {codeCopied ? 'Copied!' : 'Copy Code'}
                        </button>
                        <button
                          type="button"
                          className="btn btn-ghost"
                          style={{ width: 'auto', padding: '2px 7px', fontSize: 10, color: '#38bdf8' }}
                          onClick={() => setShowInvitePreview((prev) => !prev)}
                        >
                          {showInvitePreview ? 'Hide Invite' : 'Student Instructions'}
                        </button>
                        <button
                          type="button"
                          className="btn btn-ghost"
                          style={{ width: 'auto', padding: '2px 7px', fontSize: 10, color: '#c084fc' }}
                          onClick={() => setShowTeacherTutorial(true)}
                        >
                          <Sparkles size={10} /> Guide
                        </button>
                      </div>
                    </div>
                    <button
                      data-tour="teacher-export"
                      className="btn btn-accent"
                      style={{ width: 'auto', padding: '8px 12px' }}
                      onClick={() => teacherExportGradebookCsv()}
                    >
                      <Download size={14} /> Export CSV Gradebook
                    </button>
                  </div>

                  {/* COPY-PASTE STUDENT JOIN INSTRUCTIONS */}
                  {showInvitePreview && (
                    <div
                      style={{
                        background: 'var(--card-alt)',
                        border: '1px solid rgba(56, 189, 248, 0.35)',
                        borderRadius: 12,
                        padding: 12,
                        marginBottom: 12
                      }}
                    >
                      <div className="row-between" style={{ marginBottom: 6, gap: 8 }}>
                        <strong style={{ fontSize: 12.5, color: '#38bdf8' }}>
                          Copy-Paste Student Instructions
                        </strong>
                        <button
                          type="button"
                          className="btn btn-accent"
                          style={{ width: 'auto', padding: '4px 10px', fontSize: 11 }}
                          onClick={async () => {
                            const text = buildStudentInviteText(classroom.class_code);
                            try {
                              await navigator.clipboard.writeText(text);
                              setInstructionsCopied(true);
                              setTimeout(() => setInstructionsCopied(false), 2500);
                            } catch {
                              alert(text);
                            }
                          }}
                        >
                          <Copy size={12} /> {instructionsCopied ? 'Copied!' : 'Copy Instructions'}
                        </button>
                      </div>
                      <pre
                        style={{
                          margin: 0,
                          whiteSpace: 'pre-wrap',
                          wordBreak: 'break-word',
                          fontSize: 11,
                          lineHeight: 1.45,
                          color: 'var(--text)',
                          background: 'var(--card)',
                          padding: 10,
                          borderRadius: 8,
                          border: '1px solid var(--border)',
                          fontFamily: 'inherit'
                        }}
                      >
                        {buildStudentInviteText(classroom.class_code)}
                      </pre>
                    </div>
                  )}

                  {/* Teacher Sub-Navigation Pills */}
                  <div className="pill-bar">
                    {(
                      [
                        ['quests', `Quests (${modules.length})`],
                        ['lessons', 'Lessons'],
                        ['templates', 'Templates'],
                        ['quiz', '10-Item Quiz'],
                        ['special', 'Special Tasks'],
                        ['bonus', 'Bonus/Penalties'],
                        ['students', 'Students'],
                        ['guilds', 'Guilds'],
                        ['broadcast', 'Pop-Up Notices']
                      ] as [typeof teacherSection, string][]
                    ).map(([key, label]) => (
                      <button
                        key={key}
                        data-tour={`teacher-tab-${key}`}
                        className={`pill-btn ${
                          teacherSection === key ? 'active' : ''
                        }`}
                        onClick={async () => {
                          setTeacherSection(key);
                          if (key === 'quests') {
                            const qSubs = await teacherFetchAllQuestSubs();
                            setAllQuestSubs(qSubs);
                          }
                          if (key === 'special') {
                            const subs =
                              await teacherFetchAllSpecialTaskSubs();
                            setAllSpecialSubs(subs);
                          }
                          if (key === 'broadcast') {
                            const anns =
                              await teacherFetchAllAnnouncements();
                            setTeacherAnnouncements(anns);
                          }
                          if (key === 'guilds') {
                            setGuildNames(getLocalGuildNames());
                          }
                        }}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  {/* TEACHER SECTION 1: UNLIMITED QUESTS + REVIEW & SCORE SUBMISSIONS */}
                  {teacherSection === 'quests' && (
                    <>
                      <div className="grid-2" style={{ marginBottom: 12 }}>
                        <button
                          className={`btn ${
                            teacherQuestTab === 'manage'
                              ? 'btn-primary'
                              : 'btn-ghost'
                          }`}
                          style={{ padding: '7px 10px', fontSize: 12 }}
                          onClick={() => setTeacherQuestTab('manage')}
                        >
                          Manage Quests ({modules.length})
                        </button>
                        <button
                          className={`btn ${
                            teacherQuestTab === 'review'
                              ? 'btn-primary'
                              : 'btn-ghost'
                          }`}
                          style={{ padding: '7px 10px', fontSize: 12 }}
                          onClick={async () => {
                            setTeacherQuestTab('review');
                            setAllQuestSubs(await teacherFetchAllQuestSubs());
                          }}
                        >
                          Review Submissions ({pendingQuestReviewsCount}{' '}
                          Pending)
                        </button>
                      </div>

                      {teacherQuestTab === 'manage' ? (
                        editingModule ? (
                          <div
                            style={{
                              background: 'var(--card-alt)',
                              padding: 12,
                              borderRadius: 12
                            }}
                          >
                            <h4 style={{ marginTop: 0 }}>
                              {modules.some((m) => m.id === editingModule.id)
                                ? `Edit Quest (${editingModule.week_label})`
                                : 'Create New Quest'}
                            </h4>

                            <div className="grid-2">
                              <div>
                                <label style={{ fontSize: 12 }}>Quarter / Term</label>
                                <select
                                  className="select"
                                  value={editingModule.quarter}
                                  onChange={(e) =>
                                    setEditingModule({
                                      ...editingModule,
                                      quarter: Number(e.target.value) as GradingPeriod
                                    })
                                  }
                                >
                                  <option value={1}>Quarter 1</option>
                                  <option value={2}>Quarter 2</option>
                                  <option value={3}>Term 3</option>
                                </select>
                              </div>
                              <div>
                                <label style={{ fontSize: 12 }}>
                                  Week Label
                                </label>
                                <input
                                  className="input"
                                  placeholder="e.g., Week 9"
                                  value={editingModule.week_label}
                                  onChange={(e) =>
                                    setEditingModule({
                                      ...editingModule,
                                      week_label: e.target.value
                                    })
                                  }
                                />
                              </div>
                            </div>

                            <label style={{ fontSize: 12 }}>Quest Title</label>
                            <input
                              className="input"
                              placeholder="Enter quest title..."
                              value={editingModule.title}
                              onChange={(e) =>
                                setEditingModule({
                                  ...editingModule,
                                  title: e.target.value
                                })
                              }
                            />

                            <label style={{ fontSize: 12 }}>Summary</label>
                            <textarea
                              className="textarea"
                              rows={2}
                              placeholder="Brief mission overview..."
                              value={editingModule.summary}
                              onChange={(e) =>
                                setEditingModule({
                                  ...editingModule,
                                  summary: e.target.value
                                })
                              }
                            />

                            <label style={{ fontSize: 12 }}>
                              Performance Task Prompt
                            </label>
                            <textarea
                              className="textarea"
                              rows={2}
                              placeholder="What should students submit?"
                              value={editingModule.task_prompt}
                              onChange={(e) =>
                                setEditingModule({
                                  ...editingModule,
                                  task_prompt: e.target.value
                                })
                              }
                            />

                            <div className="grid-2">
                              <div>
                                <label style={{ fontSize: 12 }}>
                                  Base XP on Submit
                                </label>
                                <input
                                  className="input"
                                  type="number"
                                  min={0}
                                  value={editingModule.xp_reward}
                                  onChange={(e) =>
                                    setEditingModule({
                                      ...editingModule,
                                      xp_reward: Number(e.target.value)
                                    })
                                  }
                                />
                              </div>
                              <div>
                                <label style={{ fontSize: 12 }}>
                                  Civic Attribute
                                </label>
                                <select
                                  className="select"
                                  value={editingModule.stat_focus}
                                  onChange={(e) =>
                                    setEditingModule({
                                      ...editingModule,
                                      stat_focus: e.target.value as CivicStatKey
                                    })
                                  }
                                >
                                  <option value="kaalaman">Kaalaman</option>
                                  <option value="pagsusuri">Pagsusuri</option>
                                  <option value="pakikiisa">Pakikiisa</option>
                                  <option value="pagkilos">Pagkilos</option>
                                </select>
                              </div>
                            </div>

                            <label
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 8,
                                fontSize: 13,
                                marginBottom: 8
                              }}
                            >
                              <input
                                type="checkbox"
                                checked={editingModule.allow_image}
                                onChange={(e) =>
                                  setEditingModule({
                                    ...editingModule,
                                    allow_image: e.target.checked
                                  })
                                }
                              />
                              Enable Student Photo Upload for this Quest
                            </label>

                            <label
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 8,
                                fontSize: 13,
                                marginBottom: 12
                              }}
                            >
                              <input
                                type="checkbox"
                                checked={editingModule.is_unlocked}
                                onChange={(e) =>
                                  setEditingModule({
                                    ...editingModule,
                                    is_unlocked: e.target.checked
                                  })
                                }
                              />
                              Unlock Immediately for Students
                            </label>

                            <div className="grid-2">
                              <button
                                className="btn btn-ghost"
                                onClick={() => setEditingModule(null)}
                              >
                                Cancel
                              </button>
                              <button
                                className="btn btn-accent"
                                onClick={async () => {
                                  if (
                                    !editingModule.title.trim() ||
                                    !editingModule.task_prompt.trim()
                                  ) {
                                    alert(
                                      'Please enter a Quest Title and Performance Task Prompt.'
                                    );
                                    return;
                                  }
                                  const updated = await teacherSaveModule({
                                    ...editingModule,
                                    title: editingModule.title.trim(),
                                    week_label:
                                      editingModule.week_label.trim() ||
                                      `Week ${modules.length + 1}`,
                                    summary:
                                      editingModule.summary.trim() ||
                                      editingModule.task_prompt.trim(),
                                    task_prompt:
                                      editingModule.task_prompt.trim()
                                  });
                                  setModules(updated);
                                  setEditingModule(null);
                                }}
                              >
                                Save Quest
                              </button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <button
                              className="btn btn-accent"
                              style={{ marginBottom: 10 }}
                              onClick={() =>
                                setEditingModule({
                                  id: `mod-${Date.now()}`,
                                  quarter: 1,
                                  week_label: `Week ${modules.length + 1}`,
                                  title: '',
                                  summary: '',
                                  task_prompt: '',
                                  xp_reward: 100,
                                  stat_focus: 'kaalaman',
                                  allow_image: false,
                                  is_unlocked: true,
                                  sort_order: modules.length + 1
                                })
                              }
                            >
                              <PlusCircle size={15} /> Add New Quest
                            </button>

                            {modules.map((m) => (
                              <div
                                key={m.id}
                                style={{
                                  padding: '10px 0',
                                  borderBottom: '1px solid var(--border)'
                                }}
                              >
                                <div className="row-between">
                                  <div style={{ fontSize: 12 }}>
                                    <strong>
                                      {periodLabel(m.quarter)} {m.week_label}:
                                    </strong>{' '}
                                    {m.title}{' '}
                                    {m.allow_image && (
                                      <span style={{ color: '#38bdf8' }}>
                                        [📷]
                                      </span>
                                    )}
                                  </div>
                                  <span
                                    style={{
                                      fontSize: 11,
                                      color: '#f59e0b',
                                      fontWeight: 700
                                    }}
                                  >
                                    +{m.xp_reward} XP
                                  </span>
                                </div>
                                <div
                                  style={{
                                    display: 'flex',
                                    gap: 6,
                                    marginTop: 6,
                                    flexWrap: 'wrap'
                                  }}
                                >
                                  <button
                                    className="btn btn-ghost"
                                    style={{
                                      padding: '5px 10px',
                                      fontSize: 11
                                    }}
                                    onClick={() => setEditingModule(m)}
                                  >
                                    <Edit3 size={12} /> Edit / Photo
                                  </button>
                                  <button
                                    className="btn btn-ghost"
                                    style={{
                                      padding: '5px 10px',
                                      fontSize: 11,
                                      color: m.is_unlocked
                                        ? '#34d399'
                                        : '#fbbf24'
                                    }}
                                    onClick={async () => {
                                      const next = await teacherSaveModule({
                                        ...m,
                                        is_unlocked: !m.is_unlocked
                                      });
                                      setModules(next);
                                    }}
                                  >
                                    {m.is_unlocked ? (
                                      <>
                                        <Unlock size={12} /> Unlocked
                                      </>
                                    ) : (
                                      <>
                                        <Lock size={12} /> Locked
                                      </>
                                    )}
                                  </button>
                                  <button
                                    className="btn btn-ghost"
                                    style={{
                                      padding: '5px 10px',
                                      fontSize: 11,
                                      color: '#f87171'
                                    }}
                                    onClick={async () => {
                                      if (
                                        confirm(
                                          `Delete quest "${m.title}"? This removes it from the quest list.`
                                        )
                                      ) {
                                        const next = await teacherDeleteModule(
                                          m.id
                                        );
                                        setModules(next);
                                      }
                                    }}
                                  >
                                    <Trash2 size={12} /> Delete
                                  </button>
                                </div>
                              </div>
                            ))}
                          </>
                        )
                      ) : (
                        /* REVIEW & SCORE SUBMITTED QUESTS (ADDITIONAL XP) */
                        <>
                          <div className="row-between" style={{ marginBottom: 8 }}>
                            <span style={{ fontSize: 12, color: 'var(--muted)' }}>
                              Award extra bonus XP & feedback for quality work.
                            </span>
                            <button
                              className="btn btn-ghost"
                              style={{ padding: '4px 8px', fontSize: 11 }}
                              onClick={async () =>
                                setAllQuestSubs(
                                  await teacherFetchAllQuestSubs()
                                )
                              }
                            >
                              <RefreshCw size={12} /> Refresh
                            </button>
                          </div>

                          {allQuestSubs.length === 0 ? (
                            <p style={{ fontSize: 12, color: 'var(--muted)' }}>
                              No quest submissions yet.
                            </p>
                          ) : (
                            allQuestSubs.map((sub) => {
                              const matchedQuest = modules.find(
                                (m) => m.id === sub.reference_id
                              );
                              const questTitle =
                                matchedQuest?.title || sub.reference_id;
                              const isReviewed =
                                sub.review_status === 'reviewed';
                              const bonusInput =
                                questBonusScores[sub.id] ?? 20;
                              const feedbackInput =
                                questFeedbackNotes[sub.id] ?? '';

                              return (
                                <div
                                  key={sub.id}
                                  style={{
                                    padding: 10,
                                    borderRadius: 10,
                                    border: '1px solid var(--border)',
                                    marginBottom: 10,
                                    background: 'var(--card-alt)'
                                  }}
                                >
                                  <div className="row-between">
                                    <strong style={{ fontSize: 13 }}>
                                      {sub.student_name}{' '}
                                      {sub.student_section
                                        ? `(${sub.student_section})`
                                        : ''}
                                    </strong>
                                    <span
                                      className="badge"
                                      style={{
                                        color: isReviewed
                                          ? '#34d399'
                                          : '#fbbf24'
                                      }}
                                    >
                                      {isReviewed
                                        ? `REVIEWED (+${sub.bonus_xp} Bonus XP)`
                                        : 'PENDING REVIEW'}
                                    </span>
                                  </div>

                                  <div
                                    style={{
                                      fontSize: 11,
                                      color: '#60a5fa',
                                      fontWeight: 700,
                                      marginTop: 4
                                    }}
                                  >
                                    Quest: {questTitle} (Base: +{sub.xp_earned}{' '}
                                    XP)
                                  </div>

                                  <p
                                    style={{
                                      fontSize: 12.5,
                                      margin: '8px 0',
                                      whiteSpace: 'pre-line',
                                      background: 'var(--card)',
                                      padding: 8,
                                      borderRadius: 8
                                    }}
                                  >
                                    {sub.response_text || '(No text provided)'}
                                  </p>

                                  {sub.image_data && (
                                    <img
                                      src={sub.image_data}
                                      alt="Student quest proof"
                                      className="preview-img"
                                    />
                                  )}

                                  {isReviewed ? (
                                    <div
                                      style={{
                                        fontSize: 12,
                                        color: '#34d399',
                                        marginTop: 6
                                      }}
                                    >
                                      ✓ Scored +{sub.bonus_xp} additional XP
                                      {sub.teacher_feedback
                                        ? ` — "${sub.teacher_feedback}"`
                                        : ''}
                                    </div>
                                  ) : (
                                    <div style={{ marginTop: 8 }}>
                                      <label style={{ fontSize: 11 }}>
                                        Additional XP Score (0 = base XP only)
                                      </label>
                                      <input
                                        className="input"
                                        type="number"
                                        min={0}
                                        value={bonusInput}
                                        onChange={(e) =>
                                          setQuestBonusScores((prev) => ({
                                            ...prev,
                                            [sub.id]: Number(e.target.value)
                                          }))
                                        }
                                      />
                                      <input
                                        className="input"
                                        placeholder="Optional teacher feedback note..."
                                        value={feedbackInput}
                                        onChange={(e) =>
                                          setQuestFeedbackNotes((prev) => ({
                                            ...prev,
                                            [sub.id]: e.target.value
                                          }))
                                        }
                                      />
                                      <button
                                        className="btn btn-accent"
                                        onClick={async () => {
                                          const ok =
                                            await teacherReviewQuestSub(
                                              sub,
                                              questTitle,
                                              bonusInput,
                                              feedbackInput
                                            );
                                          if (!ok) {
                                            alert(
                                              'Could not save review. Check internet connection.'
                                            );
                                            return;
                                          }
                                          alert(
                                            bonusInput > 0
                                              ? `Reviewed! +${Math.floor(
                                                  bonusInput
                                                )} additional XP sent to ${
                                                  sub.student_name
                                                }.`
                                              : 'Quest marked as reviewed!'
                                          );
                                          setAllQuestSubs(
                                            await teacherFetchAllQuestSubs()
                                          );
                                          if (student && sub.student_id === student.id) {
                                            await handleSync();
                                          }
                                        }}
                                      >
                                        <CheckCircle2 size={15} /> Complete
                                        Review (+
                                        {Math.max(0, Math.floor(bonusInput))}{' '}
                                        Bonus XP)
                                      </button>
                                    </div>
                                  )}
                                </div>
                              );
                            })
                          )}
                        </>
                      )}
                    </>
                  )}

                  {/* TEACHER SECTION: PRE-LOADED AP 9 & AP 10 TEMPLATES */}
                  {teacherSection === 'templates' && (
                    <TeacherTemplateLibrary
                      onLoadLesson={async (lesson, unlockImmediately) => {
                        const updated = await teacherSaveLesson({
                          ...lesson,
                          is_unlocked: unlockImmediately,
                          sort_order: lesson.sort_order ?? reviewers.length + 1
                        });
                        setReviewers(updated);
                      }}
                      onPublishQuiz={async (tplQuiz) => {
                        const res = await teacherSaveWeeklyQuiz(tplQuiz, {
                          archivePrevious: true
                        });
                        setQuiz(res.quiz);
                        if (res.archived) setQuizArchive(res.archived);
                        setQuizWeekEdit(res.quiz.week_label);
                        setQuizTitleEdit(res.quiz.title);
                        setQuizXpPerQEdit(res.quiz.xp_per_question || 10);
                      }}
                    />
                  )}

                  {/* TEACHER SECTION 2: UNLIMITED INTERACTIVE LESSONS EDITOR */}
                  {teacherSection === 'lessons' &&
                    (editingLesson ? (
                      <TeacherLessonEditor
                        initialLesson={editingLesson}
                        onCancel={() => setEditingLesson(null)}
                        onSave={async (savedLesson) => {
                          const updated = await teacherSaveLesson(savedLesson);
                          setReviewers(updated);
                          setEditingLesson(null);
                        }}
                      />
                    ) : (
                      <>
                        <button
                          type="button"
                          className="btn btn-accent"
                          style={{ marginBottom: 10 }}
                          onClick={() =>
                            setEditingLesson({
                              id: `lesson-${Date.now()}`,
                              module_id: 'custom',
                              quarter: 1,
                              week_label: `Week ${reviewers.length + 1}`,
                              title: '',
                              key_terms: '',
                              content: '',
                              slides: [],
                              is_unlocked: true,
                              sort_order: reviewers.length + 1
                            })
                          }
                        >
                          <PlusCircle size={15} /> Add New Lesson
                        </button>

                        {reviewers.length === 0 ? (
                          <p style={{ fontSize: 12, color: 'var(--muted)' }}>
                            No lessons yet. Tap &ldquo;Add New Lesson&rdquo; to build or generate one with AI.
                          </p>
                        ) : (
                          reviewers.map((lesson) => (
                            <div
                              key={lesson.id}
                              style={{
                                padding: '10px 0',
                                borderBottom: '1px solid var(--border)'
                              }}
                            >
                              <div className="row-between">
                                <div style={{ fontSize: 12.5, fontWeight: 700 }}>
                                  {lesson.title}
                                </div>
                                <span className="badge" style={{ color: '#38bdf8', fontSize: 10.5 }}>
                                  {lesson.slides && lesson.slides.length > 0
                                    ? `${lesson.slides.length} slides`
                                    : 'Text'}
                                </span>
                              </div>
                              <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>
                                {periodLabel(lesson.quarter)} • {lesson.week_label}
                              </div>
                              <div
                                style={{
                                  display: 'flex',
                                  gap: 6,
                                  marginTop: 6,
                                  flexWrap: 'wrap'
                                }}
                              >
                                <button
                                  type="button"
                                  className="btn btn-ghost"
                                  style={{ padding: '5px 10px', fontSize: 11 }}
                                  onClick={() => setEditingLesson(lesson)}
                                >
                                  <Edit3 size={12} /> Edit / AI / Slides
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-ghost"
                                  style={{
                                    padding: '5px 10px',
                                    fontSize: 11,
                                    color: lesson.is_unlocked
                                      ? '#34d399'
                                      : '#fbbf24'
                                  }}
                                  onClick={async () => {
                                    const next = await teacherSaveLesson({
                                      ...lesson,
                                      is_unlocked: !lesson.is_unlocked
                                    });
                                    setReviewers(next);
                                  }}
                                >
                                  {lesson.is_unlocked ? (
                                    <>
                                      <Unlock size={12} /> Unlocked
                                    </>
                                  ) : (
                                    <>
                                      <Lock size={12} /> Locked
                                    </>
                                  )}
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-ghost"
                                  style={{
                                    padding: '5px 10px',
                                    fontSize: 11,
                                    color: '#f87171'
                                  }}
                                  onClick={async () => {
                                    if (
                                      !confirm(
                                        `Delete lesson "${lesson.title}"?`
                                      )
                                    )
                                      return;
                                    const next = await teacherDeleteLesson(
                                      lesson.id
                                    );
                                    setReviewers(next);
                                    if (activeLesson?.id === lesson.id) {
                                      setActiveLesson(null);
                                    }
                                  }}
                                >
                                  <Trash2 size={12} /> Delete
                                </button>
                              </div>
                            </div>
                          ))
                        )}
                      </>
                    ))}

                  {/* TEACHER SECTION 3: 10-ITEM QUIZ & XP PER QUESTION */}
                  {teacherSection === 'quiz' && (
                    <>
                      <label style={{ fontSize: 12 }}>Week Label</label>
                      <input
                        className="input"
                        value={quizWeekEdit}
                        onChange={(e) => setQuizWeekEdit(e.target.value)}
                      />
                      <label style={{ fontSize: 12 }}>Quiz Title</label>
                      <input
                        className="input"
                        value={quizTitleEdit}
                        onChange={(e) => setQuizTitleEdit(e.target.value)}
                      />
                      <label style={{ fontSize: 12 }}>
                        XP Awarded Per Correct Question (e.g., 10 XP × 10 items
                        = 100 XP)
                      </label>
                      <input
                        className="input"
                        type="number"
                        min={1}
                        value={quizXpPerQEdit}
                        onChange={(e) =>
                          setQuizXpPerQEdit(Number(e.target.value))
                        }
                      />
                      <div style={{ marginTop: 8 }}>
                        <label
                          style={{
                            fontSize: 11,
                            color: 'var(--muted)',
                            display: 'block',
                            marginBottom: 4
                          }}
                        >
                          Time Limit Per Question (seconds)
                        </label>
                        <select
                          value={quizTimerSec}
                          onChange={async (e) => {
                            const sec = Number(e.target.value);
                            const saved = await teacherSetQuizTimer(sec);
                            setQuizTimerSec(saved);
                          }}
                          style={{
                            width: '100%',
                            padding: 8,
                            borderRadius: 8
                          }}
                        >
                          <option value={30}>
                            30 seconds (Fast / Anti-Lookup)
                          </option>
                          <option value={45}>45 seconds (Recommended)</option>
                          <option value={60}>60 seconds (Standard)</option>
                          <option value={90}>
                            90 seconds (Extended Reading)
                          </option>
                        </select>
                      </div>
                      <button
                        className="btn btn-primary"
                        style={{ marginBottom: 12 }}
                        onClick={async () => {
                          const res = await teacherSaveWeeklyQuiz(
                            {
                              ...quiz,
                              week_label: quizWeekEdit,
                              title: quizTitleEdit,
                              xp_per_question: Math.max(1, quizXpPerQEdit)
                            },
                            { archivePrevious: true }
                          );
                          setQuiz(res.quiz);
                          if (res.archived) setQuizArchive(res.archived);
                          alert(
                            res.synced
                              ? 'Quiz settings & XP per question synced to server!'
                              : `Saved locally, but server sync failed: ${res.error}`
                          );
                        }}
                      >
                        Save Quiz Settings ({quiz.questions.length} Items ×{' '}
                        {quizXpPerQEdit} XP)
                      </button>

                        {/* CODE-BASED BULK QUIZ IMPORTER */}
                        <div
                          style={{
                            background: 'var(--card-alt)',
                            padding: 12,
                            borderRadius: 12,
                            marginBottom: 12,
                            border: '1px solid rgba(56, 189, 248, 0.35)'
                          }}
                        >
                          <div
                            className="row-between"
                            style={{ marginBottom: 6, gap: 8 }}
                          >
                            <strong style={{ fontSize: 13, color: '#38bdf8' }}>
                              <Code
                                size={14}
                                style={{ display: 'inline', verticalAlign: '-2px' }}
                              />{' '}
                              Quick Import via AI Quiz Code
                            </strong>
                            <button
                              type="button"
                              className="btn btn-ghost"
                              style={{ padding: '4px 8px', fontSize: 11 }}
                              onClick={async () => {
                                try {
                                  await navigator.clipboard.writeText(
                                    AI_QUIZ_PROMPT_TEMPLATE
                                  );
                                  setPromptCopied(true);
                                  setTimeout(
                                    () => setPromptCopied(false),
                                    2500
                                  );
                                } catch {
                                  alert(AI_QUIZ_PROMPT_TEMPLATE);
                                }
                              }}
                            >
                              <Copy
                                size={12}
                                style={{ display: 'inline', verticalAlign: '-2px' }}
                              />{' '}
                              {promptCopied ? 'Prompt Copied!' : 'Copy AI Prompt'}
                            </button>
                          </div>

                          <p
                            style={{
                              fontSize: 11,
                              color: 'var(--muted)',
                              marginTop: 0
                            }}
                          >
                            1. Tap <strong>Copy AI Prompt</strong>, paste it to AI
                            with your lesson/topic. 2. Paste the generated JSON
                            code below to publish instantly.
                          </p>

                          <textarea
                            className="textarea"
                            rows={5}
                            style={{
                              fontFamily: 'monospace',
                              fontSize: 11.5
                            }}
                            placeholder='Paste AI-generated JSON quiz code here (e.g., { "week_label": "Week 2", "title": "...", "questions": [...] })...'
                            value={quizCodeInput}
                            onChange={(e) => setQuizCodeInput(e.target.value)}
                          />

                          <div className="grid-2">
                            <button
                              type="button"
                              className="btn btn-ghost"
                              onClick={async () => {
                                try {
                                  const imported =
                                    parseQuizCodePayload(quizCodeInput);
                                  const nextWeek =
                                    imported.week_label || quizWeekEdit;
                                  const nextTitle = imported.title || quizTitleEdit;
                                  const nextXp =
                                    imported.xp_per_question ||
                                    Math.max(1, quizXpPerQEdit);

                                  const res = await teacherSaveWeeklyQuiz({
                                    ...quiz,
                                    week_label: nextWeek,
                                    title: nextTitle,
                                    xp_per_question: nextXp,
                                    questions: [
                                      ...quiz.questions,
                                      ...imported.questions
                                    ]
                                  });
                                  setQuiz(res.quiz);
                                  setQuizWeekEdit(res.quiz.week_label);
                                  setQuizTitleEdit(res.quiz.title);
                                  setQuizXpPerQEdit(
                                    res.quiz.xp_per_question || 10
                                  );
                                  setQuizCodeInput('');
                                  alert(
                                    res.synced
                                      ? `Appended ${imported.questions.length} questions (${res.quiz.questions.length} total) & synced to server!`
                                      : `Appended locally, but server sync failed: ${res.error}`
                                  );
                                } catch (err) {
                                  alert(
                                    err instanceof Error
                                      ? err.message
                                      : 'Invalid quiz code.'
                                  );
                                }
                              }}
                            >
                              <PlusCircle size={14} /> Append Items
                            </button>

                            <button
                              type="button"
                              className="btn btn-accent"
                              onClick={async () => {
                                try {
                                  const imported =
                                    parseQuizCodePayload(quizCodeInput);
                                  const nextWeek =
                                    imported.week_label || quizWeekEdit;
                                  const nextTitle = imported.title || quizTitleEdit;
                                  const nextXp =
                                    imported.xp_per_question ||
                                    Math.max(1, quizXpPerQEdit);

                                  const res = await teacherSaveWeeklyQuiz(
                                    {
                                      ...quiz,
                                      week_label: nextWeek,
                                      title: nextTitle,
                                      xp_per_question: nextXp,
                                      questions: imported.questions
                                    },
                                    { archivePrevious: true }
                                  );
                                  setQuiz(res.quiz);
                                  if (res.archived) setQuizArchive(res.archived);
                                  setQuizWeekEdit(res.quiz.week_label);
                                  setQuizTitleEdit(res.quiz.title);
                                  setQuizXpPerQEdit(
                                    res.quiz.xp_per_question || 10
                                  );
                                  setQuizCodeInput('');
                                  alert(
                                    res.synced
                                      ? `Published "${res.quiz.title}" (${res.quiz.questions.length} items) to server! Previous quiz was archived for students who haven't taken it yet.`
                                      : `Saved locally, but server sync failed: ${res.error}`
                                  );
                                } catch (err) {
                                  alert(
                                    err instanceof Error
                                      ? err.message
                                      : 'Invalid quiz code.'
                                  );
                                }
                              }}
                            >
                              Replace Entire Quiz
                            </button>
                          </div>
                        </div>

                      <div
                        style={{
                          background: 'var(--card-alt)',
                          padding: 10,
                          borderRadius: 12
                        }}
                      >
                        <div
                          style={{
                            fontSize: 12,
                            fontWeight: 700,
                            marginBottom: 6
                          }}
                        >
                          Add Question ({quiz.questions.length}/10 Active)
                        </div>
                        <input
                          className="input"
                          placeholder="Question prompt..."
                          value={newQText}
                          onChange={(e) => setNewQText(e.target.value)}
                        />
                        {newOpts.map((opt, idx) => (
                          <input
                            key={idx}
                            className="input"
                            placeholder={`Option ${idx + 1}`}
                            value={opt}
                            onChange={(e) => {
                              const copy = [...newOpts];
                              copy[idx] = e.target.value;
                              setNewOpts(copy);
                            }}
                          />
                        ))}
                        <label style={{ fontSize: 12 }}>Correct Option</label>
                        <select
                          className="select"
                          value={newCorrect}
                          onChange={(e) =>
                            setNewCorrect(Number(e.target.value))
                          }
                        >
                          <option value={0}>Option 1</option>
                          <option value={1}>Option 2</option>
                          <option value={2}>Option 3</option>
                          <option value={3}>Option 4</option>
                        </select>
                        <label style={{ fontSize: 12 }}>Civic Attribute</label>
                        <select
                          className="select"
                          value={newStat}
                          onChange={(e) =>
                            setNewStat(e.target.value as CivicStatKey)
                          }
                        >
                          <option value="kaalaman">Kaalaman</option>
                          <option value="pagsusuri">Pagsusuri</option>
                          <option value="pakikiisa">Pakikiisa</option>
                          <option value="pagkilos">Pagkilos</option>
                        </select>
                        <input
                          className="input"
                          placeholder="Explanation..."
                          value={newExplain}
                          onChange={(e) => setNewExplain(e.target.value)}
                        />
                        <button
                          className="btn btn-accent"
                          onClick={async () => {
                            if (
                              !newQText.trim() ||
                              newOpts.some((o) => !o.trim())
                            ) {
                              alert('Fill out the question and all 4 options.');
                              return;
                            }
                            const added: QuizQuestion = {
                              id: `q-${Date.now()}`,
                              question_text: newQText.trim(),
                              options: newOpts.map((o) => o.trim()),
                              correct_index: newCorrect,
                              stat_tag: newStat,
                              explanation:
                                newExplain.trim() ||
                                'Aligned with SHS Citizenship & Civic Engagement.'
                            };
                            const res = await teacherSaveWeeklyQuiz({
                              ...quiz,
                              week_label: quizWeekEdit,
                              title: quizTitleEdit,
                              xp_per_question: Math.max(1, quizXpPerQEdit),
                              questions: [...quiz.questions, added]
                            });
                            setQuiz(res.quiz);
                            setNewQText('');
                            setNewOpts(['', '', '', '']);
                            setNewExplain('');
                            alert(
                              res.synced
                                ? 'Question added & synced!'
                                : 'Saved locally: ' + res.error
                            );
                          }}
                        >
                          <PlusCircle size={15} /> Add Question
                        </button>
                      </div>

                      {/* Existing Questions List with Delete Button */}
                      <div style={{ marginTop: 12 }}>
                        {quiz.questions.map((item, i) => (
                          <div
                            key={item.id}
                            className="row-between"
                            style={{
                              padding: '8px 0',
                              borderBottom: '1px solid var(--border)',
                              fontSize: 12
                            }}
                          >
                            <span>
                              <strong>{i + 1}.</strong> {item.question_text}
                            </span>
                            <button
                              className="btn btn-ghost"
                              style={{ padding: '4px 8px', color: '#ef4444' }}
                              onClick={async () => {
                                const filtered = quiz.questions.filter(
                                  (q) => q.id !== item.id
                                );
                                const res = await teacherSaveWeeklyQuiz({
                                  ...quiz,
                                  questions: filtered
                                });
                                setQuiz(res.quiz);
                                if (!res.synced) {
                                  alert(
                                    res.error ||
                                      'Quiz saved locally, but server sync failed.'
                                  );
                                }
                              }}
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        ))}
                      </div>

                      {/* ARCHIVED / PREVIOUS QUIZZES */}
                      <div
                        style={{
                          marginTop: 14,
                          background: 'var(--card-alt)',
                          padding: 10,
                          borderRadius: 12,
                          border: '1px solid var(--border)'
                        }}
                      >
                        <div className="row-between" style={{ marginBottom: 8 }}>
                          <strong style={{ fontSize: 12, color: '#f59e0b' }}>
                            <History
                              size={13}
                              style={{ display: 'inline', verticalAlign: '-2px' }}
                            />{' '}
                            Previous / Archived Quizzes ({quizArchive.length})
                          </strong>
                          <button
                            type="button"
                            className="btn btn-ghost"
                            style={{ width: 'auto', padding: '4px 8px', fontSize: 11 }}
                            onClick={async () => {
                              if (quiz.questions.length === 0) {
                                alert('No questions in the current quiz to archive.');
                                return;
                              }
                              const next = await teacherArchiveQuiz(quiz);
                              setQuizArchive(next);
                              alert(
                                `Archived "${quiz.title}" (${quiz.week_label}). Students who haven't taken it can still take it!`
                              );
                            }}
                          >
                            Archive Current
                          </button>
                        </div>
                        <p style={{ fontSize: 11, color: 'var(--muted)', marginTop: 0 }}>
                          Archived quizzes remain open for students who haven&apos;t taken them yet.
                        </p>
                        {quizArchive.length === 0 ? (
                          <div style={{ fontSize: 11.5, color: 'var(--muted)' }}>
                            No archived quizzes yet. Publishing a new quiz automatically archives the previous one.
                          </div>
                        ) : (
                          quizArchive.map((arch) => {
                            const refId = getQuizRefId(arch);
                            return (
                              <div
                                key={refId}
                                className="row-between"
                                style={{
                                  background: 'var(--card)',
                                  padding: '8px 10px',
                                  borderRadius: 8,
                                  marginBottom: 6,
                                  fontSize: 12
                                }}
                              >
                                <div>
                                  <strong>{arch.title}</strong>
                                  <div style={{ fontSize: 10.5, color: 'var(--muted)' }}>
                                    {arch.week_label} • {arch.questions.length} items •{' '}
                                    {arch.xp_per_question || 10} XP/pt
                                  </div>
                                </div>
                                <button
                                  type="button"
                                  className="btn btn-ghost"
                                  style={{ width: 'auto', padding: '4px 8px', color: '#f87171' }}
                                  onClick={async () => {
                                    if (!confirm(`Remove archived quiz "${arch.title}"?`)) return;
                                    const next = await teacherDeleteArchivedQuiz(refId);
                                    setQuizArchive(next);
                                  }}
                                >
                                  <Trash2 size={12} />
                                </button>
                              </div>
                            );
                          })
                        )}
                      </div>
                    </>
                  )}

                  {/* TEACHER SECTION 4: SPECIAL TASKS CREATOR & APPROVALS */}
                  {teacherSection === 'special' && (
                    <>
                      <div
                        style={{
                          background: 'var(--card-alt)',
                          padding: 10,
                          borderRadius: 12,
                          marginBottom: 14
                        }}
                      >
                        <div
                          style={{
                            fontSize: 12,
                            fontWeight: 700,
                            marginBottom: 6
                          }}
                        >
                          Create New Special Task
                        </div>
                        <input
                          className="input"
                          placeholder="Special Task Title..."
                          value={stTitle}
                          onChange={(e) => setStTitle(e.target.value)}
                        />
                        <textarea
                          className="textarea"
                          rows={2}
                          placeholder="Instructions for students..."
                          value={stDesc}
                          onChange={(e) => setStDesc(e.target.value)}
                        />
                        <label style={{ fontSize: 12 }}>XP Reward</label>
                        <input
                          className="input"
                          type="number"
                          value={stXp}
                          onChange={(e) => setStXp(Number(e.target.value))}
                        />
                        <label
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                            fontSize: 12,
                            marginBottom: 10
                          }}
                        >
                          <input
                            type="checkbox"
                            checked={stAllowImg}
                            onChange={(e) => setStAllowImg(e.target.checked)}
                          />
                          Allow Photo Proof Upload
                        </label>
                        <button
                          className="btn btn-accent"
                          onClick={async () => {
                            if (!stTitle.trim() || !stDesc.trim()) return;
                            const created: SpecialTask = {
                              id: `st-${Date.now()}`,
                              title: stTitle.trim(),
                              description: stDesc.trim(),
                              xp_reward: stXp,
                              stat_focus: 'pagkilos',
                              allow_image: stAllowImg,
                              is_active: true
                            };
                            const next = await teacherCreateSpecialTask(
                              created
                            );
                            setSpecialTasks(next);
                            setStTitle('');
                            setStDesc('');
                            alert('Special Task published to students!');
                          }}
                        >
                          <PlusCircle size={15} /> Publish Special Task
                        </button>
                      </div>

                      {specialTasks.length > 0 && (
                        <div style={{ marginBottom: 14 }}>
                          <h4 style={{ margin: '8px 0' }}>Published Special Tasks</h4>
                          {specialTasks.map((task) => (
                            <div
                              key={task.id}
                              className="row-between"
                              style={{
                                background: 'var(--card-alt)',
                                border: '1px solid var(--border)',
                                borderRadius: 10,
                                padding: '8px 10px',
                                marginBottom: 6
                              }}
                            >
                              <div style={{ fontSize: 12 }}>
                                <strong>{task.title}</strong>
                                <div style={{ color: 'var(--muted)' }}>
                                  +{task.xp_reward} XP
                                </div>
                              </div>
                              <button
                                className="btn"
                                style={{
                                  width: 'auto',
                                  padding: '6px 10px',
                                  color: 'var(--danger)',
                                  borderColor: 'var(--danger)',
                                  fontSize: 12,
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: 4
                                }}
                                onClick={async () => {
                                  if (!window.confirm(`Delete special task "${task.title}"?`)) return;
                                  const nextTasks =
                                    await teacherDeleteSpecialTask(task.id);
                                  setSpecialTasks(nextTasks);
                                }}
                              >
                                <Trash2 size={13} /> Delete
                              </button>
                            </div>
                          ))}
                        </div>
                      )}

                      <h4 style={{ margin: '8px 0' }}>
                        Student Submissions for Approval (
                        {allSpecialSubs.length})
                      </h4>
                      {allSpecialSubs.length === 0 ? (
                        <p style={{ fontSize: 12, color: 'var(--muted)' }}>
                          No special task submissions yet.
                        </p>
                      ) : (
                        allSpecialSubs.map((sub) => (
                          <div
                            key={sub.id}
                            style={{
                              padding: 10,
                              borderRadius: 10,
                              border: '1px solid var(--border)',
                              marginBottom: 8
                            }}
                          >
                            <div className="row-between">
                              <strong style={{ fontSize: 13 }}>
                                {sub.student_name}
                              </strong>
                              <span className="badge">
                                {sub.status.toUpperCase()} (+{sub.xp_reward} XP)
                              </span>
                            </div>
                            <p style={{ fontSize: 12, margin: '6px 0' }}>
                              {sub.response_text}
                            </p>
                            {sub.image_data && (
                              <img
                                src={sub.image_data}
                                alt="Student submission"
                                className="preview-img"
                              />
                            )}
                            {sub.status === 'pending' && (
                              <div className="grid-2">
                                <button
                                  className="btn btn-ghost"
                                  style={{ color: '#f87171' }}
                                  onClick={async () => {
                                    await teacherReviewSpecialTaskSub(
                                      sub.id,
                                      'rejected'
                                    );
                                    setAllSpecialSubs(
                                      await teacherFetchAllSpecialTaskSubs()
                                    );
                                  }}
                                >
                                  Reject
                                </button>
                                <button
                                  className="btn btn-primary"
                                  onClick={async () => {
                                    await teacherReviewSpecialTaskSub(
                                      sub.id,
                                      'approved'
                                    );
                                    setAllSpecialSubs(
                                      await teacherFetchAllSpecialTaskSubs()
                                    );
                                  }}
                                >
                                  Approve (+{sub.xp_reward} XP)
                                </button>
                              </div>
                            )}
                          </div>
                        ))
                      )}
                    </>
                  )}

                  {/* TEACHER SECTION 5: BONUS, PENALTIES & PIN RESET */}
                  {teacherSection === 'bonus' && (
                    <>
                      <div
                        style={{
                          background: 'var(--card-alt)',
                          padding: 12,
                          borderRadius: 12,
                          marginBottom: 12
                        }}
                      >
                        <div className="row-between" style={{ marginBottom: 6 }}>
                          <strong style={{ fontSize: 13 }}>
                            <Gift size={14} style={{ display: 'inline' }} />{' '}
                            Issue Student Bonus or Penalty
                          </strong>
                        </div>
                        <p style={{ fontSize: 11, color: 'var(--muted)' }}>
                          Triggers an instant pop-up notice on the student’s
                          device when they sync or log in.
                        </p>

                        <label style={{ fontSize: 12 }}>Select Student</label>
                        <select
                          className="select"
                          value={targetStudentId}
                          onChange={(e) => setTargetStudentId(e.target.value)}
                        >
                          {(leaderboard.length > 0
                            ? leaderboard
                            : student
                            ? [student]
                            : []
                          ).map((st) => (
                            <option key={st.id} value={st.id}>
                              {st.full_name} ({st.section} • {st.xp} XP)
                            </option>
                          ))}
                        </select>

                        <label style={{ fontSize: 12 }}>Action Type</label>
                        <select
                          className="select"
                          value={adjType}
                          onChange={(e) =>
                            setAdjType(e.target.value as 'bonus' | 'penalty')
                          }
                        >
                          <option value="bonus">Bonus (+XP Reward)</option>
                          <option value="penalty">
                            Penalty (-XP Deduction)
                          </option>
                        </select>

                        <label style={{ fontSize: 12 }}>XP Amount</label>
                        <input
                          className="input"
                          type="number"
                          min={1}
                          value={adjAmount}
                          onChange={(e) => setAdjAmount(Number(e.target.value))}
                        />

                        <label style={{ fontSize: 12 }}>
                          Reason (Displayed in Pop-Up)
                        </label>
                        <input
                          className="input"
                          placeholder={
                            adjType === 'bonus'
                              ? 'e.g., for helping clean the classroom'
                              : 'e.g., for being noisy during discussion'
                          }
                          value={adjReason}
                          onChange={(e) => setAdjReason(e.target.value)}
                        />

                        <button
                          className="btn btn-accent"
                          onClick={async () => {
                            const roster =
                              leaderboard.length > 0 ? leaderboard : student ? [student] : [];
                            const chosen =
                              roster.find((s) => s.id === targetStudentId) ||
                              roster[0];
                            if (!chosen || !adjReason.trim()) {
                              alert(
                                'Please select a student and enter a reason.'
                              );
                              return;
                            }
                            const delta =
                              adjType === 'bonus'
                                ? Math.abs(adjAmount)
                                : -Math.abs(adjAmount);

                            await teacherCreateXpAdjustment({
                              id: `adj-${Date.now()}`,
                              student_id: chosen.id,
                              student_name: chosen.full_name,
                              xp_delta: delta,
                              reason: adjReason.trim(),
                              is_seen: false
                            });

                            setAdjReason('');
                            alert(
                              `${
                                delta >= 0 ? 'Bonus' : 'Penalty'
                              } (${delta} XP) queued for ${chosen.full_name}!`
                            );
                            if (student && chosen.id === student.id) {
                              await handleSync();
                            }
                          }}
                        >
                          Send {adjType === 'bonus' ? 'Bonus' : 'Penalty'} Notice
                        </button>
                      </div>

                      {/* Forgotten Student PIN Reset Tool */}
                      <div
                        style={{
                          background: 'var(--card-alt)',
                          padding: 12,
                          borderRadius: 12
                        }}
                      >
                        <strong style={{ fontSize: 13 }}>
                          🔑 Reset Forgotten Student PIN
                        </strong>
                        <p style={{ fontSize: 11, color: 'var(--muted)' }}>
                          Sets a new 4-digit login PIN for the student selected
                          above.
                        </p>
                        <input
                          className="input"
                          type="text"
                          inputMode="numeric"
                          maxLength={6}
                          placeholder="New 4-digit PIN (e.g., 1234)"
                          value={resetPinValue}
                          onChange={(e) => setResetPinValue(e.target.value)}
                        />
                        <button
                          className="btn btn-ghost"
                          style={{ width: '100%' }}
                          onClick={async () => {
                            const roster =
                              leaderboard.length > 0 ? leaderboard : student ? [student] : [];
                            const chosen =
                              roster.find((s) => s.id === targetStudentId) ||
                              roster[0];
                            if (!chosen || resetPinValue.trim().length < 4) {
                              alert('Enter at least a 4-digit PIN.');
                              return;
                            }
                            const ok = await teacherResetStudentPin(
                              chosen.id,
                              resetPinValue
                            );
                            alert(
                              ok
                                ? `PIN for ${chosen.full_name} updated to ${resetPinValue.trim()}!`
                                : 'Could not reset PIN. Check internet connection.'
                            );
                          }}
                        >
                          Update Student PIN
                        </button>
                      </div>

                      {/* Remove Test Student Account Tool */}
                      <div
                        style={{
                          background: 'var(--card-alt)',
                          padding: 12,
                          borderRadius: 12,
                          marginTop: 12,
                          border: '1px solid rgba(248, 113, 113, 0.35)'
                        }}
                      >
                        <strong style={{ fontSize: 13, color: '#f87171' }}>
                          🗑️ Remove Test Student Account
                        </strong>
                        <p style={{ fontSize: 11, color: 'var(--muted)' }}>
                          Permanently deletes the selected student profile
                          along with their quiz scores, quest submissions, and
                          XP logs.
                        </p>
                        <button
                          className="btn btn-ghost"
                          style={{
                            width: '100%',
                            color: '#f87171',
                            borderColor: 'rgba(248, 113, 113, 0.4)'
                          }}
                          onClick={async () => {
                            const roster =
                              leaderboard.length > 0
                                ? leaderboard
                                : student
                                ? [student]
                                : [];
                            const chosen =
                              roster.find((s) => s.id === targetStudentId) ||
                              roster[0];
                            if (!chosen) return;

                            if (
                              !confirm(
                                `Permanently delete "${chosen.full_name}" (${chosen.id}) and all of their test submissions? This cannot be undone.`
                              )
                            ) {
                              return;
                            }

                            const res = await teacherDeleteStudent(chosen.id);
                            if (!res.ok) {
                              alert(res.error || 'Failed to delete student.');
                              return;
                            }

                            if (student && chosen.id === student.id) {
                              logoutLocalStudent();
                              setPinCodeInput('');
                              setStudent(null);
                              alert(
                                'Test student deleted and logged out from this device.'
                              );
                              return;
                            }

                            const remaining = getCachedLeaderboard();
                            setLeaderboard(remaining);
                            setTargetStudentId(remaining[0]?.id || '');
                            await handleSync();
                            alert(
                              `"${chosen.full_name}" has been permanently removed.`
                            );
                          }}
                        >
                          <Trash2 size={14} /> Delete Selected Student
                        </button>
                      </div>
                    </>
                  )}
                  {teacherSection === 'students' && (
                    <TeacherStudentsTab
                      onRosterUpdated={() => {
                        if (navigator.onLine) handleSync();
                      }}
                    />
                  )}

                  {/* TEACHER SECTION 7: GUILDS MANAGER (RENAME) */}
                  {teacherSection === 'guilds' &&
                    (() => {
                      const roster =
                        leaderboard.length > 0 ? leaderboard : student ? [student] : [];
                      const statsMap = new Map<
                        string,
                        { count: number; totalXp: number }
                      >();
                      for (const g of guildNames) {
                        statsMap.set(g, { count: 0, totalXp: 0 });
                      }
                      for (const member of roster) {
                        const g = (member.guild || 'Independent').trim();
                        const prev = statsMap.get(g) || {
                          count: 0,
                          totalXp: 0
                        };
                        statsMap.set(g, {
                          count: prev.count + 1,
                          totalXp: prev.totalXp + (member.xp || 0)
                        });
                      }
                      const guildEntries = Array.from(statsMap.entries());

                      return (
                        <div
                          style={{
                            background: 'var(--card-alt)',
                            padding: 12,
                            borderRadius: 12
                          }}
                        >
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: 6,
                              fontWeight: 800,
                              fontSize: 13.5,
                              marginBottom: 4
                            }}
                          >
                            <Swords size={15} color="#f59e0b" /> Manage &amp;
                            Rename Guilds
                          </div>
                          <p
                            style={{
                              fontSize: 11.5,
                              color: 'var(--muted)',
                              marginTop: 0
                            }}
                          >
                            Renaming a guild updates every student in that guild
                            across the leaderboard, profiles, and new student
                            sign-up list.
                          </p>

                          {guildRenameStatus && (
                            <div
                              style={{
                                background: 'rgba(52, 211, 153, 0.14)',
                                border: '1px solid var(--success)',
                                color: '#6ee7b7',
                                padding: 8,
                                borderRadius: 8,
                                fontSize: 12,
                                marginBottom: 10
                              }}
                            >
                              {guildRenameStatus}
                            </div>
                          )}

                          {guildEntries.map(([gName, info]) => {
                            const isEditing = renamingGuild === gName;
                            return (
                              <div
                                key={gName}
                                style={{
                                  background: 'var(--card)',
                                  border: '1px solid var(--border)',
                                  borderRadius: 10,
                                  padding: 10,
                                  marginBottom: 8
                                }}
                              >
                                <div className="row-between">
                                  <div>
                                    <strong style={{ fontSize: 13 }}>
                                      {gName}
                                    </strong>
                                    <div
                                      style={{
                                        fontSize: 11,
                                        color: 'var(--muted)'
                                      }}
                                    >
                                      {info.count}{' '}
                                      {info.count === 1 ? 'member' : 'members'}{' '}
                                      • {info.totalXp.toLocaleString()} XP
                                    </div>
                                  </div>
                                  {!isEditing && (
                                    <button
                                      type="button"
                                      className="btn btn-ghost"
                                      style={{
                                        width: 'auto',
                                        padding: '5px 10px',
                                        fontSize: 11
                                      }}
                                      onClick={() => {
                                        setRenamingGuild(gName);
                                        setRenameGuildValue(gName);
                                        setGuildRenameStatus('');
                                      }}
                                    >
                                      <Edit3 size={12} /> Rename
                                    </button>
                                  )}
                                </div>

                                {isEditing && (
                                  <div style={{ marginTop: 8 }}>
                                    <input
                                      className="input"
                                      placeholder="Enter new guild name..."
                                      value={renameGuildValue}
                                      onChange={(e) =>
                                        setRenameGuildValue(e.target.value)
                                      }
                                      style={{ marginBottom: 8 }}
                                    />
                                    <div className="grid-2">
                                      <button
                                        type="button"
                                        className="btn btn-ghost"
                                        onClick={() => {
                                          setRenamingGuild(null);
                                          setRenameGuildValue('');
                                        }}
                                      >
                                        Cancel
                                      </button>
                                      <button
                                        type="button"
                                        className="btn btn-accent"
                                        disabled={guildRenameBusy}
                                        onClick={async () => {
                                          setGuildRenameBusy(true);
                                          const res = await teacherRenameGuild(
                                            gName,
                                            renameGuildValue
                                          );
                                          setGuildRenameBusy(false);
                                          if (!res.ok) {
                                            alert(
                                              res.error ||
                                                'Could not rename guild.'
                                            );
                                            return;
                                          }
                                          setGuildNames(getLocalGuildNames());
                                          setLeaderboard(getCachedLeaderboard());
                                          const updatedSt = getLocalStudent();
                                          if (updatedSt) setStudent(updatedSt);
                                          setRenamingGuild(null);
                                          setRenameGuildValue('');
                                          setGuildRenameStatus(
                                            `Renamed "${gName}" → "${renameGuildValue.trim()}" (${res.updatedCount} student${res.updatedCount === 1 ? '' : 's'} updated).`
                                          );
                                          if (navigator.onLine) {
                                            await handleSync();
                                          }
                                        }}
                                      >
                                        {guildRenameBusy
                                          ? 'Saving...'
                                          : 'Save Name'}
                                      </button>
                                    </div>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      );
                    })()}

                  {/* TEACHER SECTION 8: POP-UP ANNOUNCEMENTS BROADCAST */}
                  {teacherSection === 'broadcast' && (
                    <>
                      <div
                        style={{
                          background: 'var(--card-alt)',
                          padding: 12,
                          borderRadius: 12,
                          marginBottom: 12,
                          border: '1px solid rgba(56, 189, 248, 0.35)'
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 6,
                            fontWeight: 800,
                            fontSize: 13.5,
                            color: '#38bdf8',
                            marginBottom: 4
                          }}
                        >
                          <Megaphone size={15} /> Send Pop-Up Modal to Students
                        </div>
                        <p
                          style={{
                            fontSize: 11.5,
                            color: 'var(--muted)',
                            marginTop: 0
                          }}
                        >
                          Students automatically see this pop-up modal when they
                          connect to the app (or sync). Great for announcements,
                          updates, reminders, and urgent notices.
                        </p>

                        <label style={{ fontSize: 12 }}>Category</label>
                        <select
                          className="select"
                          value={annCategory}
                          onChange={(e) =>
                            setAnnCategory(
                              e.target.value as AnnouncementCategory
                            )
                          }
                        >
                          <option value="announcement">
                            Announcement
                          </option>
                          <option value="update">App Update</option>
                          <option value="reminder">Reminder</option>
                          <option value="urgent">Urgent Notice</option>
                          <option value="celebration">Class Highlight</option>
                        </select>

                        <label style={{ fontSize: 12 }}>Pop-Up Title</label>
                        <input
                          className="input"
                          placeholder="e.g., Week 4 Quiz Now Open!"
                          value={annTitle}
                          onChange={(e) => setAnnTitle(e.target.value)}
                        />

                        <label style={{ fontSize: 12 }}>Message</label>
                        <textarea
                          className="textarea"
                          rows={3}
                          placeholder="Write your announcement, update, or instructions for students..."
                          value={annMessage}
                          onChange={(e) => setAnnMessage(e.target.value)}
                        />

                        <div className="grid-2">
                          <div>
                            <label style={{ fontSize: 12 }}>
                              Optional Button Link
                            </label>
                            <select
                              className="select"
                              value={annActionTab}
                              onChange={(e) =>
                                setAnnActionTab(
                                  e.target.value as
                                    | 'home'
                                    | 'lessons'
                                    | 'quiz'
                                    | 'quests'
                                    | 'hub'
                                    | ''
                                )
                              }
                            >
                              <option value="">None (Dismiss only)</option>
                              <option value="lessons">Open Lessons</option>
                              <option value="quiz">Open Quiz Arena</option>
                              <option value="quests">Open Quests</option>
                              <option value="hub">Open Hub</option>
                            </select>
                          </div>
                          <div>
                            <label style={{ fontSize: 12 }}>
                              Button Label (Optional)
                            </label>
                            <input
                              className="input"
                              placeholder="e.g., Go to Quiz"
                              value={annActionLabel}
                              onChange={(e) =>
                                setAnnActionLabel(e.target.value)
                              }
                              disabled={!annActionTab}
                            />
                          </div>
                        </div>

                        <div className="grid-2">
                          <button
                            type="button"
                            className="btn btn-ghost"
                            onClick={() => {
                              if (!annTitle.trim() || !annMessage.trim()) {
                                alert('Enter a title and message to preview.');
                                return;
                              }
                              setPreviewAnnouncement({
                                id: `preview-${Date.now()}`,
                                title: annTitle.trim(),
                                message: annMessage.trim(),
                                category: annCategory,
                                action_tab: annActionTab,
                                action_label: annActionLabel.trim(),
                                is_active: true,
                                created_at: new Date().toISOString()
                              });
                            }}
                          >
                            Preview Pop-Up
                          </button>
                          <button
                            type="button"
                            className="btn btn-accent"
                            disabled={annBusy}
                            onClick={async () => {
                              if (!annTitle.trim() || !annMessage.trim()) {
                                alert('Please enter both a title and message.');
                                return;
                              }
                              setAnnBusy(true);
                              const newAnn: TeacherAnnouncement = {
                                id: `ann-${Date.now()}`,
                                title: annTitle.trim(),
                                message: annMessage.trim(),
                                category: annCategory,
                                action_tab: annActionTab,
                                action_label: annActionLabel.trim(),
                                is_active: true,
                                created_at: new Date().toISOString()
                              };
                              const res = await teacherSaveAnnouncement(newAnn);
                              setAnnBusy(false);
                              setTeacherAnnouncements(res.list);
                              setAnnTitle('');
                              setAnnMessage('');
                              setAnnActionTab('');
                              setAnnActionLabel('');
                              alert(
                                res.synced
                                  ? 'Pop-up announcement sent! Students will see it when they connect.'
                                  : `Saved locally (${res.error}).`
                              );
                            }}
                          >
                            {annBusy ? 'Sending...' : 'Send Pop-Up'}
                          </button>
                        </div>
                      </div>

                      <h4 style={{ margin: '8px 0' }}>
                        Sent Pop-Up Announcements ({teacherAnnouncements.length})
                      </h4>
                      {teacherAnnouncements.length === 0 ? (
                        <p style={{ fontSize: 12, color: 'var(--muted)' }}>
                          No pop-up announcements sent yet.
                        </p>
                      ) : (
                        teacherAnnouncements.map((ann) => (
                          <div
                            key={ann.id}
                            style={{
                              background: 'var(--card-alt)',
                              border: '1px solid var(--border)',
                              borderRadius: 10,
                              padding: 10,
                              marginBottom: 8
                            }}
                          >
                            <div className="row-between">
                              <strong style={{ fontSize: 13 }}>
                                {ann.title}
                              </strong>
                              <span
                                className="badge"
                                style={{
                                  color: ann.is_active ? '#34d399' : '#fbbf24'
                                }}
                              >
                                {ann.is_active ? 'LIVE' : 'PAUSED'}
                              </span>
                            </div>
                            <div
                              style={{
                                fontSize: 10.5,
                                color: 'var(--muted)',
                                margin: '3px 0 6px'
                              }}
                            >
                              {ann.category.toUpperCase()} •{' '}
                              {new Date(ann.created_at).toLocaleDateString()}
                            </div>
                            <p
                              style={{
                                fontSize: 12,
                                margin: '0 0 8px',
                                whiteSpace: 'pre-line'
                              }}
                            >
                              {ann.message}
                            </p>
                            <div
                              style={{
                                display: 'flex',
                                gap: 6,
                                flexWrap: 'wrap'
                              }}
                            >
                              <button
                                type="button"
                                className="btn btn-ghost"
                                style={{ padding: '4px 9px', fontSize: 11 }}
                                onClick={() => setPreviewAnnouncement(ann)}
                              >
                                Preview
                              </button>
                              <button
                                type="button"
                                className="btn btn-ghost"
                                style={{
                                  padding: '4px 9px',
                                  fontSize: 11,
                                  color: ann.is_active ? '#fbbf24' : '#34d399'
                                }}
                                onClick={async () => {
                                  const res = await teacherSaveAnnouncement({
                                    ...ann,
                                    is_active: !ann.is_active
                                  });
                                  setTeacherAnnouncements(res.list);
                                }}
                              >
                                {ann.is_active ? 'Pause' : 'Reactivate'}
                              </button>
                              <button
                                type="button"
                                className="btn btn-ghost"
                                style={{
                                  padding: '4px 9px',
                                  fontSize: 11,
                                  color: '#f87171'
                                }}
                                onClick={async () => {
                                  if (
                                    !confirm(
                                      `Delete announcement "${ann.title}"?`
                                    )
                                  )
                                    return;
                                  const next = await teacherDeleteAnnouncement(
                                    ann.id
                                  );
                                  setTeacherAnnouncements(next);
                                }}
                              >
                                <Trash2 size={12} /> Delete
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </>
                  )}
                </>
              )}
            </div>
          )}
        </>
      )}

      {/* PERSISTENT 5-TAB BOTTOM NAVIGATION */}
      {student && (
      <nav className="bottom-nav" data-tour="bottom-nav">
        <button
          className={`nav-item ${tab === 'home' ? 'active' : ''} ${
            quizLockActive ? 'nav-locked' : ''
          }`}
          onClick={() => goToTab('home')}
        >
          {quizLockActive ? <Lock size={16} /> : <Home size={18} />}
          Home
        </button>
        <button
          className={`nav-item ${tab === 'lessons' ? 'active' : ''} ${
            quizLockActive ? 'nav-locked' : ''
          }`}
          onClick={() => goToTab('lessons')}
        >
          {quizLockActive ? <Lock size={16} /> : <FileText size={18} />}
          Lessons
        </button>
        <button
          className={`nav-item ${tab === 'quiz' ? 'active' : ''}`}
          onClick={() => goToTab('quiz')}
        >
          <Zap size={18} />
          Quiz
        </button>
        <button
          className={`nav-item ${tab === 'quests' ? 'active' : ''} ${
            quizLockActive ? 'nav-locked' : ''
          }`}
          onClick={() => goToTab('quests')}
        >
          {quizLockActive ? <Lock size={16} /> : <Compass size={18} />}
          Quests
        </button>
        <button
          className={`nav-item ${tab === 'hub' ? 'active' : ''} ${
            quizLockActive ? 'nav-locked' : ''
          }`}
          onClick={() => goToTab('hub')}
        >
          {quizLockActive ? <Lock size={16} /> : <Trophy size={18} />}
          Hub
        </button>
      </nav>
      )}

      {/* FLOATING MESSENGER-STYLE ChatRDN HEAD */}
      {student && !quizLockActive && nationState && (!showChatRdnModal || chatRdnClosing) && (
        <>
          {!showChatRdnModal && <span className="chatrdn-fab-label">ChatRDN</span>}
          <button
            type="button"
            className={`chatrdn-fab ${isOnline ? '' : 'chatrdn-fab-offline'} ${chatRdnClosing ? 'chatrdn-fab-portal' : ''}`}
            onClick={() => {
              setChatRdnClosing(false);
              setShowChatRdnModal(true);
            }}
            data-tour="chatrdn-fab"
            aria-label="Open ChatRDN AI Coach"
            title="Open ChatRDN AI Coach"
          >
            <Bot size={25} />
            <span
              className="chatrdn-fab-dot"
              style={{
                background: isOnline ? '#34d399' : '#94a3b8'
              }}
            />
          </button>
        </>
      )}

      {/* FLOATING ChatRDN OVERLAY SHEET */}
      {student && showChatRdnModal && nationState && (
        <div
          className={`modal-backdrop ${
            chatRdnClosing ? 'chatrdn-backdrop-exit' : 'chatrdn-backdrop-enter'
          }`}
          style={{
            alignItems: 'flex-end',
            padding: '12px 10px 76px',
            zIndex: 1100
          }}
          onClick={closeChatRdn}
        >
          <div
            className={`chatrdn-sheet ${
              chatRdnClosing ? 'chatrdn-sheet-exit' : 'chatrdn-sheet-enter'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <ChatRdnTab
              studentId={student.id}
              isOnline={isOnline}
              digest={buildChatRdnDigest({
                student,
                nation: nationState,
                quizHistory,
                recentCompletedTitles: modules
                  .filter((m) => completedIds.includes(m.id))
                  .slice(-4)
                  .map((m) => m.title),
                pendingOfflineCount: pendingCount
              })}
              onClose={closeChatRdn}
            />
          </div>
        </div>
      )}
      {showInboxModal && nationState && (
        <MamamayanInboxModal
          messages={nationState.feed}
          onClose={() => setShowInboxModal(false)}
          onMarkRead={(quoteId) => {
            const updated = markCitizenMessageRead(nationState, quoteId);
            saveLocalNationState(updated);
            setNationState(updated);
          }}
          onMarkAllRead={() => {
            const updated = markAllCitizenMessagesRead(nationState);
            saveLocalNationState(updated);
            setNationState(updated);
          }}
        />
      )}
      {quizReveal && (
        <NationReveal
          data={quizReveal}
          onContinue={() => {
            if (quizReveal.impact) setImpactModal(quizReveal.impact);
            setQuizReveal(null);
          }}
        />
      )}
      {impactModal && (
        <NationImpactModal
          impact={impactModal}
          onClose={() => setImpactModal(null)}
        />
      )}
      {student && (
        <OnboardingTutorial
          open={
            showTutorial &&
            !showIntroSplash &&
            !currentPopup &&
            !showNationView &&
            !quizLockActive &&
            tab === 'home'
          }
          onFinish={() => {
            localStorage.setItem(`${TUTORIAL_STORAGE_PREFIX}${student.id}`, '1');
            setShowTutorial(false);
            const isTeacher = teacherUnlocked || student.section === 'Teacher';
            if (
              isTeacher &&
              localStorage.getItem(`${TEACHER_TUTORIAL_STORAGE_PREFIX}${student.id}`) !== '1'
            ) {
              setTeacherUnlocked(true);
              setTab('hub');
              setHubSubTab('teacher');
              setShowTeacherTutorial(true);
            }
          }}
        />
      )}
      {student && (
        <OnboardingTutorial
          steps={TEACHER_ONBOARDING_STEPS}
          label="Teacher Guide"
          open={
            showTeacherTutorial &&
            teacherUnlocked &&
            !showIntroSplash &&
            !currentPopup &&
            !showNationView &&
            !quizLockActive &&
            tab === 'hub' &&
            hubSubTab === 'teacher'
          }
          onFinish={() => {
            localStorage.setItem(`${TEACHER_TUTORIAL_STORAGE_PREFIX}${student.id}`, '1');
            setShowTeacherTutorial(false);
          }}
        />
      )}
    </div>
  );
}