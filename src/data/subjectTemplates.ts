import type { LessonTopic, WeeklyQuiz } from '../types';
import { AP10_TEMPLATES } from './ap10Templates';
import { AP9_TEMPLATES } from './ap9Templates';

export interface SubjectLessonTemplate {
  id: string;
  subject: string;
  gradeLevel: string;
  description: string;
  accent: string;
  lesson: LessonTopic;
  quiz: WeeklyQuiz;
}

export const SUBJECT_TEMPLATES: SubjectLessonTemplate[] = [
  ...AP9_TEMPLATES,
  ...AP10_TEMPLATES
];
