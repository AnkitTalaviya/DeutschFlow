# Learning Path Course Engine

## Structure

The Learning Path now uses chapter data from `src/data/learn`.

- `learningPathTypes.ts` defines chapters, activities, and progress records.
- `a1LearningPath.ts` contains the complete 12-chapter A1 course.
- `index.ts` exports A1 plus safe placeholders for A2-C2.

## Appwrite Schema

Collection: `learning_chapter_progress`

Fields:

- `userId` string, required
- `level` string, required
- `chapterId` string, required
- `completedActivityIds` string JSON array
- `quizBestScore` integer
- `flashcardsReviewed` integer
- `storyCompleted` boolean
- `pronunciationCompleted` boolean
- `writingCompleted` boolean
- `completionPercent` integer
- `status` string: `locked`, `ready`, `in_progress`, `completed`
- `startedAt` string
- `completedAt` string
- `lastAccessedAt` string
- `createdAt` string

Indexes:

- `idx_userId`
- `idx_userId_level`
- `idx_userId_chapterId`

Run `npm run setup:appwrite` after creating an API key with collection write scopes.

## On-Demand Loading

The chapter page renders activity cards only. Activity content loads when the user taps a button:

- Grammar opens real static grammar topic IDs only.
- Flashcards send a chapter deck intent to the SRS screen and load static cards there.
- Story sends a prompt to the story screen when AI is configured, or shows the static reading sample.
- Pronunciation, listening, writing, and speaking open only from their activity buttons.

Missing content references are hidden with a friendly "Practice activity coming soon" fallback. Development builds also log missing references with `console.warn`.

## Manual Testing Checklist

- A1 course loads with 12 chapters.
- No "Topic Not Found" appears from the Learning Path.
- Chapter detail opens as a full page and bottom navigation remains visible.
- A1 Chapter 1 is available.
- Later A1 chapters are locked until the previous chapter requirements are met.
- Grammar buttons open existing static topics.
- Flashcards load only after tapping "Load Flashcards".
- Story loads only after tapping "Load Story".
- No-AI mode still shows static reading samples.
- Writing prompt saves progress after minimum words are met.
- Quiz score and reviewed flashcards affect completion percent.

## Known Limitations

- A2-C2 are safe placeholders until their chapter content is authored.
- AI-generated story completion is not automatically written back to chapter progress yet.
- Listening is a structured task prompt today; generated audio can be added later.

