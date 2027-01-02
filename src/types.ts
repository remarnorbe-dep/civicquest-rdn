import type { GradingPeriod } from './lib/gradingPeriod';

export type CivicStatKey = 'kaalaman' | 'pagsusuri' | 'pakikiisa' | 'pagkilos';

export interface ClassroomInfo {
  id: string;
  class_code: string;
  class_name: string;
  subject: string;
  teacher_name: string;
  guild_names?: string[];
  quiz_timer_sec?: number;
  trial_ends_at?: string | null;
  paid_until?: string | null;
  is_lifetime_free?: boolean;
  term_label?: string | null;
  access_status?: 'lifetime' | 'active' | 'trial' | 'locked';
  access_expires_at?: string | null;
  is_locked?: boolean;
}

export interface StudentProfile {
  id: string;
  classroom_id?: string;
  student_code?: string;
  full_name: string;
  section: string;
  guild: string;
  xp: number;
  streak: number;
  kaalaman: number;
  pagsusuri: number;
  pakikiisa: number;
  pagkilos: number;
  updated_at?: string;
}

export interface CurriculumModule {
  id: string;
  quarter: GradingPeriod;
  week_label: string;
  title: string;
  summary: string;
  task_prompt: string;
  xp_reward: number;
  stat_focus: CivicStatKey;
  allow_image: boolean;
  is_unlocked: boolean;
  sort_order: number;
}

export type LessonSlideTemplate =
  | 'concept'
  | 'organizer'
  | 'steps'
  | 'comparison'
  | 'callout'
  | 'flashcards'
  | 'sorter'
  | 'scenario'
  | 'hotspot'
  | 'timeline'
  | 'beforeafter'
  | 'venn';

export interface LessonSlideOrganizerNode {
  label: string;
  detail: string;
}

export interface LessonSlideComparisonSide {
  heading: string;
  points: string[];
}

export interface LessonFlashcard {
  front: string;
  back: string;
}

export interface LessonSorterItem {
  text: string;
  bucket: number; // index into sorter_buckets
  why?: string;
}

export interface LessonScenarioChoice {
  text: string;
  feedback: string;
  is_best?: boolean;
}

export interface LessonHotspot {
  x: number; // percent from the left edge of the picture
  y: number; // percent from the top edge
  label: string;
  detail: string;
}

export interface LessonTimelineEvent {
  when: string; // a year, a stage, or a level such as "12%"
  title: string;
  detail: string;
  value?: string; // optional amount drawn as a bar, e.g. "₱4,000"
}

export interface LessonSlide {
  id: string;
  template: LessonSlideTemplate;
  title: string;
  subtitle?: string;
  bullets?: string[];
  organizer_center?: string;
  organizer_nodes?: LessonSlideOrganizerNode[];
  comparison_left?: LessonSlideComparisonSide;
  comparison_right?: LessonSlideComparisonSide;
  callout_text?: string;
  flashcards?: LessonFlashcard[];
  sorter_buckets?: string[];
  sorter_items?: LessonSorterItem[];
  scenario_text?: string;
  scenario_choices?: LessonScenarioChoice[];
  glossary?: LessonFlashcard[]; // extra pop-up words, not shown as cards
  reveal?: boolean; // 'steps' only: show one step per tap
  comparison_both?: string[]; // 'venn' only: the shared middle
  hotspots?: LessonHotspot[]; // points on image_data
  timeline_events?: LessonTimelineEvent[];
  before_image?: string | null;
  after_image?: string | null;
  before_label?: string;
  after_label?: string;
  video_url?: string; // YouTube link, allowed on any slide
  image_data?: string | null;
  image_caption?: string;
}

export interface ReviewerTopic {
  id: string;
  module_id: string;
  quarter: GradingPeriod;
  week_label: string;
  title: string;
  key_terms: string;
  content: string;
  cover_image?: string | null;
  slides?: LessonSlide[];
  is_unlocked: boolean;
  sort_order: number;
}

export type LessonTopic = ReviewerTopic;

export interface QuizQuestion {
  id: string;
  question_text: string;
  options: string[];
  correct_index: number;
  stat_tag: CivicStatKey;
  explanation: string;
}

export interface WeeklyQuiz {
  id: string;
  week_label: string;
  title: string;
  xp_per_question: number;
  questions: QuizQuestion[];
  updated_at?: string;
}

export interface SpecialTask {
  id: string;
  title: string;
  description: string;
  xp_reward: number;
  stat_focus: CivicStatKey;
  allow_image: boolean;
  is_active: boolean;
  created_at?: string;
}

export interface SpecialTaskSubmission {
  id: string;
  task_id: string;
  student_id: string;
  student_name: string;
  response_text: string;
  image_data?: string | null;
  status: 'pending' | 'approved' | 'rejected';
  xp_reward: number;
  stat_focus: CivicStatKey;
  created_at?: string;
}

export interface XpAdjustment {
  id: string;
  student_id: string;
  student_name: string;
  xp_delta: number;
  reason: string;
  is_seen: boolean;
  created_at?: string;
}

export interface PendingSyncItem {
  client_sync_id: string;
  student_id: string;
  activity_type: 'quiz' | 'task' | 'lesson';
  reference_id: string;
  score: number;
  xp_earned: number;
  stat_focus: CivicStatKey;
  total_questions?: number;
  activity_title?: string;
  response_text?: string;
  image_data?: string | null;
  created_at: string;
}

export interface QuestSubmission {
  id: string;
  client_sync_id: string;
  student_id: string;
  student_name?: string;
  student_section?: string;
  activity_type: string;
  reference_id: string;
  score: number;
  xp_earned: number;
  bonus_xp: number;
  review_status: 'pending' | 'reviewed';
  teacher_feedback?: string | null;
  response_text?: string | null;
  image_data?: string | null;
  created_at: string;
  reviewed_at?: string | null;
}

// ================== NATION & MOBILE LIPUNAN UPGRADE TYPES ==================

export type NationZone =
  | 'Metro Core'
  | 'Trade Hub'
  | 'Agricultural'
  | 'Coastal'
  | 'Upland';

export type CitizenLivelihood =
  | 'Farming'
  | 'Retail'
  | 'Labor'
  | 'Transport'
  | 'Public Service'
  | 'Business'
  | 'Unemployed';

export type CitizenIdeology =
  | 'Reformist'
  | 'Traditional'
  | 'Populist'
  | 'Pro-Market';

export type CitizenPriority =
  | 'Livelihood'
  | 'Health'
  | 'Peace'
  | 'Environment'
  | 'Education'
  | 'Infrastructure';

export type CitizenKinship =
  | 'Bloc A'
  | 'Bloc B'
  | 'Civic/Faith'
  | 'Independent';

export type RemittanceTier = 'None' | 'Occasional' | 'Regular';

export type LipunanKey =
  | 'pamumuno_at_kaban'
  | 'batas_at_karapatan'
  | 'serbisyo_publiko'
  | 'kabuhayan_at_ekonomiya'
  | 'kalusugan_at_kapakanan'
  | 'katotohanan_at_diskurso'
  | 'kalikasan_at_kahandaan'
  | 'tiwala_at_bayanihan'
  | 'edukasyon_at_inobasyon'
  | 'soberanya_at_ugnayang_panlabas';

export type DynamicAttrKey =
  | 'health'
  | 'intelligence'
  | 'finances'
  | 'security'
  | 'happiness'
  | 'affinity'
  | 'trust'
  | 'patronage'
  | 'bayanihan'
  | 'discernment'
  | 'scrutiny'
  | 'participation';

export interface LeadershipStats {
  integrity: number; // 0-100 (Integridad)
  malasakit: number; // 0-100 (Empathy & Care)
  foresight: number; // 0-100 (Paninindigan)
}

export type LipunanMetrics = Record<LipunanKey, number>;

export interface CitizenProfile {
  id: string;
  // 8 Permanent Traits
  archetype: string;
  zone: NationZone;
  livelihood: CitizenLivelihood;
  ideology: CitizenIdeology;
  priority: CitizenPriority;
  kinship: CitizenKinship;
  remittances: RemittanceTier;
  persuadability: number;
  // 12 Dynamic Meters (0-100; patronage is inverted in scoring)
  health: number;
  intelligence: number;
  finances: number;
  security: number;
  happiness: number;
  affinity: number;
  trust: number;
  patronage: number;
  bayanihan: number;
  discernment: number;
  scrutiny: number;
  participation: number;
}

export type CitizenMessageCategory = 'praise' | 'complaint' | 'alert' | 'event' | 'mentor';

export interface CitizenQuote {
  id: string;
  archetype: string;
  zone: NationZone;
  quote: string;
  source_title: string;
  created_at: string;
  is_read?: boolean;
  category?: CitizenMessageCategory;
}

export interface NationState {
  student_id: string;
  stats: LeadershipStats;
  lipunan: LipunanMetrics;
  citizens: CitizenProfile[]; // 100 profiles × 10 residents = 1,000 citizens
  lipunan_index: number;      // 0-1000
  mamamayan_index: number;    // 0-1000
  nation_score: number;       // 0-2000
  feed: CitizenQuote[];
  last_mentor_feedback: string;
  last_impact_summary?: ImpactSummary | null;
  last_tick_week: string;     // ISO week key e.g. '2026-W51'
  evaluated_ids: string[];    // Prevents double-applying same quiz/quest/task
  applied_event_ids: string[];
  last_updated_at: string;
}

export type NationalEventCategory =
  | 'Governance'
  | 'Economy'
  | 'Health'
  | 'Disaster'
  | 'Disinfo'
  | 'Diplomacy';

export interface NationalEvent {
  id: string;
  title: string;
  description: string;
  category: NationalEventCategory;
  affected_zone?: NationZone | '';
  metric_deltas: Partial<LipunanMetrics>;
  citizen_deltas: Partial<Record<DynamicAttrKey, number>>;
  is_active: boolean;
  created_at?: string;
}

export interface AiCivicEvaluation {
  evaluation: {
    suggested_bonus_xp: number;
    player_stat_deltas: Partial<LeadershipStats>;
    mentor_feedback: string;
  };
  lipunan_deltas: Partial<LipunanMetrics>;
  citizen_modifiers: {
    global?: Partial<Record<DynamicAttrKey, number>>;
    by_zone?: Partial<Record<NationZone, Partial<Record<DynamicAttrKey, number>>>>;
    by_priority?: Partial<Record<CitizenPriority, Partial<Record<DynamicAttrKey, number>>>>;
    by_kinship?: Partial<Record<CitizenKinship, Partial<Record<DynamicAttrKey, number>>>>;
    by_livelihood?: Partial<Record<CitizenLivelihood, Partial<Record<DynamicAttrKey, number>>>>;
  };
  citizen_reactions: Array<{
    archetype: string;
    zone: NationZone;
    quote: string;
  }>;
}

export interface PendingAiEvaluation {
  id: string;
  source_type: 'task' | 'special_task';
  reference_id: string;
  title: string;
  prompt: string;
  student_response: string;
  active_event_summary?: string;
  created_at: string;
}

export interface NationLeaderboardRow {
  id: string;
  full_name: string;
  section: string;
  guild: string;
  xp: number;
  integrity: number;
  malasakit: number;
  foresight: number;
  lipunan_index: number;
  mamamayan_index: number;
  nation_score: number;
}

export interface ImpactStatChange {
  key: 'integrity' | 'malasakit' | 'foresight';
  label: string;
  before: number;
  after: number;
  delta: number;
  multBefore: number;
  multAfter: number;
}

export interface ImpactMetricChange {
  key: LipunanKey;
  label: string;
  before: number;
  after: number;
  delta: number;
}

export interface ImpactCitizenChange {
  key: DynamicAttrKey;
  label: string;
  avgDelta: number;      // actual average change across all 100 profiles
  affectedResidents: number; // affected profiles × 10 residents
  isPositiveOutcome: boolean;
}

export interface ImpactSummary {
  id: string;
  source_label: string; // 'Story Quest' | 'Weekly Quiz' | 'Special Task' | 'National Event'
  title: string;
  narrative: string;
  mentor_feedback: string;
  nation_score_before: number;
  nation_score_after: number;
  nation_score_delta: number;
  lipunan_index_delta: number;
  mamamayan_index_delta: number;
  stat_changes: ImpactStatChange[];
  lipunan_changes: ImpactMetricChange[];
  citizen_changes: ImpactCitizenChange[];
  quotes: CitizenQuote[];
  created_at: string;
}

export interface QuizHistoryItem {
  reference_id: string;
  title: string;
  score: number;
  total_questions: number;
  xp_earned: number;
  created_at: string;
  missed_topics?: string[];
}

export interface ChatRdnDiagnostic {
  strengths: string;
  lacking: string;
  next_step: {
    label: string;
    target_tab: 'lessons' | 'quiz' | 'quests';
    reason: string;
  };
  generated_at: string;
  quiz_ref_id?: string;
}

export interface ChatRdnMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  created_at: string;
}

// ================== TEACHER STUDENT PROFILES & PROGRESS ==================

export interface TeacherStudentQuestItem {
  id: string;
  reference_id: string;
  title: string;
  xp_earned: number;
  bonus_xp: number;
  review_status: 'pending' | 'reviewed' | string;
  teacher_feedback?: string | null;
  created_at: string;
}

export interface TeacherStudentSpecialTaskItem {
  id: string;
  task_id: string;
  title: string;
  status: 'pending' | 'approved' | 'rejected' | string;
  xp_reward: number;
  created_at: string;
}

export interface TeacherStudentAdjustmentItem {
  id: string;
  xp_delta: number;
  reason: string;
  is_seen: boolean;
  created_at: string;
}

export interface TeacherStudentProfile {
  id: string;
  student_code: string;
  full_name: string;
  pin_code: string;
  section: string;
  guild: string;
  xp: number;
  streak: number;
  integrity: number;
  malasakit: number;
  foresight: number;
  lipunan_index: number;
  mamamayan_index: number;
  nation_score: number;
  updated_at?: string | null;
  quiz_history: QuizHistoryItem[];
  quiz_avg_pct: number | null;
  finished_quests: TeacherStudentQuestItem[];
  special_tasks: TeacherStudentSpecialTaskItem[];
  xp_adjustments: TeacherStudentAdjustmentItem[];
}

// ================== TEACHER POP-UP ANNOUNCEMENTS ==================

export type AnnouncementCategory =
  | 'announcement'
  | 'update'
  | 'reminder'
  | 'urgent'
  | 'celebration';

export interface TeacherAnnouncement {
  id: string;
  classroom_id?: string;
  title: string;
  message: string;
  category: AnnouncementCategory;
  action_label?: string;
  action_tab?: 'home' | 'lessons' | 'quiz' | 'quests' | 'hub' | '';
  is_active: boolean;
  created_at: string;
}