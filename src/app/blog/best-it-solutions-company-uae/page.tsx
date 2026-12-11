import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Best IT Solutions Company in UAE: How to Choose | 4Biz",
  description:
    "Searching for the best IT solutions company in UAE? 4Biz International explains what to look for, questions to ask, and red flags to avoid.",
  robots: "index, follow",
  alternates: {
    canonical:
      "https://www.4bizinternational.com/blog/best-it-solutions-company-uae/",
  },
};

export default function BestITSolutionsCompanyUAEPage() {
  const publishDate = "December 11, 2026";
  const isoDate = "2026-12-11";
  const pageUrl =
    "https://www.4bizinternational.com/blog/best-it-solutions-company-uae/";
  const pageTitle =
    "How Do I Find the Right IT Solutions Company for My Business?";

  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: pageTitle,
    description:
      "Searching for the best IT solutions company in UAE? 4Biz International explains what to look for, questions to ask, and red flags to avoid.",
    datePublished: isoDate,
    dateModified: isoDate,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageUrl,
    },
    author: {
      "@type": "Organization",
      name: "4Biz International LLC",
      url: "https://www.4bizinternational.com/",
    },
    publisher: {
      "@type": "Organization",
      name: "4Biz International LLC",
      url: "https://www.4bizinternational.com/",
    },
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=80",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "1. How do I find the best IT solutions company in UAE?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Define your needs first, shortlist two or three providers with relevant experience, ask each the same questions, check references, and compare how clearly each explains its scope, security approach, and support terms.",
        },
      },
      {
        "@type": "Question",
        name: "2. What should I look for in an IT solutions company?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Relevant experience, a clear written scope, in-house expertise, strong security practices, defined support response times, integration skills, and clear ownership of your systems and data.",
        },
      },
      {
        "@type": "Question",
        name: "3. What is the difference between an IT solutions company and an IT services company?",
        acceptedAnswer: {
          "@type": "Answer",
          text: 'The terms overlap. "IT services" often means ongoing support and management, while "IT solutions" usually adds planning and building systems. Check the written scope rather than relying on the label.',
        },
      },
      {
        "@type": "Question",
        name: "4. Should I outsource my IT or hire in-house?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Smaller and growing businesses often outsource, because a provider offers a range of specialists without the cost of a full team. Larger organizations may keep an internal team and use a provider for security, infrastructure, or special projects.",
        },
      },
      {
        "@type": "Question",
        name: "5. How do I know if an IT company is trustworthy?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Look for verifiable references, a written scope, clear support terms, honest answers about who does the work, and straightforward terms on data ownership and exit.",
        },
      },
      {
        "@type": "Question",
        name: "6. Can an IT solutions company work with my existing systems?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Good providers connect to what you already use, such as your CRM, ERP, email, and website. A short assessment shows what can be linked and what might need replacing.",
        },
      },
      {
        "@type": "Question",
        name: "7. Can 4Biz International review our current IT setup?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. 4Biz International can review your systems, security, and support arrangements, and recommend priorities. Contact us to discuss your business.",
        },
      },
    ],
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
        name: pageTitle,
        item: pageUrl,
      },
    ],
  };

  const servicesTable = [
    {
      area: "Software and web",
      covers: "Custom applications, websites, mobile apps, e-commerce",
    },
    {
      area: "Business applications",
      covers: "ERP and CRM systems, sales and inventory tools",
    },
    {
      area: "Cloud and hosting",
      covers: "Hosting, cloud migration, backup, server management",
    },
    {
      area: "Digital workplace",
      covers: "Business email, Microsoft 365, Google Workspace",
    },
    {
      area: "Cybersecurity",
      covers:
        "Network, email, and endpoint protection, assessments, monitoring",
    },
    {
      area: "AI and automation",
      covers: "Chatbots, process automation, analytics",
    },
    {
      area: "Digital marketing",
      covers: "SEO, advertising, branding, social media",
    },
  ];

  const evaluationCriteria = [
    {
      title: "1. Do They Have Relevant Experience?",
      body: "Ask for examples from your industry or a similar one, and what was delivered.",
    },
    {
      title: "2. Is the Scope Clear?",
      body: "You should know exactly what is included, what is billed separately, and what is not covered.",
    },
    {
      title: "3. Is the Work Done In-House?",
      body: "Ask which services their own team delivers and which are subcontracted, and to whom.",
    },
    {
      title: "4. How Seriously Do They Treat Security?",
      body: "Security should be part of every project, not an add-on. Ask how they protect your data, who has access to your systems, and how incidents are handled.",
    },
    {
      title: "5. Are Support Terms Defined?",
      body: "Look for stated support hours, response times, and escalation paths, preferably in writing.",
    },
    {
      title: "6. Can They Integrate With What You Already Use?",
      body: "Good providers connect new systems to your existing CRM, ERP, email, and website instead of forcing a full replacement.",
    },
    {
      title: "7. How Do They Communicate?",
      body: "Find out who your main contact is, how often you will meet, and how updates and reports are shared.",
    },
    {
      title: "8. Will You Own Your Systems and Data?",
      body: "Domains, hosting accounts, source code, licenses, and administrator logins should belong to your business, with clear terms if you ever leave.",
    },
    {
      title: "9. Can You Verify Their References?",
      body: "Speak to current or past clients, and check that case studies describe real outcomes.",
    },
    {
      title: "10. Can They Grow With You?",
      body: "Ask how the arrangement changes as you add staff, branches, systems, or services.",
    },
  ];

  const questionsToAsk = [
    "What exactly will you deliver, and what is not included?",
    "Who will work on our account, and what is their experience?",
    "Which parts of the work are done by your own team?",
    "How do you handle security and access to our data?",
    "What are your support hours and response times?",
    "Who owns the code, licenses, domains, and login details?",
    "Can you show results from a business similar to ours in UAE?",
    "How will you connect with the systems we already use?",
    "What does the first 90 days look like?",
    "What happens to our systems and data if we end the agreement?",
  ];

  const redFlags = [
    "Vague promises with no written scope",
    'Claims of being "number one" with no source',
    "Reluctance to share references or explain who does the work",
    "Hidden subcontracting of core services",
    "No clear answer on data ownership or exit terms",
    'Support described as "fast" with no stated response times',
    "Security treated as an optional extra",
    "Pressure to sign quickly or to commit to a long term before a trial phase",
    "One-size-fits-all proposals that ignore your business",
    "Lock-in, where only the provider can access or change your systems",
  ];

  const comparisonRows = [
    {
      factor: "Coordination",
      fullService: "One team and one plan",
      specialists: "You manage each vendor",
    },
    {
      factor: "Accountability",
      fullService: "One party responsible",
      specialists: "Responsibility can be split between vendors",
    },
    {
      factor: "Depth in one area",
      fullService: "Varies by service",
      specialists: "Often very deep",
    },
    {
      factor: "Integration between systems",
      fullService: "Planned together",
      specialists: "Depends on vendors cooperating",
    },
    {
      factor: "Best fit",
      fullService: "Growing businesses without a large IT team",
      specialists:
        "Businesses with a strong in-house team or one specialist need",
    },
  ];

  const processSteps = [
    {
      title: "1. Discovery and Assessment",
      body: "The provider reviews your systems, risks, and goals before recommending anything.",
    },
    {
      title: "2. Scope and Agreement",
      body: "Services, responsibilities, support terms, and ownership are written down.",
    },
    {
      title: "3. Planning and Setup",
      body: "The provider designs the solution, sets up the foundation, and agrees timelines.",
    },
    {
      title: "4. Delivery and Migration",
      body: "Systems are built, connected, and moved in stages, with testing before go-live.",
    },
    {
      title: "5. Training and Handover",
      body: "Your team learns how to use the systems, and documentation is provided.",
    },
    {
      title: "6. Ongoing Support and Review",
      body: "Regular reviews cover performance, security, and what to improve next.",
    },
  ];

  const missedItems = [
    "Choosing from a list ranking or a polished pitch instead of relevant evidence",
    "Not asking who will do the work after the sales meeting",
    "Agreeing to a scope without knowing what is excluded",
    "Treating security as the provider's problem alone, with no internal rules",
    "Not securing ownership of domains, accounts, code, and licenses",
    "Assuming support is available around the clock when it is not",
    "Skipping reference checks",
    "Letting several vendors work on connected systems with nobody coordinating them",
    "Never reviewing the arrangement as the business grows",
  ];

  const faqs = [
    {
      q: "1. How do I find the best IT solutions company in UAE?",
      a: "Define your needs first, shortlist two or three providers with relevant experience, ask each the same questions, check references, and compare how clearly each explains its scope, security approach, and support terms.",
    },
    {
      q: "2. What should I look for in an IT solutions company?",
      a: "Relevant experience, a clear written scope, in-house expertise, strong security practices, defined support response times, integration skills, and clear ownership of your systems and data.",
    },
    {
      q: "3. What is the difference between an IT solutions company and an IT services company?",
      a: 'The terms overlap. "IT services" often means ongoing support and management, while "IT solutions" usually adds planning and building systems. Check the written scope rather than relying on the label.',
    },
    {
      q: "4. Should I outsource my IT or hire in-house?",
      a: "Smaller and growing businesses often outsource, because a provider offers a range of specialists without the cost of a full team. Larger organizations may keep an internal team and use a provider for security, infrastructure, or special projects.",
    },
    {
      q: "5. How do I know if an IT company is trustworthy?",
      a: "Look for verifiable references, a written scope, clear support terms, honest answers about who does the work, and straightforward terms on data ownership and exit.",
    },
    {
      q: "6. Can an IT solutions company work with my existing systems?",
      a: "Good providers connect to what you already use, such as your CRM, ERP, email, and website. A short assessment shows what can be linked and what might need replacing.",
    },
    {
      q: "7. Can 4Biz International review our current IT setup?",
      a: "Yes. 4Biz International can review your systems, security, and support arrangements, and recommend priorities. Contact us to discuss your business.",
    },
  ];

  return (
    <div
      className="min-h-screen text-slate-100 selection:bg-cyan-400 selection:text-slate-950"
      style={{
        background:
          "linear-gradient(135deg, #06112c 0%, #0c1b40 45%, #08306b 100%)",
      }}
    >
      {/* Structured JSON-LD Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Full-Width Hero Section */}
      <header className="relative w-full overflow-hidden pt-28 sm:pt-32 md:pt-36 lg:pt-40 pb-14 md:pb-20 border-b border-white/10">
        <Image
          src="/blog/best-it-solutions-company-uae-1.webp"
          alt="Dubai skyline representing enterprise IT solutions across the UAE"
          fill
          priority
          className="object-cover opacity-65"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06112c]/90 via-[#0c1b40]/80 to-[#08306b]/70 z-0" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Responsive Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 break-words leading-relaxed text-xs sm:text-sm text-slate-300"
          >
            <Link
              href="https://www.4bizinternational.com/"
              className="text-slate-300 hover:text-cyan-300 transition-colors"
            >
              Home
            </Link>
            <span aria-hidden="true" className="text-slate-400">
              /
            </span>
            <Link
              href="https://www.4bizinternational.com/blog/"
              className="text-slate-300 hover:text-cyan-300 transition-colors"
            >
              Blog
            </Link>
            <span aria-hidden="true" className="text-slate-400">
              /
            </span>
            <span className="text-cyan-300 font-medium break-words">
              {pageTitle}
            </span>
          </nav>

          {/* Main H1 */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight mb-6">
            {pageTitle}
          </h1>

          {/* Author & Publish Date Bar */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-200 border-t border-white/15 pt-4">
            <div>
              <span className="text-slate-300">By </span>
              <a
                href="https://www.4bizinternational.com/"
                className="font-semibold text-cyan-300 hover:text-white underline decoration-cyan-400/50 underline-offset-4 transition-colors"
              >
                4Biz International LLC
              </a>
            </div>
            <span className="hidden sm:inline text-slate-500">•</span>
            <div>
              <span className="text-slate-300">Published: </span>
              <time dateTime={isoDate} className="text-white font-medium">
                {publishDate}
              </time>
            </div>
          </div>
        </div>
      </header>

      {/* Main Single-Column Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-14">
        {/* Quick Answer & Opening Introduction */}
        <section className="space-y-6">
          <div className="rounded-2xl border border-cyan-400/30 bg-white/[0.06] backdrop-blur-sm p-6 sm:p-8 shadow-lg">
            <p className="text-base sm:text-lg text-slate-100 leading-relaxed">
              <strong className="text-cyan-300 font-semibold">
                Quick answer:
              </strong>{" "}
              There is no single &quot;best&quot; IT solutions company in UAE,
              because the best one is the company whose strengths match your
              business. Judge providers on ten things: relevant experience, a
              clear scope of services, in-house expertise, security practices,
              defined support terms, integration skills, communication,
              ownership of your systems and data, verifiable references, and a
              plan that grows with you. Shortlist two or three companies, ask
              each the same questions, and compare how clearly they answer.
            </p>
          </div>

          <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
            Searching &quot;best IT solutions company in UAE&quot; gives you
            long lists, rankings, and websites that all describe themselves in
            similar words. That makes it hard to tell who will actually serve
            your business well. At 4Biz International, we talk with companies
            across UAE that have worked with IT providers before, and the same
            lessons come up each time. This guide shows how to evaluate any
            provider, including us, so you decide on evidence instead of claims.
          </p>
        </section>

        {/* Row 1 (Text on Left, Image on Right): What Does an IT Solutions Company Actually Do? */}
        <section className="space-y-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-full md:w-1/2 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
                What Does an IT Solutions Company Actually Do?
              </h2>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                An IT solutions company designs, builds, runs, and protects the
                technology a business depends on. Instead of selling one
                product, it covers several connected areas so your systems work
                together.
              </p>
            </div>

            <div className="w-full md:w-1/2">
              <div className="relative w-full h-[280px] md:h-[320px] rounded-2xl overflow-hidden border border-white/15 shadow-xl">
                <Image
                  src="/blog/best-it-solutions-company-uae-2.webp"
                  alt="IT solutions engineers planning enterprise software and cloud infrastructure"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* H3 + Responsive Services Table */}
          <div className="space-y-4">
            <h3 className="text-xl sm:text-2xl font-semibold text-cyan-300">
              What Services Does a Full-Service IT Solutions Company Offer?
            </h3>

            <div className="overflow-x-auto rounded-xl border border-white/15 bg-white/[0.04]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/15 bg-white/[0.07]">
                    <th className="py-3.5 px-5 text-sm sm:text-base font-semibold text-cyan-300">
                      Area
                    </th>
                    <th className="py-3.5 px-5 text-sm sm:text-base font-semibold text-cyan-300">
                      What It Covers
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-sm sm:text-base">
                  {servicesTable.map((row) => (
                    <tr
                      key={row.area}
                      className="hover:bg-white/[0.04] transition-colors"
                    >
                      <td className="py-3.5 px-5 font-medium text-white whitespace-nowrap">
                        {row.area}
                      </td>
                      <td className="py-3.5 px-5 text-slate-200">
                        {row.covers}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              Not every provider covers all of these, and that is fine, as long
              as you know what you are buying.
            </p>
          </div>

          {/* Sub-questions under What Does an IT Solutions Company Actually Do */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-6 space-y-3">
              <h3 className="text-lg sm:text-xl font-semibold text-white">
                What Is the Difference Between an IT Solutions Company and an IT
                Consulting Company?
              </h3>
              <p className="text-slate-200 leading-relaxed">
                Consulting focuses on advice and strategy. A solutions company
                usually advises, builds, and supports the systems as well. Many
                companies do both, so ask what happens after the advice stage.
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-6 space-y-3">
              <h3 className="text-lg sm:text-xl font-semibold text-white">
                What Is the Difference Between an IT Solutions Company and an IT
                Support Provider?
              </h3>
              <p className="text-slate-200 leading-relaxed">
                Support providers mainly fix problems and keep existing systems
                running. A solutions company also plans and delivers new systems
                and improvements. Our guide to managed IT services in UAE
                explains the support side in more detail.
              </p>
            </div>
          </div>
        </section>

        {/* Row 2 (Image on Left, Text on Right via flex-row-reverse): What Does "Best" Really Mean When Choosing an IT Company? */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row-reverse items-center gap-8">
            <div className="w-full md:w-1/2 space-y-5">
              <h2 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
                What Does &quot;Best&quot; Really Mean When Choosing an IT
                Company?
              </h2>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                &quot;Best&quot; depends on your size, industry, systems, and
                goals. A provider that is excellent for a large enterprise
                rollout may be the wrong fit for a growing business that needs
                hands-on support, and the reverse is also true.
              </p>

              <div className="space-y-2">
                <h3 className="text-lg sm:text-xl font-semibold text-cyan-300">
                  Are &quot;Top 10 IT Companies&quot; Lists Reliable?
                </h3>
                <p className="text-slate-200 leading-relaxed">
                  Treat them with caution. Many lists are paid placements or are
                  compiled without clear criteria. Use them to collect names,
                  then evaluate each company yourself.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg sm:text-xl font-semibold text-cyan-300">
                  Does a Bigger Company Mean Better Service?
                </h3>
                <p className="text-slate-200 leading-relaxed">
                  Not necessarily. Larger firms offer scale and structure, while
                  smaller ones often give more senior attention. What matters is
                  who will actually work on your account and how much priority
                  you will have.
                </p>
              </div>
            </div>

            <div className="w-full md:w-1/2">
              <div className="relative w-full h-[300px] md:h-[360px] rounded-2xl overflow-hidden border border-white/15 shadow-xl">
                <Image
                  src="/blog/best-it-solutions-company-uae-3.webp"
                  alt="Business leadership evaluating technology partners in a strategy meeting"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Section: How Do I Choose an IT Solutions Company? 10 Criteria to Judge By */}
        <section className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
            How Do I Choose an IT Solutions Company? 10 Criteria to Judge By
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {evaluationCriteria.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-white/10 bg-white/[0.04] p-5 sm:p-6 space-y-2"
              >
                <h3 className="text-lg sm:text-xl font-semibold text-cyan-300">
                  {item.title}
                </h3>
                <p className="text-slate-200 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section: What Questions Should I Ask an IT Company Before Hiring? */}
        <section className="space-y-5">
          <h2 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
            What Questions Should I Ask an IT Company Before Hiring?
          </h2>

          <div className="rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:p-8">
            <ol className="list-decimal list-inside space-y-3 text-base sm:text-lg text-slate-100">
              {questionsToAsk.map((question) => (
                <li key={question} className="leading-relaxed">
                  {question}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Section: What Are the Red Flags When Choosing an IT Company? */}
        <section className="space-y-5">
          <h2 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
            What Are the Red Flags When Choosing an IT Company?
          </h2>

          <div className="rounded-2xl border border-rose-400/25 bg-white/[0.04] p-6 sm:p-8">
            <ul className="list-disc list-inside space-y-3 text-base sm:text-lg text-slate-100">
              {redFlags.map((flag) => (
                <li key={flag} className="leading-relaxed">
                  {flag}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Section: Should I Choose One Provider or Several Specialists? */}
        <section className="space-y-5">
          <h2 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
            Should I Choose One Provider or Several Specialists?
          </h2>

          <div className="overflow-x-auto rounded-xl border border-white/15 bg-white/[0.04]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/15 bg-white/[0.07]">
                  <th className="py-3.5 px-5 text-sm sm:text-base font-semibold text-cyan-300">
                    Factor
                  </th>
                  <th className="py-3.5 px-5 text-sm sm:text-base font-semibold text-cyan-300">
                    One Full-Service Provider
                  </th>
                  <th className="py-3.5 px-5 text-sm sm:text-base font-semibold text-cyan-300">
                    Several Specialists
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm sm:text-base">
                {comparisonRows.map((row) => (
                  <tr
                    key={row.factor}
                    className="hover:bg-white/[0.04] transition-colors"
                  >
                    <td className="py-3.5 px-5 font-medium text-white">
                      {row.factor}
                    </td>
                    <td className="py-3.5 px-5 text-slate-200">
                      {row.fullService}
                    </td>
                    <td className="py-3.5 px-5 text-slate-200">
                      {row.specialists}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
            Many businesses combine both, using one main provider for most work
            and a specialist for a narrow, demanding task.
          </p>
        </section>

        {/* Section: How Does Working With an IT Solutions Company Usually Go? */}
        <section className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
            How Does Working With an IT Solutions Company Usually Go?
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {processSteps.map((step) => (
              <div
                key={step.title}
                className="rounded-xl border border-white/10 bg-white/[0.04] p-5 space-y-2"
              >
                <h3 className="text-lg font-semibold text-cyan-300">
                  {step.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section: What Gets Missed When Businesses Choose an IT Company */}
        <section className="space-y-5">
          <h2 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
            What Gets Missed When Businesses Choose an IT Company
          </h2>

          <div className="rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:p-8">
            <ul className="list-disc list-inside space-y-3 text-base sm:text-lg text-slate-100">
              {missedItems.map((missed) => (
                <li key={missed} className="leading-relaxed">
                  {missed}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Row 3 (Text on Left, Image on Right): How Does 4Biz International Approach IT Solutions in UAE? */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-full md:w-1/2 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
                How Does 4Biz International Approach IT Solutions in UAE?
              </h2>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                4Biz International delivers IT solutions across eight service
                areas, covering web, mobile, and commerce, digital workplace,
                ERP and CRM, digital growth and marketing, communication and
                engagement, cloud, hosting, and infrastructure, cybersecurity,
                and digital transformation. You can see all of them on our{" "}
                <a
                  href="https://www.4bizinternational.com/services/"
                  className="text-cyan-300 hover:text-white underline decoration-cyan-400/60 underline-offset-4 font-medium transition-colors"
                >
                  services page
                </a>
                , and our{" "}
                <a
                  href="https://www.4bizinternational.com/services/digital-transformation-emerging-technologies/"
                  className="text-cyan-300 hover:text-white underline decoration-cyan-400/60 underline-offset-4 font-medium transition-colors"
                >
                  digital transformation and emerging technologies
                </a>{" "}
                solutions cover AI, automation, analytics, and technology
                consulting. We work with businesses across Dubai, Abu Dhabi, and
                the wider UAE, from our offices in Dubai and Kerala.
              </p>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                We would rather you choose a provider on evidence than on
                claims. Use the criteria and questions in this guide with every
                company you consider, including us.
              </p>
            </div>

            <div className="w-full md:w-1/2">
              <div className="relative w-full h-[300px] md:h-[360px] rounded-2xl overflow-hidden border border-white/15 shadow-xl">
                <Image
                  src="/blog/best-it-solutions-company-uae-1.webp"
                  alt="Digital transformation, cloud infrastructure, and enterprise technology architecture"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Frequently Asked Questions (Native <details>/<summary>) */}
        <section className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
            Frequently Asked Questions
          </h2>

          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-xl border border-white/15 bg-white/[0.04] open:bg-white/[0.07] transition-colors"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 sm:p-6 text-left">
                  <h4 className="text-base sm:text-lg font-semibold text-white group-hover:text-cyan-300 transition-colors">
                    {faq.q}
                  </h4>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-cyan-300 text-xl font-bold transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0 text-slate-200 text-base leading-relaxed border-t border-white/10 mt-1 pt-4">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* Closing Contact Block */}
        <section className="rounded-2xl border border-cyan-400/30 bg-white/[0.07] p-6 sm:p-10 space-y-4 shadow-xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Talk to 4Biz International About Your IT Needs
          </h2>
          <p className="text-base sm:text-lg text-slate-100 leading-relaxed">
            Choose on evidence. Start with a conversation about your goals.
          </p>
          <p className="text-base sm:text-lg text-cyan-300 font-medium leading-relaxed">
            Phone:{" "}
            <a
              href="tel:+971527925100"
              className="hover:text-white underline decoration-cyan-400/60 underline-offset-4"
            >
              +971 52 792 5100
            </a>{" "}
            | Coverage: Dubai, Abu Dhabi, and all UAE Emirates, plus India
            (Kerala)
          </p>
        </section>
      </main>
    </div>
  );
}