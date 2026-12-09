/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface FaqItem {
  question: string;
  answer: string;
}

export interface AnswerBlock {
  label: string;
  text: string;
}

export interface HomeQuestion {
  question: string;
  blocks: AnswerBlock[];
  note?: string;
}

/** The five questions shown on the homepage. The FAQ page includes these too. */
export const HOME_QUESTIONS: HomeQuestion[] = [
  {
    question: 'How do your projects work?',
    blocks: [
      {
        label: 'Week 1: Align',
        text: 'We pick one number that matters - usually leads or paid bookings, sometimes hours saved.',
      },
      {
        label: 'Weeks 2-3: Diagnose',
        text: 'We review your ads, Google presence, website and how leads reach you today. We name the few fixes worth doing first.',
      },
      {
        label: 'Weeks 3-6: Build',
        text: 'We ship the funnel, the lead agent, or the operational system. Live in production, not a slide deck.',
      },
      {
        label: 'After launch: Compound',
        text: "We track that number every week and improve what's already running.",
      },
    ],
  },
  {
    question: 'How long until we see results?',
    blocks: [
      {
        label: '3-5 days',
        text: 'The audit shows where customers or hours are leaking.',
      },
      {
        label: '7-14 days',
        text: 'Ad funnels and website/WhatsApp lead agents go live.',
      },
      {
        label: '3-6 weeks',
        text: 'A custom system for property, fleet, or your workflow is in production.',
      },
    ],
  },
  {
    question: 'What does my team need to provide?',
    blocks: [
      {
        label: 'An owner',
        text: 'One person who can pick the number that matters and approve the scope.',
      },
      {
        label: 'Access',
        text: 'Your ad accounts, website, Google Business Profile, and the WhatsApp or calendar where leads currently go quiet.',
      },
      {
        label: 'The current setup',
        text: 'The sheet, ledger, or chat thread the new system will build on.',
      },
    ],
    note: 'With those three, we can scope the work. We handle the build.',
  },
  {
    question: 'What is included?',
    blocks: [
      {
        label: 'Getting found',
        text: 'Google Business Profile, Google and Meta ads, and landing pages that put you in front of people already searching.',
      },
      {
        label: 'Turning clicks into customers',
        text: 'Website and WhatsApp agents that answer instantly, qualify the lead, and book the meeting - so nothing goes cold.',
      },
      {
        label: 'Operations',
        text: 'PGPulse for property, MFleet for fleet ledgers and payouts, or a custom agent for a repetitive task.',
      },
      {
        label: 'Measurement',
        text: 'Tracking tied to the number we agreed on: leads, bookings, or hours saved.',
      },
    ],
  },
  {
    question: 'What is not included?',
    blocks: [
      {
        label: 'Content calendars',
        text: "We don't run daily social or blog posts.",
      },
      {
        label: 'A full company rebuild',
        text: "We don't replace everything you run. We build the system that moves the number.",
      },
    ],
  },
];

/** Longer answers. Shown on /faq and in FAQPage JSON-LD. */
export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How is this different from a normal marketing agency?',
    answer:
      "A typical agency sends posts or a PDF and leaves the website to someone else. We run your Google and Meta ads, fix the pages so more visitors become buyers, and reply to every lead so none go cold. The work is led by an ex-DoorDash engineer who helped scale Mylo from 20 to 1,000+ orders a day. We don't run daily social or blog posts.",
  },
  {
    question: 'Do you work with businesses in the UK and the US, or only in India?',
    answer:
      'We work with growing businesses across the UK, US, and India - from our teams in Delhi, Gurgaon, and Bengaluru.',
  },
  {
    question: 'What is the difference between a chatbot and your AI agents?',
    answer:
      "A chatbot only answers questions. Our agents on your website and WhatsApp answer instantly, check if the lead is a fit, and book the meeting. For daily work, they also update the record - rent, driver ledgers, payouts, and the tasks still sitting in spreadsheets. If it can't qualify a lead, book a meeting, or update a record, it's out of scope.",
  },
  {
    question: 'How quickly can we start seeing results?',
    answer:
      'The audit shows where customers or hours are leaking in 3-5 days. Ad funnels and website or WhatsApp lead agents go live in 7-14 days. A custom operations system is in production in 3-6 weeks. You can try the PGPulse demo today at https://pg.mach100.in/.',
  },
  {
    question: 'What does Mach100 build?',
    answer:
      'Systems that bring in more customers and handle the daily work. That means Google and Meta ads and pages that turn visitors into buyers; website and WhatsApp agents that answer, qualify, and book; and systems for rent, driver ledgers, payouts and daily tasks. PGPulse is for property, MFleet is for fleet, and we also build a custom agent for a repetitive task.',
  },
  {
    question: 'What are PGPulse and MFleet?',
    answer:
      'PGPulse is for PG and co-living operators - rent invoices, payment tracking, vacancies, tenant onboarding and WhatsApp reminders. Open demo: https://pg.mach100.in/. MFleet is for fleet teams - driver ledgers, payouts, and the daily exceptions that used to live in a notebook or a chat thread. MFleet is live and invite-only; request access from the contact form.',
  },
  {
    question: 'Do you only sell products, or can you build custom systems?',
    answer:
      "Both. PGPulse and MFleet are live, and we build a custom system when the workflow that eats the most time isn't rent or a fleet ledger. Tell us whether you want more customers (ads and Google/WhatsApp), faster lead replies (AI agents), operations that run themselves, or a mix.",
  },
  {
    question: 'We currently run everything on Excel and WhatsApp. Can you help?',
    answer:
      'Yes. We take the manual tracking off your plate - the sheet, ledger or chat thread that runs the daily work - while keeping WhatsApp as the place your customers reach you. That includes rent for PG and co-living operators, driver ledgers and payouts for fleet teams, and a custom agent for another repetitive task.',
  },
  {
    question: 'Can you build systems with login, payments, client portals, or WhatsApp automation?',
    answer:
      "Yes, when the workflow needs them. PGPulse tracks rent invoices and payments, MFleet handles driver payouts, and a custom system can include login, a client or tenant portal, and WhatsApp. We build the system that moves the number - we don't replace everything you run.",
  },
  {
    question: 'Who do you work with?',
    answer:
      'Growing businesses that want more customers or less daily manual work. That includes local businesses that want predictable leads and bookings, farm and event venues, clinics and high-ticket or B2B teams losing leads to slow replies, and PG, co-living and fleet operators. We work in the UK, the US and India.',
  },
  {
    question: 'How does your process work?',
    answer:
      "Before the call we look at your ads, Google presence, site and how leads reach you. On a 15-minute call we show you exactly where customers are slipping away. If it's a fit, you get a clear scope - no obligation. Week 1 we pick one number that matters: leads, bookings or hours saved. In weeks 2-3 we name the few fixes worth doing first. In weeks 3-6 we ship the funnel, lead agent or operations system, live in production. After launch we track that number every week and improve what's already running.",
  },
  {
    question: 'How long does a project usually take?',
    answer:
      'The audit takes 3-5 days. Ad funnels and website or WhatsApp lead agents go live in 7-14 days. A custom operations system is in production in 3-6 weeks. We give a clear timeline when we scope the work.',
  },
  {
    question: 'What is your pricing model?',
    answer:
      "After the audit, if it's a fit, you get a clear scope and a project price. No obligation, no hidden costs. We reply within 24 hours.",
  },
  {
    question: 'What tech approach do you use?',
    answer:
      'We ship systems that run in production, not a slide deck. Growth work is Google and Meta ads, landing pages, calculators and tests tied to leads, bookings or hours saved. Operations work connects to the tools you already use, including WhatsApp, and keeps the record up to date.',
  },
  {
    question: 'Where is Mach100 based?',
    answer: 'Delhi, Gurgaon, and Bengaluru. We serve the UK, the US and India.',
  },
  {
    question: 'How do I start a project or request a demo?',
    answer:
      'Book an audit. Tell us whether you want more customers (ads and Google/WhatsApp), faster lead replies (AI agents), operations that run themselves, or a mix. Include your website, or the part of your day that eats the most time, and a rough timeline. You can also email contact@mach100.in. We reply within 24 hours.',
  },
];

function homeAnswer(item: HomeQuestion) {
  return [...item.blocks.map((block) => `${block.label}: ${block.text}`), item.note]
    .filter(Boolean)
    .join(' ');
}

export function faqJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      ...HOME_QUESTIONS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: homeAnswer(item) },
      })),
      ...FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    ],
  };
}
