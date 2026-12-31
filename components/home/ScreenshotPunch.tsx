import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Reveal, skipReveals } from './Section';

const WEBSITE = 'https://screenshotpunch.com';
const PLUGIN_REPO = 'https://github.com/alandavid11/screenshotpunch';

const PILLARS = [
  {
    title: 'AI that checks its own work',
    body: 'Claude plans the campaign, then reads every generated image against the real screen before it is delivered. Cloudflare Workflows runs the long jobs with retries.',
  },
  {
    title: 'Built for coding agents',
    body: 'A remote MCP server with 12 tools and OAuth, listed in the official MCP Registry, plus a command line tool and an open source Claude Code plugin.',
  },
  {
    title: 'Payments in production',
    body: 'Stripe subscriptions and one-time purchases on a credit ledger of its own, with webhooks and a customer portal.',
  },
];

const POSTERS = [
  { src: '/screenshotpunch-01.webp', alt: 'Finished App Store screenshot with the headline Make habits stick' },
  { src: '/screenshotpunch-02.webp', alt: 'Finished App Store screenshot with the headline Keep your streak alive' },
  { src: '/screenshotpunch-03.webp', alt: 'Finished App Store screenshot with the headline Better with friends' },
];

// The capture takes the punch and the finished posters are dealt out from behind it.
const capture = { still: { scale: 1 }, punch: { scale: [1, 0.9, 1.03, 1], transition: { duration: 0.5, delay: 0.35 } } };
const poster = {
  still: (i: number) => ({ x: `${(i + 1) * -106}%`, scale: 0.7, rotate: -7, opacity: 0 }),
  punch: (i: number) => ({
    x: '0%',
    scale: 1,
    rotate: 0,
    opacity: 1,
    transition: { type: 'spring' as const, stiffness: 170, damping: 19, delay: 0.55 + i * 0.13, opacity: { duration: 0.12, delay: 0.55 + i * 0.13 } },
  }),
};

export const ScreenshotPunch: React.FC = () => {
  const still = useReducedMotion() || skipReveals.current;
  return (
  <article id="project-screenshotpunch" className="punch scroll-mt-24 p-5 sm:p-8 md:p-12">
    <Reveal className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-10 lg:gap-14 items-center">
      <div className="min-w-0">
        <div className="flex items-center gap-3 mb-6">
          <img src="/screenshotpunch-icon.webp" alt="" className="w-11 h-11 rounded-[0.8rem] ring-1 ring-white/10" />
          <p className="eyebrow punch-accent">Web app · AI · Live</p>
        </div>
        <h3 className="text-4xl sm:text-5xl font-semibold tracking-[-0.045em] leading-[0.95] text-zinc-50">
          ScreenshotPunch
        </h3>
        <p className="mt-5 text-lg md:text-xl text-zinc-300 leading-relaxed max-w-[42ch]">
          Plain app captures in, finished App Store screenshots out.
        </p>
        <p className="mt-3 text-sm md:text-base text-zinc-400 leading-relaxed max-w-[52ch]">
          Upload 3 to 10 captures or paste an App Store link, pick one of ten styles, and AI designs the whole set at
          the exact App Store sizes, in up to 50 languages.
        </p>
        <p className="mt-4 font-mono text-[11px] text-zinc-500">
          TypeScript · React · Cloudflare Workers · D1 · Claude API · MCP · Stripe
        </p>
        <div className="mt-7 flex flex-wrap gap-2">
          <a className="btn-punch" href={WEBSITE} target="_blank" rel="noreferrer">
            screenshotpunch.com <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
          </a>
          <a className="btn-ghost text-sm py-2.5 px-5" href={PLUGIN_REPO} target="_blank" rel="noreferrer">
            Claude Code plugin <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <figure className="m-0 min-w-0">
        <motion.div
          className="grid grid-cols-4 gap-2 sm:gap-3 items-end"
          initial={still ? false : 'still'}
          whileInView="punch"
          viewport={{ once: true, amount: 0.6 }}
        >
          <motion.img
            variants={still ? undefined : capture}
            src="/screenshotpunch-capture.webp"
            alt="Plain capture of a habit tracker, before"
            className="punch-shot punch-shot-before relative z-10"
            loading="lazy"
            decoding="async"
          />
          {POSTERS.map((shot, i) => (
            <motion.img
              key={shot.src}
              custom={i}
              variants={still ? undefined : poster}
              src={shot.src}
              alt={shot.alt}
              className="punch-shot"
              loading="lazy"
              decoding="async"
            />
          ))}
        </motion.div>
        <figcaption className="mt-3 grid grid-cols-4 gap-2 sm:gap-3 text-xs text-zinc-500">
          <span className="text-center">Capture in</span>
          <span className="col-span-3">Finished set out. Streaky is a demo app, made for this example.</span>
        </figcaption>
      </figure>
    </Reveal>

    <Reveal delay={0.05} className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-6">
      {PILLARS.map((pillar) => (
        <div key={pillar.title} className="border-t border-white/10 pt-4">
          <h4 className="text-base font-semibold text-zinc-50">{pillar.title}</h4>
          <p className="text-sm text-zinc-400 leading-relaxed mt-1.5">{pillar.body}</p>
        </div>
      ))}
    </Reveal>
  </article>
  );
};
