import Link from "next/link";
import PromptGenerator from "@/components/PromptGenerator";
import ToolsGrid from "@/components/ToolsGrid";
import GuideCard from "@/components/GuideCard";
import AdSlot from "@/components/AdSlot";
import AffiliateNotice from "@/components/AffiliateNotice";
import JsonLd from "@/components/JsonLd";
import { getFeaturedTools, toCardData, TOOLS } from "@/lib/tools";
import { getSortedGuides } from "@/lib/guides";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = {
  ...pageMeta({
    title: "Free AI Prompt Generator & Best AI Tools Directory",
    description: SITE.description,
    path: "/",
  }),
  title: { absolute: `${SITE.name} | ${SITE.tagline}` },
};

const STEPS = [
  {
    title: "Choose a category",
    text: "Pick YouTube Script, Blog Post, Midjourney Image or Marketing Copy so the prompt uses the right structure.",
  },
  {
    title: "Describe your topic",
    text: "Type a short topic and choose a tone. The generator adds the audience, format and rules for you.",
  },
  {
    title: "Copy and refine",
    text: "Copy the prompt into your favorite AI tool, fill in anything in [BRACKETS] and ask follow-up questions to improve the result.",
  },
];

const TOPICS = [
  { href: "/guides/how-to-use-ai-for-blog-writing-seo", label: "Using AI for blog writing and SEO" },
  { href: "/guides/blog-seo-for-beginners-on-page-guide", label: "Blog SEO for beginners" },
  { href: "/guides/how-to-write-viral-youtube-scripts-with-ai", label: "Writing YouTube scripts with AI" },
  { href: "/guides/best-free-ai-voiceover-tools-for-youtube", label: "AI voiceover tools for YouTube" },
  { href: "/guides/how-to-make-youtube-thumbnails-with-canva", label: "Making thumbnails with Canva" },
  { href: "/guides/midjourney-prompts-for-beginners", label: "Midjourney prompts for beginners" },
];

const FAQ = [
  {
    q: "What is AI ToolKit Hub?",
    a: "AI ToolKit Hub is a free website for creators. It combines a browser-based AI prompt generator, a directory of AI tools with honest reviews, and step-by-step guides.",
  },
  {
    q: "Do I need an account to use the prompt generator?",
    a: "No. The generator is free, needs no sign-up and runs in your browser, so the topic you type is not sent to our server.",
  },
  {
    q: "How do you choose the tools in the directory?",
    a: "We list tools that cover common creator jobs such as scripts, voiceovers, editing, images and design, and we describe their pros, cons and pricing notes. Plans change often, so always check the official site for current details.",
  },
  {
    q: "Do you earn money from links?",
    a: "Some links are affiliate links, and we may earn a commission at no extra cost to you. Our Affiliate Disclosure page explains how this works.",
  },
];

export default function HomePage() {
  const featured = getFeaturedTools().map(toCardData);
  const guides = getSortedGuides().slice(0, 6);

  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Free AI Prompt Generator",
    url: `${SITE.url}/#generator`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    description:
      "Generate detailed prompts for YouTube scripts, blog posts, Midjourney images and marketing copy. Runs in your browser.",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  return (
    <>
      <section id="generator" className="scroll-mt-20 border-b border-slate-800 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:py-16">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-violet-300">
              100% free. No sign-up.
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Free AI Prompt Generator
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-300">
              Pick a category, enter your topic and get a detailed, ready-to-use prompt for YouTube scripts, blog
              posts, Midjourney images and marketing copy. It runs in your browser, so nothing you type is sent to a
              server.
            </p>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-slate-400">
              AI ToolKit Hub is a free AI toolkit for creators: a prompt generator, a hand-picked directory of AI tools
              for video, voice, writing and design, and practical guides on AI YouTube scripts and SEO content.
            </p>
          </div>
          <div className="mt-10">
            <PromptGenerator />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 pt-10">
        <AdSlot variant="inContent" />
      </div>

      <section className="mx-auto max-w-6xl px-4 py-14" aria-labelledby="top-tools-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="top-tools-heading" className="text-3xl font-bold tracking-tight text-white">
              Top Free AI Tools
            </h2>
            <p className="mt-2 max-w-2xl text-slate-300">
              Hand-picked tools with a free plan for video, voice, writing and design. Filter by category to find the
              right one.
            </p>
          </div>
          <Link
            href="/tools"
            className="inline-flex min-h-[44px] items-center text-sm font-semibold text-violet-300 hover:text-violet-200"
          >
            Browse all {TOOLS.length} tools
            <span aria-hidden="true">&nbsp;&rarr;</span>
          </Link>
        </div>
        <div className="mt-8">
          <ToolsGrid tools={featured} />
        </div>
        <AffiliateNotice className="mt-6" />
      </section>

      <section className="border-y border-slate-800 bg-slate-900/40" aria-labelledby="how-heading">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 id="how-heading" className="text-3xl font-bold tracking-tight text-white">
            How the prompt generator works
          </h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {STEPS.map((step, index) => (
              <li key={step.title} className="rounded-xl border border-slate-800 bg-slate-900 p-5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-600 text-sm font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14" aria-labelledby="guides-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="guides-heading" className="text-3xl font-bold tracking-tight text-white">
              Latest guides
            </h2>
            <p className="mt-2 max-w-2xl text-slate-300">
              Practical, step-by-step articles on prompts, scripts, images and tools.
            </p>
          </div>
          <Link
            href="/guides"
            className="inline-flex min-h-[44px] items-center text-sm font-semibold text-violet-300 hover:text-violet-200"
          >
            All guides
            <span aria-hidden="true">&nbsp;&rarr;</span>
          </Link>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {guides.map((guide) => (
            <GuideCard key={guide.slug} guide={guide} />
          ))}
        </div>
      </section>

      <section className="border-t border-slate-800 bg-slate-900/40" aria-labelledby="about-heading">
        <div className="mx-auto max-w-4xl px-4 py-14">
          <h2 id="about-heading" className="text-3xl font-bold tracking-tight text-white">
            What is AI ToolKit Hub?
          </h2>
          <p className="mt-4 leading-8 text-slate-300">
            AI ToolKit Hub is a free AI toolkit for creators who make videos, blog posts, images and courses. Good
            results from AI tools depend on clear instructions and the right tool for the job, so this site brings
            three things together: a prompt generator that builds structured prompts, a directory that explains what
            each tool is good for, and guides that show a full workflow from idea to finished work.
          </p>
          <p className="mt-4 leading-8 text-slate-300">
            It is useful if you are a YouTuber planning scripts and voiceovers, a blogger learning SEO, a designer
            experimenting with image prompts, or a student trying AI tools for the first time. Every guide is written
            to be practical, with the limits of each method stated plainly. Features and prices of AI tools change
            quickly, so we ask you to confirm details on the official sites before you buy.
          </p>

          <h3 className="mt-10 text-xl font-semibold text-white">Popular topics</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {TOPICS.map((topic) => (
              <li key={topic.href}>
                <Link
                  href={topic.href}
                  className="block rounded-lg border border-slate-800 bg-slate-900 px-4 py-3 text-sm font-medium text-slate-200 hover:border-slate-600 hover:text-white"
                >
                  {topic.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-14" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="text-3xl font-bold tracking-tight text-white">
          Frequently asked questions
        </h2>
        <dl className="mt-6 space-y-6">
          {FAQ.map((item) => (
            <div key={item.q}>
              <dt className="text-lg font-semibold text-white">{item.q}</dt>
              <dd className="mt-2 leading-7 text-slate-300">{item.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <JsonLd data={appSchema} />
    </>
  );
}
