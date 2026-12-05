import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { AppIcon } from '../components/AppIcon';
import { api, type ApiCourse } from '../lib/api';
import { usePragya } from '../context/PragyaContext';

const courseSlugByKingdom: Record<string, string> = {
  python: 'python-kingdom',
  dsa: 'data-structures-forest',
  dbms: 'dbms-city',
  java: 'java-kingdom',
};

export const CourseDetailsPage: React.FC = () => {
  const { selectedKingdomId, addXp } = usePragya();
  const [course, setCourse] = useState<ApiCourse | null>(null);
  const [loading, setLoading] = useState(true);
  const [enrolled, setEnrolled] = useState(false);
  const [busyLesson, setBusyLesson] = useState<string | null>(null);
  const [completed, setCompleted] = useState<string[]>([]);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const slug = courseSlugByKingdom[selectedKingdomId];
    setLoading(true);
    setError('');
    setCourse(null);
    if (!slug) {
      setLoading(false);
      setError('A course for this kingdom has not been published yet.');
      return () => { active = false; };
    }
    api.courses()
      .then(({ courses }) => {
        const match = courses.find((item) => item.slug === slug);
        if (!match) throw new Error('This kingdom course is not available yet.');
        return api.course(match.id);
      })
      .then(({ course: detail }) => { if (active) setCourse(detail); })
      .catch((err: unknown) => { if (active) setError(err instanceof Error ? err.message : 'Unable to load course.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [selectedKingdomId]);

  const handleEnroll = async () => {
    if (!course) return;
    setBusyLesson('enroll');
    setError('');
    try {
      await api.enroll(course.id);
      setEnrolled(true);
      setNotice('You are enrolled. Choose a lesson to begin!');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Enrollment failed.');
    } finally {
      setBusyLesson(null);
    }
  };

  const handleComplete = async (lessonId: string) => {
    setBusyLesson(lessonId);
    setError('');
    try {
      const result = await api.completeLesson(lessonId);
      setCompleted((items) => items.includes(lessonId) ? items : [...items, lessonId]);
      if (result.xpAwarded > 0) addXp(result.xpAwarded);
      setNotice(result.alreadyCompleted ? 'This lesson was already completed.' : `Lesson completed! +${result.xpAwarded} XP earned.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not complete lesson.');
    } finally {
      setBusyLesson(null);
    }
  };

  return (
    <AppShell activeNav="courses">
      <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg min-w-0">
        <section className="rounded-lg bg-glass/85 border border-primary/40 p-6 flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <img src="/images/kingdom_python_emblem.jpg" alt="Course kingdom emblem" className="w-20 h-20 rounded-md object-cover border border-primary/50" />
            <div className="flex flex-col gap-1.5">
              <span className="rounded-full bg-primary-container px-2.5 py-0.5 font-label text-label-sm text-on-primary-container w-fit">PRAGYA AI · COURSE LIBRARY</span>
              <h1 className="font-headline text-headline-lg text-text-primary">{course?.title ?? 'Kingdom Course'}</h1>
              <p className="font-body text-body-md text-text-secondary max-w-prose">{course?.description ?? 'Your lessons and missions will appear here.'}</p>
              {course && <span className="font-label text-label-sm text-xp-gold">{course.difficulty} · {course.lessons.length} lessons</span>}
            </div>
          </div>
          {course && <button type="button" onClick={handleEnroll} disabled={!!busyLesson || enrolled} className="inline-flex items-center gap-2 rounded bg-primary px-5 py-2.5 font-label text-label-lg text-on-primary disabled:opacity-60"><AppIcon name="school" size={18}/>{enrolled ? 'Enrolled' : busyLesson === 'enroll' ? 'Enrolling…' : 'Enroll in Course'}</button>}
        </section>

        {loading && <p className="text-text-secondary">Loading courses from PRAGYA AI server…</p>}
        {error && <p role="alert" className="rounded border border-error/40 bg-error-container/30 p-3 text-error">{error}</p>}
        {notice && <p role="status" className="rounded border border-secondary/40 bg-secondary-container/30 p-3 text-text-primary">{notice}</p>}

        {course && <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-lg">
          <section className="xl:col-span-8 flex flex-col gap-4">
            <h2 className="font-headline text-headline-md text-text-primary">Course Lessons</h2>
            {course.lessons.map((lesson) => {
              const done = completed.includes(lesson.id);
              return <article key={lesson.id} className="rounded-md bg-surface border border-outline-variant p-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0">
                  <span className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${done ? 'bg-success-container text-on-success-container' : 'bg-primary-container text-on-primary-container'}`}><AppIcon name={done ? 'check_circle' : 'menu_book'} size={20}/></span>
                  <div><h3 className="font-title text-title-md text-text-primary">{lesson.order}. {lesson.title}</h3><p className="font-body text-body-sm text-text-secondary">{lesson.description}</p><span className="font-mono text-mono-sm text-xp-gold">+{lesson.xpReward} XP · {lesson.type}</span></div>
                </div>
                <button type="button" onClick={() => handleComplete(lesson.id)} disabled={!enrolled || !!busyLesson || done} className="rounded bg-primary px-4 py-2 font-label text-label-md text-on-primary disabled:opacity-50">{done ? 'Completed' : busyLesson === lesson.id ? 'Saving…' : 'Mark complete'}</button>
              </article>;
            })}
            {!enrolled && <p className="text-text-secondary text-sm">Enroll in this course to unlock lesson completion and XP rewards.</p>}
          </section>
          <aside className="xl:col-span-4 flex flex-col gap-4">
            <article className="rounded-md bg-glass/85 border border-outline-variant p-5 flex flex-col gap-3">
              <div className="flex items-center gap-3"><img src="/images/companion_robot_pixel.jpg" alt="PRAGYA AI Companion" className="w-12 h-12 rounded-full border border-secondary/60 object-cover pragya-float"/><div><h3 className="font-title text-title-md text-text-primary">PRAGYA Mentor</h3><p className="font-label text-label-sm text-secondary">Your learning companion</p></div></div>
              <p className="font-body text-body-md text-text-secondary">Need help understanding a lesson? Ask the AI companion for a guided explanation.</p>
              <Link to="/ai-companion" className="w-full inline-flex items-center justify-center gap-2 rounded bg-secondary-container border border-secondary/40 px-4 py-2.5 font-label text-label-lg text-on-secondary-container"><AppIcon name="smart_toy" size={18}/>Ask AI Companion</Link>
            </article>
          </aside>
        </div>}
      </main>
    </AppShell>
  );
};
