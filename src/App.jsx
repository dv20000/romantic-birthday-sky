import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Cake,
  CalendarHeart,
  Check,
  Gift,
  Heart,
  Lock,
  Mail,
  Music,
  Sparkles,
  Star,
  Volume2,
  VolumeX,
} from "lucide-react";
import moonlitBalcony from "./assets/moonlit-balcony.png";
import beachCandleDinner from "./assets/beach-candle-dinner.png";
import stargazingNight from "./assets/stargazing-night.png";

const birthdayLetter = `Happiest birthday, Shalinaaa.

This is the first birthday since you came into my life, and I want it to feel like the beginning of something I keep choosing with care.

I hope every birthday after this feels more special than the last. I hope you keep becoming the person I admire most, and that my admiration keeps finding better ways to show itself.

May this year be gentle with you, proud of you, and full of everything your heart has been waiting for.`;

const starNotes = [
  {
    title: "What I admire",
    text: "There is a quiet grace in the way you carry yourself. It makes people want to notice more, listen better, and stay a little longer.",
  },
  {
    title: "What I hope today gives you",
    text: "A day that feels unhurried, deeply cared for, and full of small moments that remind you how loved you are.",
  },
  {
    title: "What changed",
    text: "Meeting you made the year feel less ordinary. Some people do not need much time to become important.",
  },
  {
    title: "What I want to protect",
    text: "Your softness, your smile, your trust, and the rare feeling of being close to someone who genuinely matters.",
  },
  {
    title: "What I am learning",
    text: "Admiration is not always loud. Sometimes it is remembering details, choosing patience, and wanting to show up better.",
  },
  {
    title: "What I wish for us",
    text: "That every year from here feels warmer than the last, and that this beginning becomes something we are both proud of.",
  },
];

const storyCards = [
  {
    label: "A beginning",
    text: "This is not about pretending we have a long archive of memories. It is about honoring the beginning properly.",
  },
  {
    label: "A promise",
    text: "I want the way I care for you to keep becoming clearer, steadier, and more thoughtful with time.",
  },
  {
    label: "A wish",
    text: "May you keep becoming everything you quietly dream of, and may I be someone who celebrates that fully.",
  },
];

const reasons = [
  "You make effort feel worth giving.",
  "You have a presence that stays in the mind after the moment has passed.",
  "You make kindness feel elegant, not ordinary.",
  "You bring warmth into conversations without trying too hard.",
  "You make me want to be more intentional.",
  "You are rare in a way I do not want to take lightly.",
];

const missMeMessages = [
  "I am here, even in the quiet little way this button can hold me.",
  "Imagine my hand finding yours for a second. That is the message.",
  "You are missed with calm, honest affection.",
  "I hope something gentle reaches you right now.",
  "When you miss me, remember I am probably wishing I was closer too.",
];

const gallery = [
  { image: moonlitBalcony, caption: "A night planned with care" },
  { image: beachCandleDinner, caption: "A candlelit dinner by the water" },
  { image: stargazingNight, caption: "A quiet night under the stars" },
];

const targetDate = new Date("2026-07-22T00:00:00");

function getCountdownParts() {
  const now = new Date();
  let date = new Date(targetDate);

  while (date <= now) {
    date = new Date(date);
    date.setFullYear(date.getFullYear() + 1);
  }

  const diff = date.getTime() - now.getTime();
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function Typewriter({ text, speed = 42 }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let index = 0;
    setDisplayed("");
    const timer = window.setInterval(() => {
      index += 1;
      setDisplayed(text.slice(0, index));
      if (index >= text.length) {
        window.clearInterval(timer);
      }
    }, speed);

    return () => window.clearInterval(timer);
  }, [text, speed]);

  return (
    <span>
      {displayed}
      <span className="ml-1 inline-block h-7 w-px translate-y-1 animate-pulse bg-champagne" />
    </span>
  );
}

function useSoftMusic() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const toggle = async () => {
    if (!audioRef.current) {
      const context = new AudioContext();
      const master = context.createGain();
      master.gain.value = 0.025;
      master.connect(context.destination);

      const notes = [220, 277.18, 329.63, 415.3];
      const oscillators = notes.map((frequency, index) => {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.type = index % 2 === 0 ? "sine" : "triangle";
        oscillator.frequency.value = frequency;
        gain.gain.value = index === 0 ? 0.22 : 0.08;
        oscillator.connect(gain);
        gain.connect(master);
        oscillator.start();
        return oscillator;
      });

      let step = 0;
      const interval = window.setInterval(() => {
        const progression = [220, 246.94, 277.18, 329.63, 277.18, 246.94];
        oscillators.forEach((oscillator, index) => {
          oscillator.frequency.setTargetAtTime(
            progression[(step + index) % progression.length] * (index === 3 ? 1.5 : 1),
            context.currentTime,
            0.14,
          );
        });
        step += 1;
      }, 1200);

      audioRef.current = { context, interval, oscillators };
    }

    if (audioRef.current.context.state === "suspended" || !playing) {
      await audioRef.current.context.resume();
      setPlaying(true);
    } else {
      await audioRef.current.context.suspend();
      setPlaying(false);
    }
  };

  useEffect(() => {
    return () => {
      if (!audioRef.current) {
        return;
      }

      window.clearInterval(audioRef.current.interval);
      audioRef.current.oscillators.forEach((oscillator) => oscillator.stop());
      audioRef.current.context.close();
    };
  }, []);

  return { playing, toggle };
}

function AmbientSky() {
  const particles = useMemo(
    () =>
      Array.from({ length: 54 }, (_, index) => ({
        id: index,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: 2 + Math.random() * 3,
        duration: 7 + Math.random() * 8,
        delay: Math.random() * 6,
      })),
    [],
  );

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_14%,rgba(210,182,255,0.16),transparent_30%),radial-gradient(circle_at_82%_28%,rgba(239,203,161,0.12),transparent_28%),linear-gradient(180deg,#070915_0%,#11162a_48%,#24182c_100%)]" />
      <div className="light-ribbon light-ribbon-a" />
      <div className="light-ribbon light-ribbon-b" />
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full bg-champagne/90 shadow-[0_0_18px_rgba(239,203,161,0.8)]"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
          }}
          animate={{ opacity: [0.22, 0.95, 0.28], y: [0, -18, 0] }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

function FloatingAccents() {
  const accents = useMemo(
    () =>
      Array.from({ length: 10 }, (_, index) => ({
        id: index,
        left: 8 + Math.random() * 84,
        delay: Math.random() * 10,
        duration: 14 + Math.random() * 10,
      })),
    [],
  );

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      {accents.map((accent) => (
        <motion.span
          key={accent.id}
          className="floating-flame"
          style={{ left: `${accent.left}%` }}
          animate={{ y: ["108vh", "-12vh"], opacity: [0, 0.44, 0], x: [0, 18, -10, 0] }}
          transition={{
            duration: accent.duration,
            delay: accent.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

function SectionHeader({ eyebrow, title, children }) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.32em] text-champagne/70">{eyebrow}</p>
      <h2 className="font-display text-4xl leading-tight text-porcelain sm:text-6xl">{title}</h2>
      {children ? <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/66">{children}</p> : null}
    </div>
  );
}

function ProgressSteps({ step }) {
  const steps = ["Stars", "Letter", "Together", "Surprise"];

  return (
    <div className="fixed bottom-4 left-1/2 z-40 hidden -translate-x-1/2 rounded-full border border-white/12 bg-black/30 px-3 py-2 shadow-soft backdrop-blur-xl md:flex">
      {steps.map((label, index) => {
        const active = step >= index + 1;
        return (
          <div key={label} className="flex items-center gap-2 px-3 text-xs font-semibold uppercase tracking-[0.16em]">
            <span className={`grid h-6 w-6 place-items-center rounded-full ${active ? "bg-champagne text-ink" : "bg-white/10 text-white/45"}`}>
              {active ? <Check className="h-3.5 w-3.5" /> : index + 1}
            </span>
            <span className={active ? "text-white" : "text-white/40"}>{label}</span>
          </div>
        );
      })}
    </div>
  );
}

function Landing({ onUnlock }) {
  return (
    <motion.section
      className="relative z-10 grid min-h-screen place-items-center px-5"
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.65 }}
    >
      <motion.div
        className="mx-auto max-w-4xl text-center"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75 }}
      >
        <div className="mx-auto mb-7 grid h-16 w-16 place-items-center rounded-full border border-white/14 bg-white/[0.06] shadow-soft backdrop-blur">
          <Lock className="h-7 w-7 text-champagne" />
        </div>
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.34em] text-champagne/70">private constellation</p>
        <h1 className="font-display text-5xl leading-[0.95] text-porcelain sm:text-7xl lg:text-8xl">
          Only one person can unlock this page.
        </h1>
        <motion.button
          type="button"
          className="mt-10 inline-flex items-center gap-3 rounded-full border border-champagne/45 bg-champagne px-7 py-4 text-sm font-bold uppercase tracking-[0.18em] text-ink shadow-[0_22px_70px_rgba(239,203,161,0.24)] transition hover:-translate-y-1 hover:bg-porcelain focus:outline-none focus-visible:outline focus-visible:outline-4 focus-visible:outline-champagne/25"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          onClick={onUnlock}
        >
          It&apos;s youuu!
          <Heart className="h-4 w-4 fill-current" />
        </motion.button>
      </motion.div>
    </motion.section>
  );
}

function Hero({ onBegin }) {
  return (
    <section className="relative z-10 flex min-h-[92vh] items-center px-5 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.34em] text-champagne/70">unlocked for Shalinaaa</p>
          <h1 className="font-display text-5xl leading-[0.98] text-porcelain sm:text-7xl lg:text-8xl">
            <Typewriter text="A birthday night, written slowly." />
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/64">
            Each section opens only after you finish the one before it. Start with the stars, then the letter, then bring them together.
          </p>
          <button
            type="button"
            className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/14 bg-white/[0.08] px-6 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white shadow-soft backdrop-blur transition hover:border-champagne/55 hover:bg-champagne/12"
            onClick={onBegin}
          >
            Begin with the stars
            <Star className="h-4 w-4 fill-champagne text-champagne" />
          </button>
        </motion.div>
        <motion.div
          className="hero-orbit"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <div className="hero-orbit-inner">
            <Sparkles className="h-16 w-16 text-champagne" />
            <span>one night</span>
            <strong>four reveals</strong>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function StarGate({ onComplete }) {
  const [selected, setSelected] = useState([]);
  const required = 3;
  const complete = selected.length >= required;

  const chooseStar = (index) => {
    setSelected((current) => (current.includes(index) ? current : [...current, index]));
  };

  return (
    <section className="relative z-10 px-5 py-24">
      <SectionHeader eyebrow="step 1" title="Collect Three Notes From The Sky">
        Tap any three stars. Each one reveals a thought, and the next section opens after the third.
      </SectionHeader>
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_0.82fr]">
        <div className="constellation-panel">
          {starNotes.map((note, index) => {
            const active = selected.includes(index);
            return (
              <button
                key={note.title}
                type="button"
                className={`constellation-star constellation-star-${index + 1} ${active ? "is-active" : ""}`}
                onClick={() => chooseStar(index)}
                aria-label={`Constellation point: ${note.title}`}
              >
                <Star className="h-7 w-7 fill-current" />
              </button>
            );
          })}
          <svg className="constellation-lines" viewBox="0 0 100 100" aria-hidden="true">
            <path d="M15 66 L30 27 L50 48 L70 22 L84 62 L58 76 L30 27" />
          </svg>
          <p className="constellation-help">Tap stars to reveal messages. {selected.length}/{required} collected.</p>
        </div>

        <div className="grid content-start gap-4">
          <div className="star-choice-grid">
            {starNotes.map((note, index) => {
              const active = selected.includes(index);
              return (
                <button
                  key={note.title}
                  type="button"
                  className={active ? "is-active" : ""}
                  onClick={() => chooseStar(index)}
                  aria-label={`Collect note: ${note.title}`}
                >
                  <Star className="h-4 w-4 fill-current" />
                  <span>{note.title}</span>
                </button>
              );
            })}
          </div>
          <AnimatePresence>
            {selected.map((index) => (
              <motion.article
                key={starNotes[index].title}
                className="note-card"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-champagne/70">{starNotes[index].title}</p>
                <p className="mt-3 text-base leading-7 text-white/72">{starNotes[index].text}</p>
              </motion.article>
            ))}
          </AnimatePresence>
          {selected.length === 0 ? (
            <div className="note-card border-dashed">
              <p className="text-base leading-7 text-white/62">Your selected notes will appear here, so every message is visible after you choose it.</p>
            </div>
          ) : null}
          <AnimatePresence>
            {complete ? (
              <motion.button
                type="button"
                className="mt-2 inline-flex items-center justify-center gap-3 rounded-full bg-champagne px-6 py-4 text-sm font-bold uppercase tracking-[0.18em] text-ink shadow-[0_20px_60px_rgba(239,203,161,0.22)]"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                onClick={onComplete}
              >
                Open the letter
                <Mail className="h-4 w-4" />
              </motion.button>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function LetterReveal({ onComplete }) {
  const [open, setOpen] = useState(false);

  const openLetter = () => {
    if (!open) {
      setOpen(true);
    }
  };

  return (
    <section className="relative z-10 px-5 py-24">
      <SectionHeader eyebrow="step 2" title="Open The Letter">
        This is the only place where the birthday note appears. Open it when you are ready, then continue.
      </SectionHeader>
      <div className="mx-auto grid max-w-6xl items-center gap-9 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="stationery-stage">
          <button
            type="button"
            className={`folio ${open ? "is-open" : ""}`}
            onClick={openLetter}
            aria-label="Open the sealed birthday letter"
          >
            <span className="folio-shadow" />
            <span className="folio-letter">
              <span className="letter-mark">S</span>
              <span className="letter-line" />
              <span className="letter-line short" />
              <span className="letter-line" />
            </span>
            <span className="folio-cover">
              <span className="wax-seal">
                <Heart className="h-6 w-6 fill-current" />
              </span>
              <span className="folio-title">sealed for Shalinaaa</span>
            </span>
          </button>
          <p className="mt-5 text-center text-sm font-semibold uppercase tracking-[0.2em] text-white/48">
            {open ? "Letter opened" : "Click the seal to open"}
          </p>
        </div>

        <AnimatePresence mode="wait">
          {open ? (
            <motion.article
              className="letter-paper"
              initial={{ opacity: 0, x: 28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
            >
              <p className="whitespace-pre-line font-display text-3xl leading-snug text-ink sm:text-4xl">{birthdayLetter}</p>
              <button
                type="button"
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-ink px-6 py-4 text-sm font-bold uppercase tracking-[0.18em] text-porcelain"
                onClick={onComplete}
              >
                Continue
                <Heart className="h-4 w-4 fill-current" />
              </button>
            </motion.article>
          ) : (
            <motion.div
              className="note-card min-h-64 content-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <p className="text-lg leading-8 text-white/62">
                A real letter should not be visible before it is opened. Click the seal, and it will slide out cleanly.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function TogetherMoment({ onComplete, completed }) {
  const [hugging, setHugging] = useState(completed);
  const [hint, setHint] = useState("Click the button and watch them walk toward each other.");

  useEffect(() => {
    if (completed) {
      setHugging(true);
      setHint("They found each other. The final surprise is unlocked.");
    }
  }, [completed]);

  const bringTogether = () => {
    if (hugging) {
      return;
    }

    setHugging(true);
    setHint("They are walking closer...");
    window.setTimeout(() => {
      setHint("They found each other. The final surprise is unlocked.");
      onComplete();
    }, 2600);
  };

  return (
    <section className="relative z-10 px-5 py-24">
      <SectionHeader eyebrow="step 3" title="Bring Them Together">
        Click once and let the two little characters walk into a hug. When they meet, the final reveal opens.
      </SectionHeader>
      <div className="mx-auto grid max-w-6xl gap-8 rounded-[2rem] border border-white/12 bg-white/[0.055] p-5 shadow-soft backdrop-blur-xl lg:grid-cols-[0.86fr_1.14fr] lg:p-9">
        <div className="self-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-champagne/70">small ceremony</p>
          <h3 className="mt-4 font-display text-4xl leading-tight text-porcelain sm:text-5xl">Some distances are meant to close.</h3>
          <p className="mt-5 text-base leading-8 text-white/65">
            A tiny moment for the part where two people choose closeness, gently and clearly.
          </p>
          <p className="mt-5 rounded-2xl border border-champagne/18 bg-champagne/10 px-5 py-4 text-sm font-semibold leading-6 text-champagne">
            {hint}
          </p>
          <button
            type="button"
            className="mt-5 inline-flex items-center gap-3 rounded-full border border-white/14 bg-white/[0.08] px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] text-white transition hover:border-champagne/50 hover:bg-champagne/12 disabled:cursor-default disabled:border-champagne/30 disabled:text-champagne"
            onClick={bringTogether}
            disabled={hugging}
          >
            {hugging ? "Together" : "Bring them together"}
            <Heart className="h-4 w-4 fill-champagne text-champagne" />
          </button>
        </div>

        <div className={`together-stage ${hugging ? "is-hugging" : ""}`} aria-label="Two small characters walking together">
          <div className="moon-path" />
          <div className="character character-left">
            <span className="head" />
            <span className="body" />
            <span className="arm arm-front" />
            <span className="arm arm-back" />
            <span className="leg leg-front" />
            <span className="leg leg-back" />
          </div>
          <div className="character character-right">
            <span className="head" />
            <span className="body" />
            <span className="arm arm-front" />
            <span className="arm arm-back" />
            <span className="leg leg-front" />
            <span className="leg leg-back" />
          </div>
          <div className="hug-heart">
            <Heart className="h-8 w-8 fill-champagne text-champagne" />
          </div>
        </div>
      </div>
    </section>
  );
}

function StoryStrip() {
  return (
    <section className="relative z-10 px-5 py-20">
      <SectionHeader eyebrow="after this" title="What I Hope This Becomes" />
      <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-3">
        {storyCards.map((card, index) => (
          <motion.article
            key={card.label}
            className="elevated-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: index * 0.07 }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-champagne/70">{card.label}</p>
            <p className="mt-5 text-lg leading-8 text-white/72">{card.text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function ReasonsAndGallery() {
  return (
    <section className="relative z-10 px-5 py-20">
      <SectionHeader eyebrow="things I mean" title="Reasons I Feel Lucky" />
      <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2 lg:grid-cols-3">
        {reasons.map((reason, index) => (
          <motion.article
            key={reason}
            className="reason-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: index * 0.04 }}
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            <p>{reason}</p>
          </motion.article>
        ))}
      </div>

      <div className="mx-auto mt-20 max-w-6xl">
        <SectionHeader eyebrow="a future scene" title="Polaroids From A Night I Would Plan" />
        <div className="grid gap-6 md:grid-cols-3">
          {gallery.map((photo, index) => (
            <motion.figure
              key={photo.caption}
              className="polaroid"
              initial={{ opacity: 0, rotate: index % 2 === 0 ? -2 : 2, y: 18 }}
              whileInView={{ opacity: 1, rotate: 0, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <img src={photo.image} alt="" />
              <figcaption>{photo.caption}</figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Countdown() {
  const [countdown, setCountdown] = useState(getCountdownParts);

  useEffect(() => {
    const timer = window.setInterval(() => setCountdown(getCountdownParts()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative z-10 px-5 py-20">
      <div className="mx-auto max-w-5xl rounded-[2rem] border border-white/12 bg-white/[0.055] p-6 text-center shadow-soft backdrop-blur-xl sm:p-10">
        <CalendarHeart className="mx-auto mb-5 h-9 w-9 text-champagne" />
        <h2 className="font-display text-4xl text-porcelain sm:text-6xl">Countdown To July 22</h2>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {Object.entries(countdown).map(([label, value]) => (
            <div key={label} className="rounded-2xl border border-white/10 bg-black/24 p-4">
              <div className="font-display text-4xl text-champagne sm:text-5xl">{String(value).padStart(2, "0")}</div>
              <div className="mt-1 text-xs uppercase tracking-[0.22em] text-white/45">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MissMeButton() {
  const [message, setMessage] = useState(missMeMessages[0]);

  const chooseMessage = () => {
    setMessage((current) => {
      const next = missMeMessages[Math.floor(Math.random() * missMeMessages.length)];
      return next === current ? missMeMessages[(missMeMessages.indexOf(next) + 1) % missMeMessages.length] : next;
    });
  };

  return (
    <div className="mx-auto mt-10 max-w-xl text-center">
      <button
        type="button"
        className="inline-flex items-center gap-3 rounded-full border border-white/14 bg-white/[0.08] px-6 py-4 text-sm font-bold uppercase tracking-[0.16em] text-white shadow-soft backdrop-blur transition hover:border-champagne/55 hover:bg-champagne/12"
        onClick={chooseMessage}
      >
        <Heart className="h-4 w-4 text-champagne" />
        Click when you miss me
      </button>
      <AnimatePresence mode="wait">
        <motion.p
          key={message}
          className="mt-5 rounded-2xl border border-white/10 bg-black/24 px-5 py-4 text-base leading-7 text-white/72"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
        >
          {message}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

function ConfettiBurst({ active }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: 80 }, (_, index) => ({
        id: index,
        left: Math.random() * 100,
        delay: Math.random() * 1.2,
        duration: 3 + Math.random() * 2,
        color: ["#efcba1", "#d8c7ff", "#f4a6a6", "#f7f1e8", "#94d2bd"][index % 5],
      })),
    [],
  );

  if (!active) {
    return null;
  }

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {pieces.map((piece) => (
        <motion.span
          key={piece.id}
          className="absolute top-[-20px] h-3 w-2 rounded-sm"
          style={{ left: `${piece.left}%`, backgroundColor: piece.color }}
          animate={{ y: "110vh", rotate: [0, 200, 540], x: [0, piece.id % 2 ? 36 : -36, 0] }}
          transition={{ duration: piece.duration, delay: piece.delay, repeat: Infinity, ease: "easeIn" }}
        />
      ))}
    </div>
  );
}

function FinalSurprise({ celebrating, onCelebrate }) {
  return (
    <section className="relative z-10 px-5 py-24">
      <motion.div
        className="mx-auto max-w-4xl text-center"
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
      >
        <div className="mx-auto mb-7 grid h-20 w-20 place-items-center rounded-full border border-white/14 bg-white/[0.07] shadow-soft backdrop-blur">
          <Cake className="h-10 w-10 text-champagne" />
        </div>
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.34em] text-champagne/70">final reveal</p>
        <h2 className="font-display text-5xl leading-tight text-porcelain sm:text-7xl">
          Happy Birthday, my favorite person.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/66">
          I hope this year is gentle with your heart, generous with your dreams, and full of reasons to believe you are deeply valued.
        </p>
        <button
          type="button"
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-champagne px-7 py-4 text-sm font-bold uppercase tracking-[0.18em] text-ink shadow-[0_22px_70px_rgba(239,203,161,0.24)] transition hover:-translate-y-1 hover:bg-porcelain"
          onClick={onCelebrate}
        >
          <Gift className="h-4 w-4" />
          {celebrating ? "Pause celebration" : "Start celebration"}
        </button>
        <MissMeButton />
      </motion.div>
    </section>
  );
}

function BirthdayExperience() {
  const { playing, toggle } = useSoftMusic();
  const [step, setStep] = useState(1);
  const [celebrating, setCelebrating] = useState(false);
  const starsRef = useRef(null);
  const letterRef = useRef(null);
  const togetherRef = useRef(null);
  const finaleRef = useRef(null);

  const goTo = (nextStep, ref) => {
    setStep((current) => Math.max(current, nextStep));
    window.setTimeout(() => ref.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
  };

  return (
    <motion.main className="relative min-h-screen overflow-hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7 }}>
      <ProgressSteps step={step} />
      <div className="sticky top-0 z-40 flex justify-end px-4 py-4">
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-black/30 px-4 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-soft backdrop-blur-xl transition hover:border-champagne/50 hover:bg-champagne/12"
          onClick={toggle}
        >
          {playing ? <Volume2 className="h-4 w-4 text-champagne" /> : <VolumeX className="h-4 w-4 text-white/55" />}
          {playing ? "Music on" : "Music off"}
        </button>
      </div>

      <Hero onBegin={() => starsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })} />
      <div ref={starsRef}>
        <StarGate onComplete={() => goTo(2, letterRef)} />
      </div>

      <AnimatePresence>
        {step >= 2 ? (
          <motion.div ref={letterRef} initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <LetterReveal onComplete={() => goTo(3, togetherRef)} />
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {step >= 3 ? (
          <motion.div ref={togetherRef} initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <TogetherMoment completed={step >= 4} onComplete={() => goTo(4, finaleRef)} />
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {step >= 4 ? (
          <motion.div ref={finaleRef} initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <StoryStrip />
            <ReasonsAndGallery />
            <Countdown />
            <FinalSurprise celebrating={celebrating} onCelebrate={() => setCelebrating((current) => !current)} />
          </motion.div>
        ) : null}
      </AnimatePresence>

      <ConfettiBurst active={celebrating} />
    </motion.main>
  );
}

export default function App() {
  const [unlocked, setUnlocked] = useState(false);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-ink text-white">
      <AmbientSky />
      <FloatingAccents />
      <AnimatePresence mode="wait">
        {unlocked ? <BirthdayExperience key="experience" /> : <Landing key="landing" onUnlock={() => setUnlocked(true)} />}
      </AnimatePresence>
    </div>
  );
}
