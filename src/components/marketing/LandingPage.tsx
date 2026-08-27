/**
 * The public home page.
 *
 * Everything claimed here is something the app actually does — the credit
 * prices come from backend/src/routes/billing.ts, the per-action costs from
 * lib/ai-gateway.ts, and the feature list from what ships. Marketing copy that
 * drifts from the product is a support burden, so keep it that way.
 */
import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  Gamepad2,
  KeyRound,
  Layers,
  MessageCircle,
  Mic,
  Search,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { consumeAuthErrorFromUrl } from '../../lib/api/authErrors';
import { cn } from '../../lib/utils';
import { MarketingFooter, MarketingHeader } from './MarketingChrome';

// ── Shared section furniture ─────────────────────────────────────────────────

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-df-coral">
      {children}
    </p>
  );
}

function SectionHeading({
  eyebrow,
  title,
  lede,
  align = 'center',
}: {
  eyebrow: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  align?: 'center' | 'left';
}) {
  return (
    <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center')}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-3 font-display text-3xl leading-[1.1] tracking-tight text-df-tx sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {lede && (
        <p
          className={cn(
            'mt-4 text-base leading-relaxed text-df-tx3 sm:text-lg',
            align === 'center' && 'mx-auto max-w-2xl',
          )}
        >
          {lede}
        </p>
      )}
    </div>
  );
}

/** Vertical rhythm is set once here so every band on the page agrees. */
function Section({
  id,
  children,
  className,
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn('scroll-mt-20 px-5 py-20 sm:px-8 sm:py-24 lg:py-28', className)}>
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}

// ── Hero ─────────────────────────────────────────────────────────────────────

const GENDERS = [
  { article: 'der', noun: 'Schlüssel', gloss: 'the key', color: 'var(--color-df-der)' },
  { article: 'die', noun: 'Tür', gloss: 'the door', color: 'var(--color-df-die)' },
  { article: 'das', noun: 'Fenster', gloss: 'the window', color: 'var(--color-df-das)' },
];

function Hero({ onStart, signingIn }: { onStart: () => void; signingIn: boolean }) {
  return (
    <section className="relative overflow-hidden px-5 pb-20 pt-28 sm:px-8 sm:pb-24 sm:pt-36 lg:pb-32 lg:pt-44">
      {/* Ambient wash. Pointer-events-none so it never eats a click on the CTA. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-48 left-1/2 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-df-coral/10 blur-[120px]" />
        <div className="absolute -right-32 top-40 h-96 w-96 rounded-full bg-df-indigo/10 blur-[100px]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-df-line bg-df-s1 px-3.5 py-1.5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-df-mint" />
            <span className="text-xs font-medium text-df-tx2">
              A1 to C2 · grammar, speaking, and review in one place
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-6 font-display text-[2.75rem] leading-[1.02] tracking-[-0.03em] text-df-tx sm:text-6xl lg:text-[4.25rem]"
          >
            German that survives{' '}
            <em className="italic text-df-coral">contact with Germany</em>.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-df-tx3"
          >
            Most apps teach you to tap the right box. Sprako teaches you why{' '}
            <span className="text-df-tx2">dem Mann</span> is dative, drills it until
            you stop thinking about it, and then makes you say it out loud.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <button
              onClick={onStart}
              disabled={signingIn}
              className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-df-coral px-7 py-4 text-base font-semibold text-white shadow-xl shadow-df-coral/25 transition-all hover:bg-[#ff7f5f] active:scale-[0.98] disabled:opacity-60"
            >
              {signingIn ? 'Opening…' : 'Start learning free'}
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" />
            </button>
            <a
              href="#method"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-df-line bg-df-s1 px-7 py-4 text-base font-semibold text-df-tx2 transition-colors hover:border-df-s4 hover:text-df-tx"
            >
              See how it works
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-5 text-sm text-df-tx4"
          >
            Free to start · no card required · the whole grammar library costs nothing
          </motion.p>
        </div>

        {/* Product-flavoured preview: a real gender-coloured word card. */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="rounded-[1.75rem] border border-df-line bg-df-s1 p-6 shadow-2xl shadow-black/30 sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-df-tx4">
                Heute · Wiederholen
              </span>
              <span className="flex items-center gap-2">
                <span className="rounded-md bg-df-mint/12 px-2 py-1 font-mono text-[10px] font-semibold text-df-mint">
                  24 fällig
                </span>
                <span className="rounded-md bg-df-s3 px-2 py-1 font-mono text-[10px] font-semibold text-df-tx3">
                  B1
                </span>
              </span>
            </div>

            <div className="mt-6 space-y-3">
              {GENDERS.map((item, index) => (
                <motion.div
                  key={item.noun}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.12 }}
                  className="flex items-center gap-4 rounded-2xl border border-df-line-soft bg-df-s2 px-4 py-3.5"
                >
                  {/* Tinted pill rather than bare coloured text: the gender
                      hues are mode-agnostic brand tokens, and die/das on a
                      light background are too pale to read on their own. */}
                  <span
                    className="shrink-0 rounded-md px-2 py-1 font-mono text-sm font-semibold"
                    style={{
                      color: item.color,
                      backgroundColor: `color-mix(in srgb, ${item.color} 16%, transparent)`,
                    }}
                  >
                    {item.article}
                  </span>
                  <span className="flex-1 font-display text-xl text-df-tx">{item.noun}</span>
                  <span className="text-sm text-df-tx4">{item.gloss}</span>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-df-line-soft bg-df-bg px-4 py-4">
              <p className="text-[13px] leading-relaxed text-df-tx3">
                Every noun carries its gender as a colour, everywhere it appears —
                so you learn <span style={{ color: 'var(--color-df-die)' }}>die</span>{' '}
                Tür as one word, not two facts to reconcile later.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ── Method ───────────────────────────────────────────────────────────────────

const PILLARS = [
  {
    icon: BookOpen,
    title: 'Understand it first',
    body:
      'Every grammar topic from A1 to C2 is explained before you are tested on it — cases, separable verbs, word order, Konjunktiv II. From B1 upward the explanations are in German, pitched one level below the topic so they stretch you without losing you.',
    accent: 'var(--color-df-indigo)',
  },
  {
    icon: Layers,
    title: 'Then stop forgetting it',
    body:
      'Words and rules you have met go into a spaced-repetition schedule that shows each one back to you exactly as it starts to fade. Get it wrong and it returns sooner. Nothing is ever lost because you skipped a day.',
    accent: 'var(--color-df-mint)',
  },
  {
    icon: Mic,
    title: 'Then say it out loud',
    body:
      'Reading German and speaking German are different skills, and only one of them gets you through a Bürgeramt appointment. Pronunciation drills and full AI conversations put the grammar in your mouth, not just your notes.',
    accent: 'var(--color-df-coral)',
  },
];

function Method() {
  return (
    <Section id="method" className="border-y border-df-line bg-df-s1/40">
      <SectionHeading
        eyebrow="The method"
        title={<>Three things, in this order.</>}
        lede="It is not complicated. It is just rarely done properly, because two of the three are unglamorous."
      />

      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {PILLARS.map((pillar, index) => (
          <motion.div
            key={pillar.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="rounded-[1.5rem] border border-df-line bg-df-s1 p-7"
          >
            <div
              className="flex h-11 w-11 items-center justify-center rounded-xl"
              style={{ backgroundColor: `color-mix(in srgb, ${pillar.accent} 15%, transparent)` }}
            >
              <pillar.icon size={20} style={{ color: pillar.accent }} />
            </div>
            <span className="mt-5 block font-mono text-[11px] font-semibold text-df-tx5">
              0{index + 1}
            </span>
            <h3 className="mt-1.5 font-display text-2xl tracking-tight text-df-tx">
              {pillar.title}
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-df-tx3">{pillar.body}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

// ── Features ─────────────────────────────────────────────────────────────────

const FEATURES = [
  {
    icon: Search,
    title: 'A dictionary that explains',
    body:
      'Look up any German word and get the article, plural, conjugation, real example sentences and synonyms — pulled from PONS, OpenThesaurus, Tatoeba and Wiktionary, not guessed.',
  },
  {
    icon: Layers,
    title: 'Spaced repetition that adapts',
    body:
      'Save a word from anywhere in the app and it joins your review schedule. Intervals move with how well you actually recall it, per card.',
  },
  {
    icon: MessageCircle,
    title: 'Conversations with corrections',
    body:
      'Talk through a scenario with an AI partner, then read back a transcript with your mistakes marked and rewritten — and the vocabulary you fumbled added to review.',
  },
  {
    icon: Volume2,
    title: 'Pronunciation practice',
    body:
      'Hear the word, say it back, and find out whether you were understood. The sounds English speakers lose — ch, ö, ü, the German r — get their own drills.',
  },
  {
    icon: Sparkles,
    title: 'Stories at your level',
    body:
      'Generate a short story built from vocabulary you are learning, at your CEFR level, on a topic you choose. Tap any word in it to look it up or save it.',
  },
  {
    icon: Gamepad2,
    title: 'Games worth playing',
    body:
      'Spelling Bee, Word Duel and Word Scramble — including head-to-head challenges against people you follow. No lives, no energy meter, no waiting.',
  },
];

function Features() {
  return (
    <Section id="features">
      <SectionHeading
        eyebrow="What you get"
        title="One app instead of six tabs"
        lede="Dictionary, flashcards, grammar reference, speaking partner and exam prep — sharing one record of what you know."
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: (index % 3) * 0.07 }}
            className="group rounded-[1.4rem] border border-df-line bg-df-s1 p-6 transition-colors hover:border-df-s4"
          >
            <feature.icon size={20} className="text-df-coral" />
            <h3 className="mt-4 text-[17px] font-semibold tracking-tight text-df-tx">
              {feature.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-df-tx3">{feature.body}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

// ── Levels ───────────────────────────────────────────────────────────────────

// `can` continues the sentence "At B1 you can …", so each one starts lowercase.
const LEVELS = [
  { level: 'A1', label: 'Getting started', can: 'introduce yourself, order food, ask where something is, and handle the present tense with the nominative and accusative cases.' },
  { level: 'A2', label: 'Everyday life', can: 'talk about your past, make appointments, describe your flat and your job, and survive small talk with a neighbour.' },
  { level: 'B1', label: 'Independence', can: 'hold your own at the Bürgeramt, explain a problem to a landlord, and follow a conversation between two Germans. Grammar is explained in German from here on.' },
  { level: 'B2', label: 'Fluency', can: 'argue a position, understand the news, write a formal complaint, and use Konjunktiv II without stopping to think.' },
  { level: 'C1', label: 'Precision', can: 'work in German, read literature and legal text, catch register and irony, and use nominal style the way native writers do.' },
  { level: 'C2', label: 'Mastery', can: 'read anything, say anything, and hear the difference between what was said and what was meant.' },
];

function Levels() {
  const [active, setActive] = useState(2);

  return (
    <Section id="levels" className="border-y border-df-line bg-df-s1/40">
      <SectionHeading
        eyebrow="The path"
        title="Six levels, one continuous route"
        lede="The CEFR ladder, with the chapters, vocabulary and grammar for each rung already written."
      />

      <div className="mt-12 flex flex-wrap justify-center gap-2">
        {LEVELS.map((item, index) => (
          <button
            key={item.level}
            onClick={() => setActive(index)}
            aria-pressed={active === index}
            className={cn(
              'rounded-xl px-5 py-2.5 font-mono text-sm font-semibold transition-all',
              active === index
                ? 'bg-df-coral text-white shadow-lg shadow-df-coral/25'
                : 'border border-df-line bg-df-s1 text-df-tx3 hover:border-df-s4 hover:text-df-tx',
            )}
          >
            {item.level}
          </button>
        ))}
      </div>

      <motion.div
        key={active}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mx-auto mt-8 max-w-3xl rounded-[1.5rem] border border-df-line bg-df-s1 p-7 sm:p-9"
      >
        <Eyebrow>{LEVELS[active].label}</Eyebrow>
        <p className="mt-4 font-display text-2xl leading-snug tracking-tight text-df-tx sm:text-[1.75rem]">
          At {LEVELS[active].level} you can {LEVELS[active].can}
        </p>
      </motion.div>
    </Section>
  );
}

// ── Speaking ─────────────────────────────────────────────────────────────────

function Speaking({ onStart }: { onStart: () => void }) {
  return (
    <Section id="speaking">
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Sprechen"
            title={<>The part everyone <em className="italic text-df-coral">skips</em></>}
            lede="You can read B2 German and still freeze when a person is waiting for you to finish a sentence. That gap closes only one way."
          />

          <ul className="mt-8 space-y-4">
            {[
              'Pick a scenario — the doctor, the landlord, a first day at work.',
              'Speak your side of it. The AI answers in German at your level.',
              'Afterwards, read the transcript with every mistake corrected and explained.',
              'Words you struggled with go straight into your review deck.',
            ].map((step) => (
              <li key={step} className="flex gap-3">
                <Check size={18} className="mt-0.5 shrink-0 text-df-mint" />
                <span className="text-[15px] leading-relaxed text-df-tx3">{step}</span>
              </li>
            ))}
          </ul>

          <button
            onClick={onStart}
            className="mt-9 inline-flex items-center gap-2 rounded-2xl bg-df-coral px-6 py-3.5 text-[15px] font-semibold text-white shadow-lg shadow-df-coral/25 transition-all hover:bg-[#ff7f5f] active:scale-[0.98]"
          >
            Try a conversation
            <ArrowRight size={17} />
          </button>
        </div>

        {/* Abstract orb — the AI has no face by design, per the product principles. */}
        <div className="relative flex flex-col items-center pb-12">
          <div
            aria-hidden
            className="absolute top-4 h-64 w-64 rounded-full bg-df-coral/15 blur-[80px] sm:h-80 sm:w-80"
          />
          <motion.div
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="relative h-48 w-48 overflow-hidden rounded-full sm:h-60 sm:w-60"
          >
            {/* A bare conic gradient reads as a pie chart: it has a hard spoke
                where it wraps and a pinch at the centre. Blurring it inside a
                round clip turns both into the soft bloom this is meant to be. */}
            <div
              className="absolute -inset-8"
              style={{
                background: 'conic-gradient(from 210deg, #FF6B47, #7B8CFF, #6BE2B5, #FF6B47)',
                filter: 'blur(26px)',
              }}
            />
          </motion.div>
          {/* Opaque, and hung off the orb's lower edge — laid over the gradient
              it was unreadable at every theme. */}
          <div className="relative -mt-8 rounded-2xl border border-df-line bg-df-s1 px-5 py-3.5 shadow-2xl shadow-black/40">
            <p className="font-display text-lg leading-snug text-df-tx">
              „Wie kann ich Ihnen helfen?“
            </p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-df-tx4">
              Lena · B1 · Beim Arzt
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}

// ── Pricing ──────────────────────────────────────────────────────────────────

const PACKS = [
  { name: 'Starter', credits: 100, price: '€1.49' },
  { name: 'Explorer', credits: 500, price: '€3.99', popular: true },
  { name: 'Dedicated', credits: 1500, price: '€9.99' },
  { name: 'Power', credits: 4000, price: '€19.99' },
];

const CREDIT_COSTS = [
  { action: 'Dictionary lookup with AI', cost: 3 },
  { action: 'Grammar explanation', cost: 5 },
  { action: 'Pronunciation feedback', cost: 5 },
  { action: 'Writing feedback', cost: 8 },
  { action: 'Flashcard set', cost: 10 },
  { action: 'Story, or a full conversation', cost: 15 },
];

function Pricing() {
  return (
    <Section id="pricing" className="border-y border-df-line bg-df-s1/40">
      <SectionHeading
        eyebrow="Pricing"
        title="The course is free. You pay for the AI."
        lede="Grammar, flashcards, the dictionary, games and your whole review schedule cost nothing, forever. Credits are only spent when a model generates something for you."
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.15fr]">
        {/* Free / BYOK */}
        <div className="rounded-[1.5rem] border border-df-line bg-df-s1 p-7 sm:p-8">
          <h3 className="font-display text-2xl tracking-tight text-df-tx">Free</h3>
          <p className="mt-1.5 text-sm text-df-tx3">Everything except generated content.</p>

          <p className="mt-6 font-display text-5xl tracking-tight text-df-tx">
            €0
          </p>

          <ul className="mt-7 space-y-3">
            {[
              'The full A1–C2 grammar library',
              'Spaced-repetition review, unlimited cards',
              'Dictionary lookups and the phrasebook',
              'All games, streaks and progress tracking',
              '50 AI credits to start with',
            ].map((item) => (
              <li key={item} className="flex gap-2.5">
                <Check size={17} className="mt-0.5 shrink-0 text-df-mint" />
                <span className="text-sm text-df-tx2">{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 rounded-2xl border border-df-indigo/25 bg-df-indigo/5 p-4">
            <div className="flex items-center gap-2">
              <KeyRound size={15} className="text-df-indigo" />
              <p className="text-sm font-semibold text-df-tx">Or bring your own key</p>
            </div>
            <p className="mt-1.5 text-[13px] leading-relaxed text-df-tx3">
              Paste a Google Gemini API key and every AI feature runs on your own
              quota — no credits spent, ever. The key is stored in your browser
              and never sent to us.
            </p>
          </div>
        </div>

        {/* Credit packs */}
        <div className="rounded-[1.5rem] border border-df-line bg-df-s1 p-7 sm:p-8">
          <h3 className="font-display text-2xl tracking-tight text-df-tx">Credit packs</h3>
          <p className="mt-1.5 text-sm text-df-tx3">
            One-time purchases. No subscription, nothing to cancel, and they do not expire.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {PACKS.map((pack) => (
              <div
                key={pack.name}
                className={cn(
                  'relative rounded-2xl border p-4',
                  pack.popular
                    ? 'border-df-coral/50 bg-df-coral/5'
                    : 'border-df-line-soft bg-df-s2',
                )}
              >
                {pack.popular && (
                  <span className="absolute -top-2 right-4 rounded-md bg-df-coral px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-white">
                    Popular
                  </span>
                )}
                <p className="text-sm font-semibold text-df-tx">{pack.name}</p>
                <p className="mt-2 font-display text-2xl tracking-tight text-df-tx">
                  {pack.price}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-df-tx4">
                  {pack.credits.toLocaleString()} credits
                </p>
              </div>
            ))}
          </div>

          <div className="mt-7 border-t border-df-line pt-6">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-df-tx4">
              What a credit buys
            </p>
            <ul className="mt-4 space-y-2">
              {CREDIT_COSTS.map((row) => (
                <li key={row.action} className="flex items-baseline justify-between gap-4">
                  <span className="text-sm text-df-tx3">{row.action}</span>
                  <span className="shrink-0 font-mono text-sm font-semibold text-df-tx2">
                    {row.cost}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}

// ── FAQ ──────────────────────────────────────────────────────────────────────

const FAQS = [
  {
    q: 'Do I need to pay to learn German here?',
    a: 'No. The grammar library, the review system, the dictionary, the phrasebook and the games are free and unlimited. Credits only apply to features where an AI model generates something new for you — a story, a conversation, written feedback. You start with 50, and you can avoid them entirely by adding your own Gemini API key.',
  },
  {
    q: 'Is this for beginners or for people who already speak some German?',
    a: 'Both. If you are starting from nothing, A1 begins with the alphabet and the present tense. If you already read German comfortably, B2 and C1 exist and are taught in German. The app tracks your level and the review schedule is built from what you personally get wrong.',
  },
  {
    q: 'Why is the grammar explained in German from B1?',
    a: 'Because at B1 you are ready for it, and because reading a rule in the language you are learning is itself practice. The explanation is deliberately written one level below the topic — a B2 rule is explained in B1 German — so it stretches you without becoming a second puzzle. A1 and A2 stay in English.',
  },
  {
    q: 'Does the speaking practice need a special browser?',
    a: 'It uses your browser’s built-in speech recognition, which works in Chrome, Edge and Safari. Firefox does not support it yet, so the speaking exercises are hidden there — everything else works normally.',
  },
  {
    q: 'What happens to my progress if I stop for a month?',
    a: 'Nothing is deleted and nothing is reset. Your streak pauses, but every card you have learned keeps its schedule, and the ones that went stale simply come back sooner when you return. There is no punishment mechanic here.',
  },
  {
    q: 'Is there an exam preparation mode?',
    a: 'Yes — you can set a target exam and date, and get a study plan built backwards from it against the level you are currently at.',
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-df-line">
      <button
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full items-start justify-between gap-6 py-5 text-left"
      >
        <span className="text-[16px] font-semibold text-df-tx">{q}</span>
        <ChevronDown
          size={19}
          className={cn(
            'mt-0.5 shrink-0 text-df-tx4 transition-transform duration-200',
            open && 'rotate-180',
          )}
        />
      </button>
      {open && (
        <motion.p
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="overflow-hidden pb-6 pr-10 text-[15px] leading-relaxed text-df-tx3"
        >
          {a}
        </motion.p>
      )}
    </div>
  );
}

function Faq() {
  return (
    <Section id="faq">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHeading
          align="left"
          eyebrow="Questions"
          title="Before you sign up"
        />
        <div>
          {FAQS.map((faq) => (
            <FaqItem key={faq.q} {...faq} />
          ))}
        </div>
      </div>
    </Section>
  );
}

// ── Closing call to action ───────────────────────────────────────────────────

function FinalCta({ onStart, signingIn }: { onStart: () => void; signingIn: boolean }) {
  return (
    <Section className="border-t border-df-line">
      <div className="relative overflow-hidden rounded-[2rem] border border-df-line bg-df-s1 px-6 py-16 text-center sm:px-12 sm:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-df-coral/15 blur-[100px]"
        />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="font-display text-3xl leading-[1.1] tracking-tight text-df-tx sm:text-5xl">
            Fang heute an.
          </h2>
          <p className="mt-4 text-lg text-df-tx3">
            Sign in with Google and you are on A1 — or wherever you actually are —
            in under a minute.
          </p>
          <button
            onClick={onStart}
            disabled={signingIn}
            className="mt-9 inline-flex items-center gap-2 rounded-2xl bg-df-coral px-8 py-4 text-base font-semibold text-white shadow-xl shadow-df-coral/25 transition-all hover:bg-[#ff7f5f] active:scale-[0.98] disabled:opacity-60"
          >
            {signingIn ? 'Opening…' : 'Start learning free'}
            <ArrowRight size={18} />
          </button>
          <p className="mt-4 text-sm text-df-tx4">No card. No trial countdown.</p>
        </div>
      </div>
    </Section>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────

export function LandingPage() {
  const { signInWithGoogle, authError, clearAuthError } = useAuth();
  const [signingIn, setSigningIn] = useState(false);
  // Seeded from ?error= on first render: a failed OAuth round-trip redirects
  // back here, and without this the failure is invisible.
  const [error, setError] = useState<string | null>(() => consumeAuthErrorFromUrl());

  const handleSignIn = async () => {
    setSigningIn(true);
    setError(null);
    clearAuthError();
    try {
      await signInWithGoogle();
    } catch (e) {
      setSigningIn(false);
      setError(e instanceof Error ? e.message : 'Sign-in failed. Please try again.');
    }
  };

  const message = error ?? authError;

  return (
    <div className="min-h-dvh bg-df-bg font-body text-df-tx">
      <MarketingHeader onSignIn={handleSignIn} signingIn={signingIn} />

      <main id="main-content">
        <Hero onStart={handleSignIn} signingIn={signingIn} />
        <Method />
        <Features />
        <Levels />
        <Speaking onStart={handleSignIn} />
        <Pricing />
        <Faq />
        <FinalCta onStart={handleSignIn} signingIn={signingIn} />
      </main>

      <MarketingFooter />

      {message && (
        <div
          role="alert"
          className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-md rounded-2xl border border-df-rose/40 bg-df-s1 px-5 py-4 shadow-2xl"
        >
          <p className="text-sm font-medium text-df-rose">{message}</p>
        </div>
      )}
    </div>
  );
}
