"use client";

import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
} from "framer-motion";
import { useEffect, useMemo, useState } from "react";

type QuestionType = "text" | "textarea" | "choice";

type Question = {
  id: string;
  prompt: string;
  type: QuestionType;
  placeholder?: string;
  helper?: string;
  options?: string[];
};

type Section = {
  id: string;
  title: string;
  vibe: string;
  questions: Question[];
};

type ShowcaseEntry = {
  name: string;
  avatar: string;
  quote: string;
  highlight: string;
};

type WizardVersion = "short" | "medium" | "detailed";

type SectionSelectionMap = Record<string, string[]>;

const sectionBlueprints: Section[] = [
  {
    id: "basic",
    title: "Basic but Playful",
    vibe: "Set the vibe and warm up the time capsule.",
    questions: [
      {
        id: "basic_vibe_emojis",
        prompt: "What’s your “vibe” in three emojis?",
        type: "text",
        placeholder: "🤘✨🌈",
      },
      {
        id: "basic_quote",
        prompt: "What’s a quote or lyric that describes you right now?",
        type: "textarea",
        placeholder: "“We’re the kids who survived the nights.”",
      },
      {
        id: "basic_one_word",
        prompt: "How would your friends describe you in one word?",
        type: "text",
        placeholder: "Unstoppable",
      },
      {
        id: "basic_chronotype",
        prompt: "Morning person, night owl, or perpetually tired pigeon?",
        type: "text",
        placeholder: "Perpetually tired pigeon 😴",
      },
      {
        id: "basic_smell",
        prompt: "What’s your favorite smell in the world?",
        type: "textarea",
        placeholder: "Fresh rain on warm pavement.",
      },
    ],
  },
  {
    id: "personality",
    title: "Personality & Preferences",
    vibe: "Collect the quirks that make you, you.",
    questions: [
      {
        id: "personality_movie_song",
        prompt: "What song would play if your life were a movie right now?",
        type: "textarea",
        placeholder: "“Keep Driving” – Harry Styles",
      },
      {
        id: "personality_food",
        prompt: "What food describes your personality?",
        type: "text",
        placeholder: "Spicy mango salsa",
      },
      {
        id: "personality_habit",
        prompt: "What’s your most “you” habit?",
        type: "textarea",
        placeholder: "Organising playlists for every possible mood.",
      },
      {
        id: "personality_theme_song",
        prompt: "What’s your personal theme song when you walk into a room?",
        type: "textarea",
        placeholder: "“Levitating” – Dua Lipa",
      },
      {
        id: "personality_rename",
        prompt: "If you could rename yourself, what name would you choose?",
        type: "text",
        placeholder: "Nova",
      },
    ],
  },
  {
    id: "travel",
    title: "Travel & Dreams",
    vibe: "Plot the adventures—real or imagined.",
    questions: [
      {
        id: "travel_teleport",
        prompt: "What’s one place you’d teleport to right now?",
        type: "textarea",
        placeholder: "Sunrise on Mount Haleakalā, Maui.",
      },
      {
        id: "travel_setting",
        prompt: "Beach, mountains, city, or couch?",
        type: "text",
        placeholder: "Mountains, always.",
      },
      {
        id: "travel_time_period",
        prompt: "If you could live in any time period, which one and why?",
        type: "textarea",
        placeholder: "1970s—vinyl, activism, and disco lights.",
      },
      {
        id: "travel_vacation",
        prompt: "Dream vacation destination if money wasn’t an issue?",
        type: "textarea",
        placeholder: "A month-long food crawl across Japan.",
      },
      {
        id: "travel_swap",
        prompt: "If you could swap lives with someone for a day, who would it be?",
        type: "textarea",
        placeholder: "A filmmaker on tour with their favourite band.",
      },
    ],
  },
  {
    id: "funny",
    title: "Funny & Weird",
    vibe: "Embrace the delightful chaos.",
    questions: [
      {
        id: "funny_superpower",
        prompt: "What’s your useless superpower?",
        type: "textarea",
        placeholder: "I can remember every Wi-Fi password I’ve ever heard.",
      },
      {
        id: "funny_meme",
        prompt: "If you were a meme, which one would you be?",
        type: "textarea",
        placeholder: "Distracted boyfriend, but with books.",
      },
      {
        id: "funny_embarrassing",
        prompt: "What’s the most embarrassing thing you’ve done that you now laugh about?",
        type: "textarea",
        placeholder: "Tripping on stage before giving a speech…and still nailing it.",
      },
      {
        id: "funny_aliens",
        prompt: "If aliens visited Earth, what’s the first thing you’d show them?",
        type: "textarea",
        placeholder: "A compilation of the Internet’s weirdest cat videos.",
      },
      {
        id: "funny_friend_character",
        prompt: "Which fictional character would totally be your best friend?",
        type: "text",
        placeholder: "Kim Possible",
      },
    ],
  },
  {
    id: "relationships",
    title: "Relationships & Memories",
    vibe: "Capture the people and moments that anchor you.",
    questions: [
      {
        id: "relationships_partner",
        prompt: "Who was your childhood partner-in-crime?",
        type: "textarea",
        placeholder: "My cousin who co-engineered every secret fort.",
      },
      {
        id: "relationships_memory",
        prompt: "What’s a memory that always makes you smile?",
        type: "textarea",
        placeholder: "Bike rides at dusk with the neighbourhood crew.",
      },
      {
        id: "relationships_first_call",
        prompt: "Who’s the first person you call when something exciting happens?",
        type: "text",
        placeholder: "My big sister.",
      },
      {
        id: "relationships_lesson",
        prompt: "What’s a friendship or relationship lesson you’ve learned the hard way?",
        type: "textarea",
        placeholder: "Say the thing when you feel it—silence can’t fix anything.",
      },
      {
        id: "relationships_documentary",
        prompt: "If someone made a documentary about your life, what would it be called?",
        type: "text",
        placeholder: "“Outtakes & Plot Twists”",
      },
    ],
  },
  {
    id: "deep",
    title: "Deep & Reflective",
    vibe: "Slow it down and get a little introspective.",
    questions: [
      {
        id: "deep_learned",
        prompt: "What’s something you’ve learned about yourself this year?",
        type: "textarea",
        placeholder: "I can start over and still feel whole.",
      },
      {
        id: "deep_comfort",
        prompt: "What’s your “comfort thing” when life gets stressful?",
        type: "textarea",
        placeholder: "Late-night drives with rain playlists.",
      },
      {
        id: "deep_younger_self",
        prompt: "If your younger self met you now, what would they say?",
        type: "textarea",
        placeholder: "“You did it…and the sneakers are cool.”",
      },
      {
        id: "deep_dream",
        prompt: "What’s one dream you haven’t given up on yet?",
        type: "textarea",
        placeholder: "Opening a community arts studio.",
      },
      {
        id: "deep_remembered",
        prompt: "What do you want to be remembered for?",
        type: "textarea",
        placeholder: "Making spaces where everyone feels seen.",
      },
    ],
  },
  {
    id: "rapid_fire",
    title: "Rapid Fire",
    vibe: "Answer fast—go with your first instinct.",
    questions: [
      {
        id: "rapid_coffee",
        prompt: "Coffee or tea?",
        type: "choice",
        options: ["Coffee", "Tea"],
      },
      {
        id: "rapid_pets",
        prompt: "Cats or dogs?",
        type: "choice",
        options: ["Cats", "Dogs"],
      },
      {
        id: "rapid_comms",
        prompt: "Text or call?",
        type: "choice",
        options: ["Text", "Call"],
      },
      {
        id: "rapid_social",
        prompt: "Netflix or night out?",
        type: "choice",
        options: ["Netflix", "Night out"],
      },
      {
        id: "rapid_flavour",
        prompt: "Sweet or spicy?",
        type: "choice",
        options: ["Sweet", "Spicy"],
      },
      {
        id: "rapid_media",
        prompt: "Books or podcasts?",
        type: "choice",
        options: ["Books", "Podcasts"],
      },
      {
        id: "rapid_weather",
        prompt: "Rainy day or sunny day?",
        type: "choice",
        options: ["Rainy day", "Sunny day"],
      },
    ],
  },
];

const VERSION_QUESTION_COUNT: Record<WizardVersion, number | null> = {
  short: 2,
  medium: 3,
  detailed: null,
};

const pickQuestionIds = (questions: Question[], count: number) => {
  if (count >= questions.length) {
    return questions.map((question) => question.id);
  }
  const pool = [...questions];
  const selected: string[] = [];
  while (selected.length < count && pool.length) {
    const index = Math.floor(Math.random() * pool.length);
    selected.push(pool.splice(index, 1)[0].id);
  }
  return selected;
};

const buildSelectionMap = (questionCount: number) => {
  const selection: SectionSelectionMap = {};
  sectionBlueprints.forEach((section) => {
    selection[section.id] = pickQuestionIds(section.questions, questionCount);
  });
  return selection;
};

const totalQuestionCount = sectionBlueprints.reduce(
  (sum, section) => sum + section.questions.length,
  0,
);

const getQuestionCountForVersion = (version: WizardVersion) => {
  const count = VERSION_QUESTION_COUNT[version];
  if (count === null) {
    return totalQuestionCount;
  }
  return sectionBlueprints.length * count;
};

const versionOptions: Array<{
  id: WizardVersion;
  title: string;
  description: string;
  accent: string;
}> = [
  {
    id: "short",
    title: "Short & Spontaneous",
    description: "Two prompts per section. Perfect for quick vibes.",
    accent: "from-rose-400 via-orange-300 to-yellow-300",
  },
  {
    id: "medium",
    title: "Medium & Reflective",
    description: "Three prompts per section. A balanced deep dive.",
    accent: "from-sky-400 via-indigo-400 to-violet-400",
  },
  {
    id: "detailed",
    title: "Detailed & Deluxe",
    description: "Every single prompt for the full story arc.",
    accent: "from-emerald-400 via-lime-300 to-amber-300",
  },
];

const showcaseEntries: ShowcaseEntry[] = [
  {
    name: "Amelia",
    avatar: "🪄",
    quote:
      "You turn ordinary Tuesday evenings into late-night karaoke legends. Stay unapologetically bright.",
    highlight: "Karaoke Queendom",
  },
  {
    name: "Kai",
    avatar: "🌊",
    quote:
      "Never forget the spontaneous beach trip that started at 9 pm. You bring tides of joy to everyone.",
    highlight: "Midnight road trips",
  },
  {
    name: "Ravi",
    avatar: "🎨",
    quote:
      "You inspire art in motion—the sketchbook is still open to our next masterpiece together.",
    highlight: "Gallery-hopping confessions",
  },
];

const STORAGE_KEY = "digital-slambook-wizard";

const createEmptyAnswers = () => {
  const result: Record<string, string> = {};
  sectionBlueprints.forEach((section) => {
    section.questions.forEach((question) => {
      result[question.id] = "";
    });
  });
  return result;
};

const createInitialSkippedState = () => {
  const result: Record<string, boolean> = {};
  sectionBlueprints.forEach((section) => {
    section.questions.forEach((question) => {
      result[question.id] = false;
    });
  });
  return result;
};

export default function Home() {
  const formAction = "https://formspree.io/f/xwpwlnzr";
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>(
    createEmptyAnswers,
  );
  const [skippedQuestions, setSkippedQuestions] = useState<
    Record<string, boolean>
  >(createInitialSkippedState);
  const [missingQuestions, setMissingQuestions] = useState<string[]>([]);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");
  const [errorDetails, setErrorDetails] = useState("");
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">(
    "idle",
  );
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [selectedVersion, setSelectedVersion] = useState<WizardVersion | null>(
    null,
  );
  const [selectionMap, setSelectionMap] = useState<SectionSelectionMap | null>(
    null,
  );
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const gradientX = useMotionValue(50);
  const gradientY = useMotionValue(50);
  const heroGradient = useMotionTemplate`radial-gradient(600px circle at ${gradientX}% ${gradientY}%, rgba(255,255,255,0.15), transparent 70%)`;

  const ringColors = useMemo(
    () => [
      "from-rose-500/50 via-purple-400/40 to-sky-500/40",
      "from-emerald-500/40 via-lime-400/40 to-amber-300/40",
      "from-blue-500/40 via-indigo-400/30 to-sky-400/30",
    ],
    [],
  );

  const activeSections = useMemo(() => {
    if (!selectedVersion) {
      return [] as Section[];
    }
    if (selectedVersion === "detailed" || !selectionMap) {
      return sectionBlueprints;
    }
    return sectionBlueprints.map((section) => {
      const selectedIds = selectionMap[section.id];
      if (!selectedIds?.length) {
        return section;
      }
      return {
        ...section,
        questions: section.questions.filter((question) =>
          selectedIds.includes(question.id),
        ),
      };
    });
  }, [selectedVersion, selectionMap]);

  const totalStages = activeSections.length + 1;
  const stageIndex = activeSections.length
    ? Math.min(currentStep + 1, totalStages)
    : 0;
  const progress = activeSections.length ? stageIndex / totalStages : 0;
  const currentSection = activeSections[currentStep];
  const currentVersionDetails = selectedVersion
    ? versionOptions.find((option) => option.id === selectedVersion)
    : null;

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        setHasLoaded(true);
        return;
      }
      const parsed = JSON.parse(stored) as {
        answers?: Record<string, string>;
        currentStep?: number;
        updatedAt?: string;
        skippedQuestions?: Record<string, boolean>;
        selectedVersion?: WizardVersion | null;
        selectionMap?: SectionSelectionMap | null;
      };
      if (parsed.answers) {
        setAnswers((prev) => ({
          ...prev,
          ...parsed.answers,
        }));
      }
      if (parsed.skippedQuestions) {
        setSkippedQuestions((prev) => ({
          ...prev,
          ...parsed.skippedQuestions,
        }));
      }
      if (typeof parsed.currentStep === "number") {
        setCurrentStep(Math.min(parsed.currentStep, sectionBlueprints.length));
      }
      if (parsed.updatedAt) {
        setLastSavedAt(parsed.updatedAt);
      }
      if (parsed.selectedVersion) {
        setSelectedVersion(parsed.selectedVersion);
      }
      if (typeof parsed.selectionMap !== "undefined") {
        setSelectionMap(parsed.selectionMap);
      }
    } catch (error) {
      console.error("Wizard restore failed:", error);
    } finally {
      setHasLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!hasLoaded || typeof window === "undefined") {
      return;
    }
    const payload = {
      answers,
      currentStep,
      updatedAt: new Date().toISOString(),
      skippedQuestions,
      selectedVersion,
      selectionMap,
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    setLastSavedAt(payload.updatedAt);
  }, [
    answers,
    currentStep,
    hasLoaded,
    selectionMap,
    selectedVersion,
    skippedQuestions,
  ]);

  useEffect(() => {
    if (!selectedVersion || selectedVersion === "detailed") {
      return;
    }
    if (!selectionMap) {
      const questionCount = VERSION_QUESTION_COUNT[selectedVersion];
      if (typeof questionCount === "number") {
        setSelectionMap(buildSelectionMap(questionCount));
      }
    }
  }, [selectionMap, selectedVersion]);

  useEffect(() => {
    if (!showSuccessModal || typeof window === "undefined") {
      return;
    }
    const timer = window.setTimeout(() => setShowSuccessModal(false), 4000);
    return () => window.clearTimeout(timer);
  }, [showSuccessModal]);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;
    gradientX.set(x);
    gradientY.set(y);
  };

  const handleVersionSelect = (version: WizardVersion) => {
    setSelectedVersion(version);
    if (version === "detailed") {
      setSelectionMap(null);
    } else {
      const questionCount = VERSION_QUESTION_COUNT[version];
      if (typeof questionCount === "number") {
        setSelectionMap(buildSelectionMap(questionCount));
      }
    }
    goToStep(0);
    setStatus("idle");
    setFeedback("");
    setErrorDetails("");
    setCopyStatus("idle");
  };

  const handleChangeVersion = () => {
    setSelectedVersion(null);
    setSelectionMap(null);
    goToStep(0);
    setStatus("idle");
    setFeedback("");
    setErrorDetails("");
    setCopyStatus("idle");
  };

  const handleAnswerChange = (id: string, value: string) => {
    setAnswers((prev) => ({
      ...prev,
      [id]: value,
    }));
    setMissingQuestions((prev) => prev.filter((questionId) => questionId !== id));
    setSkippedQuestions((prev) =>
      prev[id]
        ? {
            ...prev,
            [id]: false,
          }
        : prev,
    );
  };

  const goToStep = (step: number) => {
    setCurrentStep(Math.max(0, Math.min(step, activeSections.length)));
    setMissingQuestions([]);
  };

  const handleSkipQuestion = (id: string) => {
    setSkippedQuestions((prev) => ({
      ...prev,
      [id]: true,
    }));
    setMissingQuestions((prev) => prev.filter((questionId) => questionId !== id));
  };

  const handleUnskipQuestion = (id: string) => {
    setSkippedQuestions((prev) => ({
      ...prev,
      [id]: false,
    }));
  };

  const handleNext = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedVersion || !currentSection) {
      return;
    }
    const section = currentSection;
    const unanswered = section.questions.filter(
      (question) =>
        !skippedQuestions[question.id] && !answers[question.id]?.trim(),
    );
    if (unanswered.length) {
      setMissingQuestions(unanswered.map((question) => question.id));
      return;
    }
    goToStep(currentStep + 1);
  };

  const handleBack = () => {
    goToStep(currentStep - 1);
  };

  const reviewExport = useMemo(() => {
    return activeSections
      .map((section) => {
        const lines = section.questions
          .map((question) => {
            const value = skippedQuestions[question.id]
              ? "(Skipped)"
              : answers[question.id]?.trim() || "—";
            return `${question.prompt}\n${value}`;
          })
          .join("\n\n");
        return `${section.title}\n${"-".repeat(section.title.length)}\n${lines}`;
      })
      .join("\n\n\n");
  }, [activeSections, answers, skippedQuestions]);

  const handleCopy = async () => {
    if (typeof navigator === "undefined" || !navigator.clipboard) {
      setCopyStatus("error");
      return;
    }
    try {
      await navigator.clipboard.writeText(reviewExport);
      setCopyStatus("copied");
      setTimeout(() => setCopyStatus("idle"), 2000);
    } catch (error) {
      console.error("Copy failed:", error);
      setCopyStatus("error");
      setTimeout(() => setCopyStatus("idle"), 3000);
    }
  };

  const handleReset = () => {
    setAnswers(createEmptyAnswers());
    setSkippedQuestions(createInitialSkippedState());
    setFeedback("");
    setErrorDetails("");
    setStatus("idle");
    setSelectedVersion(null);
    setSelectionMap(null);
    setCopyStatus("idle");
    goToStep(0);
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  };

  const handleSend = async () => {
    if (!formAction) {
      setStatus("error");
      setFeedback(
        "Heads up: plug in your Formspree form ID to share this entry automatically.",
      );
      return;
    }
    setStatus("submitting");
    setFeedback("");
    setErrorDetails("");
    try {
      const formData = new FormData();
      activeSections.forEach((section) => {
        section.questions.forEach((question) => {
          const value = skippedQuestions[question.id]
            ? ""
            : answers[question.id] ?? "";
          formData.append(question.prompt, value);
        });
      });
      formData.append("submittedAt", new Date().toISOString());
      const response = await fetch(formAction, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });
      if (response.ok) {
        setStatus("success");
        setFeedback("Entry shipped! Your slambook just levelled up.");
        setShowSuccessModal(true);
        handleReset();
        return;
      }
      const payload = await response.json().catch(() => null);
      setStatus("error");
      setFeedback("We couldn't send that just yet.");
      if (payload?.errors?.length) {
        setErrorDetails(
          payload.errors.map((err: { message: string }) => err.message).join(" "),
        );
      } else {
        setErrorDetails(
          "Try again in a beat or double-check your Formspree connection.",
        );
      }
    } catch (error) {
      console.error("Form submission failed:", error);
      setStatus("error");
      setFeedback("Something glitched on the way to Formspree.");
      setErrorDetails("Check your connection and try again.");
    }
  };

  const autosaveLabel = lastSavedAt
    ? new Date(lastSavedAt).toLocaleTimeString()
    : null;

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <motion.div
        className="pointer-events-none absolute inset-0 -z-10 transition-opacity duration-700"
        style={{ backgroundImage: heroGradient }}
      />
      <div className="absolute inset-x-0 top-0 -z-20 h-[40rem] bg-[radial-gradient(circle_at_top,_rgba(236,72,153,0.25),transparent_60%)]" />
      <main
        className="relative mx-auto flex min-h-screen max-w-6xl flex-col gap-20 px-6 pb-24 pt-24 sm:px-10 lg:px-16"
        onPointerMove={handlePointerMove}
      >
        <motion.section
          className="grid items-start gap-12 lg:grid-cols-[1.2fr,1fr]"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="space-y-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70 backdrop-blur">
              <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              Invite your circle to drop their memories
            </div>
            <div className="space-y-6">
              <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                Digital Slambook
                <span className="block text-lg font-normal text-white/70 sm:text-xl">
                  A multi-step memory wizard that autosaves every answer, keeps
                  things playful, and ends with a share-ready review.
                </span>
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-white/70">
                Spin up a beautiful guestbook for your crew. Collect heartfelt
                entries from your favourite people, showcase highlights instantly,
                and keep the nostalgia loop alive with smooth, reactive motion.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#wizard"
                className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-white px-6 py-3 text-base font-medium text-slate-900 shadow-lg transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/50 hover:bg-slate-200"
              >
                <span className="relative z-10">Launch the wizard</span>
                <span className="absolute inset-0 scale-110 bg-gradient-to-r from-pink-500/40 via-amber-400/40 to-cyan-400/40 opacity-0 transition-opacity group-hover:opacity-100" />
              </a>
              <span className="text-sm text-white/60">
                Hint: autosaves to your browser, so take your time.
              </span>
            </div>
          </div>
          <motion.div
            className="relative rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-white/5 p-8 shadow-2xl shadow-black/50 backdrop-blur"
            initial={{ opacity: 0, scale: 0.95, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          >
            <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-white/20 via-white/0 to-transparent opacity-0 transition-opacity duration-500 hover:opacity-100" />
            <div className="relative flex flex-col gap-6">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                  Current vibe
                </p>
                <p className="mt-2 text-2xl font-semibold text-white">
                  Nostalgia Dashboard
                </p>
              </div>
              <div className="grid gap-3 text-sm text-white/70">
                <p>
                  Your slambook updates in real-time as entries land from your
                  crew. Showcase highlights instantly or keep them private until
                  the big reveal.
                </p>
                <p className="flex items-center gap-2 text-emerald-300">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                  Sync incoming submissions securely
                </p>
              </div>
              <div className="space-y-3 rounded-2xl bg-black/40 p-4 text-white/70">
                {showcaseEntries.map((entry, index) => (
                  <motion.div
                    key={entry.name}
                    className="rounded-xl border border-white/10 bg-white/5 px-4 py-3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 * index, duration: 0.5 }}
                  >
                    <div className="flex items-center justify-between text-xs text-white/50">
                      <span className="flex items-center gap-2 font-semibold text-white">
                        <span className="text-lg">{entry.avatar}</span>
                        {entry.name}
                      </span>
                      <span className="rounded-full bg-white/10 px-3 py-1 text-[0.65rem] uppercase tracking-wider text-white/60">
                        {entry.highlight}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-white/80">
                      “{entry.quote}”
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.section>

        <motion.section
          id="wizard"
          className="grid gap-16 lg:grid-cols-[1.1fr,0.9fr]"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            className="space-y-10"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.3em] text-white/50">
                Multi-step wizard
              </p>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                Capture the whole story, one animated step at a time.
              </h2>
              <p className="text-base text-white/70">
                Each section focuses on a different facet of your friend. The
                wizard autosaves locally, so you can close the tab and pick up
                later. Wrap it all up with a review screen that’s ready to copy,
                export, or ship to Formspree.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-900/40 p-6 text-sm text-white/70 shadow-lg shadow-black/20">
              <div className="flex items-center justify-between gap-3">
                <p className="font-semibold text-white">How it works</p>
                <motion.span
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-lg"
                  animate={{
                    rotate: [0, 6, -6, 0],
                  }}
                  transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                >
                  🪩
                </motion.span>
              </div>
              <ul className="mt-4 space-y-3">
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  Autosaves after every answer—no lost magic.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-sky-400" />
                  Animated transitions keep the flow playful and focused.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-rose-400" />
                  Review, copy, or send the full entry straight to your inbox.
                </li>
              </ul>
              {autosaveLabel && (
                <p className="mt-4 text-xs text-white/50">
                  Autosaved · {autosaveLabel}
                </p>
              )}
            </div>
          </motion.div>

          <motion.div
            className="relative overflow-hidden rounded-[2.2rem] border border-white/10 bg-gradient-to-br from-slate-900/90 via-slate-950/90 to-indigo-950/90 p-1 shadow-[0_30px_60px_-40px_rgba(0,0,0,0.8)]"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <motion.div
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-white/5 opacity-60"
              animate={{ opacity: [0.4, 0.7, 0.4] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="relative z-10 h-full w-full rounded-[2rem] bg-slate-950/70 backdrop-blur px-8 py-10"
              initial={{ opacity: 0.9 }}
              animate={{ opacity: 1 }}
            >
              <div className="space-y-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-white/60">
                    {selectedVersion && activeSections.length
                      ? currentStep < activeSections.length
                        ? `Step ${currentStep + 1} of ${activeSections.length}`
                        : "Finale"
                      : "Pick your journey"}
                  </p>
                  <div className="mt-3 h-2 w-full rounded-full bg-white/10">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-rose-400 via-violet-400 to-sky-400"
                      style={{ width: `${progress * 100}%` }}
                      initial={{ width: 0 }}
                      animate={{ width: `${progress * 100}%` }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                    />
                  </div>
                  {selectedVersion && currentVersionDetails && (
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[0.7rem] uppercase tracking-[0.25em] text-white/60">
                      <span className="flex-1 text-left">
                        {currentVersionDetails.title} ·{" "}
                        {getQuestionCountForVersion(selectedVersion)} questions
                      </span>
                      <motion.button
                        type="button"
                        onClick={handleChangeVersion}
                        className="rounded-full border border-white/20 px-3 py-1 text-[0.65rem] font-semibold text-white/70 transition hover:border-white/40 hover:text-white"
                        whileTap={{ scale: 0.97 }}
                      >
                        Change
                      </motion.button>
                    </div>
                  )}
                </div>

                <AnimatePresence mode="wait">
                  {!selectedVersion ? (
                    <motion.div
                      key="version-select"
                      className="space-y-6"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -16 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                    >
                      <div className="space-y-2">
                        <h3 className="text-2xl font-semibold text-white">
                          Choose your entry style
                        </h3>
                        <p className="text-sm text-white/60">
                          Short and medium editions randomly remix the prompts
                          for every storyteller, so no two runs feel the same.
                        </p>
                      </div>
                      <div className="grid gap-4">
                        {versionOptions.map((option) => (
                          <motion.button
                            key={option.id}
                            type="button"
                            onClick={() => handleVersionSelect(option.id)}
                            className="group relative overflow-hidden rounded-3xl border border-white/15 bg-white/5 p-5 text-left text-white/80 shadow-lg shadow-black/30 transition hover:border-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/50"
                            whileHover={{ scale: 1.01 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            <div
                              className={`pointer-events-none absolute inset-0 opacity-40 blur-2xl transition group-hover:opacity-60 bg-gradient-to-r ${option.accent}`}
                            />
                            <div className="relative space-y-3">
                              <div className="flex items-center justify-between gap-3">
                                <p className="text-lg font-semibold text-white">
                                  {option.title}
                                </p>
                                <span className="rounded-full bg-white/10 px-3 py-1 text-[0.65rem] uppercase tracking-[0.25em] text-white/70">
                                  {getQuestionCountForVersion(option.id)} Qs
                                </span>
                              </div>
                              <p className="text-sm text-white/70">
                                {option.description}
                              </p>
                            </div>
                          </motion.button>
                        ))}
                      </div>
                      <p className="text-xs text-white/50">
                        Switch modes anytime—answers you’ve written stay put for
                        overlapping prompts.
                      </p>
                    </motion.div>
                  ) : currentStep < activeSections.length && currentSection ? (
                    <motion.form
                      key={currentSection.id}
                      onSubmit={handleNext}
                      className="space-y-6"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -16 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                    >
                      <div className="space-y-2">
                        <h3 className="text-2xl font-semibold text-white">
                          {currentSection.title}
                        </h3>
                        <p className="text-sm text-white/60">
                          {currentSection.vibe}
                        </p>
                      </div>
                      <div className="space-y-5">
                        {currentSection.questions.map((question, index) => {
                          const isMissing = missingQuestions.includes(
                            question.id,
                          );
                          const isSkipped = skippedQuestions[question.id];
                          const legendId = `${question.id}-legend`;
                          return (
                            <motion.fieldset
                              key={question.id}
                              className={`rounded-3xl border px-5 pb-5 pt-6 transition focus-within:border-white/40 ${
                                isSkipped
                                  ? "border-amber-300/60 bg-amber-300/10"
                                  : isMissing
                                  ? "border-rose-400/70 bg-rose-400/10"
                                  : "border-white/10 bg-white/5"
                              }`}
                              initial={{ opacity: 0, y: 12 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                delay: index * 0.05,
                                duration: 0.35,
                                ease: "easeOut",
                              }}
                              aria-disabled={isSkipped}
                            >
                              <legend
                                id={legendId}
                                className="text-sm font-semibold uppercase tracking-wide text-white"
                              >
                                {question.prompt}
                              </legend>
                              <div className="mt-4 space-y-4">
                                <div
                                  className={
                                    isSkipped ? "pointer-events-none opacity-60" : ""
                                  }
                                >
                                  {question.type === "choice" ? (
                                    <div
                                      role="radiogroup"
                                      aria-labelledby={legendId}
                                      className="flex flex-wrap gap-3"
                                    >
                                      {question.options?.map((option) => {
                                        const selected =
                                          answers[question.id] === option;
                                        const optionKey = `${question.id}-${option
                                          .toLowerCase()
                                          .replace(/\s+/g, "-")}`;
                                        return (
                                          <motion.label
                                            key={option}
                                            className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition ${
                                              selected
                                                ? "border-white/80 bg-white text-slate-900 shadow-lg shadow-white/20"
                                                : "border-white/20 bg-white/10 text-white/80 hover:border-white/40"
                                            }`}
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                          >
                                            <input
                                              id={optionKey}
                                              type="radio"
                                              name={question.id}
                                              value={option}
                                              checked={selected}
                                              onChange={() =>
                                                handleAnswerChange(
                                                  question.id,
                                                  option,
                                                )
                                              }
                                              className="sr-only"
                                              disabled={isSkipped}
                                            />
                                            {option}
                                          </motion.label>
                                        );
                                      })}
                                    </div>
                                  ) : question.type === "textarea" ? (
                                    <motion.textarea
                                      aria-labelledby={legendId}
                                      value={answers[question.id] ?? ""}
                                      onChange={(event) =>
                                        handleAnswerChange(
                                          question.id,
                                          event.target.value,
                                        )
                                      }
                                      rows={4}
                                      placeholder={question.placeholder}
                                      className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-white/40 focus:outline-none disabled:cursor-not-allowed"
                                      whileFocus={{ scale: 1.01 }}
                                      disabled={isSkipped}
                                    />
                                  ) : (
                                    <motion.input
                                      aria-labelledby={legendId}
                                      type="text"
                                      value={answers[question.id] ?? ""}
                                      onChange={(event) =>
                                        handleAnswerChange(
                                          question.id,
                                          event.target.value,
                                        )
                                      }
                                      placeholder={question.placeholder}
                                      className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-white/40 focus:outline-none disabled:cursor-not-allowed"
                                      whileFocus={{ scale: 1.01 }}
                                      disabled={isSkipped}
                                    />
                                  )}
                                </div>
                                <div className="flex flex-wrap items-center gap-3">
                                  {!isSkipped ? (
                                    <motion.button
                                      type="button"
                                      onClick={() => handleSkipQuestion(question.id)}
                                      className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white transition hover:border-white/50 hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/50"
                                      whileTap={{ scale: 0.97 }}
                                    >
                                      Skip question
                                    </motion.button>
                                  ) : (
                                    <>
                                      <span className="text-xs font-semibold uppercase tracking-wide text-amber-100">
                                        Marked as skipped
                                      </span>
                                      <motion.button
                                        type="button"
                                        onClick={() => handleUnskipQuestion(question.id)}
                                        className="inline-flex items-center justify-center rounded-full border border-amber-200/80 bg-amber-200/90 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-900 transition hover:bg-amber-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/50"
                                        whileTap={{ scale: 0.97 }}
                                      >
                                        Go back
                                      </motion.button>
                                    </>
                                  )}
                                </div>
                                {question.helper && (
                                  <p className="text-xs text-white/50">
                                    {question.helper}
                                  </p>
                                )}
                                {isSkipped && (
                                  <p className="text-xs text-amber-100/80">
                                    You can revisit this anytime before sending.
                                  </p>
                                )}
                                {!isSkipped && isMissing && (
                                  <p className="text-xs font-semibold text-rose-200">
                                    Give this one a little love before continuing.
                                  </p>
                                )}
                              </div>
                            </motion.fieldset>
                          );
                        })}
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                        <div className="flex gap-3">
                          {currentStep > 0 && (
                            <motion.button
                              type="button"
                              onClick={handleBack}
                              className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/5 px-5 py-2 text-sm font-semibold text-white transition hover:border-white/60 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/50"
                              whileTap={{ scale: 0.97 }}
                            >
                              Back
                            </motion.button>
                          )}
                        </div>
                        <motion.button
                          type="submit"
                          className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-slate-900/30 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70"
                          whileTap={{ scale: 0.97 }}
                        >
                          <span className="relative z-10">
                            {currentStep === activeSections.length - 1
                              ? "Review your entry"
                              : "Next up"}
                          </span>
                          <motion.span
                            className="absolute inset-0 bg-gradient-to-r from-rose-400 via-violet-400 to-sky-400 opacity-0 transition-opacity group-hover:opacity-100"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0 }}
                          />
                        </motion.button>
                      </div>
                    </motion.form>
                  ) : (
                    <motion.div
                      key="review"
                      className="space-y-6"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -16 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                    >
                      <div className="space-y-2">
                        <h3 className="text-2xl font-semibold text-white">
                          Review & Export
                        </h3>
                        <p className="text-sm text-white/60">
                          Double-check the vibes, jump back to edit any section,
                          or export everything for safe keeping.
                        </p>
                      </div>
                      <div className="flex flex-col gap-5 overflow-y-auto pr-2">
                        {activeSections.map((section, index) => (
                          <motion.div
                            key={section.id}
                            className="rounded-3xl border border-white/10 bg-white/5 p-5 text-sm text-white/70"
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              delay: index * 0.06,
                              duration: 0.35,
                              ease: "easeOut",
                            }}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-3">
                              <div>
                                <p className="text-xs uppercase tracking-[0.25em] text-white/50">
                                  Section {index + 1}
                                </p>
                                <h4 className="text-lg font-semibold text-white">
                                  {section.title}
                                </h4>
                              </div>
                              <motion.button
                                type="button"
                                onClick={() => goToStep(index)}
                                className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:border-white/60 hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/50"
                                whileTap={{ scale: 0.97 }}
                              >
                                Edit section
                              </motion.button>
                            </div>
                            <dl className="mt-5 space-y-4">
                              {section.questions.map((question) => (
                                <div
                                  key={question.id}
                                  className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3"
                                >
                                  <dt className="text-xs uppercase tracking-wide text-white/50">
                                    {question.prompt}
                                  </dt>
                                  <dd className="mt-2 text-sm text-white/90">
                                    {skippedQuestions[question.id] ? (
                                      <span className="text-amber-200">
                                        Skipped.
                                      </span>
                                    ) : answers[question.id]?.trim() ? (
                                      answers[question.id]
                                    ) : (
                                      <span className="text-white/40">
                                        No answer yet.
                                      </span>
                                    )}
                                  </dd>
                                </div>
                              ))}
                            </dl>
                          </motion.div>
                        ))}
                      </div>
                      <div className="flex flex-wrap items-center gap-3">
                        <motion.button
                          type="button"
                          onClick={handleCopy}
                          className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-5 py-2 text-sm font-semibold text-white transition hover:border-white/60 hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/50"
                          whileTap={{ scale: 0.97 }}
                        >
                          {copyStatus === "copied"
                            ? "Copied!"
                            : copyStatus === "error"
                            ? "Copy failed"
                            : "Copy to clipboard"}
                        </motion.button>
                        <motion.button
                          type="button"
                          onClick={handleSend}
                          disabled={status === "submitting"}
                          className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-slate-900/30 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70 disabled:pointer-events-none disabled:opacity-60"
                          whileTap={{ scale: 0.97 }}
                        >
                          <span className="relative z-10">
                            {status === "submitting"
                              ? "Sending..."
                              : "Send to slambook"}
                          </span>
                          <motion.span
                            className="absolute inset-0 bg-gradient-to-r from-rose-400 via-violet-400 to-sky-400 opacity-0 transition-opacity group-hover:opacity-100"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: status === "submitting" ? 0.7 : 0 }}
                            transition={{ duration: 0.3 }}
                          />
                        </motion.button>
                        <motion.button
                          type="button"
                          onClick={handleReset}
                          className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/5 px-5 py-2 text-sm font-semibold text-white transition hover:border-white/60 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/50"
                          whileTap={{ scale: 0.97 }}
                        >
                          Reset wizard
                        </motion.button>
                      </div>
                      {feedback && (
                        <div
                          className={`rounded-2xl border px-4 py-3 text-sm ${
                            status === "success"
                              ? "border-emerald-400/60 bg-emerald-400/15 text-emerald-200"
                              : "border-rose-400/60 bg-rose-400/10 text-rose-200"
                          }`}
                        >
                          <p>{feedback}</p>
                          {errorDetails && (
                            <p className="mt-1 text-xs">{errorDetails}</p>
                          )}
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        </motion.section>

        <motion.section
          className="rounded-[2.5rem] border border-white/10 bg-slate-900/40 p-10"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-4">
              <h3 className="text-2xl font-semibold text-white">
                Celebrate milestones with cinematic reveals.
              </h3>
              <p className="text-sm text-white/60">
                Project this on a wall, embed it in your site, or keep it as a
                private time capsule. Built on Next.js, styled with Tailwind, and
                ready for your next reunion, retreat, or graduation moment.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 text-xs uppercase tracking-wide text-white/60">
              {ringColors.map((colors, index) => (
                <span
                  key={colors}
                  className={`inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-white`}
                >
                  <span
                    className={`inline-flex h-2.5 w-2.5 rounded-full bg-gradient-to-r ${colors}`}
                  />
                  Scene {index + 1}
                </span>
              ))}
            </div>
          </div>
        </motion.section>
      </main>
      <AnimatePresence>
        {showSuccessModal && (
          <motion.div
            key="success-modal"
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="relative w-full max-w-md rounded-3xl border border-white/10 bg-slate-900/80 p-8 text-center text-white shadow-2xl shadow-black/40"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <motion.div
                className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-emerald-400 to-sky-400 text-3xl shadow-lg shadow-emerald-500/30"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1, type: "spring", stiffness: 250, damping: 12 }}
              >
                ✨
              </motion.div>
              <h3 className="text-2xl font-semibold">Slambook shipped!</h3>
              <p className="mt-2 text-sm text-white/70">
                We sent your entry to Formspree and reset the wizard for the next storyteller.
              </p>
              <motion.button
                type="button"
                onClick={() => setShowSuccessModal(false)}
                className="mt-6 inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-6 py-2 text-sm font-semibold text-white transition hover:border-white/60 hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
                whileTap={{ scale: 0.96 }}
              >
                Awesome!
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
