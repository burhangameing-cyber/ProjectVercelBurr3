import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'
import { Line, Radar } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler,
)

export const Route = createFileRoute('/')({ component: Dashboard })

// ─── Types ────────────────────────────────────────────────────────────────────

interface Exercise {
  name: string
  sets: string
  reps: string
  rest: string
  note?: string
}
interface Section {
  name: string
  exercises: Exercise[]
}
interface DayData {
  day: string
  short: string
  label: string
  tag: string
  tagColor: string
  duration: string
  intensity: 'rest' | 'light' | 'heavy'
  sections: Section[]
}
interface Profile {
  name: string
  age: string
  height: string
  weight: string
  goalWeight: string
  armCirc: string
  forearmCirc: string
  style: string
  notes: string
}
interface ProgressEntry {
  date: string
  bodyweight: string
  pullupReps: string
  bench: string
  weightedPullup: string
  hammerCurl: string
  cheatCurl: string
  wristCurl: string
}
interface TableSession {
  date: string
  hardRounds: string
  wins: string
  losses: string
  mainFocus: string
  notes: string
}
interface WeaknessRatings {
  supination: number
  sidePressure: number
  backPressure: number
  fingerContainment: number
  armIntegrity: number
  endurance: number
}
interface AppSettings {
  theme: 'dark' | 'amoled' | 'white' | 'glass' | 'blackgold' | 'neon' | 'matte' | 'bluetech' | 'retro' | 'gradient'
  animations: boolean
  glassmorphism: boolean
  gradients: boolean
  customAccent: string
  widgets: {
    todayHero: boolean
    heatmap: boolean
    streak: boolean
    achievements: boolean
    deloadNote: boolean
  }
}
interface StreakData {
  current: number
  best: number
  lastDate: string
}
interface AchievementData {
  firstWorkout: boolean
  streak7: boolean
  streak30: boolean
  newPR: boolean
  sessions10: boolean
}

type ThemeName = AppSettings['theme']

interface ThemeConfig {
  bg: string
  surface: string
  surfaceAlt: string
  border: string
  text: string
  textSec: string
  textMuted: string
  textDim: string
  accent: string
  headerBg: string
  glass: boolean
  inputBg: string
  inputBorder: string
  placeholder: string
  green: string
  red: string
  blue: string
}

// ─── Themes ───────────────────────────────────────────────────────────────────

const THEMES: Record<ThemeName, ThemeConfig> = {
  dark: {
    bg: '#08090a',
    surface: 'rgba(255,255,255,0.025)',
    surfaceAlt: 'rgba(255,255,255,0.018)',
    border: 'rgba(255,255,255,0.06)',
    text: '#ede9e3',
    textSec: '#8c8986',
    textMuted: '#4a4846',
    textDim: '#3a3836',
    accent: '#c8a84b',
    headerBg: 'rgba(8,9,10,0.94)',
    glass: false,
    inputBg: 'rgba(255,255,255,0.04)',
    inputBorder: 'rgba(255,255,255,0.09)',
    placeholder: '#3a3836',
    green: '#52b788',
    red: '#e05252',
    blue: '#5b8dee',
  },
  amoled: {
    bg: '#000000',
    surface: 'rgba(255,255,255,0.04)',
    surfaceAlt: 'rgba(255,255,255,0.028)',
    border: 'rgba(255,255,255,0.09)',
    text: '#ffffff',
    textSec: '#b0b0b0',
    textMuted: '#707070',
    textDim: '#505050',
    accent: '#c8a84b',
    headerBg: 'rgba(0,0,0,0.97)',
    glass: false,
    inputBg: 'rgba(255,255,255,0.06)',
    inputBorder: 'rgba(255,255,255,0.12)',
    placeholder: '#444444',
    green: '#52b788',
    red: '#e05252',
    blue: '#5b8dee',
  },
  white: {
    bg: '#f2f1ef',
    surface: 'rgba(0,0,0,0.04)',
    surfaceAlt: 'rgba(0,0,0,0.025)',
    border: 'rgba(0,0,0,0.08)',
    text: '#1a1918',
    textSec: '#555350',
    textMuted: '#888682',
    textDim: '#aaa8a6',
    accent: '#b8941e',
    headerBg: 'rgba(242,241,239,0.94)',
    glass: false,
    inputBg: 'rgba(0,0,0,0.05)',
    inputBorder: 'rgba(0,0,0,0.1)',
    placeholder: '#aaaaaa',
    green: '#3a8f62',
    red: '#c03232',
    blue: '#3a6bbf',
  },
  glass: {
    bg: 'linear-gradient(135deg, #0c1118 0%, #0d1423 60%, #110d1a 100%)',
    surface: 'rgba(255,255,255,0.07)',
    surfaceAlt: 'rgba(255,255,255,0.04)',
    border: 'rgba(255,255,255,0.12)',
    text: '#e8e6e3',
    textSec: '#8c8986',
    textMuted: '#4a4846',
    textDim: '#3a3836',
    accent: '#7eb8f7',
    headerBg: 'rgba(13,17,23,0.65)',
    glass: true,
    inputBg: 'rgba(255,255,255,0.06)',
    inputBorder: 'rgba(255,255,255,0.14)',
    placeholder: '#3a3836',
    green: '#52b788',
    red: '#e05252',
    blue: '#7eb8f7',
  },
  blackgold: {
    bg: '#080600',
    surface: 'rgba(200,168,75,0.06)',
    surfaceAlt: 'rgba(200,168,75,0.03)',
    border: 'rgba(200,168,75,0.14)',
    text: '#f0e8d0',
    textSec: '#a09070',
    textMuted: '#6a5a38',
    textDim: '#4a3a20',
    accent: '#c8a84b',
    headerBg: 'rgba(8,6,0,0.95)',
    glass: false,
    inputBg: 'rgba(200,168,75,0.06)',
    inputBorder: 'rgba(200,168,75,0.14)',
    placeholder: '#4a3a20',
    green: '#52b788',
    red: '#e05252',
    blue: '#5b8dee',
  },
  neon: {
    bg: '#050508',
    surface: 'rgba(0,245,255,0.05)',
    surfaceAlt: 'rgba(0,245,255,0.025)',
    border: 'rgba(0,245,255,0.14)',
    text: '#e0faff',
    textSec: '#7accd8',
    textMuted: '#3a7a88',
    textDim: '#1a3a44',
    accent: '#00f5ff',
    headerBg: 'rgba(5,5,8,0.96)',
    glass: false,
    inputBg: 'rgba(0,245,255,0.05)',
    inputBorder: 'rgba(0,245,255,0.16)',
    placeholder: '#1a3a44',
    green: '#39ff14',
    red: '#ff073a',
    blue: '#9b5de5',
  },
  matte: {
    bg: '#111113',
    surface: 'rgba(255,71,87,0.05)',
    surfaceAlt: 'rgba(255,71,87,0.025)',
    border: 'rgba(255,255,255,0.07)',
    text: '#f2f0ef',
    textSec: '#8a8886',
    textMuted: '#555452',
    textDim: '#333230',
    accent: '#ff4757',
    headerBg: 'rgba(17,17,19,0.96)',
    glass: false,
    inputBg: 'rgba(255,255,255,0.05)',
    inputBorder: 'rgba(255,255,255,0.1)',
    placeholder: '#333230',
    green: '#2ed573',
    red: '#ff4757',
    blue: '#1e90ff',
  },
  bluetech: {
    bg: '#040d1e',
    surface: 'rgba(78,168,222,0.06)',
    surfaceAlt: 'rgba(78,168,222,0.03)',
    border: 'rgba(78,168,222,0.13)',
    text: '#daeeff',
    textSec: '#6a9bb8',
    textMuted: '#344d60',
    textDim: '#1a2d3d',
    accent: '#4ea8de',
    headerBg: 'rgba(4,13,30,0.97)',
    glass: false,
    inputBg: 'rgba(78,168,222,0.06)',
    inputBorder: 'rgba(78,168,222,0.15)',
    placeholder: '#1a2d3d',
    green: '#52b788',
    red: '#e05252',
    blue: '#4ea8de',
  },
  retro: {
    bg: '#0a0f0a',
    surface: 'rgba(57,255,20,0.05)',
    surfaceAlt: 'rgba(57,255,20,0.025)',
    border: 'rgba(57,255,20,0.14)',
    text: '#c8f0c0',
    textSec: '#6aaa60',
    textMuted: '#3a6030',
    textDim: '#1a3010',
    accent: '#39ff14',
    headerBg: 'rgba(10,15,10,0.97)',
    glass: false,
    inputBg: 'rgba(57,255,20,0.05)',
    inputBorder: 'rgba(57,255,20,0.14)',
    placeholder: '#1a3010',
    green: '#39ff14',
    red: '#ff3333',
    blue: '#00c8ff',
  },
  gradient: {
    bg: 'linear-gradient(135deg, #1a0533 0%, #0d1b2a 50%, #0a1628 100%)',
    surface: 'rgba(167,139,250,0.08)',
    surfaceAlt: 'rgba(167,139,250,0.04)',
    border: 'rgba(167,139,250,0.15)',
    text: '#f0edff',
    textSec: '#9d8fd0',
    textMuted: '#5a5090',
    textDim: '#2a2050',
    accent: '#a78bfa',
    headerBg: 'rgba(26,5,51,0.88)',
    glass: true,
    inputBg: 'rgba(167,139,250,0.08)',
    inputBorder: 'rgba(167,139,250,0.2)',
    placeholder: '#2a2050',
    green: '#34d399',
    red: '#f87171',
    blue: '#60a5fa',
  },
}

const THEME_LABELS: Record<ThemeName, string> = {
  dark: 'Dark Mode',
  amoled: 'AMOLED Black',
  white: 'Minimal White',
  glass: 'Glassmorphism',
  blackgold: 'Black · Gold',
  neon: 'Neon Cyber',
  matte: 'Matte Fitness',
  bluetech: 'Blue Tech',
  retro: 'Retro Pixel',
  gradient: 'Gradient Premium',
}

const BADGE_DEFS: {
  key: keyof AchievementData
  label: string
  desc: string
  icon: string
}[] = [
  {
    key: 'firstWorkout',
    label: 'First Workout',
    desc: 'Complete your first exercise',
    icon: '🏋️',
  },
  {
    key: 'streak7',
    label: '7-Day Streak',
    desc: 'Train 7 days in a row',
    icon: '🔥',
  },
  {
    key: 'streak30',
    label: '30-Day Streak',
    desc: 'Train 30 days in a row',
    icon: '⚡',
  },
  {
    key: 'newPR',
    label: 'New PR',
    desc: 'Log a second progress entry',
    icon: '📈',
  },
  {
    key: 'sessions10',
    label: 'Table Veteran',
    desc: 'Log 10 table sessions',
    icon: '🤝',
  },
]

// ─── Theme-aware style helpers ────────────────────────────────────────────────

function cardSt(
  T: ThemeConfig,
  gl: boolean,
  extra?: React.CSSProperties,
): React.CSSProperties {
  return {
    background: T.surface,
    border: `1px solid ${T.border}`,
    borderRadius: 14,
    padding: '20px 22px',
    ...(( T.glass || gl) && {
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
    }),
    ...extra,
  }
}

function inputSt(T: ThemeConfig): React.CSSProperties {
  return {
    width: '100%',
    padding: '9px 12px',
    borderRadius: 8,
    background: T.inputBg,
    border: `1px solid ${T.inputBorder}`,
    color: T.text,
    fontSize: 13,
    fontFamily: "'JetBrains Mono', monospace",
    outline: 'none',
    transition: 'border-color 0.15s',
  }
}

function labelSt(T: ThemeConfig): React.CSSProperties {
  return {
    fontSize: 10,
    color: T.textMuted,
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    display: 'block',
    marginBottom: 6,
    fontWeight: 600,
  }
}

// ─── Schedule data ────────────────────────────────────────────────────────────

const SCHEDULE: DayData[] = [
  {
    day: 'Monday',
    short: 'MON',
    label: 'Chest · Biceps · Toproll',
    tag: 'STRENGTH + AW',
    tagColor: '#c8a84b',
    duration: '1h 45m – 2h 15m',
    intensity: 'heavy',
    sections: [
      {
        name: 'Compound Opener',
        exercises: [
          { name: 'Weighted Pull-Ups', sets: '3', reps: '5–8', rest: '3 min' },
        ],
      },
      {
        name: 'Chest',
        exercises: [
          { name: 'Bench Press', sets: '4', reps: '6–10', rest: '3 min' },
          { name: 'Incline DB Press', sets: '3', reps: '8–12', rest: '2–3 min' },
          { name: 'Flyes', sets: '2', reps: '12–15', rest: '1–2 min' },
        ],
      },
      {
        name: 'Biceps',
        exercises: [
          { name: 'Barbell Curl', sets: '3', reps: '8–10', rest: '2–3 min' },
          { name: 'Hammer Curl', sets: '3', reps: '8–10', rest: '2–3 min' },
          { name: 'Incline Curl', sets: '2', reps: '10', rest: '1.5–2 min' },
          { name: 'Cheat Curl', sets: '2', reps: '5–8', rest: '3 min' },
        ],
      },
      {
        name: 'AW — Outside',
        exercises: [
          { name: 'Pronation Cable', sets: '3', reps: '8–12', rest: '2 min' },
          { name: 'Rising Holds', sets: '3', reps: '15–20s', rest: '2 min' },
          { name: 'Back Pressure Holds', sets: '3', reps: '15–20s', rest: '2–3 min' },
          { name: 'Posting Holds', sets: '2', reps: '20s', rest: '2 min' },
          { name: 'Finger Containment', sets: '2', reps: '12', rest: '1–2 min' },
          { name: 'Heavy Wrist Curl', sets: '3', reps: '8–10', rest: '2 min' },
        ],
      },
      {
        name: 'Shoulders',
        exercises: [
          { name: 'Overhead Press', sets: '3', reps: '8–10', rest: '2.5–3 min' },
          { name: 'Lateral Raise', sets: '3', reps: '12–15', rest: '1 min' },
          { name: 'Face Pull', sets: '2', reps: '15', rest: '1 min' },
        ],
      },
      {
        name: 'Traps + Skill',
        exercises: [
          { name: 'Shrugs', sets: '3', reps: '12–15', rest: '1–2 min' },
          { name: 'Dead Hang', sets: '2', reps: '40s', rest: '60s' },
          { name: 'L-sit practice', sets: '1', reps: '5 min', rest: '—' },
        ],
      },
    ],
  },
  {
    day: 'Tuesday',
    short: 'TUE',
    label: 'Recovery + Technique',
    tag: 'LIGHT',
    tagColor: '#52b788',
    duration: '40–60 min',
    intensity: 'light',
    sections: [
      {
        name: 'Blood Flow',
        exercises: [
          { name: 'External Rotations', sets: '3', reps: '20', rest: '30s' },
          { name: 'Light Wrist Curl', sets: '2', reps: '20', rest: '30s' },
          { name: 'Light Pronation', sets: '2', reps: '20', rest: '30s' },
          { name: 'Light Supination', sets: '2', reps: '20', rest: '30s' },
          { name: 'Dead Hangs', sets: '3', reps: '40s', rest: '45s' },
        ],
      },
      {
        name: 'AW Technique',
        exercises: [
          { name: 'DIY Hook Motion', sets: '3', reps: '10', rest: '60s' },
          { name: 'DIY Toproll Motion', sets: '3', reps: '10', rest: '60s' },
          {
            name: 'Table Technique',
            sets: '1',
            reps: '20–30 min',
            rest: '—',
            note: 'EASY',
          },
        ],
      },
    ],
  },
  {
    day: 'Wednesday',
    short: 'WED',
    label: 'Back · Triceps · Hook',
    tag: 'STRENGTH + AW',
    tagColor: '#c8a84b',
    duration: '1h 45m – 2h 20m',
    intensity: 'heavy',
    sections: [
      {
        name: 'Back',
        exercises: [
          { name: 'Weighted Pullups', sets: '4', reps: '6–8', rest: '3 min' },
          { name: 'Lat Pulldown', sets: '3', reps: '8–10', rest: '2 min' },
          { name: 'Seated Row', sets: '3', reps: '8–10', rest: '2 min' },
          { name: 'One Arm DB Row', sets: '3', reps: '8–10', rest: '2 min' },
          { name: 'Face Pull', sets: '2', reps: '15', rest: '1 min' },
        ],
      },
      {
        name: 'Triceps',
        exercises: [
          { name: 'Pushdowns', sets: '3', reps: '12–15', rest: '1–2 min' },
          { name: 'Overhead Extension', sets: '2', reps: '12–15', rest: '1–2 min' },
        ],
      },
      {
        name: 'AW — Inside',
        exercises: [
          { name: 'Supination Strap', sets: '3', reps: '12–20', rest: '2 min' },
          {
            name: 'Side Pressure Isometric',
            sets: '3',
            reps: '15–20s',
            rest: '2–3 min',
          },
          { name: 'Hook Static Hold', sets: '2', reps: '15–20s', rest: '2 min' },
          {
            name: 'Internal Rotation Pressure',
            sets: '2',
            reps: '12',
            rest: '2 min',
          },
          {
            name: 'Elbow Angle Hold ~90°',
            sets: '3',
            reps: '20s',
            rest: '2–3 min',
          },
          { name: 'Moderate Wrist Curl', sets: '2', reps: '12', rest: '1–2 min' },
          { name: 'Reverse Curl', sets: '2', reps: '10', rest: '2 min' },
          {
            name: 'Hammer Curl',
            sets: '2',
            reps: '8–10',
            rest: '2–3 min',
            note: 'OPTIONAL',
          },
        ],
      },
    ],
  },
  {
    day: 'Thursday',
    short: 'THU',
    label: 'Legs · Core · Shoulders',
    tag: 'STRENGTH',
    tagColor: '#5b8dee',
    duration: '1h 30m – 2h',
    intensity: 'heavy',
    sections: [
      {
        name: 'Legs',
        exercises: [
          { name: 'Squat', sets: '4', reps: '6–10', rest: '3–4 min' },
          { name: 'Romanian Deadlift', sets: '3', reps: '8–10', rest: '2–3 min' },
          { name: 'Leg Press / Lunge', sets: '3', reps: '10', rest: '2 min' },
          { name: 'Nordic Curl', sets: '3', reps: '5', rest: '2–3 min' },
          { name: 'Calves', sets: '3', reps: '20', rest: '1 min' },
        ],
      },
      {
        name: 'Core',
        exercises: [
          { name: 'Hanging Leg Raise', sets: '4', reps: '12', rest: '1 min' },
          { name: 'Weighted Plank', sets: '3', reps: '45s', rest: '1 min' },
          { name: 'Dragon Flag / Ab Wheel', sets: '3', reps: '8', rest: '90s' },
        ],
      },
      {
        name: 'Shoulders + Skill',
        exercises: [
          { name: 'Rear Delt Fly', sets: '3', reps: '15', rest: '1 min' },
          { name: 'Arnold Press', sets: '3', reps: '10', rest: '2 min' },
          { name: 'Y Raise', sets: '2', reps: '15', rest: '1 min' },
          { name: 'Handstand practice', sets: '1', reps: '5–10 min', rest: '—' },
          { name: 'Scap pullups', sets: '3', reps: '10', rest: '60s' },
          { name: 'L-sits', sets: '3', reps: '10–20s', rest: '45s' },
        ],
      },
    ],
  },
  {
    day: 'Friday',
    short: 'FRI',
    label: 'Full Rest',
    tag: 'REST',
    tagColor: '#4a4846',
    duration: 'No training',
    intensity: 'rest',
    sections: [],
  },
  {
    day: 'Saturday',
    short: 'SAT',
    label: 'Table Day',
    tag: 'TABLE',
    tagColor: '#c8a84b',
    duration: '1.5 – 3+ hrs',
    intensity: 'heavy',
    sections: [
      {
        name: 'Session',
        exercises: [
          { name: 'Warmup rounds', sets: '—', reps: 'Light pace', rest: '—' },
          { name: 'Hard rounds', sets: '6–8', reps: 'Max effort', rest: '2–5 min' },
          {
            name: 'Technique rounds',
            sets: '3–5',
            reps: 'Focused',
            rest: '2 min',
          },
          {
            name: 'Losing position drill',
            sets: '3',
            reps: 'Reset + learn',
            rest: '2 min',
          },
          {
            name: 'Straps work',
            sets: '3',
            reps: 'Supination + side focus',
            rest: '2 min',
          },
        ],
      },
    ],
  },
  {
    day: 'Sunday',
    short: 'SUN',
    label: 'Active Recovery',
    tag: 'RECOVERY',
    tagColor: '#52b788',
    duration: '30–45 min',
    intensity: 'light',
    sections: [
      {
        name: 'Recovery',
        exercises: [
          { name: 'Walk', sets: '1', reps: '30–45 min', rest: '—' },
          { name: 'Shoulder mobility', sets: '2', reps: '5 min', rest: '—' },
          { name: 'Forearm release', sets: '2', reps: '5 min', rest: '—' },
          { name: 'Sleep priority', sets: '—', reps: '8+ hrs', rest: '—' },
        ],
      },
    ],
  },
]

// ─── Helpers ──────────────────────────────────────────────────────────────────

function ls<T>(k: string, d: T): T {
  try {
    const v = localStorage.getItem(k)
    return v ? (JSON.parse(v) as T) : d
  } catch {
    return d
  }
}
function ss<T>(k: string, v: T) {
  try {
    localStorage.setItem(k, JSON.stringify(v))
  } catch {}
}

function weekKey(): string {
  const d = new Date()
  const j = new Date(d.getFullYear(), 0, 1)
  const w = Math.ceil(
    ((d.getTime() - j.getTime()) / 86400000 + j.getDay() + 1) / 7,
  )
  return `${d.getFullYear()}-W${w}`
}
function todayIdx(): number {
  const d = new Date().getDay()
  return d === 0 ? 6 : d - 1
}
function totalEx(day: DayData) {
  return day.sections.reduce((s, sec) => s + sec.exercises.length, 0)
}

// ─── Muscle volume ────────────────────────────────────────────────────────────

const MUSCLE_SECTION_MAP: Record<string, string[]> = {
  'Compound Opener': ['back', 'arms'],
  'Chest': ['chest'],
  'Biceps': ['arms'],
  'AW — Outside': ['forearms'],
  'AW — Inside': ['forearms'],
  'AW Technique': ['forearms'],
  'Blood Flow': ['forearms'],
  'Shoulders': ['shoulders'],
  'Shoulders + Skill': ['shoulders'],
  'Traps + Skill': ['back', 'shoulders'],
  'Back': ['back'],
  'Triceps': ['arms'],
  'Legs': ['legs'],
  'Core': ['core'],
  'Recovery': [],
  'Session': [],
}

function calcMuscleVolume(
  completion: Record<string, Record<string, boolean>>,
  wk: string,
): Record<string, number> {
  const groups: Record<string, { done: number; total: number }> = {
    chest: { done: 0, total: 0 },
    back: { done: 0, total: 0 },
    shoulders: { done: 0, total: 0 },
    arms: { done: 0, total: 0 },
    forearms: { done: 0, total: 0 },
    core: { done: 0, total: 0 },
    legs: { done: 0, total: 0 },
  }
  SCHEDULE.forEach((day, dayIdx) => {
    const dk = `${wk}_${dayIdx}`
    day.sections.forEach((sec) => {
      const muscles = MUSCLE_SECTION_MAP[sec.name] ?? []
      if (!muscles.length) return
      sec.exercises.forEach((_, exIdx) => {
        const exKey = `${sec.name}_${exIdx}`
        const done = !!completion[dk]?.[exKey]
        muscles.forEach((m) => {
          if (groups[m]) {
            groups[m].total++
            if (done) groups[m].done++
          }
        })
      })
    })
  })
  const result: Record<string, number> = {}
  for (const [key, val] of Object.entries(groups)) {
    result[key] = val.total > 0 ? val.done / val.total : 0
  }
  return result
}

// ─── Muscle Heatmap component ────────────────────────────────────────────────

function MuscleHeatmap({
  volume,
  T,
  anim,
  grad,
}: {
  volume: Record<string, number>
  T: ThemeConfig
  anim: boolean
  grad: boolean
}) {
  const [view, setView] = useState<'front' | 'back'>('front')

  function fillColor(key: string): string {
    const v = volume[key] ?? 0
    if (v === 0) return T.surfaceAlt
    if (v < 0.25) return `${T.accent}33`
    if (v < 0.55) return `${T.accent}66`
    if (v < 0.85) return `${T.accent}99`
    return T.green + 'bb'
  }

  function strokeColor(key: string): string {
    const v = volume[key] ?? 0
    if (v === 0) return T.border
    if (v < 0.25) return `${T.accent}55`
    if (v < 0.55) return `${T.accent}88`
    if (v < 0.85) return T.accent
    return T.green
  }

  const GROUPS = [
    { key: 'chest', label: 'Chest' },
    { key: 'back', label: 'Back' },
    { key: 'shoulders', label: 'Shoulders' },
    { key: 'arms', label: 'Arms' },
    { key: 'forearms', label: 'Forearms' },
    { key: 'core', label: 'Core' },
    { key: 'legs', label: 'Legs' },
  ]

  const tr = anim ? 'fill 0.35s ease, stroke 0.35s ease' : 'none'

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <span style={{ fontSize: 9, color: T.textMuted, textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 600 }}>
          Muscle Volume — This Week
        </span>
        <div style={{ display: 'flex', gap: 5 }}>
          {(['front', 'back'] as const).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              style={{
                padding: '3px 10px',
                borderRadius: 5,
                border: `1px solid ${view === v ? T.accent + '55' : T.border}`,
                background: view === v ? `${T.accent}18` : 'transparent',
                color: view === v ? T.accent : T.textMuted,
                fontSize: 9,
                fontWeight: 700,
                cursor: 'pointer',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
              }}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
        <svg viewBox="0 0 160 300" width={120} height={225} style={{ display: 'block', flexShrink: 0 }}>
          {view === 'front' ? (
            <>
              <path d="M 66 50 L 94 50 L 92 93 L 68 93 Z" fill={fillColor('chest')} stroke={strokeColor('chest')} strokeWidth="1.2" style={{ transition: tr }} />
              <rect x="67" y="94" width="26" height="42" rx="4" fill={fillColor('core')} stroke={strokeColor('core')} strokeWidth="1.2" style={{ transition: tr }} />
            </>
          ) : (
            <>
              <path d="M 58 50 L 102 50 L 98 96 L 62 96 Z" fill={fillColor('back')} stroke={strokeColor('back')} strokeWidth="1.2" style={{ transition: tr }} />
              <rect x="64" y="97" width="32" height="39" rx="4" fill={fillColor('back')} stroke={strokeColor('back')} strokeWidth="1.2" style={{ transition: tr }} />
            </>
          )}
          <ellipse cx="48" cy="59" rx="22" ry="14" fill={fillColor('shoulders')} stroke={strokeColor('shoulders')} strokeWidth="1.2" style={{ transition: tr }} />
          <ellipse cx="112" cy="59" rx="22" ry="14" fill={fillColor('shoulders')} stroke={strokeColor('shoulders')} strokeWidth="1.2" style={{ transition: tr }} />
          <circle cx="80" cy="22" r="18" fill={T.surfaceAlt} stroke={T.border} strokeWidth="1.5" />
          <rect x="74" y="39" width="12" height="12" rx="3" fill={T.surfaceAlt} stroke={T.border} strokeWidth="1" />
          <ellipse cx="37" cy="103" rx="13" ry="31" fill={fillColor('arms')} stroke={strokeColor('arms')} strokeWidth="1.2" style={{ transition: tr }} />
          <ellipse cx="123" cy="103" rx="13" ry="31" fill={fillColor('arms')} stroke={strokeColor('arms')} strokeWidth="1.2" style={{ transition: tr }} />
          <ellipse cx="31" cy="154" rx="11" ry="26" fill={fillColor('forearms')} stroke={strokeColor('forearms')} strokeWidth="1.2" style={{ transition: tr }} />
          <ellipse cx="129" cy="154" rx="11" ry="26" fill={fillColor('forearms')} stroke={strokeColor('forearms')} strokeWidth="1.2" style={{ transition: tr }} />
          {view === 'front' ? (
            <>
              <rect x="61" y="138" width="21" height="88" rx="6" fill={fillColor('legs')} stroke={strokeColor('legs')} strokeWidth="1.2" style={{ transition: tr }} />
              <rect x="84" y="138" width="21" height="88" rx="6" fill={fillColor('legs')} stroke={strokeColor('legs')} strokeWidth="1.2" style={{ transition: tr }} />
            </>
          ) : (
            <>
              <path d="M 61 138 L 99 138 L 97 158 L 63 158 Z" fill={fillColor('legs')} stroke={strokeColor('legs')} strokeWidth="1.2" style={{ transition: tr }} />
              <rect x="61" y="159" width="21" height="67" rx="6" fill={fillColor('legs')} stroke={strokeColor('legs')} strokeWidth="1.2" style={{ transition: tr }} />
              <rect x="84" y="159" width="21" height="67" rx="6" fill={fillColor('legs')} stroke={strokeColor('legs')} strokeWidth="1.2" style={{ transition: tr }} />
            </>
          )}
        </svg>

        <div style={{ flex: 1, paddingTop: 4 }}>
          {GROUPS.map((g) => {
            const v = volume[g.key] ?? 0
            const pct = Math.round(v * 100)
            const barColor = pct >= 80 ? T.green : T.accent
            return (
              <div key={g.key} style={{ marginBottom: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                  <span style={{ fontSize: 10, color: T.textSec }}>{g.label}</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: pct > 0 ? barColor : T.textDim, fontWeight: 600 }}>
                    {pct}%
                  </span>
                </div>
                <div style={{ height: 4, background: T.border, borderRadius: 2, overflow: 'hidden' }}>
                  <div style={{
                    height: '100%',
                    width: `${pct}%`,
                    borderRadius: 2,
                    background: grad ? `linear-gradient(90deg, ${barColor}, ${barColor}88)` : barColor,
                    transition: anim ? 'width 0.5s cubic-bezier(0.4,0,0.2,1)' : 'none',
                  }} />
                </div>
              </div>
            )
          })}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>
            {[
              { label: 'None', color: T.border },
              { label: 'Low', color: `${T.accent}55` },
              { label: 'Med', color: T.accent },
              { label: 'High', color: T.green },
            ].map((l) => (
              <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <div style={{ width: 8, height: 8, borderRadius: 2, background: l.color }} />
                <span style={{ fontSize: 9, color: T.textDim, letterSpacing: '0.05em' }}>{l.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

// ─── Dashboard ────────────────────────────────────────────────────────────────

function Dashboard() {
  type Tab = 'schedule' | 'progress' | 'table' | 'profile' | 'settings'
  const [tab, setTab] = useState<Tab>('schedule')
  const [mounted, setMounted] = useState(false)

  const [profile, setProfile] = useState<Profile>(() =>
    ls('aw_profile', {
      name: 'Athlete',
      age: '20',
      height: "5'11\"",
      weight: '75',
      goalWeight: '75',
      armCirc: '',
      forearmCirc: '',
      style: 'Toproll / Outside',
      notes: '',
    }),
  )
  const [completion, setCompletion] = useState<
    Record<string, Record<string, boolean>>
  >(() => ls('aw_completion', {}))
  const [expanded, setExpanded] = useState<Set<number>>(
    () => new Set([todayIdx()]),
  )
  const [progress, setProgress] = useState<ProgressEntry[]>(() =>
    ls('aw_progress', []),
  )
  const [sessions, setSessions] = useState<TableSession[]>(() =>
    ls('aw_sessions', []),
  )
  const [weakness, setWeakness] = useState<WeaknessRatings>(() =>
    ls('aw_weakness', {
      supination: 4,
      sidePressure: 4,
      backPressure: 6,
      fingerContainment: 5,
      armIntegrity: 3,
      endurance: 5,
    }),
  )
  const [settings, setSettings] = useState<AppSettings>(() =>
    ls('aw_settings', {
      theme: 'dark' as ThemeName,
      animations: true,
      glassmorphism: false,
      gradients: true,
      customAccent: '',
      widgets: {
        todayHero: true,
        heatmap: true,
        streak: true,
        achievements: true,
        deloadNote: true,
      },
    }),
  )
  const [streak, setStreak] = useState<StreakData>(() =>
    ls('aw_streak', { current: 0, best: 0, lastDate: '' }),
  )
  const [achievements, setAchievements] = useState<AchievementData>(() =>
    ls('aw_achievements', {
      firstWorkout: false,
      streak7: false,
      streak30: false,
      newPR: false,
      sessions10: false,
    }),
  )
  const [newProg, setNewProg] = useState<ProgressEntry>({
    date: new Date().toISOString().split('T')[0],
    bodyweight: '',
    pullupReps: '',
    bench: '',
    weightedPullup: '',
    hammerCurl: '',
    cheatCurl: '',
    wristCurl: '',
  })
  const [newSess, setNewSess] = useState<TableSession>({
    date: new Date().toISOString().split('T')[0],
    hardRounds: '',
    wins: '',
    losses: '',
    mainFocus: '',
    notes: '',
  })

  const wk = weekKey()
  const todayI = todayIdx()
  const baseT = THEMES[settings.theme]
  const T = settings.customAccent ? { ...baseT, accent: settings.customAccent } : baseT
  const anim = settings.animations
  const grad = settings.gradients
  const CS = (extra?: React.CSSProperties) => {
    const base = cardSt(T, settings.glassmorphism, extra)
    if (grad) {
      return {
        ...base,
        background: `linear-gradient(160deg, ${T.surface} 0%, ${T.surfaceAlt} 100%)`,
      }
    }
    return base
  }
  const IS = () => inputSt(T)
  const LS = () => labelSt(T)

  useEffect(() => setMounted(true), [])
  useEffect(() => ss('aw_profile', profile), [profile])
  useEffect(() => ss('aw_completion', completion), [completion])
  useEffect(() => ss('aw_progress', progress), [progress])
  useEffect(() => ss('aw_sessions', sessions), [sessions])
  useEffect(() => ss('aw_weakness', weakness), [weakness])
  useEffect(() => ss('aw_settings', settings), [settings])
  useEffect(() => ss('aw_streak', streak), [streak])
  useEffect(() => ss('aw_achievements', achievements), [achievements])

  // Apply theme CSS variables
  useEffect(() => {
    const root = document.documentElement.style
    const bgFlat = T.bg.startsWith('linear') ? '#0d1117' : T.bg
    root.setProperty('--bg-base', bgFlat)
    root.setProperty('--bg-raised', bgFlat)
    root.setProperty('--text-primary', T.text)
    root.setProperty('--text-secondary', T.textSec)
    root.setProperty('--border', T.border)
    root.setProperty('--accent', T.accent)
    document.body.style.background = T.bg
    document.body.style.transition = anim ? 'background 0.5s ease' : 'none'
  }, [settings.theme, settings.customAccent, T, anim])

  // Check achievements
  useEffect(() => {
    const totalChecked = Object.values(completion).reduce(
      (sum, day) => sum + Object.values(day).filter(Boolean).length,
      0,
    )
    setAchievements((prev) => ({
      ...prev,
      firstWorkout: prev.firstWorkout || totalChecked > 0,
      streak7: prev.streak7 || streak.current >= 7,
      streak30: prev.streak30 || streak.current >= 30,
      sessions10: prev.sessions10 || sessions.length >= 10,
    }))
  }, [streak.current, sessions.length, completion])

  useEffect(() => {
    if (progress.length >= 2) {
      setAchievements((prev) => ({ ...prev, newPR: true }))
    }
  }, [progress.length])

  function updateStreak() {
    const today = new Date().toISOString().split('T')[0]
    setStreak((prev) => {
      if (prev.lastDate === today) return prev
      const yesterday = new Date(Date.now() - 86400000)
        .toISOString()
        .split('T')[0]
      const cur = prev.lastDate === yesterday ? prev.current + 1 : 1
      return { current: cur, best: Math.max(prev.best, cur), lastDate: today }
    })
  }

  function toggleEx(dayIdx: number, exKey: string) {
    const dk = `${wk}_${dayIdx}`
    const wasChecked = !!completion[dk]?.[exKey]
    setCompletion((prev) => ({
      ...prev,
      [dk]: { ...prev[dk], [exKey]: !prev[dk]?.[exKey] },
    }))
    if (!wasChecked) updateStreak()
  }

  function dayComp(dayIdx: number) {
    const dk = `${wk}_${dayIdx}`
    const checked = Object.values(completion[dk] || {}).filter(Boolean).length
    const total = totalEx(SCHEDULE[dayIdx])
    return { checked, total, pct: total > 0 ? (checked / total) * 100 : 0 }
  }

  function weeklyAdherence() {
    const active = [0, 1, 2, 3, 5, 6]
    let done = 0,
      possible = 0
    for (const i of active) {
      const c = dayComp(i)
      done += c.checked
      possible += c.total
    }
    return possible > 0 ? Math.round((done / possible) * 100) : 0
  }

  const adherence = weeklyAdherence()
  const today = SCHEDULE[todayI]
  const todayComp = dayComp(todayI)

  function buildLineData(
    field: keyof ProgressEntry,
    label: string,
    color: string,
  ) {
    const entries = [...progress].sort((a, b) => a.date.localeCompare(b.date))
    return {
      labels: entries.map((e) => e.date.slice(5)),
      datasets: [
        {
          label,
          data: entries.map((e) => {
            const v = parseFloat(e[field])
            return isNaN(v) ? null : v
          }),
          borderColor: color,
          backgroundColor: color + '20',
          fill: true,
          tension: 0.4,
          pointBackgroundColor: color,
          pointRadius: 4,
          spanGaps: true,
        },
      ],
    }
  }

  const chartOpts = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      x: {
        grid: { color: T.border },
        ticks: { color: T.textMuted, font: { size: 10 } },
      },
      y: {
        grid: { color: T.border },
        ticks: { color: T.textMuted, font: { size: 10 } },
        beginAtZero: false,
      },
    },
  }

  const radarData = {
    labels: [
      'Supination',
      'Side Pressure',
      'Back Pressure',
      'Finger Contain.',
      'Arm Integrity',
      'Endurance',
    ],
    datasets: [
      {
        label: 'Current',
        data: [
          weakness.supination,
          weakness.sidePressure,
          weakness.backPressure,
          weakness.fingerContainment,
          weakness.armIntegrity,
          weakness.endurance,
        ],
        borderColor: T.accent,
        backgroundColor: T.accent + '1e',
        pointBackgroundColor: T.accent,
        borderWidth: 2,
      },
      {
        label: 'Target',
        data: [10, 10, 10, 10, 10, 10],
        borderColor: T.border,
        backgroundColor: T.surface,
        pointBackgroundColor: T.textMuted,
        pointRadius: 2,
        borderWidth: 1,
      },
    ],
  }

  const radarOpts = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      r: {
        min: 0,
        max: 10,
        grid: { color: T.border },
        angleLines: { color: T.border },
        ticks: { display: false },
        pointLabels: {
          color: T.textMuted,
          font: { size: 11 },
        },
      },
    },
  }

  const tabs: { id: Tab; label: string }[] = [
    { id: 'schedule', label: 'Schedule' },
    { id: 'progress', label: 'Progress' },
    { id: 'table', label: 'Table' },
    { id: 'profile', label: 'Profile' },
    { id: 'settings', label: '⚙ Settings' },
  ]

  const weaknessFields: {
    key: keyof WeaknessRatings
    label: string
    color: string
  }[] = [
    { key: 'supination', label: 'Supination', color: T.red },
    { key: 'sidePressure', label: 'Side Pressure', color: T.red },
    { key: 'backPressure', label: 'Back Pressure', color: T.accent },
    { key: 'fingerContainment', label: 'Finger Containment', color: T.accent },
    { key: 'armIntegrity', label: 'Arm Integrity', color: T.red },
    { key: 'endurance', label: 'Endurance', color: T.accent },
  ]

  const progFields: {
    key: keyof ProgressEntry
    label: string
    type: string
  }[] = [
    { key: 'date', label: 'Date', type: 'date' },
    { key: 'bodyweight', label: 'Bodyweight (kg)', type: 'number' },
    { key: 'bench', label: 'Bench PR (kg)', type: 'number' },
    { key: 'pullupReps', label: 'Pullup Max (reps)', type: 'number' },
    { key: 'weightedPullup', label: 'Weighted Pullup (+kg)', type: 'number' },
    { key: 'hammerCurl', label: 'Hammer Curl (kg)', type: 'number' },
    { key: 'cheatCurl', label: 'Cheat Curl (kg)', type: 'number' },
    { key: 'wristCurl', label: 'Wrist Curl (kg)', type: 'number' },
  ]

  const sessFields: {
    key: keyof TableSession
    label: string
    type: string
  }[] = [
    { key: 'date', label: 'Date', type: 'date' },
    { key: 'hardRounds', label: 'Hard Rounds', type: 'number' },
    { key: 'wins', label: 'Wins', type: 'number' },
    { key: 'losses', label: 'Losses', type: 'number' },
    { key: 'mainFocus', label: 'Main Focus', type: 'text' },
  ]

  const profileFields: {
    key: keyof Profile
    label: string
    type: string
  }[] = [
    { key: 'name', label: 'Name', type: 'text' },
    { key: 'age', label: 'Age', type: 'number' },
    { key: 'height', label: 'Height', type: 'text' },
    { key: 'weight', label: 'Weight (kg)', type: 'number' },
    { key: 'goalWeight', label: 'Goal Weight (kg)', type: 'number' },
    { key: 'armCirc', label: 'Arm Circ. (cm)', type: 'number' },
    { key: 'forearmCirc', label: 'Forearm Circ. (cm)', type: 'number' },
    { key: 'style', label: 'AW Style', type: 'text' },
  ]

  const earnedCount = Object.values(achievements).filter(Boolean).length

  return (
    <div
      style={{
        minHeight: '100vh',
        background: T.bg,
        color: T.text,
        fontFamily: "system-ui, -apple-system, 'Helvetica Neue', sans-serif",
        transition: anim ? 'color 0.3s ease' : 'none',
      }}
    >
      {/* ─── Header ─── */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          background: grad
            ? `linear-gradient(90deg, ${T.headerBg}, ${T.headerBg})`
            : T.headerBg,
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: `1px solid ${T.border}`,
          borderBottomColor: grad ? `${T.accent}28` : T.border,
          padding: '14px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          transition: anim ? 'border-color 0.3s, background 0.3s' : 'none',
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: 17,
              letterSpacing: '-0.4px',
              color: T.accent,
            }}
          >
            Burr&apos;s Training Hub
          </div>
          <div
            style={{
              fontSize: 10,
              color: T.textMuted,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginTop: 2,
            }}
          >
            {profile.name ? profile.name : 'Dashboard'}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          {settings.widgets.streak && streak.current > 0 && (
            <div
              style={{
                padding: '5px 10px',
                borderRadius: 7,
                background: `${T.accent}18`,
                border: `1px solid ${T.accent}44`,
                color: T.accent,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 12,
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: 4,
                animation: anim && streak.current >= 7 ? 'streakGlow 2s ease-in-out infinite' : 'none',
              }}
            >
              🔥 {streak.current}
            </div>
          )}
          <div
            style={{
              padding: '5px 12px',
              borderRadius: 7,
              background:
                adherence > 70
                  ? `${T.green}1e`
                  : `${T.accent}1e`,
              border: `1px solid ${adherence > 70 ? T.green + '40' : T.accent + '40'}`,
              color: adherence > 70 ? T.green : T.accent,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            {adherence}% this week
          </div>
        </div>
      </header>

      {/* ─── Tab nav ─── */}
      <nav
        style={{
          display: 'flex',
          gap: 2,
          padding: '10px 20px',
          borderBottom: `1px solid ${T.border}`,
          overflowX: 'auto',
          scrollbarWidth: 'none',
        }}
      >
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            style={{
              padding: '7px 18px',
              borderRadius: 8,
              border:
                tab === t.id
                  ? `1px solid ${T.accent}4d`
                  : '1px solid transparent',
              cursor: 'pointer',
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              transition: anim ? 'all 0.15s' : 'none',
              whiteSpace: 'nowrap',
              background:
                tab === t.id ? `${T.accent}1e` : 'transparent',
              color: tab === t.id ? T.accent : T.textMuted,
              fontFamily:
                "system-ui, -apple-system, 'Helvetica Neue', sans-serif",
            }}
          >
            {t.label}
          </button>
        ))}
      </nav>

      {/* ─── Main content ─── */}
      <main
        style={{ maxWidth: 1120, margin: '0 auto', padding: '24px 16px 60px' }}
      >

        {/* ══════════════════════════════════════════
            SCHEDULE TAB
        ══════════════════════════════════════════ */}
        {tab === 'schedule' && (
          <div className="tab-content">
            {/* Today hero */}
            {settings.widgets.todayHero && (
              <div
                style={{
                  background: `linear-gradient(135deg, ${T.accent}0d 0%, ${T.accent}05 100%)`,
                  border: `1px solid ${T.accent}28`,
                  borderRadius: 18,
                  padding: '22px 26px',
                  marginBottom: 16,
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: -40,
                    right: -40,
                    width: 140,
                    height: 140,
                    borderRadius: '50%',
                    background: `radial-gradient(circle, ${T.accent}0a 0%, transparent 70%)`,
                    pointerEvents: 'none',
                  }}
                />
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: 16,
                    flexWrap: 'wrap',
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: 10,
                        color: T.textMuted,
                        letterSpacing: '0.14em',
                        textTransform: 'uppercase',
                        marginBottom: 8,
                      }}
                    >
                      Today — {today.day}
                    </div>
                    <div
                      style={{
                        fontFamily: "'Syne', sans-serif",
                        fontWeight: 700,
                        fontSize: 24,
                        letterSpacing: '-0.5px',
                        color: T.text,
                      }}
                    >
                      {today.label}
                    </div>
                    <div style={{ fontSize: 13, color: T.textSec, marginTop: 5 }}>
                      {today.duration}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 36,
                        fontWeight: 600,
                        color: todayComp.pct > 0 ? T.accent : T.textDim,
                        lineHeight: 1,
                        transition: anim ? 'color 0.3s' : 'none',
                      }}
                    >
                      {todayComp.checked}
                      <span style={{ fontSize: 18, color: T.textDim }}>
                        /{todayComp.total}
                      </span>
                    </div>
                    <div
                      style={{
                        fontSize: 10,
                        color: T.textMuted,
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        marginTop: 4,
                      }}
                    >
                      exercises done
                    </div>
                  </div>
                </div>
                {todayComp.total > 0 && (
                  <div
                    style={{
                      marginTop: 18,
                      height: 4,
                      background: T.border,
                      borderRadius: 3,
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        height: '100%',
                        width: `${todayComp.pct}%`,
                        background: grad
                          ? `linear-gradient(90deg, ${T.accent}, ${T.accent}99)`
                          : T.accent,
                        borderRadius: 3,
                        transition: anim ? 'width 0.6s cubic-bezier(0.4,0,0.2,1)' : 'none',
                        boxShadow: grad ? `0 0 8px ${T.accent}60` : 'none',
                      }}
                    />
                  </div>
                )}
              </div>
            )}

            {/* Weekly Heatmap */}
            {settings.widgets.heatmap && (
              <div
                style={{
                  ...CS({ padding: '16px 20px', marginBottom: 16 }),
                }}
              >
                <div
                  style={{
                    fontSize: 10,
                    color: T.textMuted,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    fontWeight: 600,
                    marginBottom: 12,
                  }}
                >
                  Weekly Consistency
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(7, 1fr)',
                    gap: 5,
                  }}
                >
                  {SCHEDULE.map((day, idx) => {
                    const comp = dayComp(idx)
                    const isToday = idx === todayI
                    let barBg = T.surfaceAlt
                    let barBorder = T.border
                    if (day.intensity === 'rest') {
                      barBg = T.surfaceAlt
                    } else if (comp.pct >= 80) {
                      barBg = `${T.green}3a`
                      barBorder = `${T.green}66`
                    } else if (comp.pct >= 40) {
                      barBg = `${T.accent}2a`
                      barBorder = `${T.accent}55`
                    } else if (comp.pct > 0) {
                      barBg = `${T.accent}14`
                      barBorder = `${T.accent}33`
                    }
                    return (
                      <div key={day.short} style={{ textAlign: 'center' }}>
                        <div
                          style={{
                            height: 36,
                            borderRadius: 7,
                            background: barBg,
                            border: `1px solid ${isToday ? T.accent : barBorder}`,
                            position: 'relative',
                            overflow: 'hidden',
                            transition: anim ? 'background 0.4s, border-color 0.3s' : 'none',
                            boxShadow: isToday ? `0 0 0 1px ${T.accent}40` : 'none',
                          }}
                          title={`${day.day}: ${comp.checked}/${comp.total}`}
                        >
                          {comp.pct > 0 && (
                            <div
                              style={{
                                position: 'absolute',
                                bottom: 0,
                                left: 0,
                                right: 0,
                                height: `${comp.pct}%`,
                                background:
                                  comp.pct >= 80
                                    ? `${T.green}55`
                                    : `${T.accent}44`,
                                transition: anim ? 'height 0.6s cubic-bezier(0.4,0,0.2,1)' : 'none',
                              }}
                            />
                          )}
                        </div>
                        <div
                          style={{
                            fontSize: 8,
                            color: isToday ? T.accent : T.textMuted,
                            marginTop: 4,
                            fontWeight: isToday ? 700 : 400,
                            letterSpacing: '0.05em',
                          }}
                        >
                          {day.short}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Achievements quick bar */}
            {settings.widgets.achievements && earnedCount > 0 && (
              <div
                style={{
                  display: 'flex',
                  gap: 8,
                  marginBottom: 16,
                  flexWrap: 'wrap',
                }}
              >
                {BADGE_DEFS.filter((b) => achievements[b.key]).map((b) => (
                  <div
                    key={b.key}
                    title={b.desc}
                    style={{
                      padding: '5px 10px',
                      borderRadius: 7,
                      background: `${T.accent}12`,
                      border: `1px solid ${T.accent}30`,
                      fontSize: 12,
                      color: T.accent,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 5,
                      fontWeight: 600,
                    }}
                  >
                    {b.icon} {b.label}
                  </div>
                ))}
              </div>
            )}

            {/* Week grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                gap: 12,
              }}
            >
              {SCHEDULE.map((day, idx) => {
                const comp = dayComp(idx)
                const isToday = idx === todayI
                const isExp = expanded.has(idx)

                return (
                  <div
                    key={day.day}
                    style={{
                      background: isToday
                        ? `${T.accent}07`
                        : T.surface,
                      border: `1px solid ${isToday ? T.accent + '2e' : T.border}`,
                      borderRadius: 14,
                      overflow: 'hidden',
                      transition: anim ? 'border-color 0.2s, transform 0.2s, box-shadow 0.2s' : 'none',
                    }}
                    className="card-hover"
                  >
                    {/* Card header */}
                    <div
                      onClick={() =>
                        setExpanded((prev) => {
                          const s = new Set(prev)
                          s.has(idx) ? s.delete(idx) : s.add(idx)
                          return s
                        })
                      }
                      style={{
                        padding: '15px 18px',
                        cursor: 'pointer',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 12,
                      }}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 7,
                            flexWrap: 'wrap',
                          }}
                        >
                          <span
                            style={{
                              fontFamily: "'JetBrains Mono', monospace",
                              fontSize: 10,
                              fontWeight: 600,
                              color: T.textDim,
                              letterSpacing: '0.12em',
                            }}
                          >
                            {day.short}
                          </span>
                          <span
                            style={{
                              fontSize: 9,
                              padding: '2px 7px',
                              borderRadius: 4,
                              background: `${day.tagColor}18`,
                              color: day.tagColor,
                              letterSpacing: '0.07em',
                              fontWeight: 700,
                            }}
                          >
                            {day.tag}
                          </span>
                          {isToday && (
                            <span
                              style={{
                                fontSize: 9,
                                padding: '2px 6px',
                                borderRadius: 4,
                                background: `${T.accent}28`,
                                color: T.accent,
                                letterSpacing: '0.07em',
                                fontWeight: 700,
                              }}
                            >
                              TODAY
                            </span>
                          )}
                        </div>
                        <div
                          style={{
                            fontFamily: "'Syne', sans-serif",
                            fontWeight: 600,
                            fontSize: 14,
                            marginTop: 5,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            color: T.text,
                          }}
                        >
                          {day.label}
                        </div>
                        <div
                          style={{
                            fontSize: 11,
                            color: T.textMuted,
                            marginTop: 2,
                          }}
                        >
                          {day.duration}
                        </div>
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'flex-end',
                          gap: 6,
                          flexShrink: 0,
                        }}
                      >
                        {comp.total > 0 && (
                          <div
                            style={{
                              fontFamily: "'JetBrains Mono', monospace",
                              fontSize: 12,
                              color: comp.pct > 0 ? T.accent : T.textDim,
                            }}
                          >
                            {comp.checked}/{comp.total}
                          </div>
                        )}
                        <div
                          style={{
                            color: T.textMuted,
                            fontSize: 10,
                            transform: isExp ? 'rotate(180deg)' : 'none',
                            transition: anim ? 'transform 0.2s' : 'none',
                          }}
                        >
                          ▼
                        </div>
                      </div>
                    </div>

                    {/* Thin progress bar */}
                    {comp.total > 0 && (
                      <div
                        style={{
                          height: 2,
                          background: T.border,
                        }}
                      >
                        <div
                          style={{
                            height: '100%',
                            width: `${comp.pct}%`,
                            background: comp.pct >= 80
                              ? (grad ? `linear-gradient(90deg, ${T.green}, ${T.green}99)` : T.green)
                              : (grad ? `linear-gradient(90deg, ${T.accent}, ${T.accent}99)` : T.accent),
                            transition: anim ? 'width 0.5s cubic-bezier(0.4,0,0.2,1)' : 'none',
                          }}
                        />
                      </div>
                    )}

                    {/* Expanded exercises */}
                    {isExp && day.sections.length > 0 && (
                      <div
                        style={{
                          padding: '14px 18px 18px',
                          borderTop: `1px solid ${T.border}`,
                        }}
                        className={anim ? 'fade-in' : ''}
                      >
                        {day.sections.map((sec) => (
                          <div key={sec.name} style={{ marginBottom: 18 }}>
                            <div
                              style={{
                                fontSize: 9,
                                color: T.textSec,
                                textTransform: 'uppercase',
                                letterSpacing: '0.14em',
                                fontWeight: 700,
                                marginBottom: 8,
                              }}
                            >
                              {sec.name}
                            </div>
                            {sec.exercises.map((ex, ei) => {
                              const exKey = `${sec.name}_${ei}`
                              const dk = `${wk}_${idx}`
                              const done = !!completion[dk]?.[exKey]
                              return (
                                <div
                                  key={exKey}
                                  onClick={() => toggleEx(idx, exKey)}
                                  style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    padding: '8px 10px',
                                    marginBottom: 3,
                                    borderRadius: 8,
                                    cursor: 'pointer',
                                    background: done
                                      ? `${T.green}0e`
                                      : T.surfaceAlt,
                                    border: `1px solid ${done ? T.green + '25' : 'transparent'}`,
                                    transition: anim ? 'all 0.15s' : 'none',
                                    gap: 8,
                                  }}
                                >
                                  <div
                                    style={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      gap: 9,
                                      minWidth: 0,
                                    }}
                                  >
                                    <div
                                      style={{
                                        width: 14,
                                        height: 14,
                                        borderRadius: 3,
                                        flexShrink: 0,
                                        border: `1.5px solid ${done ? T.green : T.border}`,
                                        background: done
                                          ? T.green
                                          : 'transparent',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        transition: anim ? 'all 0.15s' : 'none',
                                        animation: done && anim ? 'checkPop 0.2s ease' : 'none',
                                      }}
                                    >
                                      {done && (
                                        <span
                                          style={{
                                            fontSize: 8,
                                            color: '#0a0a0a',
                                            fontWeight: 900,
                                            lineHeight: 1,
                                          }}
                                        >
                                          ✓
                                        </span>
                                      )}
                                    </div>
                                    <div style={{ minWidth: 0 }}>
                                      <span
                                        style={{
                                          fontSize: 13,
                                          color: done ? T.textMuted : T.text,
                                          textDecoration: done
                                            ? 'line-through'
                                            : 'none',
                                          transition: anim ? 'all 0.15s' : 'none',
                                        }}
                                      >
                                        {ex.name}
                                      </span>
                                      {ex.note && (
                                        <span
                                          style={{
                                            fontSize: 9,
                                            marginLeft: 6,
                                            color: T.accent,
                                            fontWeight: 700,
                                            letterSpacing: '0.06em',
                                          }}
                                        >
                                          {ex.note}
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                  <div
                                    style={{
                                      display: 'flex',
                                      gap: 8,
                                      flexShrink: 0,
                                      alignItems: 'center',
                                    }}
                                  >
                                    <span
                                      style={{
                                        fontFamily:
                                          "'JetBrains Mono', monospace",
                                        fontSize: 11,
                                        color: T.textSec,
                                        whiteSpace: 'nowrap',
                                      }}
                                    >
                                      {ex.sets}×{ex.reps}
                                    </span>
                                    <span
                                      style={{
                                        fontSize: 10,
                                        color: T.textDim,
                                        whiteSpace: 'nowrap',
                                      }}
                                    >
                                      {ex.rest}
                                    </span>
                                  </div>
                                </div>
                              )
                            })}
                          </div>
                        ))}
                      </div>
                    )}

                    {isExp && day.intensity === 'rest' && (
                      <div
                        style={{
                          padding: '28px 18px',
                          borderTop: `1px solid ${T.border}`,
                          textAlign: 'center',
                        }}
                      >
                        <div
                          style={{
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: 28,
                            color: T.textDim,
                            marginBottom: 10,
                          }}
                        >
                          — —
                        </div>
                        <div style={{ fontSize: 13, color: T.textMuted }}>
                          No lifting. No armwrestling.
                        </div>
                        <div
                          style={{
                            fontSize: 11,
                            color: T.textDim,
                            marginTop: 5,
                          }}
                        >
                          Full rest before table day.
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            {/* Deload note */}
            {settings.widgets.deloadNote && (
              <div
                style={{
                  marginTop: 20,
                  padding: '13px 18px',
                  borderRadius: 10,
                  background: `${T.blue}0d`,
                  border: `1px solid ${T.blue}1e`,
                  fontSize: 12,
                  color: T.textSec,
                  lineHeight: 1.7,
                }}
              >
                <span style={{ color: T.blue, fontWeight: 600 }}>
                  Deload every 5th week:
                </span>{' '}
                Reduce weight 20–30%, volume 30–40%. Still train every session.
              </div>
            )}
          </div>
        )}

        {/* ══════════════════════════════════════════
            PROGRESS TAB
        ══════════════════════════════════════════ */}
        {tab === 'progress' && (
          <div className="tab-content">

            {/* ── Dynamic Progress Insights ── */}
            {(() => {
              const sortedProg = [...progress].sort((a, b) => a.date.localeCompare(b.date))
              const lat = sortedProg[sortedProg.length - 1]
              const prev2 = sortedProg[sortedProg.length - 2]

              const strNow = lat
                ? (parseFloat(lat.bench || '0') || 0) + (parseFloat(lat.weightedPullup || '0') || 0) * 1.5
                : 0
              const strPrev = prev2
                ? (parseFloat(prev2.bench || '0') || 0) + (parseFloat(prev2.weightedPullup || '0') || 0) * 1.5
                : 0
              const strDelta = lat && prev2 ? strNow - strPrev : 0
              const strTrend = strDelta > 0 ? 'up' : strDelta < 0 ? 'down' : 'flat'

              const bwNow = lat ? parseFloat(lat.bodyweight || '0') || 0 : 0
              const bwPrev = prev2 ? parseFloat(prev2.bodyweight || '0') || 0 : 0
              const bwDelta = lat && prev2 ? bwNow - bwPrev : 0
              const goalBw = parseFloat(profile.goalWeight || '0') || 0
              const bwToGoal = goalBw && bwNow ? Math.abs(bwNow - goalBw).toFixed(1) : null
              const bwTrend = bwDelta > 0 ? 'up' : bwDelta < 0 ? 'down' : 'flat'

              const consTrend = adherence >= 70 ? 'up' : adherence >= 35 ? 'flat' : 'down'

              const recent5 = sessions.slice(0, 5)
              const tableWR = recent5.length > 0
                ? Math.round(
                    recent5.reduce((sum, s) => {
                      const w = parseInt(s.wins || '0') || 0
                      const l = parseInt(s.losses || '0') || 0
                      return sum + (w + l > 0 ? w / (w + l) : 0.5)
                    }, 0) /
                    recent5.length *
                    100,
                  )
                : -1
              const tblTrend = tableWR >= 55 ? 'up' : tableWR >= 40 ? 'flat' : 'down'

              const cards = [
                {
                  label: 'Strength',
                  value: lat?.bench ? `${lat.bench} kg` : '—',
                  sub:
                    lat && prev2 && strDelta !== 0
                      ? `${strDelta > 0 ? '+' : ''}${Math.round(strDelta)} pts`
                      : lat
                        ? 'Baseline'
                        : 'No data',
                  trend: strTrend,
                  note:
                    strDelta > 0
                      ? 'Trending up'
                      : strDelta < 0
                        ? 'Slight dip'
                        : lat
                          ? 'Holding steady'
                          : 'Log 2 entries',
                  color: strTrend === 'up' ? T.green : strTrend === 'down' ? T.red : T.textSec,
                },
                {
                  label: 'Bodyweight',
                  value: bwNow ? `${bwNow} kg` : '—',
                  sub:
                    bwDelta !== 0 && lat && prev2
                      ? `${bwDelta > 0 ? '+' : ''}${bwDelta.toFixed(1)} kg`
                      : bwToGoal
                        ? `${bwToGoal} from goal`
                        : 'Log entries',
                  trend: bwTrend,
                  note: bwToGoal ? `${bwToGoal} kg from goal` : 'Set goal in Profile',
                  color: T.accent,
                },
                {
                  label: 'Consistency',
                  value: `${adherence}%`,
                  sub: 'This week',
                  trend: consTrend,
                  note:
                    adherence >= 80
                      ? 'Excellent week'
                      : adherence >= 60
                        ? 'Good progress'
                        : adherence >= 35
                          ? 'Keep going'
                          : 'Start strong',
                  color: adherence >= 70 ? T.green : adherence >= 35 ? T.accent : T.red,
                },
                {
                  label: 'Table W/L',
                  value: tableWR >= 0 ? `${tableWR}%` : '—',
                  sub: recent5.length > 0 ? `Last ${recent5.length} sessions` : 'No sessions yet',
                  trend: tableWR >= 0 ? tblTrend : 'flat',
                  note:
                    tableWR >= 0
                      ? tableWR >= 60
                        ? 'Strong results'
                        : tableWR >= 40
                          ? 'Competitive'
                          : 'Focus technique'
                      : 'Log table sessions',
                  color: tableWR >= 55 ? T.green : tableWR >= 40 ? T.textSec : tableWR >= 0 ? T.red : T.textSec,
                },
              ]

              return (
                <div style={{ marginBottom: 20 }}>
                  <div
                    style={{
                      fontSize: 9,
                      color: T.textMuted,
                      textTransform: 'uppercase',
                      letterSpacing: '0.12em',
                      fontWeight: 600,
                      marginBottom: 12,
                    }}
                  >
                    Progress Insights
                  </div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
                      gap: 10,
                    }}
                  >
                    {cards.map((ic) => (
                      <div key={ic.label} style={CS({ padding: '14px 16px' })} className="card-hover">
                        <div
                          style={{
                            fontSize: 9,
                            color: T.textMuted,
                            textTransform: 'uppercase',
                            letterSpacing: '0.1em',
                            marginBottom: 8,
                            fontWeight: 600,
                          }}
                        >
                          {ic.label}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 5 }}>
                          <span
                            style={{
                              fontFamily: "'JetBrains Mono', monospace",
                              fontSize: 22,
                              fontWeight: 700,
                              color: ic.color,
                              lineHeight: 1,
                            }}
                          >
                            {ic.value}
                          </span>
                          <span
                            style={{
                              fontSize: 14,
                              fontWeight: 700,
                              color:
                                ic.trend === 'up'
                                  ? T.green
                                  : ic.trend === 'down'
                                    ? T.red
                                    : T.textMuted,
                              lineHeight: 1,
                            }}
                          >
                            {ic.trend === 'up' ? '↑' : ic.trend === 'down' ? '↓' : '→'}
                          </span>
                        </div>
                        <div
                          style={{
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: 10,
                            color: T.textSec,
                            marginBottom: 4,
                          }}
                        >
                          {ic.sub}
                        </div>
                        <div style={{ fontSize: 10, color: T.textMuted, lineHeight: 1.4 }}>
                          {ic.note}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })()}

            {/* ── Muscle Heatmap ── */}
            <div style={{ ...CS({ padding: '18px 20px' }), marginBottom: 20 }}>
              <MuscleHeatmap
                volume={calcMuscleVolume(completion, wk)}
                T={T}
                anim={anim}
                grad={grad}
              />
            </div>

            {/* Latest stats row */}
            {progress.length > 0 &&
              (() => {
                const last = [...progress].sort((a, b) =>
                  b.date.localeCompare(a.date),
                )[0]
                const stats = [
                  {
                    label: 'Bodyweight',
                    val: last.bodyweight,
                    unit: 'kg',
                    color: T.accent,
                  },
                  {
                    label: 'Bench',
                    val: last.bench,
                    unit: 'kg',
                    color: T.accent,
                  },
                  {
                    label: 'Pullup Max',
                    val: last.pullupReps,
                    unit: 'reps',
                    color: T.green,
                  },
                  {
                    label: '+Pullup',
                    val: last.weightedPullup,
                    unit: 'kg',
                    color: T.green,
                  },
                  {
                    label: 'Hammer',
                    val: last.hammerCurl,
                    unit: 'kg',
                    color: T.blue,
                  },
                  {
                    label: 'Cheat Curl',
                    val: last.cheatCurl,
                    unit: 'kg',
                    color: T.blue,
                  },
                  {
                    label: 'Wrist Curl',
                    val: last.wristCurl,
                    unit: 'kg',
                    color: '#e87d5a',
                  },
                ]
                return (
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns:
                        'repeat(auto-fill, minmax(130px, 1fr))',
                      gap: 10,
                      marginBottom: 26,
                    }}
                  >
                    {stats
                      .filter((s) => s.val)
                      .map((s) => (
                        <div
                          key={s.label}
                          style={CS({ padding: '14px 16px' })}
                          className="card-hover"
                        >
                          <div
                            style={{
                              fontSize: 9,
                              color: T.textMuted,
                              textTransform: 'uppercase',
                              letterSpacing: '0.1em',
                              marginBottom: 7,
                              fontWeight: 600,
                            }}
                          >
                            {s.label}
                          </div>
                          <div
                            style={{
                              fontFamily: "'JetBrains Mono', monospace",
                              fontSize: 24,
                              fontWeight: 600,
                              color: s.color,
                              lineHeight: 1,
                            }}
                          >
                            {s.val}
                          </div>
                          <div
                            style={{
                              fontSize: 10,
                              color: T.textDim,
                              marginTop: 4,
                            }}
                          >
                            {s.unit}
                          </div>
                        </div>
                      ))}
                  </div>
                )
              })()}

            {/* Log form */}
            <div style={{ ...CS(), marginBottom: 26 }}>
              <div
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: 16,
                  marginBottom: 18,
                  color: T.text,
                }}
              >
                Log Entry
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(165px, 1fr))',
                  gap: 14,
                }}
              >
                {progFields.map((f) => (
                  <div key={f.key}>
                    <label style={LS()}>{f.label}</label>
                    <input
                      type={f.type}
                      value={newProg[f.key]}
                      onChange={(e) =>
                        setNewProg((prev) => ({
                          ...prev,
                          [f.key]: e.target.value,
                        }))
                      }
                      style={IS()}
                    />
                  </div>
                ))}
              </div>
              <div
                style={{
                  display: 'flex',
                  gap: 10,
                  marginTop: 18,
                  alignItems: 'center',
                }}
              >
                <button
                  onClick={() => {
                    if (!newProg.date) return
                    setProgress((prev) => [...prev, newProg])
                    setNewProg({
                      date: new Date().toISOString().split('T')[0],
                      bodyweight: '',
                      pullupReps: '',
                      bench: '',
                      weightedPullup: '',
                      hammerCurl: '',
                      cheatCurl: '',
                      wristCurl: '',
                    })
                  }}
                  style={{
                    padding: '10px 22px',
                    borderRadius: 8,
                    border: 'none',
                    cursor: 'pointer',
                    background: T.accent,
                    color: '#0a0a0a',
                    fontWeight: 700,
                    fontSize: 12,
                    letterSpacing: '0.07em',
                    textTransform: 'uppercase',
                    transition: anim ? 'transform 0.1s, opacity 0.15s' : 'none',
                  }}
                >
                  Save Entry
                </button>
                {progress.length > 0 && (
                  <span style={{ fontSize: 11, color: T.textMuted }}>
                    {progress.length} entr{progress.length === 1 ? 'y' : 'ies'} logged
                  </span>
                )}
              </div>
            </div>

            {/* Charts */}
            {mounted && progress.length >= 2 ? (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                  gap: 16,
                }}
              >
                {(
                  [
                    {
                      field: 'bodyweight' as keyof ProgressEntry,
                      label: 'Bodyweight',
                      color: T.accent,
                    },
                    {
                      field: 'bench' as keyof ProgressEntry,
                      label: 'Bench PR',
                      color: T.accent,
                    },
                    {
                      field: 'pullupReps' as keyof ProgressEntry,
                      label: 'Pullup Max',
                      color: T.green,
                    },
                    {
                      field: 'weightedPullup' as keyof ProgressEntry,
                      label: 'Weighted Pullup',
                      color: T.green,
                    },
                    {
                      field: 'hammerCurl' as keyof ProgressEntry,
                      label: 'Hammer Curl',
                      color: T.blue,
                    },
                    {
                      field: 'wristCurl' as keyof ProgressEntry,
                      label: 'Wrist Curl',
                      color: '#e87d5a',
                    },
                  ] as const
                ).map((c) => (
                  <div
                    key={c.field}
                    style={CS({ padding: '18px 20px' })}
                    className="card-hover"
                  >
                    <div
                      style={{
                        fontSize: 11,
                        color: T.textSec,
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        marginBottom: 14,
                        fontWeight: 600,
                      }}
                    >
                      {c.label}
                    </div>
                    <Line
                      data={buildLineData(c.field, c.label, c.color)}
                      options={chartOpts}
                    />
                  </div>
                ))}
              </div>
            ) : (
              progress.length < 2 && (
                <div
                  style={{
                    textAlign: 'center',
                    padding: '50px 20px',
                    background: T.surfaceAlt,
                    border: `1px solid ${T.border}`,
                    borderRadius: 14,
                    color: T.textDim,
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 28,
                      marginBottom: 12,
                    }}
                  >
                    —
                  </div>
                  <div style={{ fontSize: 13, color: T.textMuted, marginBottom: 6 }}>
                    Log 2+ entries to see progress charts
                  </div>
                  <div style={{ fontSize: 11 }}>
                    Charts appear automatically as you track
                  </div>
                </div>
              )
            )}
          </div>
        )}

        {/* ══════════════════════════════════════════
            TABLE TAB
        ══════════════════════════════════════════ */}
        {tab === 'table' && (
          <div className="tab-content">
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: 16,
                marginBottom: 24,
              }}
            >
              {/* Radar */}
              {mounted && (
                <div style={CS()}>
                  <div
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 700,
                      fontSize: 15,
                      marginBottom: 4,
                      color: T.text,
                    }}
                  >
                    AW Strength Profile
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: T.textMuted,
                      marginBottom: 16,
                    }}
                  >
                    Self-assessment 1–10
                  </div>
                  <Radar data={radarData} options={radarOpts} />
                </div>
              )}

              {/* Weakness sliders */}
              <div style={CS()}>
                <div
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    fontSize: 15,
                    marginBottom: 18,
                    color: T.text,
                  }}
                >
                  Rate Your Areas
                </div>
                {weaknessFields.map((w) => (
                  <div key={w.key} style={{ marginBottom: 18 }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        marginBottom: 7,
                      }}
                    >
                      <span style={{ fontSize: 12, color: T.textSec }}>
                        {w.label}
                      </span>
                      <span
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: 12,
                          color: w.color,
                          fontWeight: 600,
                        }}
                      >
                        {weakness[w.key]}/10
                      </span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={10}
                      value={weakness[w.key]}
                      onChange={(e) =>
                        setWeakness((prev) => ({
                          ...prev,
                          [w.key]: parseInt(e.target.value),
                        }))
                      }
                      style={{
                        width: '100%',
                        cursor: 'pointer',
                        accentColor: w.color,
                      }}
                    />
                    <div
                      style={{
                        height: 2,
                        background: T.border,
                        borderRadius: 2,
                        marginTop: 5,
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          height: '100%',
                          width: `${weakness[w.key] * 10}%`,
                          background: w.color + '88',
                          borderRadius: 2,
                          transition: anim ? 'width 0.2s' : 'none',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Session log form */}
            <div style={{ ...CS(), marginBottom: 20 }}>
              <div
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: 16,
                  marginBottom: 18,
                  color: T.text,
                }}
              >
                Log Table Session
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
                  gap: 14,
                }}
              >
                {sessFields.map((f) => (
                  <div key={f.key}>
                    <label style={LS()}>{f.label}</label>
                    <input
                      type={f.type}
                      value={newSess[f.key]}
                      onChange={(e) =>
                        setNewSess((prev) => ({
                          ...prev,
                          [f.key]: e.target.value,
                        }))
                      }
                      style={IS()}
                    />
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 14 }}>
                <label style={LS()}>Session Notes</label>
                <textarea
                  value={newSess.notes}
                  onChange={(e) =>
                    setNewSess((prev) => ({ ...prev, notes: e.target.value }))
                  }
                  rows={3}
                  placeholder="What worked? Positions that felt strong. Areas to drill next session..."
                  style={{
                    ...IS(),
                    resize: 'vertical',
                    lineHeight: 1.6,
                    fontFamily:
                      "system-ui, -apple-system, 'Helvetica Neue', sans-serif",
                  }}
                />
              </div>
              <button
                onClick={() => {
                  if (!newSess.date) return
                  setSessions((prev) => [newSess, ...prev])
                  setNewSess({
                    date: new Date().toISOString().split('T')[0],
                    hardRounds: '',
                    wins: '',
                    losses: '',
                    mainFocus: '',
                    notes: '',
                  })
                }}
                style={{
                  marginTop: 16,
                  padding: '10px 22px',
                  borderRadius: 8,
                  border: 'none',
                  cursor: 'pointer',
                  background: T.accent,
                  color: '#0a0a0a',
                  fontWeight: 700,
                  fontSize: 12,
                  letterSpacing: '0.07em',
                  textTransform: 'uppercase',
                  transition: anim ? 'transform 0.1s, opacity 0.15s' : 'none',
                }}
              >
                Log Session
              </button>
            </div>

            {/* Past sessions */}
            {sessions.length > 0 ? (
              <div>
                <div
                  style={{
                    fontSize: 10,
                    color: T.textMuted,
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                    marginBottom: 12,
                    fontWeight: 600,
                  }}
                >
                  Session History
                </div>
                {sessions.map((s, i) => (
                  <div
                    key={i}
                    style={CS({
                      padding: '14px 18px',
                      marginBottom: 10,
                      borderRadius: 12,
                    })}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: 8,
                        flexWrap: 'wrap',
                        gap: 8,
                      }}
                    >
                      <div
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: 13,
                          color: T.accent,
                          fontWeight: 600,
                        }}
                      >
                        {s.date}
                      </div>
                      <div
                        style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}
                      >
                        {s.hardRounds && (
                          <span style={{ fontSize: 12, color: T.textSec }}>
                            {s.hardRounds} rounds
                          </span>
                        )}
                        {s.wins && (
                          <span style={{ fontSize: 12, color: T.green }}>
                            W: {s.wins}
                          </span>
                        )}
                        {s.losses && (
                          <span style={{ fontSize: 12, color: T.red }}>
                            L: {s.losses}
                          </span>
                        )}
                      </div>
                    </div>
                    {s.mainFocus && (
                      <div
                        style={{
                          fontSize: 12,
                          color: T.textSec,
                          marginBottom: 5,
                        }}
                      >
                        Focus: {s.mainFocus}
                      </div>
                    )}
                    {s.notes && (
                      <div
                        style={{
                          fontSize: 12,
                          color: T.textMuted,
                          lineHeight: 1.6,
                        }}
                      >
                        {s.notes}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div
                style={{
                  textAlign: 'center',
                  padding: '40px 20px',
                  background: T.surfaceAlt,
                  border: `1px solid ${T.border}`,
                  borderRadius: 14,
                  color: T.textDim,
                }}
              >
                <div style={{ fontSize: 13, color: T.textMuted, marginBottom: 6 }}>
                  No sessions logged yet
                </div>
                <div style={{ fontSize: 11 }}>
                  Log your Saturday table sessions above
                </div>
              </div>
            )}
          </div>
        )}

        {/* ══════════════════════════════════════════
            PROFILE TAB
        ══════════════════════════════════════════ */}
        {tab === 'profile' && (
          <div className="tab-content">
            <div
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 800,
                fontSize: 22,
                letterSpacing: '-0.5px',
                marginBottom: 22,
                color: T.text,
              }}
            >
              Athlete Profile
            </div>
            <div style={{ ...CS(), marginBottom: 20 }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                  gap: 16,
                }}
              >
                {profileFields.map((f) => (
                  <div key={f.key}>
                    <label style={LS()}>{f.label}</label>
                    <input
                      type={f.type}
                      value={profile[f.key]}
                      onChange={(e) =>
                        setProfile((prev) => ({
                          ...prev,
                          [f.key]: e.target.value,
                        }))
                      }
                      style={IS()}
                    />
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 18 }}>
                <label style={LS()}>Notes</label>
                <textarea
                  value={profile.notes}
                  onChange={(e) =>
                    setProfile((prev) => ({ ...prev, notes: e.target.value }))
                  }
                  rows={4}
                  placeholder="Competition goals, injury history, training notes..."
                  style={{
                    ...IS(),
                    resize: 'vertical',
                    lineHeight: 1.6,
                    fontFamily:
                      "system-ui, -apple-system, 'Helvetica Neue', sans-serif",
                  }}
                />
              </div>
              <div
                style={{
                  marginTop: 14,
                  padding: '10px 14px',
                  borderRadius: 8,
                  background: `${T.green}0f`,
                  border: `1px solid ${T.green}22`,
                  fontSize: 11,
                  color: T.green,
                }}
              >
                All changes save automatically to local storage
              </div>
            </div>

            {/* Strengths / Focus */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
                gap: 16,
                marginBottom: 20,
              }}
            >
              <div
                style={{
                  background: `${T.green}07`,
                  border: `1px solid ${T.green}1e`,
                  borderRadius: 14,
                  padding: '20px 22px',
                }}
              >
                <div
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    fontSize: 14,
                    color: T.green,
                    marginBottom: 14,
                  }}
                >
                  Strengths
                </div>
                {[
                  'Hand / wrist strength',
                  'Pronation',
                  'Recovery ability',
                  'Pullup strength (17 reps)',
                ].map((s) => (
                  <div
                    key={s}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 9,
                      marginBottom: 9,
                      fontSize: 13,
                      color: T.textSec,
                    }}
                  >
                    <div
                      style={{
                        width: 5,
                        height: 5,
                        borderRadius: '50%',
                        background: T.green,
                        flexShrink: 0,
                      }}
                    />
                    {s}
                  </div>
                ))}
              </div>
              <div
                style={{
                  background: `${T.red}07`,
                  border: `1px solid ${T.red}1e`,
                  borderRadius: 14,
                  padding: '20px 22px',
                }}
              >
                <div
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    fontSize: 14,
                    color: T.red,
                    marginBottom: 14,
                  }}
                >
                  Focus Areas
                </div>
                {[
                  'Side pressure',
                  'Supination',
                  'Arm integrity (opens under load)',
                  'Late-round endurance',
                ].map((s) => (
                  <div
                    key={s}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 9,
                      marginBottom: 9,
                      fontSize: 13,
                      color: T.textSec,
                    }}
                  >
                    <div
                      style={{
                        width: 5,
                        height: 5,
                        borderRadius: '50%',
                        background: T.red,
                        flexShrink: 0,
                      }}
                    />
                    {s}
                  </div>
                ))}
              </div>
              <div
                style={{
                  background: `${T.blue}07`,
                  border: `1px solid ${T.blue}1e`,
                  borderRadius: 14,
                  padding: '20px 22px',
                }}
              >
                <div
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    fontSize: 14,
                    color: T.blue,
                    marginBottom: 14,
                  }}
                >
                  Equipment
                </div>
                {[
                  'Full gym access',
                  'Homemade wrist wrench',
                  'Pronation straps',
                  'Multispinner',
                  'Preacher curl for table practice',
                ].map((s) => (
                  <div
                    key={s}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 9,
                      marginBottom: 9,
                      fontSize: 13,
                      color: T.textSec,
                    }}
                  >
                    <div
                      style={{
                        width: 5,
                        height: 5,
                        borderRadius: '50%',
                        background: T.blue,
                        flexShrink: 0,
                      }}
                    />
                    {s}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════
            SETTINGS TAB
        ══════════════════════════════════════════ */}
        {tab === 'settings' && (
          <div className="tab-content">
            <div
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 800,
                fontSize: 22,
                letterSpacing: '-0.5px',
                marginBottom: 24,
                color: T.text,
              }}
            >
              Settings
            </div>

            {/* Theme Selection */}
            <div style={{ ...CS(), marginBottom: 20 }}>
              <div
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: 15,
                  marginBottom: 6,
                  color: T.text,
                }}
              >
                Theme
              </div>
              <div
                style={{ fontSize: 11, color: T.textMuted, marginBottom: 18 }}
              >
                Saved automatically
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))',
                  gap: 10,
                }}
              >
                {(Object.entries(THEMES) as [ThemeName, ThemeConfig][]).map(
                  ([name, tc]) => {
                    const active = settings.theme === name
                    const previewBg = tc.bg.startsWith('linear')
                      ? '#0d1423'
                      : tc.bg
                    return (
                      <button
                        key={name}
                        onClick={() =>
                          setSettings((prev) => ({ ...prev, theme: name }))
                        }
                        style={{
                          padding: '14px 12px',
                          borderRadius: 12,
                          border: `1.5px solid ${active ? T.accent : T.border}`,
                          cursor: 'pointer',
                          background: active
                            ? `${T.accent}18`
                            : T.surfaceAlt,
                          color: active ? T.accent : T.textSec,
                          fontWeight: 600,
                          fontSize: 11,
                          textAlign: 'center',
                          transition: anim ? 'all 0.15s' : 'none',
                          letterSpacing: '0.02em',
                        }}
                      >
                        <div
                          style={{
                            width: 32,
                            height: 32,
                            borderRadius: 8,
                            background: previewBg,
                            border: `1px solid ${tc.border}`,
                            margin: '0 auto 8px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <div
                            style={{
                              width: 12,
                              height: 12,
                              borderRadius: 3,
                              background: tc.accent,
                              boxShadow: `0 0 6px ${tc.accent}66`,
                            }}
                          />
                        </div>
                        {THEME_LABELS[name]}
                      </button>
                    )
                  },
                )}
              </div>
            </div>

            {/* Visual Preferences */}
            <div style={{ ...CS(), marginBottom: 20 }}>
              <div
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: 15,
                  marginBottom: 18,
                  color: T.text,
                }}
              >
                Visual Preferences
              </div>
              {[
                {
                  key: 'animations' as keyof AppSettings,
                  label: 'Animations',
                  desc: 'Smooth transitions and motion effects',
                },
                {
                  key: 'glassmorphism' as keyof AppSettings,
                  label: 'Glassmorphism',
                  desc: 'Blurred, translucent card surfaces',
                },
                {
                  key: 'gradients' as keyof AppSettings,
                  label: 'Gradient Accents',
                  desc: 'Subtle gradient fills on progress bars and buttons',
                },
              ].map((opt) => {
                const val = settings[opt.key] as boolean
                return (
                  <div
                    key={opt.key}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '12px 0',
                      borderBottom: `1px solid ${T.border}`,
                    }}
                  >
                    <div>
                      <div
                        style={{ fontSize: 13, color: T.text, fontWeight: 600 }}
                      >
                        {opt.label}
                      </div>
                      <div style={{ fontSize: 11, color: T.textMuted, marginTop: 2 }}>
                        {opt.desc}
                      </div>
                    </div>
                    <button
                      onClick={() =>
                        setSettings((prev) => ({
                          ...prev,
                          [opt.key]: !prev[opt.key as keyof AppSettings],
                        }))
                      }
                      style={{
                        width: 44,
                        height: 24,
                        borderRadius: 12,
                        border: 'none',
                        cursor: 'pointer',
                        background: val
                          ? T.accent
                          : T.border,
                        position: 'relative',
                        transition: anim ? 'background 0.2s' : 'none',
                        flexShrink: 0,
                      }}
                    >
                      <div
                        style={{
                          width: 18,
                          height: 18,
                          borderRadius: 9,
                          background: val ? '#0a0a0a' : T.textMuted,
                          position: 'absolute',
                          top: 3,
                          left: val ? 23 : 3,
                          transition: anim ? 'left 0.2s' : 'none',
                        }}
                      />
                    </button>
                  </div>
                )
              })}

              {/* Custom Accent Color */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '12px 0',
                }}
              >
                <div>
                  <div style={{ fontSize: 13, color: T.text, fontWeight: 600 }}>
                    Custom Accent Color
                  </div>
                  <div style={{ fontSize: 11, color: T.textMuted, marginTop: 2 }}>
                    Override the theme accent — leave blank to use theme default
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                  <input
                    type="color"
                    value={settings.customAccent || T.accent}
                    onChange={(e) =>
                      setSettings((prev) => ({ ...prev, customAccent: e.target.value }))
                    }
                    style={{
                      width: 36,
                      height: 28,
                      borderRadius: 7,
                      border: `1px solid ${T.border}`,
                      background: 'transparent',
                      cursor: 'pointer',
                      padding: 2,
                    }}
                  />
                  {settings.customAccent && (
                    <button
                      onClick={() =>
                        setSettings((prev) => ({ ...prev, customAccent: '' }))
                      }
                      style={{
                        padding: '4px 10px',
                        borderRadius: 6,
                        border: `1px solid ${T.border}`,
                        background: T.surfaceAlt,
                        color: T.textSec,
                        fontSize: 11,
                        cursor: 'pointer',
                      }}
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Widget Visibility */}
            <div style={{ ...CS(), marginBottom: 20 }}>
              <div
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: 15,
                  marginBottom: 18,
                  color: T.text,
                }}
              >
                Dashboard Widgets
              </div>
              <div
                style={{ fontSize: 11, color: T.textMuted, marginBottom: 16 }}
              >
                Show or hide sections on the Schedule tab
              </div>
              {(
                [
                  { key: 'todayHero', label: "Today's Summary" },
                  { key: 'heatmap', label: 'Weekly Consistency Heatmap' },
                  { key: 'streak', label: 'Streak Badge in Header' },
                  { key: 'achievements', label: 'Achievement Badges' },
                  { key: 'deloadNote', label: 'Deload Note' },
                ] as { key: keyof AppSettings['widgets']; label: string }[]
              ).map((w) => {
                const val = settings.widgets[w.key]
                return (
                  <div
                    key={w.key}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '10px 0',
                      borderBottom: `1px solid ${T.border}`,
                    }}
                  >
                    <span style={{ fontSize: 13, color: T.text }}>{w.label}</span>
                    <button
                      onClick={() =>
                        setSettings((prev) => ({
                          ...prev,
                          widgets: { ...prev.widgets, [w.key]: !prev.widgets[w.key] },
                        }))
                      }
                      style={{
                        width: 44,
                        height: 24,
                        borderRadius: 12,
                        border: 'none',
                        cursor: 'pointer',
                        background: val ? T.accent : T.border,
                        position: 'relative',
                        transition: anim ? 'background 0.2s' : 'none',
                        flexShrink: 0,
                      }}
                    >
                      <div
                        style={{
                          width: 18,
                          height: 18,
                          borderRadius: 9,
                          background: val ? '#0a0a0a' : T.textMuted,
                          position: 'absolute',
                          top: 3,
                          left: val ? 23 : 3,
                          transition: anim ? 'left 0.2s' : 'none',
                        }}
                      />
                    </button>
                  </div>
                )
              })}
            </div>

            {/* Streak Summary */}
            <div style={{ ...CS(), marginBottom: 20 }}>
              <div
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: 15,
                  marginBottom: 18,
                  color: T.text,
                }}
              >
                Training Streak
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 12,
                }}
              >
                {[
                  { label: 'Current Streak', value: streak.current, suffix: 'days', color: T.accent },
                  { label: 'Best Streak', value: streak.best, suffix: 'days', color: T.green },
                ].map((s) => (
                  <div
                    key={s.label}
                    style={{
                      background: `${s.color}0f`,
                      border: `1px solid ${s.color}22`,
                      borderRadius: 12,
                      padding: '16px 18px',
                      textAlign: 'center',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 32,
                        fontWeight: 700,
                        color: s.color,
                        lineHeight: 1,
                      }}
                    >
                      {s.value}
                    </div>
                    <div style={{ fontSize: 10, color: T.textMuted, marginTop: 6, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                      {s.suffix}
                    </div>
                    <div style={{ fontSize: 11, color: T.textSec, marginTop: 4 }}>
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ fontSize: 11, color: T.textMuted, marginTop: 14, lineHeight: 1.6 }}>
                Streak updates when you check off any exercise. Resets if you miss a day.
              </div>
            </div>

            {/* Achievement Badges */}
            <div style={CS()}>
              <div
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: 15,
                  marginBottom: 6,
                  color: T.text,
                }}
              >
                Achievements
              </div>
              <div
                style={{ fontSize: 11, color: T.textMuted, marginBottom: 18 }}
              >
                {earnedCount}/{BADGE_DEFS.length} earned
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
                  gap: 10,
                }}
              >
                {BADGE_DEFS.map((badge) => {
                  const earned = achievements[badge.key]
                  return (
                    <div
                      key={badge.key}
                      style={{
                        padding: '16px 14px',
                        borderRadius: 12,
                        background: earned
                          ? `${T.accent}0f`
                          : T.surfaceAlt,
                        border: `1px solid ${earned ? T.accent + '33' : T.border}`,
                        textAlign: 'center',
                        opacity: earned ? 1 : 0.45,
                        transition: anim ? 'opacity 0.4s, background 0.3s, border-color 0.3s' : 'none',
                      }}
                    >
                      <div style={{ fontSize: 26, marginBottom: 8 }}>
                        {badge.icon}
                      </div>
                      <div
                        style={{
                          fontSize: 12,
                          fontWeight: 700,
                          color: earned ? T.accent : T.textSec,
                          marginBottom: 4,
                        }}
                      >
                        {badge.label}
                      </div>
                      <div
                        style={{ fontSize: 10, color: T.textMuted, lineHeight: 1.4 }}
                      >
                        {badge.desc}
                      </div>
                      {earned && (
                        <div
                          style={{
                            marginTop: 8,
                            fontSize: 9,
                            color: T.accent,
                            letterSpacing: '0.12em',
                            textTransform: 'uppercase',
                            fontWeight: 700,
                          }}
                        >
                          EARNED
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
