'use client'

import Image from 'next/image'
import { useCallback, useEffect, useState } from 'react'

const TOTAL_SLIDES = 9

const services = [
  {
    title: 'External AI Assistants',
    description:
      'Transform customer engagement with intelligent AI assistants that work 24/7 across your website and call centers.',
    image: '/images/colors/research-01.png',
  },
  {
    title: 'Internal AI Assistants',
    description:
      'Integration for internal workflows, writing assistance, and research with "chat with your data" capabilities.',
    image: '/images/colors/research-03.png',
  },
  {
    title: 'Automation Workflows',
    description:
      'End-to-end automation of repetitive tasks and integrations across CRM, ERP, and data warehouse systems.',
    image: '/images/colors/research-05.png',
  },
  {
    title: 'Data Management',
    description:
      'Data unification, transformation, and advanced analytics to support dashboards and chat with your data apps.',
    image: '/images/colors/research-07.png',
  },
  {
    title: 'AI Red Teaming',
    description:
      'Identify and address vulnerabilities, test, secure, and optimize LLM-based applications across the AI lifecycle.',
    image: '/images/colors/research-10.png',
  },
  {
    title: 'AI Discovery',
    description:
      'Workshops and assessments to identify high-value AI use cases and build implementation roadmaps.',
    image: '/images/colors/research-14.png',
  },
]

const clientLogos = [
  '/images/gov-logos/elegktiko-synedrio.png',
  '/images/gov-logos/ypourgeio-ergasias.png',
  '/images/gov-logos/ypourgeio-exoterikon.png',
  '/images/client-logos/moptil.png',
  '/images/client-logos/advisable.png',
  '/images/client-logos/harvard.png',
  '/images/client-logos/healthnet.png',
  '/images/client-logos/nmc2.png',
  '/images/client-logos/genepharm.jpg',
  '/images/client-logos/evalue-cosmote.png',
  '/images/client-logos/unisys.png',
  '/images/client-logos/advanced-consulting.png',
  '/images/client-logos/netcompany.png',
  '/images/client-logos/qnr.png',
  '/images/client-logos/clipnews.png',
]

/* Typography classes for the presentation */
const slideTitle =
  'text-[56px] font-bold leading-[1.1] tracking-[-2.5px] text-secondary dark:text-backgroundBody lg:text-[72px]'
const slideHeader =
  'text-[48px] font-normal leading-[1.15] tracking-[-2px] text-secondary dark:text-backgroundBody lg:text-[64px]'
const slideSubheader =
  'text-[18px] font-semibold text-secondary dark:text-backgroundBody lg:text-[20px]'
const slideText =
  'text-[20px] leading-[1.6] text-colorText dark:text-backgroundBody/70'

const governmentClients = [
  {
    title: 'Judge assistant',
    description:
      'Built an AI-powered judge assistant for the Court of Audit, trained on thousands of past rulings and legal archives to support decision-making and case research.',
    logo: '/images/gov-logos/elegktiko-synedrio.png',
    image: '/images/colors/research-24.png',
  },
  {
    title: 'Agentic grading workflow',
    description:
      'Developed an agentic workflow for DYPA that automates the grading and assessment of training materials and seminars for unemployed citizens.',
    logo: '/images/gov-logos/ypourgeio-ergasias.png',
    image: '/images/colors/research-26.png',
  },
  {
    title: 'Archive digitalization & search',
    description:
      'Digitalized the full diplomatic archive of the Ministry of Foreign Affairs and built a knowledge base with semantic search agents for instant retrieval.',
    logo: '/images/gov-logos/ypourgeio-exoterikon.png',
    image: '/images/colors/research-28.png',
  },
]

const enterpriseClients = [
  {
    title: 'Knowledge voice assistant',
    description:
      'Our voice assistants will power Cleo, the 3D assistant of Moptil and make respond like a human would.',
    logo: '/images/client-logos/moptil.png',
    image: '/images/colors/research-18.png',
  },
  {
    title: 'Ancient text search assistant',
    description:
      'Harvard chose SquareDev to power ancient text teams around the world, helping them search manuscripts faster.',
    logo: '/images/client-logos/harvard.png',
    image: '/images/colors/research-20.png',
  },
  {
    title: 'Various agents and automations',
    description:
      "Genepharm's AI transformation is being developed by SquareDev team. Various writing and automation agents, data management are deployed.",
    logo: '/images/client-logos/genepharm.jpg',
    image: '/images/colors/research-22.png',
  },
]

const dataManagementClients = [
  {
    title: 'Staff AI training',
    description:
      'E-value chose SquareDev to train their staff in generative artificial intelligence.',
    logo: '/images/client-logos/evalue-cosmote.png',
    image: '/images/colors/research-24.png',
  },
  {
    title: 'Data management platform',
    description:
      'Metro malls chose SquareDev for their data management platform.',
    logo: '/images/client-logos/metromall.png',
    image: '/images/colors/research-26.png',
  },
  {
    title: 'Financial forecasting',
    description:
      'SoftOne chose SquareDev to create the financial forecasting and credit assessment models and apps for freelancers.',
    logo: '/images/client-logos/advisable.png',
    image: '/images/colors/research-28.png',
  },
]

const researchClients = [
  {
    title: 'Incisive',
    description:
      'AI models for cancer prediction, trained on 30 TB of data. XAI for explaining results to medical personnel.',
    logo: '/images/research-logos/incisive.svg',
    image: '/images/colors/research-01.png',
  },
  {
    title: 'AI Prognosis',
    description:
      "Remote patient monitoring app for Parkinson's disease. Data gathering through smartwatch and AI voice assistant.",
    logo: '/images/research-logos/ai-prognosis.png',
    image: '/images/colors/research-03.png',
  },
  {
    title: 'Sunrise',
    description:
      'Critical infrastructure DSS for predicting energy consumption, water consumption and hospital admission.',
    logo: '/images/research-logos/sunrise.png',
    image: '/images/colors/research-05.png',
  },
]

const researchIndex = [
  {
    number: 1,
    name: 'INCISIVE',
    description:
      'Multimodal AI toolbox for cancer diagnosis and prediction',
  },
  {
    number: 2,
    name: 'AI-PROGNOSIS',
    description:
      "AI-based risk assessment and prognosis for Parkinson's disease",
  },
  {
    number: 3,
    name: 'EQUICARES',
    description:
      'AI-driven mental health and healthcare access for vulnerable populations',
  },
  {
    number: 4,
    name: 'CHAMELEON',
    description:
      'Aerial AI and drone systems for precision agriculture and forestry',
  },
  {
    number: 5,
    name: 'SUNRISE',
    description:
      'Forecasting platform for critical infrastructure resilience',
  },
  {
    number: 6,
    name: 'TANGO',
    description:
      'Citizen-centric platform for secure cross-sector data sharing and governance',
  },
  {
    number: 7,
    name: 'TREEADS',
    description:
      'Holistic fire management — prevention, detection and restoration',
  },
  {
    number: 8,
    name: 'LAW-GAME',
    description:
      'Gamification-based training and prediction tools for law enforcement officers',
  },
  {
    number: 9,
    name: 'ODYSSEUS',
    description:
      'Unobtrusive technologies for secure and seamless border crossing facilitation',
  },
  {
    number: 10,
    name: 'STAMINA',
    description:
      'Decision support for pandemic prediction and management',
  },
  {
    number: 11,
    name: 'TENSOR',
    description:
      'Biometric technologies for cross-border evidence sharing',
  },
  {
    number: 12,
    name: 'VILLAGE',
    description:
      'Virtual learning laboratories for post-pandemic engineering education',
  },
]

const researchLogos = [
  '/images/research-logos/incisive.svg',
  '/images/research-logos/ai-prognosis.png',
  '/images/research-logos/equicares.png',
  '/images/research-logos/chameleon.png',
  '/images/research-logos/sunrise.png',
  '/images/research-logos/tango.png',
  '/images/research-logos/treeads.png',
  '/images/research-logos/lawgame.png',
  '/images/research-logos/odysseus.png',
  '/images/research-logos/stamina.png',
  '/images/research-logos/tensor.png',
  '/images/research-logos/village.png',
]

function ArrowLeft({ className }: { className?: string }) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M19 12H5" />
      <path d="m12 19-7-7 7-7" />
    </svg>
  )
}

function ArrowRight({ className }: { className?: string }) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  )
}

function ThreeColumnSlide({
  title,
  items,
}: {
  title: string
  items: {
    title: string
    description: string
    logo: string
    image: string
  }[]
}) {
  return (
    <section className="flex h-full w-full flex-shrink-0 flex-col justify-center px-16 lg:px-24">
      <div className="w-full">
        <h2 className={`mb-14 ${slideHeader}`}>{title}</h2>
        <div className="grid gap-10 md:grid-cols-3">
          {items.map((item) => (
            <div key={item.title} className="flex flex-col">
              <h4 className={`mb-2 ${slideSubheader}`}>{item.title}</h4>
              <p className={`mb-5 flex-1 ${slideText}`}>
                {item.description}
              </p>
              <div className="relative flex aspect-[3/2] w-full items-center justify-center overflow-hidden rounded-xl">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  className="object-cover"
                />
                <div className="relative z-10 flex h-[140px] w-[300px] items-center justify-center rounded-xl bg-white p-5 shadow-lg">
                  <Image
                    src={item.logo}
                    alt=""
                    width={260}
                    height={100}
                    className="max-h-[100px] w-auto max-w-[260px] object-contain"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function PresentationPage() {
  const [current, setCurrent] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const goTo = useCallback(
    (index: number) => {
      if (isAnimating) return
      if (index < 0 || index >= TOTAL_SLIDES) return
      setIsAnimating(true)
      setCurrent(index)
      setTimeout(() => setIsAnimating(false), 500)
    },
    [isAnimating],
  )

  const next = useCallback(() => goTo(current + 1), [current, goTo])
  const prev = useCallback(() => goTo(current - 1), [current, goTo])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault()
        next()
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        prev()
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [next, prev])

  return (
    <div className="fixed inset-0 overflow-hidden bg-backgroundBody font-satoshi dark:bg-dark">
      {/* Slides container */}
      <div
        className="flex h-full transition-transform duration-500 ease-[cubic-bezier(0.65,0.05,0,1)]"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {/* Slide 1: Squaredev intro */}
        <section className="flex h-full w-full flex-shrink-0 flex-col justify-between px-16 py-16 lg:px-24">
          <div className="flex items-center justify-between pt-4">
            <div>
              <Image
                src="/images/client-logos/squaredev.png"
                alt="SquareDev"
                width={180}
                height={50}
                className="h-auto w-[180px] object-contain dark:hidden"
              />
              <Image
                src="/images/squaredev-logo-dark.png"
                alt="SquareDev"
                width={180}
                height={50}
                className="hidden h-auto w-[180px] object-contain dark:block"
              />
            </div>
            <Image
              src="/images/client-logos/qnr.png"
              alt="QNR"
              width={60}
              height={60}
              className="h-auto w-[60px] object-contain"
            />
          </div>
          <div className="max-w-[800px]">
            <h1 className="mb-8 text-[67px] font-normal leading-tight tracking-[-2px] text-secondary dark:text-backgroundBody 2xl:text-8xl 2xl:leading-[1.17] 2xl:tracking-[-2.88px]">
              Shaping the
              <br />
              New Era of
              <br />
              Intelligent
              <br />
              Organizations
            </h1>
            <p className={`max-w-[600px] ${slideText}`}>
              Our mission is to build the AI and data solutions that power the
              new era of decision-making and operations. Over &euro;2M invested
              in AI research.
            </p>
          </div>
          <div />
        </section>

        {/* Slide 2: Services and Solutions */}
        <section className="flex h-full w-full flex-shrink-0 flex-col justify-center px-16 lg:px-24">
          <div className="w-full">
            <h2 className={`mb-14 ${slideHeader}`}>
              Services and Solutions
            </h2>
            <div className="grid grid-cols-3 gap-x-10 gap-y-10 lg:grid-cols-6">
              {services.map((service) => (
                <div key={service.title} className="flex flex-col">
                  <h4 className={`mb-2 ${slideSubheader}`}>
                    {service.title}
                  </h4>
                  <p className={`mb-4 flex-1 ${slideText}`}>
                    {service.description}
                  </p>
                  <div className="relative aspect-square w-full overflow-hidden rounded-lg">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Slide 3: Clients telling a story */}
        <section className="flex h-full w-full flex-shrink-0 flex-col justify-center px-16 lg:px-24">
          <div className="w-full">
            <div className="grid items-center gap-16 md:grid-cols-2">
              <div>
                <h2 className={`mb-10 ${slideHeader}`}>
                  Clients telling a story
                </h2>
                <h4 className={`mb-4 ${slideSubheader}`}>The idea</h4>
                <div className={`space-y-4 ${slideText}`}>
                  <p>
                    Our clientele comes from results and deep relationships. In
                    that order. We have a proven track record delivering complex
                    projects across government, enterprise and research.
                  </p>
                  <p>
                    Our team operates on the bleeding edge of AI. We have
                    invested heavily in building autonomous agents and
                    intelligent systems that our clients trust and rely on.
                  </p>
                  <p>
                    We build for the long term. Every engagement is designed
                    to grow into a lasting partnership, and our clients stay
                    because the results speak for themselves.
                  </p>
                </div>
              </div>
              <div className="relative flex min-h-[580px] items-center justify-center overflow-hidden rounded-2xl lg:min-h-[660px]">
                <div className="absolute inset-0">
                  <Image
                    src="/images/colors/research-28.png"
                    alt=""
                    fill
                    className="object-cover opacity-60"
                  />
                </div>
                <div className="relative z-10 grid grid-cols-3 gap-4 p-6">
                  {clientLogos.map((logo, i) => (
                    <div
                      key={i}
                      className="flex h-[90px] w-[190px] items-center justify-center rounded-lg bg-white px-5 shadow-sm"
                    >
                      <Image
                        src={logo}
                        alt={`Client ${i + 1}`}
                        width={170}
                        height={60}
                        className="max-h-[60px] w-auto max-w-[160px] object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Slide 4: Government AI Solutions */}
        <ThreeColumnSlide
          title="Government AI solutions"
          items={governmentClients}
        />

        {/* Slide 5: Enterprise AI agents */}
        <ThreeColumnSlide
          title="Enterprise AI agents"
          items={enterpriseClients}
        />

        {/* Slide 6: Data management and analytics */}
        <ThreeColumnSlide
          title="Data management and analytics"
          items={dataManagementClients}
        />

        {/* Slide 7: Research and development */}
        <ThreeColumnSlide
          title="Research and development"
          items={researchClients}
        />

        {/* Slide 8: Research index */}
        <section className="flex h-full w-full flex-shrink-0 flex-col justify-center px-16 lg:px-24">
          <div className="w-full">
            <div className="grid items-start gap-16 md:grid-cols-2">
              <div>
                <h2 className={`mb-10 ${slideHeader}`}>Research index</h2>
                <ol className="space-y-3">
                  {researchIndex.map((item) => (
                    <li
                      key={item.number}
                      className={`flex gap-3 ${slideText}`}
                    >
                      <span className="flex-shrink-0 font-semibold text-secondary dark:text-backgroundBody">
                        {item.number}.
                      </span>
                      <span>
                        <strong className="font-semibold text-secondary dark:text-backgroundBody">
                          {item.name}
                        </strong>
                        : {item.description}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="relative flex min-h-[520px] items-center justify-center overflow-hidden rounded-2xl lg:min-h-[580px]">
                <div className="absolute inset-0">
                  <Image
                    src="/images/colors/research-07.png"
                    alt=""
                    fill
                    className="object-cover opacity-60"
                  />
                </div>
                <div className="relative z-10 grid grid-cols-3 gap-3 p-5">
                  {researchLogos.map((logo, i) => (
                    <div
                      key={i}
                      className="flex h-[70px] w-[140px] items-center justify-center rounded-lg bg-white px-3 shadow-sm"
                    >
                      <Image
                        src={logo}
                        alt={`Research project ${i + 1}`}
                        width={120}
                        height={45}
                        className="max-h-[45px] w-auto max-w-[120px] object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Slide 9: Thanks */}
        <section className="flex h-full w-full flex-shrink-0 flex-col justify-between px-16 py-16 lg:px-24">
          <div className="grid items-start gap-16 pt-8 md:grid-cols-2">
            <div>
              <h2 className={`mb-2 ${slideTitle}`}>Thanks!</h2>
              <p className="text-[32px] leading-[1.2] tracking-[-1px] text-colorText/60 dark:text-backgroundBody/50 lg:text-[40px]">
                We&apos;d love to hear your
                <br />
                feedback.
              </p>
            </div>
            <div className="space-y-8 pt-4">
              <div>
                <h4 className="mb-1 text-[15px] font-medium text-colorText/50 dark:text-backgroundBody/50">
                  Website :
                </h4>
                <p className={slideSubheader}>squaredev.io</p>
              </div>
              <div>
                <h4 className="mb-3 text-[15px] font-medium text-colorText/50 dark:text-backgroundBody/50">
                  Contact :
                </h4>
                <div className="space-y-5">
                  <div>
                    <p className={slideSubheader}>Megaklis Vasilakis</p>
                    <p className="text-[14px] text-colorText/50 dark:text-backgroundBody/50">
                      CEO
                    </p>
                    <p className={slideText}>
                      megaklis.vasilakis@squaredev.io
                    </p>
                  </div>
                  <div>
                    <p className={slideSubheader}>Stavros Theocharis</p>
                    <p className="text-[14px] text-colorText/50 dark:text-backgroundBody/50">
                      Head of AI
                    </p>
                    <p className={slideText}>
                      stavros.theocharis@squaredev.io
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-end">
            <Image
              src="/images/client-logos/squaredev.png"
              alt="SquareDev"
              width={180}
              height={50}
              className="h-auto w-[180px] object-contain dark:hidden"
            />
            <Image
              src="/images/squaredev-logo-dark.png"
              alt="SquareDev"
              width={140}
              height={50}
              className="hidden dark:block"
            />
          </div>
        </section>
      </div>

      {/* Navigation arrows */}
      {current > 0 && (
        <button
          onClick={prev}
          className="group fixed left-6 top-1/2 z-50 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-secondary/10 bg-white/80 text-secondary/60 shadow-lg backdrop-blur-sm transition-all hover:bg-white hover:text-secondary hover:shadow-xl dark:border-backgroundBody/10 dark:bg-dark-200/80 dark:text-backgroundBody/60 dark:hover:bg-dark-200 dark:hover:text-backgroundBody"
          aria-label="Previous slide"
        >
          <ArrowLeft className="transition-transform group-hover:-translate-x-0.5" />
        </button>
      )}
      {current < TOTAL_SLIDES - 1 && (
        <button
          onClick={next}
          className="group fixed right-6 top-1/2 z-50 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-secondary/10 bg-white/80 text-secondary/60 shadow-lg backdrop-blur-sm transition-all hover:bg-white hover:text-secondary hover:shadow-xl dark:border-backgroundBody/10 dark:bg-dark-200/80 dark:text-backgroundBody/60 dark:hover:bg-dark-200 dark:hover:text-backgroundBody"
          aria-label="Next slide"
        >
          <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
        </button>
      )}

      {/* Slide indicator dots */}
      <div className="fixed bottom-6 left-1/2 z-[9999] flex -translate-x-1/2 items-center gap-2.5 rounded-full bg-white/60 px-4 py-2 shadow-sm backdrop-blur-md dark:bg-dark/60">
        {Array.from({ length: TOTAL_SLIDES }).map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === current
                ? 'w-6 bg-secondary dark:bg-backgroundBody'
                : 'w-2 bg-secondary/20 hover:bg-secondary/40 dark:bg-backgroundBody/20 dark:hover:bg-backgroundBody/40'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
        <span className="ml-1.5 text-[12px] tabular-nums tracking-wide text-secondary/40 dark:text-backgroundBody/40">
          {current + 1}/{TOTAL_SLIDES}
        </span>
      </div>
    </div>
  )
}
