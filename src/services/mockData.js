// Premium Meditation & Sleep content tailored for Night-Shift Workers

export const DAILY_QUOTES = [
  {
    text: "Stars cannot shine without darkness. Your dedication lights up the night.",
    author: "Unknown"
  },
  {
    text: "Quiet mind, deep breath. The world is resting, and it is time for you to find your peace.",
    author: "Calm Mind"
  },
  {
    text: "Your rhythm is unique. Respect your sleep, embrace your rest, honor your work.",
    author: "Shift Well"
  },
  {
    text: "Allow your mind to offload the weight of the shift. Breathe in calm, breathe out tension.",
    author: "Night Balance"
  }
];

export const SHIFT_TIPS = [
  {
    id: "tip-1",
    title: "Blackout Curtains Are Key",
    category: "Sleep Environment",
    content: "Make your bedroom pitch black. Sunlight blocks melatonin production, making daytime sleep shallower and less restorative.",
    readTime: "2 min"
  },
  {
    id: "tip-2",
    title: "The 3-Hour Caffeine Rule",
    category: "Nutrition",
    content: "Avoid caffeine during the final 3-4 hours of your shift. It can stay in your system for up to 6 hours and disrupt sleep cycles.",
    readTime: "3 min"
  },
  {
    id: "tip-3",
    title: "Wind-Down Ritual",
    category: "Transition",
    content: "Create a 20-minute gap between getting home and going to sleep. No screens. Try deep breathing or a warm shower to signal bedtime.",
    readTime: "2 min"
  },
  {
    id: "tip-4",
    title: "Anchoring Sleep Hours",
    category: "Routine",
    content: "Even on your days off, try to keep a consistent bedtime window. A variance of more than 2 hours can trigger 'shift-lag'.",
    readTime: "4 min"
  }
];

export const CATEGORIES = [
  { id: "meditation", name: "Meditation", icon: "Lotus" },
  { id: "sleep", name: "Sleep Stories", icon: "BookOpen" },
  { id: "breathing", name: "Breathing", icon: "Wind" },
  { id: "soundscapes", name: "Soundscapes", icon: "Music" }
];

export const SESSIONS = [
  {
    id: "s-1",
    title: "5-Minute Unwind",
    category: "meditation",
    duration: 5,
    subtitle: "Quick relaxation",
    description: "A fast, grounding meditation designed to release physical tension and reset your nervous system during or after a busy shift.",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", // Mock valid audio file
    premium: false,
    illustration: "relax"
  },
  {
    id: "s-2",
    title: "Reset After a Long Shift",
    category: "meditation",
    duration: 10,
    subtitle: "Deep decompression",
    description: "Wash away the mental load of patient care, client demands, or intense monitoring with this gentle decompressing guided session.",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    premium: false,
    illustration: "sunset"
  },
  {
    id: "s-3",
    title: "Midnight Focus Booster",
    category: "meditation",
    duration: 15,
    subtitle: "Overcome 3 AM fatigue",
    description: "Designed for the middle of your shift to sharpen cognitive focus and boost alertness without relying on caffeine.",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    premium: true,
    illustration: "focus"
  },
  {
    id: "s-4",
    title: "Deep Sleep Transition",
    category: "sleep",
    duration: 20,
    subtitle: "Daytime sleep story",
    description: "Follow the calming journey of a night train moving through a peaceful, moonlit countryside into sleep.",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    premium: false,
    illustration: "moon"
  },
  {
    id: "s-5",
    title: "Whispering Rain Forest",
    category: "soundscapes",
    duration: 15,
    subtitle: "Calming background",
    description: "High-fidelity binaural recordings of gentle rain pattering on a dense canopy, designed to block out daytime neighborhood noises.",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    premium: false,
    illustration: "rain"
  },
  {
    id: "s-6",
    title: "4-7-8 Sleep Breathing",
    category: "breathing",
    duration: 8,
    subtitle: "Insomnia relief",
    description: "Learn and practice the classic 4-7-8 breathing technique, clinically proven to soothe anxiety and encourage sound sleep.",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
    premium: false,
    illustration: "breathe"
  },
  {
    id: "s-7",
    title: "Emergency Calm",
    category: "breathing",
    duration: 5,
    subtitle: "High stress situations",
    description: "Rapid relief breathing exercises for high-intensity shifts, helping you re-establish emotional balance in under 5 minutes.",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
    premium: false,
    illustration: "emergency"
  },
  {
    id: "s-8",
    title: "Drifting in Space",
    category: "sleep",
    duration: 30,
    subtitle: "Floating sleep flight",
    description: "A majestic, slow-guided journey through quiet nebulae and distant starry fields. Specially crafted for daytime deep sleep.",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    premium: true,
    illustration: "space"
  }
];

export const ACHIEVEMENTS = [
  {
    id: "ach-1",
    title: "First Step",
    description: "Completed your first meditation session.",
    icon: "Award",
    unlocked: true
  },
  {
    id: "ach-2",
    title: "Night Owl",
    description: "Completed a meditation between 12:00 AM and 5:00 AM.",
    icon: "Moon",
    unlocked: false
  },
  {
    id: "ach-3",
    title: "3-Day Streak",
    description: "Meditated for three consecutive days.",
    icon: "Zap",
    unlocked: true
  },
  {
    id: "ach-4",
    title: "Zen Worker",
    description: "Accumulated 60 minutes of meditation time.",
    icon: "Heart",
    unlocked: false
  }
];
