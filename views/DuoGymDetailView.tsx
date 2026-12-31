import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, Download } from 'lucide-react';
import { ScreenshotGallery, ScreenshotItem } from '../components/ScreenshotGallery';

// DuoGym's two lines: blue is you, aqua is your partner.
const BLUE = '#6F97FF';
const AQUA = '#6FE3F7';
const MUTED = 'rgba(255,255,255,0.6)';
const CARD = { backgroundColor: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' };

const APP_STORE_URL = 'https://apps.apple.com/us/app/duogym-couples-gym-workout/id6840480141';

const SCREENSHOTS: ScreenshotItem[] = [
  { src: '/duogym-gym.webp', alt: 'Live workout: your last set, your partner lifting now, and a rest timer', label: 'Live workout' },
  { src: '/duogym-home.webp', alt: 'DuoGym home with today’s session and your partner’s progress', label: 'Today' },
  { src: '/duogym-week.webp', alt: 'Both weekly plans side by side as two lines', label: 'Week' },
  { src: '/duogym-example.webp', alt: 'Barbell squat in 3D with the working muscles highlighted', label: '3D exercise' },
  { src: '/duogym-gym-dark.webp', alt: 'Live workout in the dark theme', label: 'Dark theme' },
  { src: '/duogym-medals.webp', alt: 'Trophy room with a metal crown and upcoming badges', label: 'Badges' },
  { src: '/duogym-food.webp', alt: 'Weekly menu with portions for each person', label: 'Food' },
  { src: '/duogym-progress.webp', alt: 'Progress and personal records', label: 'Progress' },
];

const ENGINEERING = [
  {
    title: 'Two people, one live workout',
    body: 'Supabase Realtime keeps both iPhones in step and WatchConnectivity brings in the Apple Watch. The Live Activity updates through raw APNs pushes signed in a Deno Edge Function, so the turn changes on the lock screen with the app closed.',
  },
  {
    title: 'Badges with no table',
    body: 'None of the 73 achievements is stored. Each one is a goal on a metric of the training history, and its date is the day the running total got there, so correcting an old workout corrects the badge. The pieces are lit as metal, enamel and stone by another Metal shader.',
  },
  {
    title: 'One subscription, two people',
    body: 'If either person has Pro, both do. The server decides: the RevenueCat webhook never trusts what it is told about a purchase, it asks RevenueCat and stores the answer.',
  },
  {
    title: 'A coach on the Claude API',
    body: 'An Edge Function builds each person’s plan from their goal, experience, schedule, injuries and gym equipment, and answers in the language of the app. Weights and reps then move with what they really lift.',
  },
];

const FEATURES = [
  'Turn-by-turn sets with rest timers and both heart rates on screen.',
  'Log a set from the Live Activity or the Dynamic Island without opening the app.',
  'An Apple Watch app with Digital Crown input, haptic rest, heart rate zones and complications. Workouts from Apple’s Workout app count too.',
  '26 widget types for the home and lock screens.',
  'A weekly menu with portions for each person and a single grocery list.',
  '16 color themes with a matching app icon.',
];

const FACTS: [string, string][] = [
  ['Status', 'App Store · v1.3'],
  ['Platforms', 'iPhone and Apple Watch (iOS 26.1+)'],
  ['Price', 'Free, with a Pro subscription for two'],
  ['Languages', 'EN · ES · DE · JA · KO · PT-BR'],
  ['Backend', 'Supabase, 2 Edge Functions'],
  ['Releases', '1.0 on Dec 8, 2026, 1.3 on Dec 31'],
];

const TECH_STACK = [
  'Swift · SwiftUI',
  'Metal',
  'ActivityKit · WidgetKit',
  'watchOS · HealthKit',
  'App Intents · Speech',
  'Supabase (Postgres · RLS · Realtime)',
  'Edge Functions (Deno)',
  'Claude API · RevenueCat',
];

const spring = { type: 'spring' as const, stiffness: 100, damping: 20 };

const Kicker: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="font-mono text-[10px] uppercase tracking-[0.2em] mb-2" style={{ color: AQUA }}>
    {children}
  </p>
);

export const DuoGymDetailView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 pb-36 pt-8 md:pt-12">
      <motion.button
        type="button"
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={spring}
        onClick={onBack}
        className="flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-200 transition-colors mb-8"
      >
        <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
        Back to portfolio
      </motion.button>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={spring}
        className="rounded-[2rem] px-5 py-8 sm:px-8 md:px-12 md:py-12 shadow-2xl shadow-black/60 text-white"
        style={{ backgroundColor: '#07080B', border: '1px solid rgba(255,255,255,0.07)' }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-8 items-center mb-10 md:mb-12">
          <img
            src="/duogym-icon.webp"
            alt="DuoGym app icon"
            className="w-24 h-24 md:w-28 md:h-28 rounded-[1.6rem] shadow-lg shadow-black/40"
          />
          <div>
            <Kicker>iPhone and Apple Watch · on the App Store</Kicker>
            <h1 className="text-4xl md:text-5xl font-semibold tracking-[-0.04em]">DuoGym</h1>
            <p className="mt-3 max-w-[58ch] leading-relaxed text-sm md:text-base" style={{ color: MUTED }}>
              A gym tracker built for two: a couple, friends or siblings. Each person gets their own plan, logs every
              set from iPhone, Apple Watch or the Dynamic Island, and follows the other&apos;s workout live.
            </p>
          </div>
        </div>

        <section className="mb-12">
          <ScreenshotGallery items={SCREENSHOTS} variant="phone" />
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          <div className="lg:col-span-2 space-y-10 min-w-0">
            <section>
              <Kicker>Overview</Kicker>
              <h2 className="text-xl font-semibold mb-4">Your set, then theirs</h2>
              <div className="space-y-4 text-sm leading-relaxed" style={{ color: MUTED }}>
                <p>
                  Most gym apps assume you train alone. Two people sharing a rack take turns, rest at different times
                  and follow different plans. DuoGym draws that as two lines, <span style={{ color: BLUE }}>you</span>{' '}
                  and <span style={{ color: AQUA }}>your partner</span>, that meet when it is time to swap.
                </p>
                <p>
                  I built it solo: product, design, the iPhone and Watch apps, the backend, the store page and the
                  launch. Version 1.0 shipped on December 8, 2026, and three feature releases followed the same month.
                </p>
              </div>
            </section>

            <section>
              <Kicker>Engineering</Kicker>
              <h2 className="text-xl font-semibold mb-4">One clip, sixteen themes</h2>
              <p className="text-sm leading-relaxed mb-5" style={{ color: MUTED }}>
                The app shows 132 exercises in 3D and lets people change its colors. Rendering every clip in every
                theme was out of the question, so the clips do not hold a finished picture. Light carries the shape,
                and the color channels mark which muscles work, which ones help and where the shadow falls. A Metal
                shader paints each frame on the device. The clips come from my own three.js and ffmpeg pipeline.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <figure className="m-0">
                  <img
                    src="/duogym-clip-raw.webp"
                    alt="Raw frame of the squat clip: purple main muscles, pink helping muscles and a green shadow"
                    className="w-full rounded-2xl border border-white/10"
                    loading="lazy"
                  />
                  <figcaption className="mt-2 text-xs" style={{ color: MUTED }}>
                    What the video stores
                  </figcaption>
                </figure>
                <figure className="m-0">
                  <img
                    src="/duogym-clip-painted.webp"
                    alt="The same squat in the app: blue main muscles, aqua helping muscles and a soft gray shadow"
                    className="w-full rounded-2xl border border-white/10"
                    loading="lazy"
                  />
                  <figcaption className="mt-2 text-xs" style={{ color: MUTED }}>
                    What the shader paints in the default theme
                  </figcaption>
                </figure>
              </div>
            </section>

            <section className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
              {ENGINEERING.map((item) => (
                <div key={item.title} className="border-t border-white/10 pt-4">
                  <h3 className="text-base font-semibold">{item.title}</h3>
                  <p className="text-sm leading-relaxed mt-1.5" style={{ color: MUTED }}>
                    {item.body}
                  </p>
                </div>
              ))}
            </section>

            <section>
              <Kicker>Product</Kicker>
              <h2 className="text-xl font-semibold mb-4">Also inside</h2>
              <ul className="space-y-2">
                {FEATURES.map((line) => (
                  <li key={line} className="flex gap-3 text-sm leading-relaxed" style={{ color: MUTED }}>
                    <span className="w-1 h-3.5 rounded-full mt-1 shrink-0 rotate-[16deg]" style={{ backgroundColor: AQUA }} aria-hidden />
                    {line}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-8 self-start">
            <div className="rounded-2xl p-5" style={CARD}>
              <dl className="space-y-5 text-sm">
                {FACTS.map(([label, value]) => (
                  <div key={label}>
                    <dt className="font-mono text-[10px] uppercase tracking-wider mb-1" style={{ color: MUTED }}>
                      {label}
                    </dt>
                    <dd className="font-medium text-zinc-50">{value}</dd>
                  </div>
                ))}
              </dl>
              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noreferrer"
                className="w-full mt-8 inline-flex items-center justify-center gap-2 rounded-full py-3 px-4 text-sm font-semibold text-black bg-white transition-opacity hover:opacity-90"
              >
                <Download className="w-4 h-4" strokeWidth={1.5} />
                Download on the App Store
              </a>
              <a
                href="https://duogym.app"
                target="_blank"
                rel="noreferrer"
                className="w-full mt-3 inline-flex items-center justify-center gap-2 rounded-full py-3 px-4 text-sm font-medium transition-opacity hover:opacity-90"
                style={{ color: AQUA, border: '1px solid rgba(111,227,247,0.3)' }}
              >
                duogym.app
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
              </a>
            </div>
            <div className="rounded-2xl p-5" style={CARD}>
              <Kicker>Stack</Kicker>
              <ul className="space-y-2 mt-3">
                {TECH_STACK.map((item) => (
                  <li key={item} className="text-center rounded-full px-3 py-1.5 text-xs font-medium text-zinc-100" style={CARD}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </motion.div>
    </div>
  );
};
