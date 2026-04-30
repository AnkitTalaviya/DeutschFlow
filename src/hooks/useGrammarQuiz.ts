import { useCallback, useMemo, useState } from 'react';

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
}

export function useGrammarQuiz({ questions, topicId, level }: UseGrammarQuizOptions) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [phase, setPhase] = useState<QuizPhase>('question');
  const [answers, setAnswers] = useState<QuizAnswerRecord[]>([]);
  const [currentUserAnswer, setCurrentUserAnswer] = useState('');
  const [startedAt] = useState(() => Date.now());
  const [completedAt, setCompletedAt] = useState<number | null>(null);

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
  };
}
