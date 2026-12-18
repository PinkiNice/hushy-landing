import {
  ArrowDownIcon,
  AudioLinesIcon,
  BotIcon,
  FeatherIcon,
  HourglassIcon,
  LockKeyholeIcon,
  MicIcon,
  PlayIcon,
  SendIcon,
  SparklesIcon,
  StarIcon,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

import BlurText from "@/components/reactbits/BlurText"
import FadeContent from "@/components/reactbits/FadeContent"
import LightRays from "@/components/reactbits/LightRays"
import Noise from "@/components/reactbits/Noise"
import Particles from "@/components/reactbits/Particles"
import ShinyText from "@/components/reactbits/ShinyText"
import SpotlightCard from "@/components/reactbits/SpotlightCard"
import StarBorder from "@/components/reactbits/StarBorder"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

const BOT_URL = "https://t.me/hushhy_bot"
const BLUSH = "#f6c9d4"

const WAVE = [
  6, 10, 16, 24, 14, 30, 22, 36, 18, 28, 40, 26, 14, 34, 24, 18, 30, 12, 22,
  32, 20, 10, 26, 16, 8, 18, 12, 6,
]

const REASONS: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: FeatherIcon,
    title: "Breath, not synthesis",
    text: "A pause before the important word. A smile you can hear. Things a model imitates, a person simply does.",
  },
  {
    icon: HourglassIcon,
    title: "Under five minutes",
    text: "Voices from our pool are online and waiting. Your text is picked up the moment it arrives.",
  },
  {
    icon: AudioLinesIcon,
    title: "One voice, every line",
    text: "Long text read by several people still sounds like one voice: each take is gently carried into the timbre you chose.",
  },
  {
    icon: LockKeyholeIcon,
    title: "Quiet by design",
    text: "You and the reader never meet. Everything passes through hushy, and every voice is hand-picked and verified.",
  },
]

const STEPS = [
  {
    title: "Top up with Stars",
    text: "Open the bot and add Telegram Stars to your balance. No cards, no sign-up forms.",
  },
  {
    title: "Send your words",
    text: "Paste the text, pick a voice, add a hint of mood — tender, playful, solemn.",
  },
  {
    title: "Hear it back",
    text: "A real person records it. The voice note lands in your chat within minutes.",
  },
]

const MOMENTS = [
  "a love note",
  "a bedtime story",
  "a birthday wish",
  "an apology",
  "a toast",
  "a character's line",
  "an honest ad read",
  "a voice for your AI agent",
]

function BotButton({ label }: { label: string }) {
  return (
    <StarBorder
      as="a"
      href={BOT_URL}
      target="_blank"
      rel="noopener"
      color={BLUSH}
      radius={999}
      stars={2}
      sparkle
      hover="brighten"
      className="font-medium"
    >
      <span className="flex items-center gap-2 px-3 py-1">
        <SendIcon className="size-4" />
        {label}
      </span>
    </StarBorder>
  )
}

function VoiceNote() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3 rounded-3xl border border-border bg-card/70 p-4 text-left shadow-[0_0_80px_-20px] shadow-primary/40 backdrop-blur-md">
      <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-secondary px-4 py-2.5 text-sm text-secondary-foreground">
        “Read it softly, like you're telling a secret: I kept every letter you
        sent me.”
      </div>
      <div className="flex max-w-[90%] items-center gap-3 rounded-2xl rounded-bl-md bg-primary/15 px-3 py-2.5">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <PlayIcon className="size-4 translate-x-px fill-current" />
        </span>
        <div className="flex h-10 items-center gap-[3px]" aria-hidden>
          {WAVE.map((h, i) => (
            <span
              key={i}
              className="w-[3px] origin-center rounded-full bg-primary/80 motion-safe:animate-wave"
              style={{ height: h, animationDelay: `${(i % 9) * 0.12}s` }}
            />
          ))}
        </div>
        <span className="text-xs text-muted-foreground tabular-nums">0:09</span>
      </div>
      <p className="text-xs text-muted-foreground">
        Recorded by a real voice · delivered 3 min 12 s later
      </p>
    </div>
  )
}

function SectionTitle({
  eyebrow,
  title,
  id,
}: {
  eyebrow: string
  title: string
  id?: string
}) {
  return (
    <div className="flex flex-col items-center gap-3 text-center" id={id}>
      <span className="text-xs tracking-[0.3em] text-muted-foreground uppercase">
        {eyebrow}
      </span>
      <h2 className="font-heading text-4xl leading-tight font-light text-balance md:text-5xl">
        {title}
      </h2>
    </div>
  )
}

export function App() {
  return (
    <div className="relative min-h-svh overflow-x-clip">
      <Noise opacity={0.045} fixed blendMode="soft-light" fps={12} />

      <header className="fixed inset-x-0 top-0 z-20 border-b border-border/50 bg-background/40 backdrop-blur-md">
        <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5">
          <a href="#top" className="font-heading text-2xl italic">
            hushy
          </a>
          <div className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
            <a href="#why" className="transition-colors hover:text-foreground">
              Why human
            </a>
            <a href="#how" className="transition-colors hover:text-foreground">
              How it works
            </a>
            <a
              href="#pricing"
              className="transition-colors hover:text-foreground"
            >
              Pricing
            </a>
            <a
              href="#voices"
              className="transition-colors hover:text-foreground"
            >
              Become a voice
            </a>
          </div>
          <Button asChild size="sm" variant="outline">
            <a href={BOT_URL} target="_blank" rel="noopener">
              <SendIcon data-icon="inline-start" />
              Open bot
            </a>
          </Button>
        </nav>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative flex min-h-svh items-center justify-center px-5 pt-24 pb-16">
          <div className="pointer-events-none absolute inset-0">
            <LightRays
              raysColor={BLUSH}
              raysSpeed={0.5}
              lightSpread={0.9}
              rayLength={2.2}
              glow={0.8}
              haze={0.45}
              intensity={0.85}
              pulsating
              cursorShadow={false}
              clickPulse={false}
              followMouse
              mouseInfluence={0.06}
            />
          </div>
          <div className="pointer-events-none absolute inset-0 opacity-70">
            <Particles
              particleCount={140}
              particleSpread={12}
              speed={0.05}
              particleColors={["#ffd6e0", "#e6c9ff", "#fff1e6"]}
              particleBaseSize={70}
              shape="sparkle"
              twinkle={0.7}
              alphaParticles
              moveParticlesOnHover={false}
              clickBurst={false}
              drift="up"
              driftSpeed={0.3}
            />
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />

          <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
            <div className="flex flex-col items-center gap-7 text-center lg:items-start lg:text-left">
              <Badge
                variant="outline"
                className="gap-1.5 bg-background/40 backdrop-blur"
              >
                <SparklesIcon data-icon="inline-start" />
                Real people · in Telegram · under 5 minutes
              </Badge>
              <h1 className="font-heading text-6xl leading-[0.95] font-light md:text-8xl">
                <BlurText
                  text="Your words deserve"
                  animateBy="words"
                  delay={120}
                  className="justify-center lg:justify-start"
                />
                <BlurText
                  text="a real voice."
                  animateBy="words"
                  delay={160}
                  className="justify-center italic text-primary lg:justify-start"
                />
              </h1>
              <p className="max-w-xl text-lg text-pretty text-muted-foreground">
                Send a text, and a real person reads it with breath, warmth and
                intention. Not a model pretending. Your voice note arrives in
                Telegram in under five minutes.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 lg:justify-start">
                <BotButton label="Hear it in Telegram" />
                <Button asChild variant="ghost" size="lg">
                  <a href="#how">
                    How it works
                    <ArrowDownIcon data-icon="inline-end" />
                  </a>
                </Button>
              </div>
            </div>
            <FadeContent
              trigger="mount"
              effect="mist"
              delay={0.6}
              duration={1.4}
              className="flex justify-center lg:justify-end"
            >
              <VoiceNote />
            </FadeContent>
          </div>
        </section>

        {/* Why human */}
        <section className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-24">
          <SectionTitle
            id="why"
            eyebrow="Why a human"
            title="Some words should never sound synthetic"
          />
          <FadeContent
            effect="mist"
            stagger={0.12}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {REASONS.map(({ icon: Icon, title, text }) => (
              <SpotlightCard
                key={title}
                spotlightColor="rgba(246, 201, 212, 0.18)"
                className="flex h-full flex-col gap-4 rounded-3xl border border-border bg-card/60 p-6"
              >
                <Icon className="size-5 text-primary" />
                <h3 className="font-heading text-2xl">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {text}
                </p>
              </SpotlightCard>
            ))}
          </FadeContent>
        </section>

        {/* How it works */}
        <section className="relative py-24">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_50%,color-mix(in_oklch,var(--primary)_10%,transparent),transparent)]" />
          <div className="relative mx-auto flex max-w-5xl flex-col gap-14 px-5">
            <SectionTitle
              id="how"
              eyebrow="How it works"
              title="Three quiet steps"
            />
            <FadeContent
              effect="mist"
              stagger={0.15}
              className="grid gap-10 md:grid-cols-3"
            >
              {STEPS.map(({ title, text }, i) => (
                <div
                  key={title}
                  className="flex flex-col items-center gap-3 text-center"
                >
                  <span className="font-heading text-6xl font-light text-primary/80 italic">
                    {i + 1}
                  </span>
                  <h3 className="text-lg font-medium">{title}</h3>
                  <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
                    {text}
                  </p>
                </div>
              ))}
            </FadeContent>
            <FadeContent
              effect="mist"
              className="flex flex-col items-center gap-5"
            >
              <p className="text-sm text-muted-foreground">
                Perfect for
              </p>
              <div className="flex max-w-3xl flex-wrap justify-center gap-2">
                {MOMENTS.map((m) => (
                  <Badge
                    key={m}
                    variant="outline"
                    className="h-7 px-3 font-heading text-base italic"
                  >
                    {m}
                  </Badge>
                ))}
              </div>
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <BotIcon className="size-4 text-primary" />
                Works inside your AI assistant too: connect over MCP and ask
                for a voiceover mid-conversation.
              </p>
            </FadeContent>
          </div>
        </section>

        {/* Pricing */}
        <section className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-24">
          <SectionTitle
            id="pricing"
            eyebrow="Pricing"
            title="Pay only for what is spoken"
          />
          <FadeContent effect="mist" className="flex justify-center">
            <SpotlightCard
              spotlightColor="rgba(246, 201, 212, 0.2)"
              className="flex w-full max-w-lg flex-col gap-6 rounded-3xl border border-border bg-card/70 p-8"
            >
              <div className="flex items-baseline gap-3">
                <span className="text-sm text-muted-foreground">from</span>
                <span className="font-heading text-7xl font-light">10</span>
                <StarIcon className="size-7 fill-primary text-primary" />
                <span className="text-sm text-muted-foreground">
                  per voice note
                </span>
              </div>
              <Separator />
              <ul className="flex flex-col gap-3 text-sm">
                {[
                  "About 10 Telegram Stars per 100 characters",
                  "Up to 1,000 characters in one request",
                  "Top up once, spend per request — no subscription",
                  "Not delivered within the time limit? Your Stars return to your balance",
                ].map((line) => (
                  <li key={line} className="flex gap-3">
                    <SparklesIcon className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span className="text-muted-foreground">{line}</span>
                  </li>
                ))}
              </ul>
              <div className="flex justify-center pt-2">
                <BotButton label="Start in Telegram" />
              </div>
            </SpotlightCard>
          </FadeContent>
        </section>

        {/* For voices */}
        <section className="mx-auto max-w-6xl px-5 py-16">
          <FadeContent effect="mist">
            <SpotlightCard
              id="voices"
              spotlightColor="rgba(230, 201, 255, 0.16)"
              className="flex flex-col items-center justify-between gap-8 rounded-3xl border border-border bg-gradient-to-br from-card/80 to-secondary/40 p-8 md:flex-row md:p-12"
            >
              <div className="flex max-w-xl flex-col gap-3 text-center md:text-left">
                <span className="text-xs tracking-[0.3em] text-muted-foreground uppercase">
                  For voices
                </span>
                <h2 className="font-heading text-4xl font-light">
                  Have a voice people remember?
                </h2>
                <p className="text-muted-foreground">
                  hushy is a small, closed circle of readers. Send a sample
                  recording to the bot with{" "}
                  <code className="rounded bg-muted px-1.5 py-0.5 text-foreground">
                    /join
                  </code>
                  , and read for people when you're online — straight from
                  Telegram.
                </p>
              </div>
              <Button asChild variant="outline" size="lg">
                <a href={BOT_URL} target="_blank" rel="noopener">
                  <MicIcon data-icon="inline-start" />
                  Apply in Telegram
                </a>
              </Button>
            </SpotlightCard>
          </FadeContent>
        </section>

        {/* Closing */}
        <section className="flex flex-col items-center gap-8 px-5 py-28 text-center">
          <h2 className="font-heading text-5xl leading-tight font-light text-balance md:text-6xl">
            <ShinyText
              text="Say it softly."
              color="#b79aab"
              shineColor="#fff3f6"
              speed={4}
            />
            <br />
            <span className="italic text-primary">We'll find the voice.</span>
          </h2>
          <BotButton label="Open @hushhy_bot" />
        </section>
      </main>

      <footer className="border-t border-border/60">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-xs text-muted-foreground sm:flex-row">
          <span className="font-heading text-lg text-foreground italic">
            hushy
          </span>
          <span>Real human voices, delivered in Telegram.</span>
          <span>© 2026 hushy.art</span>
        </div>
      </footer>
    </div>
  )
}

export default App
