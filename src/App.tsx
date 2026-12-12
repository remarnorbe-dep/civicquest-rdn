import React, { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  Camera,
  CheckCircle2,
  Compass,
  Download,
  Edit3,
  FileText,
  Flame,
  Gift,
  Home,
  Lock,
  PlusCircle,
  RefreshCw,
  Shield,
  Sparkles,
  Trash2,
  Trophy,
  Unlock,
  Zap
} from 'lucide-react';
import type {
  CivicStatKey,
  CurriculumModule,
  QuizQuestion,
  ReviewerTopic,
  SpecialTask,
  SpecialTaskSubmission,
  StudentProfile,
  WeeklyQuiz,
  XpAdjustment
} from './types';
import { compressImageToDataUrl } from './lib/imageCompressor';
import {
  acknowledgeAdjustments,
  authenticateStudentAccount,
  enqueueAction,
  getCachedLeaderboard,
  getCompletedIds,
  getLocalModules,
  getLocalQuiz,
  getLocalReviewers,
  getLocalSpecialTasks,
  getLocalStudent,
  getMySpecialTaskSubmissions,
  getPendingQueue,
  logoutLocalStudent,
  markCompletedId,
  saveLocalStudent,
  saveMySpecialTaskSubmissions,
  syncWithCloud,
  teacherCreateSpecialTask,
  teacherCreateXpAdjustment,
  teacherExportGradebookCsv,
  teacherFetchAllSpecialTaskSubs,
  teacherResetStudentPin,
  teacherReviewSpecialTaskSub,
  teacherSaveModule,
  teacherSaveReviewer,
  teacherSaveWeeklyQuiz
} from './lib/syncEngine';

const RANK_TITLES = [
  { minLv: 1, title: 'Bagong Mamamayan' },
  { minLv: 5, title: 'Tagapagtanggol ng Karapatan' },
  { minLv: 9, title: 'Katuwang sa Pamayanan' },
  { minLv: 13, title: 'Tagapagplano ng Barangay' },
  { minLv: 17, title: 'Bayani ng Pagbabago' }
];

function getLevelInfo(xp: number) {
  const level = Math.floor(xp / 250) + 1;
  const currentLevelXp = xp % 250;
  const rank =
    [...RANK_TITLES].reverse().find((r) => level >= r.minLv)?.title ||
    'Bagong Mamamayan';
  return { level, currentLevelXp, nextLevelXp: 250, rank };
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

  // Bonus / Penalty Pop-Up Queue
  const [popupQueue, setPopupQueue] = useState<XpAdjustment[]>([]);

  // Main Bottom Navigation
  const [tab, setTab] = useState<
    'home' | 'reviewer' | 'quiz' | 'quests' | 'hub'
  >('home');
  const [questSubTab, setQuestSubTab] = useState<'main' | 'special'>('main');
  const [hubSubTab, setHubSubTab] = useState<'ranks' | 'teacher'>('ranks');

  // Student Registration & Multi-Device Login
  const [authMode, setAuthMode] = useState<'register' | 'login'>('register');
  const [studentCodeInput, setStudentCodeInput] = useState('');
  const [pinCodeInput, setPinCodeInput] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [nameInput, setNameInput] = useState('');
  const [sectionInput, setSectionInput] = useState('11-HUMSS');
  const [guildInput, setGuildInput] = useState('Bayanihan Squad');

  // Reviewer Reading View
  const [activeReviewer, setActiveReviewer] = useState<ReviewerTopic | null>(
    null
  );

  // 10-Item Quiz Gameplay
  const [qIndex, setQIndex] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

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
    'quests' | 'reviewer' | 'quiz' | 'special' | 'bonus'
  >('quests');

  // Teacher Quest Editor
  const [editingModule, setEditingModule] = useState<CurriculumModule | null>(
    null
  );

  // Teacher Reviewer Editor
  const [editingReviewer, setEditingReviewer] = useState<ReviewerTopic | null>(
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

  // Teacher Special Task Creator & Approval List
  const [stTitle, setStTitle] = useState('');
  const [stDesc, setStDesc] = useState('');
  const [stXp, setStXp] = useState(50);
  const [stStat, setStStat] = useState<CivicStatKey>('pagkilos');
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
    const handleOnline = () => {
      setIsOnline(true);
      handleSync();
    };
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    handleSync();

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  async function handleSync() {
    setSyncing(true);
    const res = await syncWithCloud();
    setSyncMsg(res.message);

    const updatedStudent = getLocalStudent();
    if (updatedStudent) setStudent(updatedStudent);

    setModules(getLocalModules());
    setReviewers(getLocalReviewers());
    setSpecialTasks(getLocalSpecialTasks());
    setMySpecialSubs(getMySpecialTaskSubmissions());

    const latestQuiz = getLocalQuiz();
    setQuiz(latestQuiz);
    setQuizTitleEdit(latestQuiz.title);
    setQuizWeekEdit(latestQuiz.week_label);
    setQuizXpPerQEdit(latestQuiz.xp_per_question || 10);

    const leaders = getCachedLeaderboard();
    setLeaderboard(leaders);
    if (leaders.length > 0 && !targetStudentId) {
      setTargetStudentId(leaders[0].id);
    }

    setPendingCount(getPendingQueue().length);

    if (res.newAdjustments.length > 0) {
      setPopupQueue((prev) => [...prev, ...res.newAdjustments]);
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
    activityType: 'quiz' | 'task',
    referenceId: string,
    score = 0,
    responseText?: string,
    imageData?: string | null
  ) {
    if (!student) return;
    const updated: StudentProfile = {
      ...student,
      xp: student.xp + xpGain,
      [stat]: Math.min(100, student[stat] + Math.ceil(xpGain / 25))
    };
    saveLocalStudent(updated);
    setStudent(updated);

    enqueueAction({
      client_sync_id: `${student.id}-${referenceId}-${Date.now()}`,
      student_id: student.id,
      activity_type: activityType,
      reference_id: referenceId,
      score,
      xp_earned: xpGain,
      stat_focus: stat,
      response_text: responseText,
      image_data: imageData || null,
      created_at: new Date().toISOString()
    });
    setPendingCount(getPendingQueue().length);
    if (navigator.onLine) handleSync();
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

  // Two-Tab Register / Log In Screen
  if (!student) {
    return (
      <div className="app-shell">
        <div className="card" style={{ marginTop: 20 }}>
          <div className="row-between">
            <span className="badge" style={{ color: '#f59e0b' }}>
              SHS CIVIC ENGAGEMENT RPG
            </span>
            <span className="badge">Multi-Device Sync</span>
          </div>
          <h1 style={{ margin: '12px 0 4px', fontSize: 24 }}>
            CivicQuest <span style={{ color: '#f59e0b' }}>by RDN</span>
          </h1>
          <p style={{ color: 'var(--muted)', fontSize: 13, marginTop: 0 }}>
            Log in with your Student ID / LRN and 4-digit PIN to save and
            restore your XP across any device.
          </p>

          <div className="grid-2" style={{ marginBottom: 12 }}>
            <button
              type="button"
              className={`btn ${
                authMode === 'register' ? 'btn-primary' : 'btn-ghost'
              }`}
              onClick={() => setAuthMode('register')}
            >
              New Student
            </button>
            <button
              type="button"
              className={`btn ${
                authMode === 'login' ? 'btn-primary' : 'btn-ghost'
              }`}
              onClick={() => setAuthMode('login')}
            >
              Log In (Existing)
            </button>
          </div>

          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setAuthLoading(true);
              const res = await authenticateStudentAccount({
                mode: authMode,
                studentCode: studentCodeInput,
                pinCode: pinCodeInput,
                fullName: nameInput,
                section: sectionInput,
                guild: guildInput
              });
              setAuthLoading(false);
              if (!res.ok || !res.student) {
                alert(res.error || 'Authentication failed.');
                return;
              }
              setStudent(res.student);
              setCompletedIds(getCompletedIds());
              await handleSync();
            }}
          >
            <label style={{ fontSize: 12, fontWeight: 700 }}>
              Student ID / LRN (Unique Login ID)
            </label>
            <input
              className="input"
              placeholder="e.g., 108912345678 or jdelacruz"
              value={studentCodeInput}
              onChange={(e) => setStudentCodeInput(e.target.value)}
              required
            />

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
                  <option>Bayanihan Squad</option>
                  <option>Katarungan Guild</option>
                  <option>Kalikasan Vanguard</option>
                  <option>Kabataan Pag-asa</option>
                </select>
              </>
            )}

            <button
              className="btn btn-accent"
              type="submit"
              disabled={authLoading}
            >
              <Shield size={16} />{' '}
              {authLoading
                ? 'Verifying...'
                : authMode === 'register'
                ? 'Create Protected Account (+50 XP)'
                : 'Load My Saved Progress'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const { level, currentLevelXp, nextLevelXp, rank } = getLevelInfo(
    student.xp
  );
  const unlockedModules = modules.filter((m) => m.is_unlocked);
  const unlockedReviewers = reviewers.filter((r) => r.is_unlocked);
  const nextQuest =
    unlockedModules.find((m) => !completedIds.includes(m.id)) ||
    unlockedModules[unlockedModules.length - 1];
  const currentPopup = popupQueue[0] || null;
  const xpPerItem = quiz.xp_per_question || 10;

  return (
    <div className="app-shell">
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

      {/* TOP IDENTITY & SYNC HEADER */}
      <div className="card">
        <div className="row-between">
          <div>
            <div style={{ fontSize: 11, color: '#f59e0b', fontWeight: 800 }}>
              CIVICQUEST BY RDN
            </div>
            <div style={{ fontWeight: 800, fontSize: 16 }}>
              {student.full_name}
            </div>
            <div style={{ fontSize: 12, color: 'var(--muted)' }}>
              Lv. {level} • {rank}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <button
              onClick={handleSync}
              className={`badge ${
                isOnline ? 'badge-online' : 'badge-offline'
              }`}
              style={{ cursor: 'pointer' }}
            >
              <RefreshCw
                size={11}
                style={{
                  display: 'inline',
                  marginRight: 4,
                  animation: syncing ? 'spin 1s linear infinite' : 'none'
                }}
              />
              {isOnline
                ? pendingCount > 0
                  ? `Sync (${pendingCount})`
                  : 'Online'
                : `Offline (${pendingCount})`}
            </button>
            <div
              style={{
                fontSize: 12,
                color: '#fb923c',
                fontWeight: 700,
                marginTop: 6
              }}
            >
              <Flame size={13} style={{ display: 'inline' }} /> {student.streak}
              -Day Streak
            </div>
          </div>
        </div>
        <div className="xp-track">
          <div
            className="xp-fill"
            style={{ width: `${(currentLevelXp / nextLevelXp) * 100}%` }}
          />
        </div>
        <div
          className="row-between"
          style={{ fontSize: 11, color: 'var(--muted)', marginTop: 4 }}
        >
          <span>Total: {student.xp} XP</span>
          <span>
            {currentLevelXp} / {nextLevelXp} XP to Lv. {level + 1}
          </span>
        </div>
        <div
          className="row-between"
          style={{ fontSize: 11, color: 'var(--muted)', marginTop: 6 }}
        >
          <span>ID: {student.id}</span>
          <button
            style={{
              background: 'none',
              border: 'none',
              color: '#f87171',
              fontSize: 11,
              fontWeight: 700,
              cursor: 'pointer',
              padding: 0
            }}
            onClick={async () => {
              if (pendingCount > 0 && navigator.onLine) {
                await handleSync();
              }
              if (
                confirm(
                  'Log out of this device? Make sure you are Online first so all XP is saved to the cloud.'
                )
              ) {
                logoutLocalStudent();
                setPinCodeInput('');
                setStudent(null);
              }
            }}
          >
            Switch Device / Log Out
          </button>
        </div>
      </div>

      {/* ================= TAB 1: HOME ================= */}
      {tab === 'home' && (
        <>
          {nextQuest && (
            <div
              className="card"
              style={{ borderColor: '#3b82f6', background: '#16223d' }}
            >
              <div className="row-between">
                <span className="badge" style={{ color: '#60a5fa' }}>
                  ACTIVE QUEST • Q{nextQuest.quarter} ({nextQuest.week_label})
                </span>
                <span
                  style={{ fontSize: 12, color: '#f59e0b', fontWeight: 700 }}
                >
                  +{nextQuest.xp_reward} XP
                </span>
              </div>
              <h3 style={{ margin: '8px 0 4px', fontSize: 16 }}>
                {nextQuest.title}
              </h3>
              <p
                style={{
                  fontSize: 12,
                  color: 'var(--muted)',
                  margin: '0 0 10px'
                }}
              >
                {nextQuest.summary}
              </p>
              <button
                className="btn btn-primary"
                onClick={() => {
                  setActiveModule(nextQuest);
                  setQuestSubTab('main');
                  setTab('quests');
                }}
              >
                Open Mission Brief
              </button>
            </div>
          )}

          <div className="grid-2" style={{ marginBottom: 12 }}>
            <button
              className="tile-btn"
              onClick={() => {
                setActiveReviewer(null);
                setTab('reviewer');
              }}
            >
              <FileText size={20} color="#38bdf8" />
              <div style={{ fontWeight: 800, marginTop: 6 }}>Reviewer</div>
              <div style={{ fontSize: 11, color: 'var(--muted)' }}>
                {unlockedReviewers.length}/{reviewers.length} Topics Open
              </div>
            </button>

            <button
              className="tile-btn"
              onClick={() => {
                setQIndex(0);
                setSelectedOpt(null);
                setQuizScore(0);
                setQuizFinished(false);
                setTab('quiz');
              }}
            >
              <Zap size={20} color="#f59e0b" />
              <div style={{ fontWeight: 800, marginTop: 6 }}>Quiz Arena</div>
              <div style={{ fontSize: 11, color: 'var(--muted)' }}>
                {quiz.questions.length} Items • {xpPerItem} XP/pt
              </div>
            </button>

            <button
              className="tile-btn"
              onClick={() => {
                setQuestSubTab('main');
                setTab('quests');
              }}
            >
              <BookOpen size={20} color="#3b82f6" />
              <div style={{ fontWeight: 800, marginTop: 6 }}>Story Quests</div>
              <div style={{ fontSize: 11, color: 'var(--muted)' }}>
                {unlockedModules.length}/{modules.length} Unlocked
              </div>
            </button>

            <button
              className="tile-btn"
              onClick={() => {
                setQuestSubTab('special');
                setTab('quests');
              }}
            >
              <Sparkles size={20} color="#ec4899" />
              <div style={{ fontWeight: 800, marginTop: 6 }}>Special Tasks</div>
              <div style={{ fontSize: 11, color: 'var(--muted)' }}>
                {specialTasks.length} Bonus Missions
              </div>
            </button>

            <button
              className="tile-btn"
              onClick={() => {
                setHubSubTab('ranks');
                setTab('hub');
              }}
            >
              <Trophy size={20} color="#10b981" />
              <div style={{ fontWeight: 800, marginTop: 6 }}>Leaderboard</div>
              <div style={{ fontSize: 11, color: 'var(--muted)' }}>
                {student.section} Rankings
              </div>
            </button>

            <button
              className="tile-btn"
              onClick={() => {
                setHubSubTab('teacher');
                setTab('hub');
              }}
            >
              <Lock size={20} color="#a855f7" />
              <div style={{ fontWeight: 800, marginTop: 6 }}>Teacher Hub</div>
              <div style={{ fontSize: 11, color: 'var(--muted)' }}>
                Controls & Gradebook
              </div>
            </button>
          </div>

          <div className="card">
            <div style={{ fontWeight: 800, fontSize: 13, marginBottom: 8 }}>
              4-AXIS CIVIC ATTRIBUTES
            </div>
            {(
              [
                ['Kaalaman (Civic Literacy)', student.kaalaman, '#3b82f6'],
                ['Pagsusuri (Diagnostics)', student.pagsusuri, '#a855f7'],
                ['Pakikiisa (Solidarity)', student.pakikiisa, '#10b981'],
                ['Pagkilos (Field Action)', student.pagkilos, '#f59e0b']
              ] as [string, number, string][]
            ).map(([label, val, color]) => (
              <div key={label} style={{ marginBottom: 8 }}>
                <div className="row-between" style={{ fontSize: 12 }}>
                  <span>{label}</span>
                  <span style={{ fontWeight: 700 }}>{val}/100</span>
                </div>
                <div className="xp-track" style={{ height: 7, marginTop: 4 }}>
                  <div
                    style={{
                      width: `${val}%`,
                      height: '100%',
                      background: color
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div
            style={{
              textAlign: 'center',
              fontSize: 11,
              color: 'var(--muted)'
            }}
          >
            Status: {syncMsg}
          </div>
        </>
      )}

      {/* ================= TAB 2: READING MATERIAL / REVIEWER ================= */}
      {tab === 'reviewer' && (
        <>
          {activeReviewer ? (
            <div className="card">
              <button
                className="btn btn-ghost"
                style={{ padding: '6px 10px', fontSize: 12, marginBottom: 10 }}
                onClick={() => setActiveReviewer(null)}
              >
                ← Back to All Topics
              </button>
              <div className="row-between">
                <span className="badge" style={{ color: '#38bdf8' }}>
                  Q{activeReviewer.quarter} • {activeReviewer.week_label}
                </span>
                <span className="badge">{activeReviewer.competency_code}</span>
              </div>
              <h3 style={{ margin: '10px 0 6px' }}>{activeReviewer.title}</h3>
              {activeReviewer.key_terms && (
                <div
                  style={{
                    background: 'var(--card-alt)',
                    padding: 10,
                    borderRadius: 10,
                    fontSize: 12,
                    marginBottom: 10,
                    color: '#fbbf24'
                  }}
                >
                  <strong>Key Concepts:</strong> {activeReviewer.key_terms}
                </div>
              )}
              <div
                style={{
                  fontSize: 13.5,
                  lineHeight: 1.65,
                  whiteSpace: 'pre-line',
                  color: '#e2e8f0'
                }}
              >
                {activeReviewer.content}
              </div>
            </div>
          ) : (
            <>
              <div className="card" style={{ padding: '10px 14px' }}>
                <div style={{ fontWeight: 800, fontSize: 15 }}>
                  Reading Material & Reviewer
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted)' }}>
                  Offline study notes aligned with your 8 curriculum quests.
                </div>
              </div>
              {reviewers.map((rev) => (
                <div
                  key={rev.id}
                  className="card"
                  style={{ opacity: rev.is_unlocked ? 1 : 0.6 }}
                >
                  <div className="row-between">
                    <span className="badge">
                      Q{rev.quarter} • {rev.week_label} ({rev.competency_code})
                    </span>
                    {rev.is_unlocked ? (
                      <span
                        style={{
                          fontSize: 12,
                          color: '#38bdf8',
                          fontWeight: 700
                        }}
                      >
                        Available
                      </span>
                    ) : (
                      <span style={{ fontSize: 12, color: 'var(--muted)' }}>
                        <Lock size={12} style={{ display: 'inline' }} /> Locked
                      </span>
                    )}
                  </div>
                  <div style={{ fontWeight: 800, marginTop: 6 }}>{rev.title}</div>
                  {rev.key_terms && (
                    <div
                      style={{
                        fontSize: 11,
                        color: 'var(--muted)',
                        marginTop: 4,
                        marginBottom: 8
                      }}
                    >
                      Keywords: {rev.key_terms}
                    </div>
                  )}
                  {rev.is_unlocked && (
                    <button
                      className="btn btn-primary"
                      onClick={() => setActiveReviewer(rev)}
                    >
                      <BookOpen size={15} /> Read Reviewer
                    </button>
                  )}
                </div>
              ))}
            </>
          )}
        </>
      )}

      {/* ================= TAB 3: 10-ITEM QUIZ ARENA ================= */}
      {tab === 'quiz' && (
        <div className="card">
          <div className="row-between">
            <span className="badge" style={{ color: '#f59e0b' }}>
              {quiz.week_label}
            </span>
            <span className="badge" style={{ color: '#34d399' }}>
              {xpPerItem} XP / Correct Answer
            </span>
          </div>
          <h3 style={{ margin: '8px 0 12px', fontSize: 16 }}>{quiz.title}</h3>

          {quiz.questions.length === 0 ? (
            <p style={{ fontSize: 13, color: 'var(--muted)' }}>
              No quiz questions published yet. Ask your teacher to add items in
              Teacher Hub!
            </p>
          ) : !quizFinished ? (
            <>
              <div
                className="row-between"
                style={{ fontSize: 12, color: 'var(--muted)' }}
              >
                <span>
                  Question {qIndex + 1} of {quiz.questions.length}
                </span>
                <span>Current Score: {quizScore} pts</span>
              </div>
              <p style={{ fontWeight: 700, fontSize: 15, lineHeight: 1.4 }}>
                {quiz.questions[qIndex].question_text}
              </p>

              {quiz.questions[qIndex].options.map((opt, idx) => {
                const isPicked = selectedOpt === idx;
                const isRight = idx === quiz.questions[qIndex].correct_index;
                let border = 'var(--border)';
                if (selectedOpt !== null) {
                  if (isRight) border = 'var(--success)';
                  else if (isPicked) border = 'var(--danger)';
                }
                return (
                  <button
                    key={idx}
                    onClick={() => {
                      if (selectedOpt !== null) return;
                      setSelectedOpt(idx);
                      if (idx === quiz.questions[qIndex].correct_index) {
                        setQuizScore((s) => s + 1);
                      }
                    }}
                    className="tile-btn"
                    style={{
                      width: '100%',
                      marginBottom: 8,
                      borderColor: border,
                      borderWidth: 2
                    }}
                  >
                    {opt}
                  </button>
                );
              })}

              {selectedOpt !== null && (
                <div
                  style={{
                    background: 'var(--card-alt)',
                    padding: 10,
                    borderRadius: 10,
                    fontSize: 12,
                    marginBottom: 10
                  }}
                >
                  <strong>Explanation:</strong>{' '}
                  {quiz.questions[qIndex].explanation}
                </div>
              )}

              {selectedOpt !== null && (
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    if (qIndex + 1 < quiz.questions.length) {
                      setQIndex(qIndex + 1);
                      setSelectedOpt(null);
                    } else {
                      const earned = quizScore * xpPerItem;
                      rewardStudent(
                        earned,
                        'kaalaman',
                        'quiz',
                        `${quiz.id}-${quiz.week_label}`,
                        quizScore
                      );
                      setQuizFinished(true);
                    }
                  }}
                >
                  {qIndex + 1 < quiz.questions.length
                    ? 'Next Question'
                    : `Finish & Claim +${quizScore * xpPerItem} XP`}
                </button>
              )}
            </>
          ) : (
            <div style={{ textAlign: 'center', padding: '12px 0' }}>
              <Award size={44} color="#f59e0b" />
              <h3>
                Score: {quizScore} / {quiz.questions.length}
              </h3>
              <p style={{ color: '#34d399', fontWeight: 700 }}>
                +{quizScore * xpPerItem} Civic XP Earned ({quizScore} ×{' '}
                {xpPerItem} XP)!
              </p>
              <button
                className="btn btn-accent"
                onClick={() => {
                  setQIndex(0);
                  setSelectedOpt(null);
                  setQuizScore(0);
                  setQuizFinished(false);
                }}
              >
                Retake Quiz
              </button>
            </div>
          )}
        </div>
      )}

      {/* ================= TAB 4: STORY QUESTS & SPECIAL TASKS ================= */}
      {tab === 'quests' && (
        <>
          <div className="pill-bar">
            <button
              className={`pill-btn ${questSubTab === 'main' ? 'active' : ''}`}
              onClick={() => {
                setActiveModule(null);
                setQuestSubTab('main');
              }}
            >
              8 Curriculum Quests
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
                    Quarter {activeModule.quarter} • {activeModule.week_label}
                  </span>
                  <span className="badge" style={{ color: '#f59e0b' }}>
                    +{activeModule.xp_reward} XP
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
                    Quest Completed & Synced!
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
                          100,
                          taskAnswer.trim(),
                          taskImage
                        );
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
                        Q{m.quarter} • {m.week_label} ({m.competency_code})
                      </span>
                      {m.is_unlocked ? (
                        <span
                          style={{
                            color: '#f59e0b',
                            fontSize: 12,
                            fontWeight: 700
                          }}
                        >
                          {done ? 'Completed ✓' : `+${m.xp_reward} XP`}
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
                        {done ? 'Review Quest' : 'Enter Quest'}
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
            <div className="card">
              <div className="row-between" style={{ marginBottom: 10 }}>
                <h3 style={{ margin: 0 }}>Classroom Leaderboard</h3>
                <button className="btn btn-ghost" onClick={handleSync}>
                  <RefreshCw size={14} /> Refresh
                </button>
              </div>
              {(leaderboard.length > 0 ? leaderboard : [student]).map(
                (s, idx) => (
                  <div
                    key={s.id}
                    className="row-between"
                    style={{
                      padding: '10px 0',
                      borderBottom: '1px solid var(--border)'
                    }}
                  >
                    <div>
                      <strong>
                        #{idx + 1} {s.full_name}
                      </strong>
                      <div style={{ fontSize: 11, color: 'var(--muted)' }}>
                        {s.section} • {s.guild} • Lv. {getLevelInfo(s.xp).level}
                      </div>
                    </div>
                    <span className="badge" style={{ color: '#f59e0b' }}>
                      {s.xp} XP
                    </span>
                  </div>
                )
              )}
            </div>
          ) : (
            /* TEACHER COMMAND CENTER */
            <div className="card">
              {!teacherUnlocked ? (
                <>
                  <h3>Teacher Command Center</h3>
                  <p style={{ fontSize: 12, color: 'var(--muted)' }}>
                    Enter Teacher PIN to manage quests, reviewers, weekly
                    quizzes, special tasks, bonuses/penalties, and CSV
                    gradebook exports. (Default PIN: 2026)
                  </p>
                  <input
                    className="input"
                    type="password"
                    placeholder="Enter PIN"
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value)}
                  />
                  <button
                    className="btn btn-primary"
                    onClick={async () => {
                      const expected =
                        (import.meta.env.VITE_TEACHER_PIN as string) || '2026';
                      if (pinInput === expected) {
                        setTeacherUnlocked(true);
                        await handleSync();
                        const subs = await teacherFetchAllSpecialTaskSubs();
                        setAllSpecialSubs(subs);
                      } else {
                        alert('Incorrect Teacher PIN');
                      }
                    }}
                  >
                    Unlock Teacher Controls
                  </button>
                </>
              ) : (
                <>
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
                    </div>
                    <button
                      className="btn btn-accent"
                      style={{ width: 'auto', padding: '8px 12px' }}
                      onClick={() => teacherExportGradebookCsv()}
                    >
                      <Download size={14} /> Export CSV Gradebook
                    </button>
                  </div>

                  {/* Teacher Sub-Navigation Pills */}
                  <div className="pill-bar">
                    {(
                      [
                        ['quests', 'Quests'],
                        ['reviewer', 'Reviewer'],
                        ['quiz', '10-Item Quiz'],
                        ['special', 'Special Tasks'],
                        ['bonus', 'Bonus/Penalties']
                      ] as [typeof teacherSection, string][]
                    ).map(([key, label]) => (
                      <button
                        key={key}
                        className={`pill-btn ${
                          teacherSection === key ? 'active' : ''
                        }`}
                        onClick={async () => {
                          setTeacherSection(key);
                          if (key === 'special') {
                            const subs =
                              await teacherFetchAllSpecialTaskSubs();
                            setAllSpecialSubs(subs);
                          }
                        }}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  {/* TEACHER SECTION 1: EDIT & LOCK/UNLOCK QUESTS + PHOTO TOGGLE */}
                  {teacherSection === 'quests' &&
                    (editingModule ? (
                      <div
                        style={{
                          background: 'var(--card-alt)',
                          padding: 12,
                          borderRadius: 12
                        }}
                      >
                        <h4 style={{ marginTop: 0 }}>
                          Edit Quest ({editingModule.week_label})
                        </h4>
                        <label style={{ fontSize: 12 }}>Quest Title</label>
                        <input
                          className="input"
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
                          value={editingModule.task_prompt}
                          onChange={(e) =>
                            setEditingModule({
                              ...editingModule,
                              task_prompt: e.target.value
                            })
                          }
                        />
                        <label style={{ fontSize: 12 }}>XP Reward</label>
                        <input
                          className="input"
                          type="number"
                          value={editingModule.xp_reward}
                          onChange={(e) =>
                            setEditingModule({
                              ...editingModule,
                              xp_reward: Number(e.target.value)
                            })
                          }
                        />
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
                              const updated = await teacherSaveModule(
                                editingModule
                              );
                              setModules(updated);
                              setEditingModule(null);
                            }}
                          >
                            Save Quest
                          </button>
                        </div>
                      </div>
                    ) : (
                      modules.map((m) => (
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
                                Q{m.quarter} {m.week_label}:
                              </strong>{' '}
                              {m.title}{' '}
                              {m.allow_image && (
                                <span style={{ color: '#38bdf8' }}>[📷]</span>
                              )}
                            </div>
                          </div>
                          <div
                            style={{
                              display: 'flex',
                              gap: 6,
                              marginTop: 6
                            }}
                          >
                            <button
                              className="btn btn-ghost"
                              style={{ padding: '5px 10px', fontSize: 11 }}
                              onClick={() => setEditingModule(m)}
                            >
                              <Edit3 size={12} /> Edit / Photo
                            </button>
                            <button
                              className="btn btn-ghost"
                              style={{
                                padding: '5px 10px',
                                fontSize: 11,
                                color: m.is_unlocked ? '#34d399' : '#fbbf24'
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
                          </div>
                        </div>
                      ))
                    ))}

                  {/* TEACHER SECTION 2: REVIEWER / READING MATERIAL EDITOR */}
                  {teacherSection === 'reviewer' &&
                    (editingReviewer ? (
                      <div
                        style={{
                          background: 'var(--card-alt)',
                          padding: 12,
                          borderRadius: 12
                        }}
                      >
                        <h4 style={{ marginTop: 0 }}>
                          Edit Reviewer ({editingReviewer.week_label})
                        </h4>
                        <label style={{ fontSize: 12 }}>Topic Title</label>
                        <input
                          className="input"
                          value={editingReviewer.title}
                          onChange={(e) =>
                            setEditingReviewer({
                              ...editingReviewer,
                              title: e.target.value
                            })
                          }
                        />
                        <label style={{ fontSize: 12 }}>Key Concepts</label>
                        <input
                          className="input"
                          value={editingReviewer.key_terms}
                          onChange={(e) =>
                            setEditingReviewer({
                              ...editingReviewer,
                              key_terms: e.target.value
                            })
                          }
                        />
                        <label style={{ fontSize: 12 }}>
                          Reading Material / Study Notes
                        </label>
                        <textarea
                          className="textarea"
                          rows={6}
                          value={editingReviewer.content}
                          onChange={(e) =>
                            setEditingReviewer({
                              ...editingReviewer,
                              content: e.target.value
                            })
                          }
                        />
                        <div className="grid-2">
                          <button
                            className="btn btn-ghost"
                            onClick={() => setEditingReviewer(null)}
                          >
                            Cancel
                          </button>
                          <button
                            className="btn btn-accent"
                            onClick={async () => {
                              const updated = await teacherSaveReviewer(
                                editingReviewer
                              );
                              setReviewers(updated);
                              setEditingReviewer(null);
                            }}
                          >
                            Save Reviewer
                          </button>
                        </div>
                      </div>
                    ) : (
                      reviewers.map((rev) => (
                        <div
                          key={rev.id}
                          style={{
                            padding: '10px 0',
                            borderBottom: '1px solid var(--border)'
                          }}
                        >
                          <div style={{ fontSize: 12, fontWeight: 700 }}>
                            {rev.title}
                          </div>
                          <div
                            style={{
                              display: 'flex',
                              gap: 6,
                              marginTop: 6
                            }}
                          >
                            <button
                              className="btn btn-ghost"
                              style={{ padding: '5px 10px', fontSize: 11 }}
                              onClick={() => setEditingReviewer(rev)}
                            >
                              <Edit3 size={12} /> Edit Content
                            </button>
                            <button
                              className="btn btn-ghost"
                              style={{
                                padding: '5px 10px',
                                fontSize: 11,
                                color: rev.is_unlocked ? '#34d399' : '#fbbf24'
                              }}
                              onClick={async () => {
                                const next = await teacherSaveReviewer({
                                  ...rev,
                                  is_unlocked: !rev.is_unlocked
                                });
                                setReviewers(next);
                              }}
                            >
                              {rev.is_unlocked ? (
                                <>
                                  <Unlock size={12} /> Unlocked
                                </>
                              ) : (
                                <>
                                  <Lock size={12} /> Locked
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      ))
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
                      <button
                        className="btn btn-primary"
                        style={{ marginBottom: 12 }}
                        onClick={async () => {
                          const saved = await teacherSaveWeeklyQuiz({
                            ...quiz,
                            week_label: quizWeekEdit,
                            title: quizTitleEdit,
                            xp_per_question: Math.max(1, quizXpPerQEdit)
                          });
                          setQuiz(saved);
                          alert('Quiz settings & XP per question saved!');
                        }}
                      >
                        Save Quiz Settings ({quiz.questions.length} Items ×{' '}
                        {quizXpPerQEdit} XP)
                      </button>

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
                            const saved = await teacherSaveWeeklyQuiz({
                              ...quiz,
                              week_label: quizWeekEdit,
                              title: quizTitleEdit,
                              xp_per_question: Math.max(1, quizXpPerQEdit),
                              questions: [...quiz.questions, added]
                            });
                            setQuiz(saved);
                            setNewQText('');
                            setNewOpts(['', '', '', '']);
                            setNewExplain('');
                            alert('Question added & synced!');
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
                                const saved = await teacherSaveWeeklyQuiz({
                                  ...quiz,
                                  questions: filtered
                                });
                                setQuiz(saved);
                              }}
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        ))}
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
                        <label style={{ fontSize: 12 }}>Stat Rewarded</label>
                        <select
                          className="select"
                          value={stStat}
                          onChange={(e) =>
                            setStStat(e.target.value as CivicStatKey)
                          }
                        >
                          <option value="pagkilos">Pagkilos</option>
                          <option value="pakikiisa">Pakikiisa</option>
                          <option value="pagsusuri">Pagsusuri</option>
                          <option value="kaalaman">Kaalaman</option>
                        </select>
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
                              stat_focus: stStat,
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
                            : [student]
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
                              leaderboard.length > 0 ? leaderboard : [student];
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
                            if (chosen.id === student.id) {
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
                              leaderboard.length > 0 ? leaderboard : [student];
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
                    </>
                  )}
                </>
              )}
            </div>
          )}
        </>
      )}

      {/* PERSISTENT BOTTOM NAVIGATION */}
      <nav className="bottom-nav">
        <button
          className={`nav-item ${tab === 'home' ? 'active' : ''}`}
          onClick={() => setTab('home')}
        >
          <Home size={18} />
          Home
        </button>
        <button
          className={`nav-item ${tab === 'reviewer' ? 'active' : ''}`}
          onClick={() => setTab('reviewer')}
        >
          <FileText size={18} />
          Reviewer
        </button>
        <button
          className={`nav-item ${tab === 'quiz' ? 'active' : ''}`}
          onClick={() => setTab('quiz')}
        >
          <Zap size={18} />
          Quiz
        </button>
        <button
          className={`nav-item ${tab === 'quests' ? 'active' : ''}`}
          onClick={() => setTab('quests')}
        >
          <Compass size={18} />
          Quests
        </button>
        <button
          className={`nav-item ${tab === 'hub' ? 'active' : ''}`}
          onClick={() => setTab('hub')}
        >
          <Trophy size={18} />
          Hub
        </button>
      </nav>
    </div>
  );
}