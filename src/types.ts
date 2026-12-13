export type CivicStatKey = 'kaalaman' | 'pagsusuri' | 'pakikiisa' | 'pagkilos';

export interface StudentProfile {
  id: string;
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
  quarter: 1 | 2;
  week_label: string;
  title: string;
  competency_code: string;
  summary: string;
  task_prompt: string;
  xp_reward: number;
  stat_focus: CivicStatKey;
  allow_image: boolean;
  is_unlocked: boolean;
  sort_order: number;
}

export interface ReviewerTopic {
  id: string;
  module_id: string;
  quarter: 1 | 2;
  week_label: string;
  title: string;
  competency_code: string;
  key_terms: string;
  content: string;
  is_unlocked: boolean;
  sort_order: number;
}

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
  competency_code: string;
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
  activity_type: 'quiz' | 'task';
  reference_id: string;
  score: number;
  xp_earned: number;
  stat_focus: CivicStatKey;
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