# Backend Content Migration

DeutschFlow AI now treats Appwrite content collections as the source of truth for the learning experience.

## Runtime Flow

- App startup loads user/profile data plus lightweight dashboard summaries.
- Learning Path loads chapter metadata from `learning_chapters`.
- Chapter detail loads one chapter and its `learning_activities`.
- Grammar, quizzes, flashcards, stories, phrasebook items, achievements, and pronunciation packs are fetched on demand.
- Fetched content is cached in `localStorage` through `src/lib/content/contentCache.ts` with stale-while-revalidate behavior.

## Appwrite Content Collections

- `learning_levels`
- `learning_chapters`
- `learning_activities`
- `grammar_topics`
- `grammar_quizzes`
- `vocab_flashcards`
- `story_readings`
- `pronunciation_phrases`
- `listening_exercises`
- `writing_prompts`
- `phrasebook_items`
- `achievements`

User progress remains separate:

- `learning_chapter_progress`
- `grammar_progress`
- `grammar_quiz_attempts`
- `srs_items`
- `study_sessions`

## Commands

```powershell
npm run setup:appwrite
npm run content:export
npm run content:validate
npm run content:seed
```

`setup:appwrite` requires an Appwrite API key that can create/update databases, collections, attributes, indexes, and documents.

## Seed Files

Generated JSON lives in:

```text
content/seeds/generated/
```

The seed runner is idempotent. It updates existing content documents by stable IDs and creates missing ones.

## Validation

The validator checks duplicate IDs, invalid CEFR levels, invalid activity types, missing grammar references, missing chapter references, quiz questions without answers, and flashcards without translations.

Current local validation result:

```text
ok: true
errors: []
warnings: []
```

## Manual Checklist

- Run Appwrite setup with a fully authorized server API key.
- Run content export and validation.
- Run content seed twice and confirm no duplicate documents.
- Open Learning Path and confirm chapters come from Appwrite.
- Open a chapter and confirm activity metadata loads only for that chapter.
- Click grammar, quiz, flashcards, story, phrasebook, and achievements entry points.
- Confirm missing/unpublished content shows “This activity is coming soon.”
- Confirm cached content reopens after the first successful fetch.

## Current Blocker

The latest setup attempt failed because Appwrite returned:

```text
The current user is not authorized to perform the requested action.
```

That means the API key in `.env` is not authorized for schema/content writes on this project.
