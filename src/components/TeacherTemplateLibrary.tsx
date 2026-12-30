import React, { useMemo, useState } from 'react';
import { BookOpen, Eye, Layers, Lock, PlusCircle, Search, Unlock, Zap } from 'lucide-react';
import { SUBJECT_TEMPLATES, type SubjectLessonTemplate } from '../data/subjectTemplates';
import type { LessonTopic, WeeklyQuiz } from '../types';
import { LessonSlideViewer } from './LessonSlideViewer';

interface TeacherTemplateLibraryProps {
  onLoadLesson: (lesson: LessonTopic, unlockImmediately: boolean) => Promise<void>;
  onPublishQuiz: (quiz: WeeklyQuiz) => Promise<void>;
}

export const TeacherTemplateLibrary: React.FC<TeacherTemplateLibraryProps> = ({
  onLoadLesson,
  onPublishQuiz
}) => {
  const [search, setSearch] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<string>('All');
  const [previewTpl, setPreviewTpl] = useState<SubjectLessonTemplate | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [notice, setNotice] = useState('');

  const subjects = useMemo(
    () => ['All', ...Array.from(new Set(SUBJECT_TEMPLATES.map((t) => t.subject)))],
    []
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SUBJECT_TEMPLATES.filter((t) => {
      if (selectedSubject !== 'All' && t.subject !== selectedSubject) return false;
      if (!q) return true;
      return (
        t.subject.toLowerCase().includes(q) ||
        t.lesson.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q)
      );
    });
  }, [search, selectedSubject]);

  if (previewTpl) {
    return (
      <div>
        <div
          className="row-between"
          style={{
            background: 'var(--card-alt)',
            padding: '10px 12px',
            borderRadius: 12,
            marginBottom: 10,
            gap: 8
          }}
        >
          <span style={{ fontSize: 12, fontWeight: 700, color: previewTpl.accent }}>
            TEMPLATE PREVIEW • {previewTpl.subject}
          </span>
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              type="button"
              className="btn btn-accent"
              style={{ width: 'auto', padding: '5px 10px', fontSize: 11 }}
              onClick={async () => {
                await onLoadLesson(
                  {
                    ...previewTpl.lesson,
                    id: `lesson-${Date.now()}`
                  },
                  false
                );
                setNotice(`Added "${previewTpl.lesson.title}" (Locked) to your Lessons!`);
                setPreviewTpl(null);
              }}
            >
              Add Lesson
            </button>
          </div>
        </div>
        <LessonSlideViewer
          lesson={previewTpl.lesson}
          onBack={() => setPreviewTpl(null)}
        />
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div
        style={{
          background: 'var(--card-alt)',
          padding: 12,
          borderRadius: 12,
          border: '1px solid rgba(56, 189, 248, 0.3)'
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontWeight: 800,
            fontSize: 14,
            color: '#38bdf8',
            marginBottom: 4
          }}
        >
          <Layers size={16} /> 10 Pre-Loaded Subject Templates
        </div>
        <p style={{ fontSize: 11.5, color: 'var(--muted)', margin: '0 0 10px' }}>
          Ready-made interactive slide decks with matching 5-item quizzes. Load any template into your classroom, then edit or unlock it whenever you are ready.
        </p>

        <div style={{ position: 'relative', marginBottom: 8 }}>
          <Search
            size={14}
            color="#94a3b8"
            style={{ position: 'absolute', left: 10, top: 11 }}
          />
          <input
            className="input"
            style={{ paddingLeft: 32, marginBottom: 0, fontSize: 12.5 }}
            placeholder="Search subject or topic..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div
          style={{
            display: 'flex',
            gap: 6,
            overflowX: 'auto',
            paddingBottom: 2
          }}
        >
          {subjects.map((subj) => (
            <button
              key={subj}
              type="button"
              onClick={() => setSelectedSubject(subj)}
              style={{
                flexShrink: 0,
                fontSize: 11,
                fontWeight: 700,
                padding: '5px 10px',
                borderRadius: 999,
                border:
                  selectedSubject === subj
                    ? '1px solid #38bdf8'
                    : '1px solid var(--border)',
                background:
                  selectedSubject === subj
                    ? 'rgba(56, 189, 248, 0.16)'
                    : 'var(--card)',
                color: selectedSubject === subj ? '#e0f2fe' : 'var(--muted)',
                cursor: 'pointer'
              }}
            >
              {subj}
            </button>
          ))}
        </div>
      </div>

      {notice && (
        <div
          style={{
            background: 'rgba(16, 185, 129, 0.14)',
            border: '1px solid rgba(52, 211, 153, 0.45)',
            color: '#6ee7b7',
            borderRadius: 10,
            padding: '8px 11px',
            fontSize: 12,
            fontWeight: 600
          }}
        >
          {notice}
        </div>
      )}

      {filtered.map((tpl) => {
        const isBusy = busyId === tpl.id;
        return (
          <div
            key={tpl.id}
            style={{
              background: 'var(--card-alt)',
              border: '1px solid var(--border)',
              borderRadius: 12,
              padding: 12
            }}
          >
            <div className="row-between" style={{ gap: 6, marginBottom: 4 }}>
              <span
                className="badge"
                style={{ color: tpl.accent, fontSize: 10.5 }}
              >
                {tpl.subject} • {tpl.gradeLevel}
              </span>
              <span style={{ fontSize: 10.5, color: 'var(--muted)' }}>
                {tpl.lesson.slides?.length || 0} slides • {tpl.quiz.questions.length} quiz items
              </span>
            </div>

            <div style={{ fontWeight: 800, fontSize: 13.5, marginBottom: 3 }}>
              {tpl.lesson.title}
            </div>
            <p style={{ fontSize: 11.5, color: 'var(--muted)', margin: '0 0 10px' }}>
              {tpl.description}
            </p>

            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-ghost"
                style={{ width: 'auto', padding: '5px 10px', fontSize: 11 }}
                onClick={() => setPreviewTpl(tpl)}
              >
                <Eye size={12} /> Preview
              </button>

              <button
                type="button"
                className="btn btn-ghost"
                disabled={isBusy}
                style={{ width: 'auto', padding: '5px 10px', fontSize: 11, color: '#fbbf24' }}
                onClick={async () => {
                  setBusyId(tpl.id);
                  setNotice('');
                  await onLoadLesson(
                    { ...tpl.lesson, id: `lesson-${Date.now()}` },
                    false
                  );
                  setBusyId(null);
                  setNotice(`Added "${tpl.lesson.title}" (Locked) to Lessons — edit or unlock anytime!`);
                }}
              >
                <Lock size={12} /> Add Locked
              </button>

              <button
                type="button"
                className="btn btn-ghost"
                disabled={isBusy}
                style={{ width: 'auto', padding: '5px 10px', fontSize: 11, color: '#34d399' }}
                onClick={async () => {
                  setBusyId(tpl.id);
                  setNotice('');
                  await onLoadLesson(
                    { ...tpl.lesson, id: `lesson-${Date.now()}` },
                    true
                  );
                  setBusyId(null);
                  setNotice(`Added & Unlocked "${tpl.lesson.title}" for your students!`);
                }}
              >
                <Unlock size={12} /> Add &amp; Unlock
              </button>

              <button
                type="button"
                className="btn btn-ghost"
                disabled={isBusy}
                style={{ width: 'auto', padding: '5px 10px', fontSize: 11, color: '#38bdf8' }}
                onClick={async () => {
                  if (
                    !confirm(
                      `Publish "${tpl.quiz.title}" (${tpl.quiz.questions.length} items) as your class's active quiz? Any previous active quiz will be archived automatically.`
                    )
                  ) {
                    return;
                  }
                  setBusyId(tpl.id);
                  setNotice('');
                  await onPublishQuiz({
                    ...tpl.quiz,
                    id: 'active-weekly-quiz',
                    updated_at: new Date().toISOString()
                  });
                  setBusyId(null);
                  setNotice(`Published matching quiz "${tpl.quiz.title}" to your class!`);
                }}
              >
                <Zap size={12} /> Publish Quiz
              </button>

              <button
                type="button"
                className="btn btn-accent"
                disabled={isBusy}
                style={{ width: 'auto', padding: '5px 11px', fontSize: 11 }}
                onClick={async () => {
                  if (
                    !confirm(
                      `Load BOTH "${tpl.lesson.title}" (unlocked) and its matching quiz "${tpl.quiz.title}" into your class?`
                    )
                  ) {
                    return;
                  }
                  setBusyId(tpl.id);
                  setNotice('');
                  await onLoadLesson(
                    { ...tpl.lesson, id: `lesson-${Date.now()}` },
                    true
                  );
                  await onPublishQuiz({
                    ...tpl.quiz,
                    id: 'active-weekly-quiz',
                    updated_at: new Date().toISOString()
                  });
                  setBusyId(null);
                  setNotice(`Loaded Lesson + Matching Quiz for "${tpl.subject}"!`);
                }}
              >
                <PlusCircle size={12} /> Load Both
              </button>
            </div>
          </div>
        );
      })}

      {filtered.length === 0 && (
        <div
          style={{
            textAlign: 'center',
            color: 'var(--muted)',
            fontSize: 12,
            padding: '20px 8px'
          }}
        >
          <BookOpen size={20} style={{ opacity: 0.5, marginBottom: 6 }} />
          <div>No templates match your filter.</div>
        </div>
      )}
    </div>
  );
};
