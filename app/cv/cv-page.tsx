"use client";

import { Download, Github, Linkedin, Mail, Phone } from "lucide-react";
import Image from "next/image";
import { type ReactElement, useCallback, useEffect } from "react";

type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location?: string;
  summary: ExperiencePoint[];
};

type ExperiencePoint = {
  text: string;
  linkLabel?: string;
  linkHref?: string;
  suffix?: string;
};

type Contact = {
  label: string;
  href: string;
  icon: ReactElement;
  compactLabel?: boolean;
};

const contacts: Contact[] = [
  {
    label: "mm@servrox.solutions",
    href: "mailto:mm@servrox.solutions",
    icon: <Mail className="h-4 w-4" />,
  },
  {
    label: "+49 152 22619538",
    href: "tel:+4915222619538",
    icon: <Phone className="h-4 w-4" />,
  },
  {
    label: "linkedin.com/in/servrox",
    href: "https://linkedin.com/in/servrox",
    icon: <Linkedin className="h-4 w-4" />,
    compactLabel: true,
  },
  {
    label: "github.com/servrox",
    href: "https://github.com/servrox",
    icon: <Github className="h-4 w-4" />,
    compactLabel: true,
  },
];

const strengths: string[][] = [
  [
    "AI & LLM architecture: RAG, tool/function calling, structured outputs, evaluation & guardrails",
    "Cloud & platform engineering: AWS, Kubernetes, IaC, CI/CD, DevSecOps",
    "High-throughput systems: messaging, caching, realtime APIs, observability",
    "Security & privacy: threat modeling, compliance-by-default engineering",
    "Web3 & digital assets: Solidity & Move, EVM & Aptos ecosystems, wallets, IPFS",
  ],
  [
    "Product & delivery: roadmap to launch, measurable impact, stakeholder alignment",
    "Architecture leadership: cross-team guidance, standards, code reviews, mentoring",
    "Cost-aware design: performance, scaling, and FinOps-minded decision making",
    "Data-driven decisions: experimentation, telemetry, and observability-first culture",
    "Stakeholder communication: translating strategy into technical plans",
  ],
];

const technologies = [
  {
    title: "Languages",
    tags: [
      "TypeScript",
      "Python",
      "Rust",
      "Kotlin",
      "Swift",
      "ABAP OO",
      "SQL",
      "Go",
    ],
  },
  {
    title: "AI Stack",
    tags: [
      "RAG",
      "MCP Servers",
      "pgvector",
      "n8n",
      "TensorFlow",
      "OpenAI SDK",
      "Vercel AI Gateway",
    ],
  },
  {
    title: "Web3",
    tags: [
      "Solidity",
      "Move",
      "viem",
      "wagmi",
      "IPFS",
      "Arweave",
      "EVM chains",
      "Move chains",
      "Foundry",
      "Hardhat",
      "The Graph",
      "SubQuery",
      "Pyth",
      "ERC-4337",
      "Slither",
    ],
  },

  {
    title: "Security & Auth",
    tags: [
      "Auth.js / NextAuth",
      "OAuth2 / OIDC",
      "JWT / JWE",
      "CSP / Helmet",
      "CSRF protection",
      "OWASP ASVS",
    ],
  },
];

const infraAndAi = [
  {
    title: "Cloud, DevOps & Observability",
    tags: [
      "AWS ECS",
      "AWS CDK (IaC)",
      "Kubernetes",
      "Docker",
      "Vercel",
      "nginx",
      "Supabase",
      "GitHub Actions",
      "Sentry",
      "ELK",
      "OpenTelemetry",
    ],
  },
  {
    title: "Frontend Web",
    tags: [
      "React 18 + RSC",
      "Next.js",
      "Tailwind CSS",
      // "shadcn/ui",
      // "Radix UI",
      "TanStack Query",
      "TanStack Router",
      "Angular",
      "RxJS",
      "Zod",
      // "Jotai",
      "Framer Motion",
      // "Vite",
      "Vitest",
      "Bun",
      "React Testing Library",
      "Playwright",
      "Cypress",
    ],
  },
  {
    title: "Backend, Data & Messaging",
    tags: [
      "Node.js",
      "Spring Boot",
      "REST",
      "WebSockets",
      "GraphQL",
      "tRPC",
      "gRPC",
      "OpenAPI/Swagger",
      "Postgres",
      "Redis",
      "RabbitMQ / AMQP",
      "SQS/SNS/EventBridge",
      "TimescaleDB",
    ],
  },
];

const experience: ExperienceItem[] = [
  {
    company: "Panana S.R.L.",
    role: "Co-Founder & Managing Director",
    period: "Oct 2024 - Present",
    location: "Costa Rica",
    summary: [
      {
        text: "Building an AI-powered, permissionless prediction market platform with a strong DeFi and digital-asset focus.",
      },
      {
        text: "Own AI system design (RAG, vector search, evaluation) and Web3 integrations on Aptos/Move.",
      },
      {
        text: "Winning the Aptos Code Collision hackathon. Got invited to Aptos Labs in New York for project shaping.",
      },
    ],
  },
  {
    company: "servrox solutions",
    role: "Co-Founder & Managing Director",
    period: "Jul 2021 - Present",
    location: "Stuttgart, Germany",
    summary: [
      {
        text: "Help enterprises & high-tech clients achieve business outcomes with DLT/blockchain; bridge Web2↔Web3.",
      },
      {
        text: "Deliver smart-contract/dApp projects (TypeScript, Solidity, Move) with secure, scalable cloud delivery (AWS, Vercel).",
      },
      {
        text: "Focus areas: digital assets, DeFi, enterprise integrations, Web3 gaming, wallets, blockchain dev-infra.",
      },
    ],
  },
  {
    company: "SPYCE.5",
    role: "CIO",
    period: "Oct 2023 - Jun 2024",
    location: "Berlin, Germany",
    summary: [
      {
        text: "Raised $1M in pre-seed, leading to a successful production launch. Managed the entire software development lifecycle, chose optimal tech and tools, and set clear goals and expectations for the team.",
      },
      {
        text: "Led strategic development of the SPYCE.5 ecosystem to launch and connect hybrid app-chains into a unified, decentralized, interoperable network.",
      },
      {
        text: "Drove a highly automated self-service platform; aligned technology with business goals; microservices on Kubernetes; RabbitMQ; Python/Next.js; AWS CDK.",
      },
    ],
  },
  {
    company: "Porsche Digital",
    role: "Web3 Topic Lead · Senior Software Engineer (Customer Innovation & New Business)",
    period: "Nov 2019 - Oct 2023",
    location: "Ludwigsburg, Germany",
    summary: [
      {
        text: "Established the VW Group Web3-Hub; led the Porsche NFT drop end-to-end",
        linkLabel: "nft.porsche.com",
        linkHref: "https://nft.porsche.com/",
        suffix: ".",
      },
      {
        text: "Set up Porsche Financial Services Portal (Angular, Spring Boot, Node.js, AWS CDK).",
      },
      {
        text: "Implemented high-throughput live reaction system for Porsche Tennis Grand Prix (AMQP, Postgres, NestJS, Redis, AWS ECS, WebSockets).",
      },
      {
        text: "Worked on In-Car Wallet proof-of-concepts.",
      },
    ],
  },
  {
    company: "EXXETA AG",
    role: "IT Consultant",
    period: "Jun 2017 - Oct 2019",
    location: "Stuttgart, Germany",
    summary: [
      {
        text: "Delivered software for Mercedes-Benz Group and Schwarz IT; applied CPSA-F architecture practices.",
      },
    ],
  },
  {
    company: "CENIT",
    role: "Software Engineer",
    period: "Oct 2015 - May 2017",
    location: "Stuttgart, Germany",
    summary: [
      {
        text: "Developed SAP solutions in ABAP OO; automated enterprise business processes.",
      },
    ],
  },
];

const leadershipSkills = [
  "Strategic Leadership",
  "Team Management",
  "Business Development",
  "Stakeholder Communication",
  "Decision-Making",
  "Vision Setting",
  "Software Architecture",
  "Solution Design",
  "Project Planning",
  "Requirements Analysis",
];

const education = {
  academic: {
    title: "Duale Hochschule Baden-Württemberg",
    detail: "B.Sc., Applied Computer Science & Business Administration · 2012 - 2015",
  },
  certifications: [
    "iSAQB CPSA-F - Certified Professional for Software Architecture",
    "Encode x Aptos - Move Bootcamp",
  ],
};

const community = ["Conference Speaker", "Meetup Host", "Duplo Engineer aka Toddler Father", "Home Assistant"];

const languages = "German - Native · English - C1/C2 · French - A1";

export function CvPageClient() {
  useEffect(() => {
    const body = document.body;
    const originalMaxWidth = body.style.maxWidth;

    body.style.maxWidth = "none";

    return () => {
      body.style.maxWidth = originalMaxWidth;
    };
  }, []);

  const handlePrint = useCallback(() => {
    if (typeof window === "undefined") return;

    requestAnimationFrame(() => {
      window.print();
    });
  }, []);

  return (
    <div
      className="mt-[-1.5rem] w-screen bg-[#f6f8fb] px-4 py-4 sm:px-6 sm:py-6 print:mt-0 print:w-full print:bg-white print:pr-0 print:pl-0 print:py-0"
      style={{
        marginLeft: "calc(50% - 50vw)",
        marginRight: "calc(50% - 50vw)",
      }}
    >
      <div className="mx-auto max-w-[980px]">
        <div className="mb-4 flex justify-end print:hidden">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <Download className="h-4 w-4" />
            Print / Save PDF
          </button>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-xl print:border-0 print:shadow-none print:rounded-none print:text-[0.9rem]">
          <header className="flex flex-col gap-5 px-6 pt-6 pb-4 sm:flex-row sm:items-center sm:gap-6 sm:px-8 print:flex-row print:flex-nowrap print:items-center print:gap-6 print:px-6 print:pt-5 print:pb-3">
            <div className="h-[110px] w-[110px] overflow-hidden rounded-full border-4 border-white shadow-lg print:h-[100px] print:w-[100px]">
              <Image
                src="/images/mm.jpg"
                alt="Portrait of Marcel Mayer"
                width={220}
                height={220}
                className="h-full w-full object-cover"
                priority
              />
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <h1 className="text-[1.55rem] font-semibold leading-tight text-slate-900 whitespace-nowrap print:text-[1.45rem]">
                Marcel Mayer
              </h1>
              <div className="text-[0.95rem] font-semibold text-slate-900 whitespace-nowrap print:text-[0.85rem]">
                Entrepreneur · Builder · Leader · AI Architect
              </div>
              <div className="text-sm text-slate-500 whitespace-nowrap print:text-[0.8rem]">
                Panoramastraße 26, 71296 Heimsheim · 01.01.1992
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-1.5 whitespace-nowrap print:flex-nowrap print:gap-1">
                {contacts.map(contact => (
                  <a
                    key={contact.href}
                    href={contact.href}
                    className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2 py-1 text-[0.62rem] font-medium text-slate-700 shadow-sm transition hover:border-sky-400 hover:text-slate-900 hover:shadow-md print:px-1.5 print:py-1 print:text-[0.58rem]"
                    target={
                      contact.href.startsWith("http") ? "_blank" : undefined
                    }
                    rel={
                      contact.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    aria-label={contact.label}
                  >
                    {contact.icon}
                    <span className="inline">{contact.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </header>

          <section
            className="px-6 py-5 sm:px-8 sm:py-6 print:px-6 print:py-4"
            style={{ breakInside: "avoid" }}
          >
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-slate-600">
              Executive Profile
            </h2>
            <p className="rounded-md border-l-4 border-sky-400 bg-slate-100/80 px-4 py-3 text-sm text-slate-600 text-xs">
              Entrepreneur, builder and team motivator with 9+ years in
              software architecture and cloud platforms. I lead teams and ship
              production software end to end. From strategy and roadmap to
              hands-on implementation. Led development of the SPYCE.5 ecosystem
              to launch and interconnect hybrid app-chains; at Porsche Digital
              set up the Volkswagen Group Web3 Hub and delivered the Porsche NFT
              drop (
              <a
                href="https://nft.porsche.com/"
                target="_blank"
                rel="noopener"
                className="text-sky-600 underline decoration-sky-400 underline-offset-4"
              >
                nft.porsche.com
              </a>
              ). Comfortable applying AI where it clearly adds value (RAG, tool
              calling, vector search) and integrating it into robust, observable
              systems.
            </p>
          </section>

          <section
            className="px-6 py-5 sm:px-8 sm:py-6 print:px-6 print:py-4"
            style={{ breakInside: "avoid" }}
          >
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-slate-600">
              Core Strengths
            </h2>
            <div className="grid gap-5 sm:grid-cols-2">
              {strengths.map((column, columnIndex) => (
                <ul
                  key={columnIndex}
                  className="list-disc space-y-2 pl-5 text-sm text-slate-800"
                >
                  {column.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ))}
            </div>
          </section>

          <section
            className="px-6 py-5 sm:px-8 sm:py-6 print:px-6 print:py-4"
            style={{ breakInside: "avoid" }}
          >
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-slate-600">
              Key Technologies &amp; Platforms
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-4">
                {technologies.map((group, index) => (
                  <div key={group.title} className="space-y-2">
                    <strong className="block text-xs font-semibold uppercase tracking-[0.12em] text-slate-600">
                      {group.title}
                    </strong>
                    <div className="flex flex-wrap gap-1">
                      {group.tags.map(tag => (
                        <span
                          key={tag}
                          className="inline-flex items-center whitespace-nowrap rounded-full border border-slate-200 bg-white px-3 py-1 text-[0.72rem] text-slate-700 text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                {infraAndAi.map((group, index) => (
                  <div key={group.title} className="space-y-2">
                    <strong className="block text-xs font-semibold uppercase tracking-[0.12em] text-slate-600">
                      {group.title}
                    </strong>
                    <div className="flex flex-wrap gap-1">
                      {group.tags.map(tag => (
                        <span
                          key={tag}
                          className="inline-flex items-center whitespace-nowrap rounded-full border border-slate-200 bg-white px-3 py-1 text-[0.72rem] text-slate-700 text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section
            className="px-6 py-5 sm:px-8 sm:py-6 print:px-6 print:py-4"
            style={{ breakInside: "avoid" }}
          >
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-slate-600">
              Experience
            </h2>
            {experience.map(role => (
              <div
                key={`${role.company}-${role.role}`}
                className="border-b border-dashed border-slate-200 py-4 last:border-b-0"
                style={{ breakInside: "avoid" }}
              >
                <h3 className="text-base font-semibold text-slate-900">
                  <span className="text-slate-900">{role.company}</span>
                  <span className="text-slate-500"> — </span>
                  <span className="text-slate-600">{role.role}</span>
                </h3>
                <div className="mt-1 text-xs text-slate-500">
                  {role.period}
                  {role.location ? ` · ${role.location}` : ""}
                </div>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-800">
                  {role.summary.map(point => (
                    <li
                      key={`${role.company}-${point.text}-${point.linkHref ?? ""}`}
                      style={{ breakInside: "avoid" }}
                    >
                      {point.text}
                      {point.linkHref ? (
                        <>
                          {" ("}
                          <a
                            href={point.linkHref}
                            target="_blank"
                            rel="noopener"
                            className="text-sky-600 underline decoration-sky-400 underline-offset-4"
                          >
                            {point.linkLabel ?? point.linkHref}
                          </a>
                          {")"}
                        </>
                      ) : null}
                      {point.suffix ?? ""}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section
            className="px-6 py-5 sm:px-8 sm:py-6 print:px-6 print:py-4"
            style={{ breakInside: "avoid" }}
          >
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-slate-600">
              Leadership &amp; Business Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {leadershipSkills.map(skill => (
                <span
                  key={skill}
                  className="inline-flex items-center whitespace-nowrap rounded-full border border-slate-200 bg-white px-3 py-1 text-[0.72rem] text-slate-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>

          <section
            className="px-6 py-5 sm:px-8 sm:py-6 print:px-6 print:py-4"
            style={{ breakInside: "avoid" }}
          >
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-slate-600">
              Education &amp; Certifications
            </h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-1 text-sm text-slate-800">
                <strong className="block text-sm font-semibold text-slate-900">
                  {education.academic.title}
                </strong>
                <div>{education.academic.detail}</div>
              </div>
              <div className="space-y-2 text-sm text-slate-800">
                {education.certifications.map(item => (
                  <div key={item}>
                    <strong className="font-semibold text-slate-900">
                      {item.split(" - ")[0]}
                    </strong>
                    {item.includes(" - ") ? ` - ${item.split(" - ")[1]}` : ""}
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section
            className="px-6 py-5 sm:px-8 sm:py-6 print:px-6 print:py-4"
            style={{ breakInside: "avoid" }}
          >
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-slate-600">
              Community &amp; Leisure
            </h2>
            <div className="flex flex-wrap gap-2">
              {community.map(item => (
                <span
                  key={item}
                  className="inline-flex items-center whitespace-nowrap rounded-full border border-slate-200 bg-white px-3 py-1 text-[0.72rem] text-slate-700"
                >
                  {item}
                </span>
              ))}
            </div>
          </section>

          <section
            className="px-6 py-5 sm:px-8 sm:py-6 print:px-6 print:py-4"
            style={{ breakInside: "avoid" }}
          >
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-slate-600">
              Languages
            </h2>
            <div className="text-sm font-semibold text-slate-900">
              {languages}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

