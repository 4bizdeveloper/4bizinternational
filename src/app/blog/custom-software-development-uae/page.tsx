import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const PAGE_URL =
  "https://www.4bizinternational.com/blog/custom-software-development-uae/";
const AUTHOR_NAME = "4Biz International LLC";
const AUTHOR_URL = "https://www.4bizinternational.com/";
const PUBLISHED_DATE = "2026-12-16";
const PUBLISHED_DATE_DISPLAY = "December 16, 2026";
const PAGE_TITLE =
  "What Is Custom Software Development, and Is It Right for My Business?";

export const metadata: Metadata = {
  title: "Custom Software Development in UAE: What to Know | 4Biz",
  description:
    "Need custom software? 4Biz International explains when it beats off-the-shelf, how projects work, and how to choose a developer in UAE.",
  robots: "index, follow",
  alternates: {
    canonical:
      "https://www.4bizinternational.com/blog/custom-software-development-uae/",
  },
};

const faqs = [
  {
    question: "1. What is custom software development?",
    answer:
      "It is the process of designing, building, testing, and maintaining software made specifically for one organization's needs and workflows, instead of using a general product built for many customers.",
  },
  {
    question:
      "2. When should a business choose custom software over off-the-shelf software?",
    answer:
      "When ready-made tools cannot support your process, when you need to connect several systems, when your process gives you an edge, or when you have outgrown spreadsheets and workarounds.",
  },
  {
    question: "3. How long does custom software development take?",
    answer:
      "It depends on scope. Small tools can take weeks, a focused first version of a platform often takes a few months, and larger systems are delivered in phases. A limited first release gets you feedback sooner.",
  },
  {
    question: "4. Will I own the source code?",
    answer:
      "You should, but it must be written into the agreement. Confirm ownership of the code, designs, documentation, and database, and what you receive at handover.",
  },
  {
    question: "5. Can custom software connect to my existing systems?",
    answer:
      "Yes. Integration is one of the main reasons to build custom software, linking your website, CRM, ERP, accounting, and payment tools so data moves automatically.",
  },
  {
    question: "6. Is custom software secure?",
    answer:
      "It can be, when security is built in from the start and tested before launch, with secure hosting, access controls, and regular updates. Security is a process, not a one-time step.",
  },
  {
    question: "7. Can 4Biz International review our idea before we commit?",
    answer:
      "Yes. 4Biz International can look at your problem, suggest whether custom software or a ready-made tool fits better, and outline a sensible first version. Contact us to discuss your project.",
  },
];

const comparisonRows = [
  {
    factor: "Fit to your process",
    offTheShelf: "General, you adapt to it",
    customSoftware: "Built around how you work",
  },
  {
    factor: "Time to start",
    offTheShelf: "Fast",
    customSoftware: "Longer, needs planning and build",
  },
  {
    factor: "Flexibility to change",
    offTheShelf: "Limited to vendor features",
    customSoftware: "Can evolve with your business",
  },
  {
    factor: "Integration with your systems",
    offTheShelf: "Depends on available connectors",
    customSoftware: "Designed to connect to what you use",
  },
  {
    factor: "Control of data and security",
    offTheShelf: "Depends on the vendor",
    customSoftware: "You decide where data lives and how it is protected",
  },
  {
    factor: "Dependence on a vendor",
    offTheShelf: "Product roadmap and licensing set by the vendor",
    customSoftware: "Depends on your development partner and the ownership terms",
  },
  {
    factor: "Best for",
    offTheShelf: "Standard, common needs",
    customSoftware: "Unique processes, complex workflows, and connected systems",
  },
];

const blogPostingSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: PAGE_TITLE,
  description:
    "Need custom software? 4Biz International explains when it beats off-the-shelf, how projects work, and how to choose a developer in UAE.",
  datePublished: PUBLISHED_DATE,
  dateModified: PUBLISHED_DATE,
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": PAGE_URL,
  },
  author: {
    "@type": "Organization",
    name: AUTHOR_NAME,
    url: AUTHOR_URL,
  },
  publisher: {
    "@type": "Organization",
    name: AUTHOR_NAME,
    url: AUTHOR_URL,
  },
};

const faqPageSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://www.4bizinternational.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Blog",
      item: "https://www.4bizinternational.com/blog/",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: PAGE_TITLE,
      item: PAGE_URL,
    },
  ],
};

export default function CustomSoftwareDevelopmentUaePage() {
  return (
    <div
      className="min-h-screen text-slate-100"
      style={{
        background:
          "linear-gradient(135deg, #06112c 0%, #0c1b40 45%, #08306b 100%)",
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-28 sm:pt-32 md:pt-36 lg:pt-40 pb-14 sm:pb-16 lg:pb-20 border-b border-cyan-400/20">
        <Image
          src="/blog/custom-software-development-uae-1.webp"
          alt="Software engineers collaborating on custom business applications"
          fill
          priority
          className="object-cover opacity-65"
        />
        <div
          className="absolute inset-0 z-0"
          style={{
            background:
              "linear-gradient(to right, rgba(6, 17, 44, 0.9), rgba(12, 27, 64, 0.8), rgba(8, 48, 107, 0.7))",
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 break-words leading-relaxed text-xs sm:text-sm"
          >
            <Link
              href="/"
              className="text-slate-300 hover:text-cyan-300 transition-colors"
            >
              Home
            </Link>
            <span className="text-slate-400">/</span>
            <Link
              href="/blog/"
              className="text-slate-300 hover:text-cyan-300 transition-colors"
            >
              Blog
            </Link>
            <span className="text-slate-400">/</span>
            <span className="text-cyan-300">{PAGE_TITLE}</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
            What Is Custom Software Development, and Is It Right for My Business?
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-200">
            <div>
              <span className="text-slate-300">By </span>
              <Link
                href={AUTHOR_URL}
                className="font-semibold text-cyan-300 hover:underline"
              >
                {AUTHOR_NAME}
              </Link>
            </div>
            <div className="text-slate-300">
              Published:{" "}
              <time dateTime={PUBLISHED_DATE}>{PUBLISHED_DATE_DISPLAY}</time>
            </div>
          </div>

          <div className="mt-8 rounded-xl bg-[#06112c]/85 border border-cyan-400/30 p-5 sm:p-6 backdrop-blur-sm">
            <p className="text-base sm:text-lg leading-relaxed text-slate-100">
              <strong className="text-cyan-300 font-semibold">
                Quick answer:
              </strong>{" "}
              Custom software development means designing and building software
              around your own processes, instead of adapting your business to a
              ready-made product. It is the better choice when off-the-shelf
              tools cannot support how you work, when you need to connect several
              systems, when the software gives you an edge over competitors, or
              when you have outgrown spreadsheets and workarounds. It works best
              when you define the problem clearly first, build in stages, agree
              who owns the code, and plan for support after launch. For standard
              needs, ready-made software is often enough.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14">
        {/* Intro Context */}
        <section className="space-y-4">
          <p className="text-base sm:text-lg leading-relaxed text-slate-200">
            Most businesses start with ready-made software, and for many needs
            that is the right call. But at some point the workarounds begin to
            pile up: data copied between tools, spreadsheets holding critical
            processes, and staff adjusting how they work to suit the software.
            That is usually when custom software enters the conversation. At 4Biz
            International, we help businesses across UAE decide whether custom
            software is truly needed, so this guide answers the questions people
            search for, in plain language.
          </p>
        </section>

        {/* Section: What Is Custom Software Development? (Row 1: Text Left, Image Right) */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-full md:w-1/2 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                What Is Custom Software Development?
              </h2>
              <p className="text-slate-200 leading-relaxed">
                Custom software development is the process of planning,
                designing, building, testing, and maintaining software made
                specifically for one organization&apos;s needs. It can be a web
                application, a customer portal, an internal tool, an integration
                between systems, or a full business platform.
              </p>

              <h3 className="text-xl font-semibold text-cyan-300 pt-2">
                What Is the Difference Between Custom Software and Off-the-Shelf
                Software?
              </h3>
              <p className="text-slate-200 leading-relaxed">
                Off-the-shelf software is built for many customers and offers a
                fixed set of features. Custom software is built for one customer
                and follows that customer&apos;s workflow. The first is quicker
                to start with, and the second fits more precisely.
              </p>

              <h3 className="text-xl font-semibold text-cyan-300 pt-2">
                Is Custom Software the Same as a Template or Low-Code Tool?
              </h3>
              <p className="text-slate-200 leading-relaxed">
                No. Templates and low-code platforms let you assemble
                applications from ready-made parts, which suits simple needs.
                Custom development gives full control over features, data, and
                integrations, which suits complex or unusual needs.
              </p>
            </div>

            <div className="w-full md:w-1/2">
              <div className="relative h-[280px] md:h-[340px] w-full overflow-hidden rounded-xl border border-cyan-400/25 shadow-lg">
                <Image
                  src="/blog/custom-software-development-uae-1.webp"
                  alt="Product and software specialists planning tailored workflows"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-white/5 border border-cyan-400/20 p-6">
            <h3 className="text-xl font-semibold text-cyan-300 mb-3">
              What Are Examples of Custom Software?
            </h3>
            <ul className="list-disc pl-6 space-y-2 text-slate-200">
              <li>A booking and scheduling system built around your service model</li>
              <li>A customer or supplier portal with your own rules and permissions</li>
              <li>An internal tool that replaces spreadsheets and email approvals</li>
              <li>An ordering platform connected to inventory and delivery</li>
              <li>A custom ERP or CRM module for a process standard products cannot handle</li>
              <li>An integration layer that links your website, CRM, accounting, and other systems</li>
            </ul>
          </div>
        </section>

        {/* Section: How Do I Know If My Business Needs Custom Software? */}
        <section className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            How Do I Know If My Business Needs Custom Software?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl bg-white/5 border border-cyan-400/20 p-5 space-y-2">
              <h3 className="text-lg font-semibold text-cyan-300">
                Your Staff Work Around the Software
              </h3>
              <p className="text-slate-200 leading-relaxed">
                If people use spreadsheets, copy data by hand, or follow
                unwritten steps to make a tool fit your process, the software is
                not fitting the business.
              </p>
            </div>

            <div className="rounded-xl bg-white/5 border border-cyan-400/20 p-5 space-y-2">
              <h3 className="text-lg font-semibold text-cyan-300">
                Your Systems Do Not Talk to Each Other
              </h3>
              <p className="text-slate-200 leading-relaxed">
                When sales, finance, and operations each keep their own data,
                numbers rarely match and decisions slow down. Custom integration
                can connect them.
              </p>
            </div>

            <div className="rounded-xl bg-white/5 border border-cyan-400/20 p-5 space-y-2">
              <h3 className="text-lg font-semibold text-cyan-300">
                Your Process Is a Competitive Advantage
              </h3>
              <p className="text-slate-200 leading-relaxed">
                If how you work is what sets you apart, forcing it into generic
                software may weaken it.
              </p>
            </div>

            <div className="rounded-xl bg-white/5 border border-cyan-400/20 p-5 space-y-2">
              <h3 className="text-lg font-semibold text-cyan-300">
                You Need Features No Product Offers
              </h3>
              <p className="text-slate-200 leading-relaxed">
                Some workflows, approval rules, calculations, or customer
                experiences simply do not exist in ready-made tools.
              </p>
            </div>

            <div className="rounded-xl bg-white/5 border border-cyan-400/20 p-5 space-y-2">
              <h3 className="text-lg font-semibold text-cyan-300">
                You Are Outgrowing Your Current Tools
              </h3>
              <p className="text-slate-200 leading-relaxed">
                Rising volume, more users, new branches, or new services can
                push standard tools past their limits.
              </p>
            </div>

            <div className="rounded-xl bg-white/5 border border-cyan-400/20 p-5 space-y-2">
              <h3 className="text-lg font-semibold text-cyan-300">
                You Want Full Control of Your Data and Roadmap
              </h3>
              <p className="text-slate-200 leading-relaxed">
                Custom software lets you decide where data lives, how it is
                secured, and what gets built next, without depending on a
                vendor&apos;s priorities.
              </p>
            </div>
          </div>
        </section>

        {/* Section: When Is Off-the-Shelf Software the Better Choice? */}
        <section className="rounded-xl bg-white/5 border border-cyan-400/20 p-6 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            When Is Off-the-Shelf Software the Better Choice?
          </h2>
          <p className="text-slate-200 leading-relaxed">
            Custom software is not always the answer. Ready-made software is
            usually better when:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-200">
            <li>Your need is standard, such as basic accounting, email, or a simple website</li>
            <li>You need to be running quickly and your process is flexible</li>
            <li>A trusted product already does 90 percent of what you need</li>
            <li>You do not have the time to define requirements and manage a build</li>
          </ul>
          <p className="text-slate-200 leading-relaxed pt-2">
            Many businesses start with ready-made tools and move to custom
            development only for the parts that no product handles well.
          </p>
        </section>

        {/* Section: How Do Custom and Off-the-Shelf Software Compare? */}
        <section className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            How Do Custom and Off-the-Shelf Software Compare?
          </h2>
          <div className="overflow-x-auto rounded-xl border border-cyan-400/25 bg-[#06112c]/70">
            <table className="w-full text-left border-collapse text-sm sm:text-base">
              <thead>
                <tr className="border-b border-cyan-400/25 bg-cyan-950/60 text-cyan-300">
                  <th className="py-3.5 px-4 font-semibold">Factor</th>
                  <th className="py-3.5 px-4 font-semibold">
                    Off-the-Shelf Software
                  </th>
                  <th className="py-3.5 px-4 font-semibold">Custom Software</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cyan-400/15 text-slate-200">
                {comparisonRows.map((row) => (
                  <tr key={row.factor} className="hover:bg-white/5">
                    <td className="py-3.5 px-4 font-semibold text-white">
                      {row.factor}
                    </td>
                    <td className="py-3.5 px-4">{row.offTheShelf}</td>
                    <td className="py-3.5 px-4">{row.customSoftware}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Section: What Types of Custom Software Can Be Built? (Row 2: Image Left, Text Right) */}
        <section className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            What Types of Custom Software Can Be Built?
          </h2>
          <div className="flex flex-col md:flex-row-reverse items-center gap-8">
            <div className="w-full md:w-1/2 space-y-5">
              <div>
                <h3 className="text-xl font-semibold text-cyan-300">
                  Web Applications and Portals
                </h3>
                <p className="text-slate-200 leading-relaxed mt-1">
                  Browser-based systems for customers, partners, or staff, such
                  as dashboards, booking tools, and self-service portals. See our{" "}
                  <Link
                    href="https://www.4bizinternational.com/services/web-mobile-commerce-solutions/"
                    className="text-cyan-300 underline hover:text-white"
                  >
                    web, mobile, and commerce solutions
                  </Link>
                  .
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-cyan-300">
                  Mobile Apps
                </h3>
                <p className="text-slate-200 leading-relaxed mt-1">
                  Apps for iOS and Android, or progressive web apps that work
                  across devices.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-cyan-300">
                  Enterprise Business Applications
                </h3>
                <p className="text-slate-200 leading-relaxed mt-1">
                  Custom ERP and CRM systems, or modules added to platforms such
                  as Odoo, ERPNext, and Microsoft Dynamics 365. See our{" "}
                  <Link
                    href="https://www.4bizinternational.com/services/enterprise-business-applications-erp-crm/"
                    className="text-cyan-300 underline hover:text-white"
                  >
                    ERP and CRM solutions
                  </Link>
                  .
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-cyan-300">
                  Integrations and APIs
                </h3>
                <p className="text-slate-200 leading-relaxed mt-1">
                  Connections between your website, CRM, accounting, payment
                  gateways, and other tools so data moves without manual
                  copying.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-cyan-300">
                  Automation and Al-Enabled Tools
                </h3>
                <p className="text-slate-200 leading-relaxed mt-1">
                  Software that automates repetitive work or uses Al to read
                  documents, answer questions, or support decisions. Our guide on
                  Al solutions for business in UAE explains where to start.
                </p>
              </div>
            </div>

            <div className="w-full md:w-1/2">
              <div className="relative h-[280px] md:h-[340px] w-full overflow-hidden rounded-xl border border-cyan-400/25 shadow-lg">
                <Image
                  src="/blog/custom-software-development-uae-2.webp"
                  alt="Analytics dashboards and enterprise system architecture on screen"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Section: How Does a Custom Software Project Work, Step by Step? */}
        <section className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            How Does a Custom Software Project Work, Step by Step?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl bg-white/5 border border-cyan-400/20 p-5 space-y-2">
              <h3 className="text-lg font-semibold text-cyan-300">
                1. Discovery and Goals
              </h3>
              <p className="text-slate-200 leading-relaxed">
                The team learns your business, the problem to solve, who will use
                the software, and what success looks like. A clear goal prevents
                the project from drifting.
              </p>
            </div>

            <div className="rounded-xl bg-white/5 border border-cyan-400/20 p-5 space-y-2">
              <h3 className="text-lg font-semibold text-cyan-300">
                2. Requirements and Scope
              </h3>
              <p className="text-slate-200 leading-relaxed">
                Features are listed and prioritized into must-haves and
                nice-to-haves. A focused first version is usually wiser than
                trying to build everything at once.
              </p>
            </div>

            <div className="rounded-xl bg-white/5 border border-cyan-400/20 p-5 space-y-2">
              <h3 className="text-lg font-semibold text-cyan-300">
                3. Design and Planning
              </h3>
              <p className="text-slate-200 leading-relaxed">
                Screens, workflows, data structures, and the technical approach
                are planned and agreed before development begins.
              </p>
            </div>

            <div className="rounded-xl bg-white/5 border border-cyan-400/20 p-5 space-y-2">
              <h3 className="text-lg font-semibold text-cyan-300">
                4. Development in Stages
              </h3>
              <p className="text-slate-200 leading-relaxed">
                The software is built in short stages, with regular
                demonstrations so you can see progress and give feedback early.
              </p>
            </div>

            <div className="rounded-xl bg-white/5 border border-cyan-400/20 p-5 space-y-2">
              <h3 className="text-lg font-semibold text-cyan-300">
                5. Testing
              </h3>
              <p className="text-slate-200 leading-relaxed">
                Functions, performance, security, and real-world scenarios are
                tested, and problems are fixed before launch.
              </p>
            </div>

            <div className="rounded-xl bg-white/5 border border-cyan-400/20 p-5 space-y-2">
              <h3 className="text-lg font-semibold text-cyan-300">
                6. Deployment and Data Migration
              </h3>
              <p className="text-slate-200 leading-relaxed">
                The software goes live on the chosen hosting, and existing data
                is moved in with checks for accuracy.
              </p>
            </div>

            <div className="rounded-xl bg-white/5 border border-cyan-400/20 p-5 space-y-2">
              <h3 className="text-lg font-semibold text-cyan-300">
                7. Training and Handover
              </h3>
              <p className="text-slate-200 leading-relaxed">
                Staff learn the system, and documentation is provided so
                knowledge is not locked in one person&apos;s head.
              </p>
            </div>

            <div className="rounded-xl bg-white/5 border border-cyan-400/20 p-5 space-y-2">
              <h3 className="text-lg font-semibold text-cyan-300">
                8. Support and Improvement
              </h3>
              <p className="text-slate-200 leading-relaxed">
                After launch, the software needs updates, fixes, and new
                features as the business changes.
              </p>
            </div>
          </div>
        </section>

        {/* Section: How Long Does Custom Software Take to Build? */}
        <section className="rounded-xl bg-white/5 border border-cyan-400/20 p-6 space-y-3">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            How Long Does Custom Software Take to Build?
          </h2>
          <p className="text-slate-200 leading-relaxed">
            It depends on scope and complexity. Small internal tools can take
            weeks, a focused first version of a business platform often takes a
            few months, and large systems are usually delivered in phases over a
            longer period. Starting with a limited first release gets you real
            feedback sooner and reduces risk.
          </p>
        </section>

        {/* Section: Who Owns the Code in a Custom Software Project? */}
        <section className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Who Owns the Code in a Custom Software Project?
          </h2>
          <p className="text-slate-200 leading-relaxed">
            This is one of the most important questions to settle before you
            start. Ownership should be written into the agreement.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl bg-white/5 border border-cyan-400/20 p-6 space-y-3">
              <h3 className="text-xl font-semibold text-cyan-300">
                What Should the Agreement Say?
              </h3>
              <ul className="list-disc pl-6 space-y-2 text-slate-200">
                <li>Whether you own the source code, or only receive a license to use it</li>
                <li>Who owns the design, documentation, and database structure</li>
                <li>Whether you receive the full source code and deployment details at handover</li>
                <li>What rights the developer keeps over reusable tools and libraries it already owned</li>
                <li>What happens to the code if the relationship ends</li>
              </ul>
            </div>

            <div className="rounded-xl bg-white/5 border border-cyan-400/20 p-6 space-y-3">
              <h3 className="text-xl font-semibold text-cyan-300">
                Why Does It Matter?
              </h3>
              <p className="text-slate-200 leading-relaxed">
                Without clear ownership, you can find yourself unable to change
                providers, fix problems, or move the software to other hosting
                without the original developer.
              </p>
            </div>
          </div>
        </section>

        {/* Section: How Do I Choose a Software Development Company? */}
        <section className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            How Do I Choose a Software Development Company?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl bg-white/5 border border-cyan-400/20 p-5 space-y-2">
              <h3 className="text-lg font-semibold text-cyan-300">
                Look at Relevant Experience
              </h3>
              <p className="text-slate-200 leading-relaxed">
                Ask for examples of similar projects, and speak to past clients
                about how the work was delivered and supported.
              </p>
            </div>

            <div className="rounded-xl bg-white/5 border border-cyan-400/20 p-5 space-y-2">
              <h3 className="text-lg font-semibold text-cyan-300">
                Check How They Handle Requirements
              </h3>
              <p className="text-slate-200 leading-relaxed">
                A good company asks many questions before proposing anything and
                challenges unclear requirements.
              </p>
            </div>

            <div className="rounded-xl bg-white/5 border border-cyan-400/20 p-5 space-y-2">
              <h3 className="text-lg font-semibold text-cyan-300">
                Ask Who Will Actually Build It
              </h3>
              <p className="text-slate-200 leading-relaxed">
                Find out which people will work on your project, their
                experience, and whether any work is outsourced.
              </p>
            </div>

            <div className="rounded-xl bg-white/5 border border-cyan-400/20 p-5 space-y-2">
              <h3 className="text-lg font-semibold text-cyan-300">
                Review Their Process
              </h3>
              <p className="text-slate-200 leading-relaxed">
                Look for staged delivery, regular demonstrations, testing
                practices, and clear communication.
              </p>
            </div>

            <div className="rounded-xl bg-white/5 border border-cyan-400/20 p-5 space-y-2">
              <h3 className="text-lg font-semibold text-cyan-300">
                Look at Security Practices
              </h3>
              <p className="text-slate-200 leading-relaxed">
                Ask how they protect your data, handle access, test for
                vulnerabilities, and secure the software before launch.
              </p>
            </div>

            <div className="rounded-xl bg-white/5 border border-cyan-400/20 p-5 space-y-2">
              <h3 className="text-lg font-semibold text-cyan-300">
                Confirm Ownership and Handover
              </h3>
              <p className="text-slate-200 leading-relaxed">
                Insist on clear terms for source code, documentation, hosting
                access, and training.
              </p>
            </div>

            <div className="rounded-xl bg-white/5 border border-cyan-400/20 p-5 space-y-2">
              <h3 className="text-lg font-semibold text-cyan-300">
                Ask About Support After Launch
              </h3>
              <p className="text-slate-200 leading-relaxed">
                Software needs ongoing care. Find out who fixes problems, who
                applies updates, and how quickly.
              </p>
            </div>

            <div className="rounded-xl bg-white/5 border border-cyan-400/20 p-5 space-y-2">
              <h3 className="text-lg font-semibold text-cyan-300">
                Be Careful With &ldquo;Top Company&rdquo; Lists
              </h3>
              <p className="text-slate-200 leading-relaxed">
                Rankings and lists are often paid placements or lack clear
                criteria. Judge companies on evidence, not on labels. Our guide
                on how to choose an IT solutions company gives a wider checklist
                that applies here too.
              </p>
            </div>
          </div>
        </section>

        {/* Section: What Questions Should I Ask a Software Development Company? */}
        <section className="rounded-xl bg-white/5 border border-cyan-400/20 p-6 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            What Questions Should I Ask a Software Development Company?
          </h2>
          <ol className="list-decimal pl-6 space-y-2 text-slate-200">
            <li>Can I see similar projects and speak to those clients?</li>
            <li>Who will work on my project, and what is their experience?</li>
            <li>How will you define and prioritize requirements?</li>
            <li>How will I see progress during the build?</li>
            <li>How do you test for security and quality?</li>
            <li>Who owns the source code and documentation?</li>
            <li>How will the software connect to our existing systems?</li>
            <li>What support follows launch?</li>
            <li>How do you handle changes in scope?</li>
            <li>What happens to the software if we part ways?</li>
          </ol>
        </section>

        {/* Section: What Gets Missed in Custom Software Projects */}
        <section className="rounded-xl bg-white/5 border border-cyan-400/20 p-6 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            What Gets Missed in Custom Software Projects
          </h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-200">
            <li>Starting to build before the problem and goals are clearly defined</li>
            <li>Trying to include every feature in the first release</li>
            <li>No single person on the business side who can make decisions</li>
            <li>Staff left out of the design, so the finished tool does not match daily work</li>
            <li>Source code, documentation, and hosting access not handed over</li>
            <li>Security tested at the end, or not at all</li>
            <li>No plan for data migration from existing systems</li>
            <li>No training, so the new software is ignored or misused</li>
            <li>No arrangement for updates and support after launch</li>
            <li>Software disconnected from other systems, so manual copying continues</li>
          </ul>
        </section>

        {/* Section: How Can 4Biz International Help With Custom Software Development in UAE? (Row 3: Text Left, Image Right) */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-full md:w-1/2 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                How Can 4Biz International Help With Custom Software Development
                in UAE?
              </h2>
              <p className="text-slate-200 leading-relaxed">
                4Biz International builds custom web applications, portals,
                mobile apps, and e-commerce platforms through its{" "}
                <Link
                  href="https://www.4bizinternational.com/services/web-mobile-commerce-solutions/"
                  className="text-cyan-300 underline hover:text-white"
                >
                  web, mobile, and commerce solutions
                </Link>
                , including UI/UX design, API integration, and payment gateway
                integration. We also develop custom ERP and CRM systems and work
                with platforms such as Odoo, ERPNext, and Microsoft Dynamics 365
                through our{" "}
                <Link
                  href="https://www.4bizinternational.com/services/enterprise-business-applications-erp-crm/"
                  className="text-cyan-300 underline hover:text-white"
                >
                  enterprise business applications
                </Link>
                . We work with businesses across Dubai, Abu Dhabi, and the wider
                UAE, from our offices in Dubai and Kerala.
              </p>
              <p className="text-slate-200 leading-relaxed">
                The best custom software starts with a clear problem and a
                modest first version. We would rather help you prove the idea
                with a focused release, and then grow it, than build more than
                you need on day one.
              </p>
            </div>

            <div className="w-full md:w-1/2">
              <div className="relative h-[280px] md:h-[340px] w-full overflow-hidden rounded-xl border border-cyan-400/25 shadow-lg">
                <Image
                  src="/blog/custom-software-development-uae-3.webp"
                  alt="Modern commercial skyline representing business technology across the UAE"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Section: Frequently Asked Questions */}
        <section className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl bg-white/5 border border-cyan-400/20 p-5"
              >
                <summary className="cursor-pointer list-none font-semibold text-base sm:text-lg text-cyan-300 flex items-center justify-between gap-4">
                  <span>{faq.question}</span>
                  <span className="text-slate-300 group-open:rotate-45 transition-transform text-xl leading-none">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-slate-200 leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* Call to Action Box */}
        <section className="rounded-2xl bg-gradient-to-r from-cyan-950/80 to-[#08306b]/80 border border-cyan-400/35 p-6 sm:p-8 space-y-3">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Talk to 4Biz International About Custom Software
          </h2>
          <p className="text-slate-100 leading-relaxed">
            Start with the problem, build the right first version, and grow from
            there.
          </p>
          <p className="text-sm sm:text-base font-medium text-cyan-300 pt-1">
            Phone: +971 52 792 5100 | Coverage: Dubai, Abu Dhabi, and all UAE
            Emirates, plus India (Kerala)
          </p>
        </section>
      </main>
    </div>
  );
}