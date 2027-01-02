import { ShieldCheck } from 'lucide-react';

interface PrivacyNoticeProps {
  audience: 'student' | 'login' | 'teacher';
}

/**
 * Shown on the sign-up, log-in and Create New Class screens.
 * Keep this in step with what the app really stores and sends.
 */
export function PrivacyNotice({ audience }: PrivacyNoticeProps) {
  const isTeacher = audience === 'teacher';

  return (
    <div className="privacy-notice">
      <div className="privacy-notice-title">
        <ShieldCheck size={15} /> Privacy Notice
      </div>
      {isTeacher ? (
        <p>
          <strong>Give each student a made-up ID</strong>, such as SCI8-01. Please
          don&apos;t use LRNs. Keep your own list of which ID belongs to whom.
        </p>
      ) : (
        <p>
          {audience === 'student' && (
            <strong>Use a made-up ID, not your LRN. </strong>
          )}
          CivicQuest saves your
          name, section, answers and scores so your teacher can follow your progress.
        </p>
      )}
      <details>
        <summary>Read the full notice</summary>
        <ul>
          <li>
            <strong>What is saved:</strong> name, class, section, group, Student ID,
            PIN, XP, quiz scores, and quest answers and photos.
          </li>
          <li>
            <strong>Who sees it:</strong> the teacher and the app administrator.
            Classmates see names, sections, groups, XP and Nation Scores on the
            leaderboards. Share the class code only with your class.
          </li>
          <li>
            <strong>AI feedback:</strong> written quest answers go to Google Gemini for
            feedback. ChatRDN also sends it the student&apos;s name, section, scores and
            questions. Don&apos;t type private details there.
          </li>
          <li>
            <strong>Where it is kept:</strong> with our service providers, Supabase
            (database) and Vercel (website). Their servers may be outside the
            Philippines.
          </li>
          <li>
            <strong>PIN:</strong> use one you don&apos;t use anywhere else.
          </li>
          {isTeacher ? (
            <li>
              <strong>Your part:</strong> tell students and parents that your class uses
              CivicQuest, and get any consent your school requires. You can delete a
              student&apos;s account in the Teacher Command Center.
            </li>
          ) : (
            <li>
              <strong>Your choices:</strong> if you are under 18, ask your parent or
              guardian first. Ask your teacher to see, correct or delete your
              information. You have these rights under the Data Privacy Act of 2012
              (RA 10173).
            </li>
          )}
        </ul>
      </details>
    </div>
  );
}
