# Tutor — the LangChain agent

A chat where the learner asks about German in their own words. The model decides what to look up (the app's
lessons, their recorded mistakes, their saved words), reads it, answers, and can put exercises and flashcards
under the answer as real cards.

It is the only place that uses LangChain. Every other AI feature makes one model call, and
`backend/src/lib/ai-gateway.ts` handles that better than a framework would. This one needs a loop: call a model,
run the tools it asks for, repeat, stream the result.

## Files

| Where | What |
|---|---|
| `backend/src/lib/tutor/agent.ts` | The loop: models, call limit, turning LangChain's stream into our events |
| `backend/src/lib/tutor/tools.ts` | The six tools |
| `backend/src/lib/tutor/exercise-check.ts` | Second opinion on every exercise |
| `backend/src/lib/tutor/prompt.ts` | Instructions, and the teaching-language rule from `docs/german-only-plan.md` |
| `backend/src/lib/tutor/lesson-retriever.ts` | Lesson search: BM25 in memory, no embeddings, no vector database |
| `backend/src/lib/tutor/service.ts` | Credits, refunds, own-key fallback, usage log |
| `backend/src/lib/tutor/store.ts` | Database reads and writes, all scoped to the learner |
| `backend/src/routes/tutor.ts` | HTTP |
| `src/hooks/useTutor.ts`, `src/components/tutor/` | The screen |

LangChain is loaded on the first tutor request, not when the server starts.

## Tools

| Tool | Reads | Shows the learner |
|---|---|---|
| `weak_topics` | `topic_mastery` | – |
| `find_lessons` | lesson library | – |
| `read_lesson` | lesson library | link to the lesson |
| `search_vocabulary` | `srs_item` | – |
| `give_exercise` | – | multiple-choice card |
| `suggest_flashcards` | `srs_item`, to mark known words | cards with a save button |

No tool writes learner data. A card reaches the deck when the learner presses save, and an exercise result is
recorded when they answer.

## Rules worth keeping

- **The model never decides where the right answer goes.** It names the answer as text and the server shuffles.
- **Every exercise is solved by a second call that is not told the answer.** Extra options that also fit are
  dropped. If the check disagrees with the answer key, the exercise is not shown.
- **Answers stay on the server** until the learner has chosen. The first choice counts.
- **On the last allowed call the tools stay listed but are forbidden.** If the list is removed, DeepSeek writes the
  tool call into its answer as text, including the exercise's solution. `withoutMarkup` is the safety net.
- **Quiz questions are not in the lesson library**, so the tutor cannot give away answers the learner is graded on.

## Cost

Three credits per question, whatever number of steps it takes (`tutorMessage` in `CREDIT_COSTS`, on both sides).
No answer means a refund. A learner with an active Gemini key stored on the server pays nothing.

## API

All under `/api/tutor`, signed-in only.

| Route | |
|---|---|
| `GET /threads` | conversations, and the price of a question |
| `GET /threads/:id`, `DELETE /threads/:id` | one conversation |
| `POST /messages` `{ text, threadId? }` | ask; answers with server-sent events |
| `POST /exercises/answer` `{ messageId, exerciseId, choice }` | grade one exercise |

Events: `start`, `step`, `text`, `replace`, `part`, then `done` or `error`. A request refused before it starts
(400, 402, 404, 429, 503) is ordinary JSON. If the connection drops, the server still finishes and saves the answer,
and the client polls the conversation for it.

## When you change something

- **Grammar content:** run `npm run content:tutor`. A test fails if the library is out of date.
- **A tool or the prompt:** run `npx vitest run backend/src/lib/tutor`. These tests use a fake model, so also ask a
  few real questions; the bugs that mattered here only showed up with the real one.
