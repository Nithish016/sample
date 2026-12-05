import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { AppIcon } from '../components/AppIcon';
import { usePragya } from '../context/PragyaContext';
import { api } from '../lib/api';

export const QuizGamePage: React.FC = () => {
  const { addXp } = usePragya();
  const [quizId, setQuizId] = useState('');
  const [title, setTitle] = useState('PRAGYA AI Quiz');
  const [xpReward, setXpReward] = useState(0);
  const [questions, setQuestions] = useState<Array<{id:string;prompt:string;choices:string[];order:number}>>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [review, setReview] = useState<Array<{questionId:string;correct:boolean;correctAnswer:number;explanation:string}>>([]);
  const [score, setScore] = useState<{score:number;total:number;xpEarned:number}|null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    api.quizzes().then(async ({quizzes}) => {
      const quiz = quizzes[0];
      if (!quiz) throw new Error('No quizzes have been published yet.');
      const detail = await api.quiz(quiz.id);
      if (!active) return;
      setQuizId(detail.quiz.id);
      setTitle(detail.quiz.title);
      setXpReward(detail.quiz.xpReward);
      setQuestions(detail.quiz.questions);
    }).catch((err:unknown) => {
      if (active) setError(err instanceof Error ? err.message : 'Unable to load quiz.');
    }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const submit = async () => {
    if (!quizId || Object.keys(answers).length !== questions.length) {
      setError('Please answer every question before submitting.');
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      const result = await api.submitQuiz(quizId, answers);
      setScore({score:result.score,total:result.total,xpEarned:result.xpEarned});
      setReview(result.review);
      if (result.xpEarned > 0) addXp(result.xpEarned);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Quiz submission failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AppShell activeNav="quizzes">
      <main className="flex-1 p-gutter-lg flex flex-col items-center justify-center">
        <div className="w-full max-w-3xl flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-md bg-surface border border-outline-variant px-5 py-3.5">
            <div><span className="rounded-full bg-primary-container px-3 py-1 font-label text-label-sm text-on-primary-container">{title}</span><p className="font-mono text-mono-sm text-text-secondary mt-2">{questions.length} questions · Up to {xpReward} XP</p></div>
            <Link to="/dungeon-quiz" className="rounded-full bg-surface-variant border border-primary/40 px-3 py-1 font-label text-label-sm text-primary">Enter Dungeon Mode</Link>
          </div>
          {loading && <p className="text-text-secondary">Loading quiz from the backend…</p>}
          {error && <p role="alert" className="rounded bg-error-container p-3 text-on-error-container">{error}</p>}
          {!loading && questions.map((question,index) => {
            const result = review.find((item) => item.questionId === question.id);
            return <article key={question.id} className="rounded-lg bg-glass/90 border border-primary/40 p-6 flex flex-col gap-4">
              <h2 className="font-headline text-headline-md text-text-primary">{index+1}. {question.prompt}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {question.choices.map((choice,choiceIndex) => {
                  const selected = answers[question.id] === choiceIndex;
                  const correct = result?.correctAnswer === choiceIndex;
                  return <button key={choiceIndex} type="button" disabled={!!score} onClick={() => setAnswers((prev) => ({...prev,[question.id]:choiceIndex}))} className={`text-left rounded-md border p-4 ${correct ? 'border-success bg-success-container/40' : selected ? 'border-primary bg-primary-container/50' : 'border-outline-variant bg-surface'}`}>
                    <span className="font-mono mr-2">{String.fromCharCode(65+choiceIndex)}.</span>{choice}
                  </button>;
                })}
              </div>
              {result && <p className={result.correct ? 'text-success' : 'text-text-secondary'}>{result.correct ? 'Correct! ' : 'Not quite. '}{result.explanation}</p>}
            </article>;
          })}
          {score && <div className="rounded-md bg-success-container/30 border border-success/40 p-5"><h2 className="font-headline text-headline-md text-text-primary">Quiz complete: {score.score}/{score.total}</h2><p className="text-text-secondary">You earned {score.xpEarned} XP.</p></div>}
          {!loading && questions.length > 0 && !score && <button type="button" onClick={submit} disabled={submitting} className="self-end inline-flex items-center gap-2 rounded bg-primary px-6 py-3 font-label text-label-lg text-on-primary disabled:opacity-60">{submitting ? 'Submitting…' : 'Submit answers'}<AppIcon name="arrow_forward" size={18}/></button>}
        </div>
      </main>
    </AppShell>
  );
};
