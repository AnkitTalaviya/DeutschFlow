import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { useAuth } from './useAuth';
import {
  clearResumePoint, readResumePoint, saveResumePoint,
} from '../lib/progress/resumeStore';

import type { GrammarQuizQuestionDefinition } from '../data/grammarTopics';
import {
  checkAnswer,
  getCorrectAnswerDisplay,
  getRating,
  type QuizAnswerRecord,
  type QuizResult,
} from '../lib/grammar/quizScoring';

export type QuizPhase = 'question' | 'feedback' | 'result';

interface UseGrammarQuizOptions {
  questions: GrammarQuizQuestionDefinition[];
  topicId: string;
  level: string;
  /**
   * Human-readable name, used when this quiz is offered back on the dashboard.
   * Without it the resume list shows a raw id like "b1-passive-advanced".
   */
  title?: string;
}

export function useGrammarQuiz({ questions, topicId, level, title }: UseGrammarQuizOptions) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [phase, setPhase] = useState<QuizPhase>('question');
  const [answers, setAnswers] = useState<QuizAnswerRecord[]>([]);
  const [currentUserAnswer, setCurrentUserAnswer] = useState('');
  const [startedAt] = useState(() => Date.now());
  const [completedAt, setCompletedAt] = useState<number | null>(null);

  const { user } = useAuth();
  const uid = user?.uid ?? '';
  /** A saved position waiting on the learner's choice — null once decided. */
  const [savedIndex, setSavedIndex] = useState<number | null>(null);
  const checkedForSaved = useRef(false);
  const savedAnswers = useRef<QuizAnswerRecord[]>([]);

  // Look for an unfinished attempt once, on the way in.
  useEffect(() => {
    if (checkedForSaved.current || !uid || !topicId || questions.length === 0) return;
    checkedForSaved.current = true;
    const point = readResumePoint(uid, 'grammar', topicId);
    if (point && point.index > 0 && point.index < questions.length) {
      setSavedIndex(point.index);
      const stored = point.data?.answers;
      if (Array.isArray(stored)) savedAnswers.current = stored as QuizAnswerRecord[];
    }
  }, [questions.length, topicId, uid]);

  // Save on every question change. A quiz abandoned mid-way is the common case,
  // and it is rarely abandoned deliberately.
  useEffect(() => {
    if (!uid || !topicId || completedAt !== null) return;
    saveResumePoint(uid, {
      kind: 'grammar',
      key: topicId,
      label: title ?? topicId,
      index: currentIndex,
      total: questions.length,
      itemId: questions[currentIndex]?.id,
      // The answers so far, not just the position: resuming at question 12 with
      // an empty answer list would score the run out of the four questions the
      // learner happened to answer after coming back.
      data: { answers },
    });
  }, [answers, completedAt, currentIndex, questions, title, topicId, uid]);

  // A finished quiz has nothing to resume.
  useEffect(() => {
    if (completedAt !== null && uid && topicId) clearResumePoint(uid, 'grammar', topicId);
  }, [completedAt, topicId, uid]);

  /** Jump to the saved question and dismiss the offer. */
  const resumeFromSaved = useCallback(() => {
    if (savedIndex === null) return;
    if (savedAnswers.current.length > 0) setAnswers(savedAnswers.current);
    setCurrentIndex(Math.min(Math.max(savedIndex, 0), Math.max(questions.length - 1, 0)));
    setPhase('question');
    setCurrentUserAnswer('');
    setSavedIndex(null);
  }, [questions.length, savedIndex]);

  /** Start clean and forget the saved attempt. */
  const discardSaved = useCallback(() => {
    if (uid && topicId) clearResumePoint(uid, 'grammar', topicId);
    savedAnswers.current = [];
    setSavedIndex(null);
  }, [topicId, uid]);

  const currentQuestion = questions[currentIndex] ?? null;
  const isLastQuestion = currentIndex === questions.length - 1;

  const currentAnswerRecord = useMemo(
    () => answers.find((a) => a.questionId === currentQuestion?.id) ?? null,
    [answers, currentQuestion],
  );

  const submitAnswer = useCallback(() => {
    if (!currentQuestion || !currentUserAnswer) return;
    const isCorrect = checkAnswer(currentQuestion, currentUserAnswer);
    const record: QuizAnswerRecord = {
      questionId: currentQuestion.id,
      type: currentQuestion.type,
      userAnswer: currentUserAnswer,
      correctAnswer: getCorrectAnswerDisplay(currentQuestion),
      isCorrect,
      skipped: false,
      explanation: currentQuestion.explanation,
      prompt: currentQuestion.prompt,
    };
    setAnswers((prev) => [...prev, record]);
    setPhase('feedback');
  }, [currentQuestion, currentUserAnswer]);

  const skipQuestion = useCallback(() => {
    if (!currentQuestion) return;
    const record: QuizAnswerRecord = {
      questionId: currentQuestion.id,
      type: currentQuestion.type,
      userAnswer: '',
      correctAnswer: getCorrectAnswerDisplay(currentQuestion),
      isCorrect: false,
      skipped: true,
      explanation: currentQuestion.explanation,
      prompt: currentQuestion.prompt,
    };
    setAnswers((prev) => [...prev, record]);
    setPhase('feedback');
  }, [currentQuestion]);

  const nextQuestion = useCallback(() => {
    if (isLastQuestion) {
      const now = Date.now();
      setCompletedAt(now);
      setPhase('result');
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setCurrentUserAnswer('');
    setPhase('question');
  }, [isLastQuestion]);

  const finishQuiz = useCallback(() => {
    if (!currentQuestion) return;
    const record: QuizAnswerRecord = {
      questionId: currentQuestion.id,
      type: currentQuestion.type,
      userAnswer: '',
      correctAnswer: getCorrectAnswerDisplay(currentQuestion),
      isCorrect: false,
      skipped: true,
      explanation: currentQuestion.explanation,
      prompt: currentQuestion.prompt,
    };
    setAnswers((prev) => [...prev, record]);
    const now = Date.now();
    setCompletedAt(now);
    setPhase('result');
  }, [currentQuestion]);

  const restart = useCallback(() => {
    setCurrentIndex(0);
    setPhase('question');
    setAnswers([]);
    setCurrentUserAnswer('');
    setCompletedAt(null);
  }, []);

  const result = useMemo((): QuizResult | null => {
    if (phase !== 'result' || completedAt === null) return null;
    const correctCount = answers.filter((a) => a.isCorrect).length;
    const skippedCount = answers.filter((a) => a.skipped).length;
    const wrongCount = answers.filter((a) => !a.isCorrect && !a.skipped).length;
    const score = Math.round((correctCount / questions.length) * 100);
    return {
      topicId,
      level,
      score,
      totalQuestions: questions.length,
      correctCount,
      wrongCount,
      skippedCount,
      answers,
      startedAt,
      completedAt,
      durationSeconds: Math.round((completedAt - startedAt) / 1000),
      rating: getRating(score),
    };
  }, [phase, completedAt, answers, questions.length, topicId, level, startedAt]);

  return {
    currentQuestion,
    currentIndex,
    totalQuestions: questions.length,
    phase,
    currentUserAnswer,
    setCurrentUserAnswer,
    currentAnswerRecord,
    answers,
    result,
    submitAnswer,
    skipQuestion,
    nextQuestion,
    finishQuiz,
    restart,
    /** Index of an unfinished attempt, or null if there is nothing to offer. */
    savedIndex,
    resumeFromSaved,
    discardSaved,
  };
}
