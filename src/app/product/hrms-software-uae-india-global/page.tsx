import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight, ArrowUpRight, BadgeCheck, Banknote, Bot, BriefcaseBusiness,
  CalendarCheck, Check, CheckCircle2, Clock3, FileCheck2, FileText, Globe2,
  HeartHandshake, Laptop, MapPin, MessageCircle, ScanQrCode,
  ShieldCheck, Smartphone, Users, Wallet, Workflow, Zap
} from "lucide-react";

const SITE_URL = "https://www.4bizinternational.com";
const PAGE_URL = `${SITE_URL}/product/hrms-software-uae-india-global/`;

export const metadata: Metadata = {
  title: "4Biz HRMS | Global HRMS Software for UAE, India & Worldwide — HR & Payroll",
  description:
    "4Biz HRMS is AI-powered HR and payroll software for companies worldwide — UAE, Dubai, India, GCC, UK, EU, US and APAC. Manage mobile attendance, leave, AED, INR, USD, GBP and EUR payroll, gratuity, global compliance and QR-verified HR letters in one system. Request a free demo.",
  keywords: [
    "HRMS software UAE", "HRMS software Dubai", "HRMS software India",
    "global HRMS software", "HR and payroll software UAE",
    "human resource management software", "employee attendance management software",
    "payroll management software UAE", "multi-country payroll software",
    "leave management system", "AI-powered HRMS software",
    "multi-branch HRMS software", "employee self-service portal",
    "end-of-service gratuity software", "HRMS software for global companies",
    "payroll software AED INR USD GBP EUR"
  ],
  alternates: { canonical: PAGE_URL },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    siteName: "4Biz International",
    locale: "en_AE",
    title: "4Biz HRMS | One Global HR & Payroll System for UAE, India & Beyond",
    description:
      "Bring attendance, leave, multi-currency payroll, employee self-service and AI-powered HR support together with 4Biz HRMS — built for global teams.",
    images: [
      {
        url: "/products/4biz-hrms-preview.svg",
        width: 1200,
        height: 800,
        alt: "4Biz HRMS global workforce management dashboard preview"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "4Biz HRMS | Global HRMS Software for UAE, India & Worldwide",
    description:
      "One connected HR platform for mobile attendance, multi-currency payroll (AED, INR, USD, GBP, EUR), leave, gratuity and AI employee support.",
    images: ["/products/4biz-hrms-preview.svg"]
  }
};

const features = [
  { icon: CalendarCheck, number: "01", title: "Employee attendance management", text: "See the working day clearly, from mobile check-ins to the monthly attendance calendar — across every office and time zone.", points: ["Phone check-in with time and location", "Shift, break and late marking", "Automatic check-in and check-out reminders", "Attendance corrections routed for approval"] },
  { icon: BriefcaseBusiness, number: "02", title: "Leave management for global teams", text: "Give employees a live view of their leave balance and keep approvals moving across countries and branches.", points: ["Annual, sick, maternity and other leave types", "Live balance before a request is submitted", "Mobile leave requests and manager approvals", "Paid and unpaid days reflected in payroll"] },
  { icon: Wallet, number: "03", title: "Payroll management in AED, INR, USD & more", text: "Run monthly payroll through a guided process, with checks before payslips are released in the currencies you operate in.", points: ["Automatic part-month salary calculations", "Paid and unpaid leave synchronization", "Salary advance repayments and deductions", "Pre-release checks and branded PDF payslips"] },
  { icon: Banknote, number: "04", title: "Gratuity, advances & expenses", text: "Keep employee financial items together from monthly claims to final settlement.", points: ["Gratuity accrued to date", "Final settlement statements", "Expense claims with receipt uploads", "Salary advances and automatic repayments"] },
  { icon: ScanQrCode, number: "05", title: "HR letters with QR verification", text: "Create official employee letters on company letterhead and make authenticity easy to check anywhere in the world.", points: ["20 types of HR letters", "Salary certificates, NOCs and experience letters", "One-page PDF documents", "Scannable QR code for third-party verification"] },
  { icon: FileCheck2, number: "06", title: "Employee documents & asset records", text: "Keep essential employee information and renewal dates visible to the people responsible.", points: ["Employee profiles and photographs", "Passport, visa and contract records", "Alerts before documents expire", "Company asset register"] },
  { icon: Users, number: "07", title: "Hiring to leaving — full lifecycle", text: "Connect recruitment and onboarding with the employee journey that follows.", points: ["Job openings and candidate applications", "AI-assisted CV screening and first interviews", "Offer letters and digital acceptance", "Onboarding, probation, reviews, transfers and exits"] },
  { icon: Smartphone, number: "08", title: "Employee self-service portal", text: "A personal HR workspace that opens in a phone browser, without an app-store download.", points: ["Today's attendance and leave balance", "Payslips, HR letters and requests", "Alerts and reminders on the phone", "Add the portal to the home screen"] },
  { icon: Bot, number: "09", title: "AI-powered HR assistant", text: "Employees can ask everyday HR questions in plain language and get answers from their own records.", points: ["Built into the employee portal", "Answers questions such as \u201cHow many leave days do I have?\u201d", "Reduces repetitive HR enquiries", "AI interview scoring and candidate insights"] },
  { icon: Globe2, number: "10", title: "Multi-branch & multi-country operations", text: "Manage teams across countries with local settings for each office and branch.", points: ["Separate time zones and multi-currency support", "Branch-specific holidays and calendars", "Country-specific leave and gratuity rules", "One consolidated view for leadership"] },
  { icon: MessageCircle, number: "11", title: "Announcements & employee engagement", text: "Keep teams informed and make it easier for people to share feedback.", points: ["Announcements with read confirmation", "Anonymous surveys and suggestion box", "Birthdays and work anniversaries", "A shared channel for company updates"] },
  { icon: ShieldCheck, number: "12", title: "Dashboards, reports & access controls", text: "Give every role the information it needs while keeping sensitive records appropriately restricted.", points: ["HR dashboard, manager team view and owner overview", "Spreadsheet exports for accounts and auditors", "Role-based access permissions", "Two-step admin sign-in and change audit trail"] }
];

const faqs = [
  ["What is HRMS software?", "HRMS (Human Resource Management Software) is a unified digital system for employee records, attendance, leave, payroll, documents and HR letters. It replaces disconnected spreadsheets with coordinated workflows and self-service for employees, managers, HR teams and business owners."],
  ["Can 4Biz HRMS manage employees across multiple countries?", "Yes. 4Biz HRMS supports teams across the UAE, India, GCC, UK, EU, US, APAC and other regions in one system, with separate time zones, currencies (AED, INR, USD, GBP, EUR and more), office holidays, leave policies and country-specific gratuity and settlement rules."],
  ["How does the AI-powered HR assistant work?", "The AI HR assistant is built into the employee portal. Employees can ask questions in everyday language, such as how many leave days they have, and receive answers based on their own HR records."],
  ["Do employees need to download an app?", "No app-store download is required. Employees open the self-service portal in a mobile browser and can add it to their phone home screen for quick access to attendance, leave, payslips and HR letters."],
  ["How are HR letters verified?", "Supported HR letters are generated as one-page PDFs on company letterhead with a scannable QR code. A recipient can scan the code to check that the letter is genuine."],
  ["Does 4Biz HRMS handle payroll in multiple currencies?", "Yes. Payroll can be run in AED, INR, USD, GBP, EUR and other configured currencies, with automatic part-month calculations, leave synchronization, advances, deductions and pre-release checks."]
] as const;

const roles = [
  { title: "Employees", icon: Smartphone, text: "Check in and out, request leave, upload expense receipts, view payslips, request letters and ask the AI HR assistant." },
  { title: "Managers", icon: Users, text: "Review daily attendance, approve leave and handle attendance corrections from mobile or desktop." },
  { title: "HR teams", icon: BriefcaseBusiness, text: "Manage profiles, documents, expiry alerts, leave rules, payroll, letters and hiring-to-exit workflows." },
  { title: "Accounts & auditors", icon: FileText, text: "Export payroll and attendance figures for reconciliation, reporting and audit checks." },
  { title: "Business owners", icon: Laptop, text: "See workforce summaries, salary costs and pending approvals, and make decisions while away from the desk." },
  { title: "Compliance & admins", icon: ShieldCheck, text: "Enforce role-based permissions, two-step sign-in, document expiry alerts and audit trails." }
];

const industries = [
  { t: "Small & medium businesses", d: "Browser-based employee access without app-store friction." },
  { t: "Retail & hospitality", d: "Shift visibility, breaks, late marking and branch calendars." },
  { t: "Trading, logistics & distribution", d: "Mobile check-ins, expense receipts and central employee records." },
  { t: "Contracting & field services", d: "Attendance corrections, document expiry alerts and advances." },
  { t: "Corporate & professional services", d: "Lifecycle HR, self-service, QR letters and audit-ready exports." },
  { t: "Multi-country enterprises", d: "Unified oversight across global offices with local rules." }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "4Biz International LLC",
      url: SITE_URL
    },
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "4Biz HRMS | Global HRMS Software for UAE, India & Worldwide",
      description: "AI-powered HR and payroll software for companies operating globally, including the UAE, India, GCC, UK, EU, US and APAC.",
      inLanguage: "en",
      isPartOf: { "@id": `${SITE_URL}/#website` }
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Products", item: `${SITE_URL}/product/` },
        { "@type": "ListItem", position: 3, name: "HRMS Software UAE, India & Global", item: PAGE_URL }
      ]
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${PAGE_URL}#software`,
      name: "4Biz HRMS",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web browser, mobile browser",
      description:
        "Human resource management software for attendance, leave, multi-currency payroll, gratuity, employee documents, HR letters and AI-assisted employee self-service across global teams.",
      url: PAGE_URL,
      image: `${SITE_URL}/products/4biz-hrms-preview.svg`,
      offers: {
        "@type": "Offer",
        description: "Subscription pricing is customized; request a tailored quotation."
      },
      publisher: { "@id": `${SITE_URL}/#organization` },
      areaServed: [
        { "@type": "Country", name: "United Arab Emirates" },
        { "@type": "Country", name: "India" },
        { "@type": "Country", name: "Saudi Arabia" },
        { "@type": "Country", name: "Qatar" },
        { "@type": "Country", name: "United Kingdom" },
        { "@type": "Country", name: "United States" },
        { "@type": "Country", name: "Singapore" },
        { "@type": "Country", name: "Australia" }
      ],
      availableLanguage: ["en"]
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      mainEntity: faqs.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer }
      }))
    }
  ]
};

function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="hrms-eyebrow mb-4 text-xs font-bold uppercase tracking-[.22em] text-blue-700">
      {children}
    </p>
  );
}

function HeroBreadcrumb() {
  return (
    <nav
      aria-label="Breadcrumb"
      className="hrms-breadcrumb mb-4 flex w-full min-w-0 items-center justify-start"
    >
      <ol className="flex min-w-0 flex-wrap items-center justify-start gap-x-2 gap-y-1.5 text-xs font-medium text-blue-100 sm:text-sm">
        <li className="min-w-0">
          <Link
            href="/"
            className="hrms-breadcrumb-link transition-colors hover:text-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
          >
            Home
          </Link>
        </li>
        <li aria-hidden="true" className="shrink-0 text-cyan-300/75">/</li>
        <li className="min-w-0">
          <Link
            href="/product/"
            className="hrms-breadcrumb-link transition-colors hover:text-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
          >
            Products
          </Link>
        </li>
        <li aria-hidden="true" className="shrink-0 text-cyan-300/75">/</li>
        <li className="min-w-0 max-w-full">
          <span
            aria-current="page"
            className="hrms-breadcrumb-current inline-flex items-center rounded-full border border-cyan-300/35 bg-cyan-300/12 px-3 py-1 text-cyan-100"
          >
            HRMS Software UAE, India &amp; Global
          </span>
        </li>
      </ol>
    </nav>
  );
}

function ScrollMotionScript() {
  const script = `
    (function(){
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.querySelectorAll('.hrms-reveal').forEach(function(el){ el.setAttribute('data-visible','1'); });
        return;
      }
      var bar = document.getElementById('hrms-scroll-progress');
      var root = document.documentElement;
      var ticking = false;
      function updateScroll(){
        ticking = false;
        var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        var p = Math.min(1, Math.max(0, window.scrollY / max));
        root.style.setProperty('--hrms-progress', p.toFixed(4));
        if (bar) bar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
      }
      window.addEventListener('scroll', function(){
        if (!ticking) { ticking = true; window.requestAnimationFrame(updateScroll); }
      }, { passive: true });
      updateScroll();

      var items = document.querySelectorAll('.hrms-reveal');
      if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function(entries){
          entries.forEach(function(entry){
            if (entry.isIntersecting) {
              entry.target.setAttribute('data-visible', '1');
              io.unobserve(entry.target);
            }
          });
        }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
        items.forEach(function(el){ io.observe(el); });
      } else {
        items.forEach(function(el){ el.setAttribute('data-visible', '1'); });
      }
    })();
  `;
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}

export default function HrmsProductPage() {
  return (
    <main
      id="main-content"
      className="hrms-page relative w-full overflow-x-clip bg-[#f8fbff] text-[#14213d] antialiased selection:bg-cyan-300 selection:text-[#07112d]"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c")
        }}
      />
      <ScrollMotionScript />

      <style>{`
        .hrms-page { --hrms-progress: 0; }
        .hrms-scroll-track {
          position: fixed; top: 0; left: 0; right: 0; height: 3px; z-index: 60;
          pointer-events: none; background: rgba(7, 17, 45, 0.14);
        }
        .hrms-scroll-bar {
          height: 100%; width: 100%; transform-origin: 0 50%;
          transform: scaleX(var(--hrms-progress));
          background: linear-gradient(90deg, #22d3ee, #3b82f6, #a78bfa);
          will-change: transform;
        }
        .hrms-reveal {
          opacity: 0;
          transform: translate3d(0, 22px, 0) scale(0.985);
          transition: opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1), transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform, opacity;
        }
        .hrms-reveal[data-visible="1"] {
          opacity: 1;
          transform: translate3d(0, 0, 0) scale(1);
        }
        @keyframes hrmsFloatSlow {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, -8px, 0); }
        }
        .hrms-float { animation: hrmsFloatSlow 7s ease-in-out infinite; will-change: transform; }
        .hrms-orb { will-change: transform; }
        .hrms-media {
          position: relative; width: 100%; aspect-ratio: 3 / 2;
          overflow: hidden; border-radius: 1.5rem;
        }
        .hrms-media img { width: 100%; height: 100%; object-fit: cover; display: block; }
        @media (prefers-reduced-motion: reduce) {
          .hrms-reveal, .hrms-reveal[data-visible="1"] { opacity: 1; transform: none; transition: none; }
          .hrms-float { animation: none; }
          .hrms-scroll-track { display: none; }
        }
      `}</style>

      <div aria-hidden="true" className="hrms-scroll-track">
        <div id="hrms-scroll-progress" className="hrms-scroll-bar" />
      </div>

      {/* ================= HERO: text left / visual right ================= */}
      <section className="hrms-dark-section hrms-hero relative isolate overflow-x-clip bg-[#07112d] pt-14 text-white sm:pt-16 lg:pt-20">
        <div
          aria-hidden="true"
          className="hrms-grid-drift pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.045) 1px,transparent 1px)",
            backgroundSize: "54px 54px"
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 h-[34rem] w-[34rem] rounded-full bg-blue-600/30 blur-[110px] hrms-orb hrms-orb-primary"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-52 left-0 h-[28rem] w-[40rem] rounded-full bg-cyan-500/15 blur-[100px] hrms-orb hrms-orb-secondary"
        />

        <div className="hrms-hero-inner relative mx-auto grid max-w-7xl items-center gap-7 px-4 pb-11 pt-1 sm:gap-9 sm:px-7 sm:pb-14 lg:grid-cols-[1.03fr_.97fr] lg:gap-12 lg:px-10 lg:pb-18">
          <div className="min-w-0 max-w-2xl">
            <HeroBreadcrumb />

            <h1 className="max-w-3xl text-[clamp(2.35rem,5.8vw,5.1rem)] font-semibold leading-[1.04] tracking-[-.04em] text-white">
              HR that moves with{" "}
              <span className="bg-gradient-to-r from-cyan-200 via-sky-200 to-indigo-200 bg-clip-text text-transparent">
                your people.
              </span>
            </h1>

            <p className="mt-4 text-lg font-medium text-sky-100 sm:text-xl">
              People. Process. Progress.
            </p>
            <p className="mt-3 max-w-xl text-base leading-7 text-slate-100 sm:text-lg sm:leading-8">
              One connected HRMS for companies anywhere in the world — from the UAE and India to the GCC, UK, EU, US and APAC. Bring attendance, leave, multi-currency payroll (AED, INR, USD, GBP, EUR), employee documents and everyday HR requests into one clear workspace.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/contact/"
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-cyan-300 px-7 py-3.5 text-sm font-bold text-[#07112d] shadow-[0_12px_36px_rgba(34,211,238,.24)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300 hrms-animated-cta"
              >
                Request a free demo <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href="#hrms-features"
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/[.08] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
              >
                Explore features <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2.5 text-sm text-slate-100">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-300" /> No app-store download
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-300" /> AED, INR, USD &amp; more
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-300" /> Built for global branches
              </span>
            </div>
          </div>

          <div className="hrms-preview relative mx-auto w-full max-w-[610px] hrms-float">
            <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-blue-500/25 via-cyan-300/10 to-violet-500/20 blur-2xl" />
            <div className="hrms-light-panel relative overflow-hidden rounded-[1.7rem] border border-white/15 bg-[#f8faff] p-3 text-[#15213b] shadow-[0_35px_100px_rgba(0,0,0,.4)] sm:rounded-[2rem] sm:p-4">
              <div className="flex items-center justify-between border-b border-slate-200 px-2 pb-3">
                <div className="flex items-center gap-2">
                  <span className="grid h-8 w-8 place-items-center rounded-xl bg-blue-700 text-sm font-black text-white">4b</span>
                  <span className="text-sm font-bold text-[#15213b]">
                    4biz <span className="font-normal text-slate-600">HRMS</span>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-800">
                    ● SYSTEM LIVE
                  </span>
                  <span className="h-8 w-8 rounded-full bg-slate-100" />
                </div>
              </div>
              <div className="grid grid-cols-[42px_1fr] gap-3 pt-3">
                <div className="flex flex-col items-center gap-4 rounded-xl bg-[#edf2ff] py-4 text-blue-700">
                  <Workflow className="h-4 w-4" />
                  <Users className="h-4 w-4" />
                  <CalendarCheck className="h-4 w-4" />
                  <Wallet className="h-4 w-4" />
                  <FileText className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Company overview</p>
                      <p className="mt-1 text-base font-bold text-[#15213b] sm:text-lg">Good morning, team</p>
                    </div>
                    <span className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[10px] font-semibold text-slate-700">
                      December overview⌄
                    </span>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {[
                      ["TEAM MEMBERS", "128"],
                      ["PRESENT TODAY", "116"],
                      ["ON LEAVE", "08"],
                      ["PENDING", "04"]
                    ].map(([label, value], i) => (
                      <div key={label} className="rounded-xl border border-slate-200 bg-white p-3">
                        <p className="text-[9px] font-semibold tracking-wide text-slate-500">{label}</p>
                        <p className="mt-1 text-xl font-bold tracking-tight text-[#15213b]">{value}</p>
                        <span className={i === 1 ? "text-[9px] font-semibold text-emerald-700" : "text-[9px] text-slate-500"}>
                          {i === 1 ? "↑ Attendance" : "Team snapshot"}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold text-[#15213b]">Attendance overview</p>
                      <span className="text-[10px] font-semibold text-blue-700">This week</span>
                    </div>
                    <div className="mt-4 flex h-24 items-end gap-2 sm:h-28">
                      {[52, 78, 65, 92, 73, 86, 61, 96, 76, 88, 69, 82, 95, 72].map((h, i) => (
                        <div key={i} className="flex flex-1 flex-col justify-end">
                          <div
                            className={i === 7 ? "rounded-t-md bg-cyan-500" : "rounded-t-md bg-blue-600/80"}
                            style={{ height: `${h}%` }}
                          />
                        </div>
                      ))}
                    </div>
                    <div className="mt-2 flex justify-between text-[9px] text-slate-500">
                      <span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span><span>SUN</span>
                    </div>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <div className="rounded-xl border border-slate-200 bg-white p-3">
                      <p className="text-[10px] font-semibold text-slate-500">PAYROLL SNAPSHOT</p>
                      <p className="mt-1 text-lg font-bold text-[#15213b]">$ 37,500</p>
                      <p className="text-[9px] text-slate-600">Monthly salary bill</p>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-white p-3">
                      <p className="text-[10px] font-semibold text-slate-500">AI HR ASSISTANT</p>
                      <p className="mt-1 flex items-center gap-1 text-sm font-bold text-blue-700">
                        <Bot className="h-4 w-4" /> Ready to help
                      </p>
                      <p className="text-[9px] text-slate-600">Answers from employee records</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-3 flex flex-wrap justify-between gap-3 sm:mt-0">
              <div className="rounded-2xl border border-white/20 bg-[#14264b]/95 px-4 py-3 text-white shadow-xl sm:absolute sm:-left-6 sm:top-[30%] sm:mt-0">
                <p className="text-[10px] text-blue-200">AI interview score</p>
                <p className="mt-0.5 text-2xl font-bold">82<span className="text-sm text-blue-200">/100</span></p>
                <p className="text-[10px] text-emerald-300">Strong match</p>
              </div>
              <div className="rounded-2xl border border-white/20 bg-[#14264b]/95 px-4 py-3 text-white shadow-xl sm:absolute sm:-bottom-5 sm:-right-3 sm:mt-0">
                <p className="text-[10px] text-blue-200">HR letters</p>
                <p className="mt-0.5 flex items-center gap-2 text-sm font-bold">
                  <BadgeCheck className="h-5 w-5 text-cyan-300" /> QR verified
                </p>
              </div>
            </div>
            <p className="mt-5 text-center text-[11px] tracking-wide text-slate-300">
              Illustrative interface preview • Sample figures shown for demonstration
            </p>
          </div>
        </div>

        <div className="relative border-t border-white/10 bg-white/[.04]">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-4 sm:grid-cols-4 sm:px-7 sm:py-5 lg:px-10">
            <div><p className="text-xs text-slate-300">REGIONS</p><p className="mt-1 font-semibold text-white">UAE · India · Global</p></div>
            <div><p className="text-xs text-slate-300">CURRENCIES</p><p className="mt-1 font-semibold text-white">AED · INR · USD · GBP · EUR</p></div>
            <div><p className="text-xs text-slate-300">ACCESS</p><p className="mt-1 font-semibold text-white">Phone + desktop</p></div>
            <div><p className="text-xs text-slate-300">EMPLOYEE APP</p><p className="mt-1 font-semibold text-white">Browser-based</p></div>
          </div>
        </div>
      </section>

      {/* ================= ROW 2: text left / visual right ================= */}
      <section className="hrms-light-section mx-auto grid max-w-7xl gap-7 bg-[#f8fbff] px-4 py-12 sm:gap-9 sm:px-7 sm:py-14 lg:grid-cols-[.85fr_1.15fr] lg:gap-14 lg:px-10 lg:py-16">
        <div className="hrms-reveal">
          <SectionEyebrow>One connected workspace</SectionEyebrow>
          <h2 className="max-w-xl text-3xl font-semibold leading-tight tracking-tight text-[#111d39] sm:text-4xl lg:text-5xl">
            Less chasing paperwork. More time for people.
          </h2>
        </div>
        <div className="hrms-reveal max-w-3xl">
          <p className="text-lg leading-8 text-slate-700">
            Managing a growing team across offices and countries should not mean juggling paper registers, chat messages and payroll spreadsheets. 4Biz HRMS brings employee attendance, leave, payroll, documents and everyday requests into one cloud-based human resource management system.
          </p>
          <p className="mt-5 text-base leading-8 text-slate-700">
            Employees can handle routine tasks from their phone. Managers can review requests wherever they are. HR teams get a connected view of the employee lifecycle, while owners can see workforce activity without waiting for a manual update.
          </p>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <Zap className="h-5 w-5 text-blue-700" />
              <p className="mt-3 font-semibold text-[#111d39]">Fewer manual steps</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">Keep routine processes moving.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <Clock3 className="h-5 w-5 text-blue-700" />
              <p className="mt-3 font-semibold text-[#111d39]">Clearer daily view</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">Know what needs attention.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <HeartHandshake className="h-5 w-5 text-blue-700" />
              <p className="mt-3 font-semibold text-[#111d39]">Better self-service</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">Give employees direct access.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= ROW 3: visual left / text right (zig-zag) ================= */}
      <section className="hrms-light-section bg-white py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-7 lg:grid-cols-2 lg:gap-14 lg:px-10">
          <figure className="hrms-image-band hrms-dashboard-band hrms-reveal hrms-media order-2 lg:order-1">
            <Image
              src="/products/hrms-dashboard-visual.png"
              alt="4Biz HRMS dashboard concept showing employee attendance, multi-currency payroll, team analytics and HR actions"
              width={1200}
              height={800}
              sizes="(max-width: 768px) 100vw, 50vw"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <figcaption className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-2 bg-gradient-to-t from-[#07112d]/90 to-transparent px-5 py-4 text-xs font-medium text-white sm:text-sm">
              <span>One connected view</span>
              <span>Attendance · Payroll · People operations</span>
            </figcaption>
          </figure>
          <div className="hrms-reveal order-1 lg:order-2">
            <SectionEyebrow>Global reach</SectionEyebrow>
            <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#111d39] sm:text-4xl lg:text-5xl">
              Built for teams that operate across borders.
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-700">
              Whether your head office is in Dubai, Mumbai, London or Singapore, 4Biz HRMS keeps each branch on the right local settings while giving leadership a single consolidated view.
            </p>
            <ul className="mt-6 space-y-3 text-sm leading-7 text-slate-700 sm:text-base">
              <li className="flex gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-blue-700" />
                Separate time zones, currencies and holiday calendars per branch
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-blue-700" />
                Country-specific leave, gratuity and settlement rules
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-blue-700" />
                One consolidated dashboard for owners and group HR
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ================= Features grid ================= */}
      <section id="hrms-features" className="hrms-light-section scroll-mt-20 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="hrms-reveal max-w-3xl">
            <SectionEyebrow>One system. The work that matters.</SectionEyebrow>
            <h2 className="text-3xl font-semibold tracking-tight text-[#111d39] sm:text-4xl lg:text-5xl">
              Everything your HR team needs, connected.
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-700">
              From the first candidate conversation to the final settlement, bring the everyday work of managing people into one practical platform.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {features.map(({ icon: Icon, number, title, text, points }) => (
              <article
                key={number}
                className="hrms-card hrms-reveal group rounded-3xl border border-slate-200/90 bg-white p-5 shadow-[0_8px_28px_rgba(15,35,75,.045)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_50px_rgba(30,64,175,.11)] sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-blue-700 transition-colors group-hover:bg-blue-700 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-4xl font-light tracking-tight text-slate-300">{number}</span>
                </div>
                <h3 className="mt-6 text-xl font-semibold tracking-tight text-[#172440]">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-700">{text}</p>
                <ul className="mt-5 space-y-2.5">
                  {points.map((point) => (
                    <li key={point} className="flex gap-2.5 text-sm leading-6 text-slate-700">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-blue-700" />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= ROW 4: text left / visual right (zig-zag) ================= */}
      <section className="hrms-dark-section overflow-hidden bg-[#09152f] py-12 text-white sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:gap-10 sm:px-7 lg:grid-cols-2 lg:items-center lg:gap-14 lg:px-10">
          <div className="hrms-reveal">
            <SectionEyebrow>Recruitment with AI</SectionEyebrow>
            <h2 className="text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              A more considered first step in hiring.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-slate-200">
              Bring candidate screening and interview workflows into the same HR workspace. AI-assisted CV reviews help surface relevant experience, while interview insights give your team a structured starting point for human decision-making.
            </p>
            <ul className="mt-8 space-y-4 text-sm text-slate-100">
              {[
                "Review and score CVs against role requirements",
                "Invite shortlisted candidates to an AI-assisted first interview",
                "See strengths, concerns and interview transcripts",
                "Keep interview rounds, offers and joining steps connected"
              ].map((x) => (
                <li key={x} className="flex gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-cyan-300" />
                  {x}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs leading-6 text-slate-300">
              AI outputs are decision-support information. Hiring decisions remain with your people.
            </p>
          </div>
          <div className="hrms-reveal rounded-[2rem] border border-white/10 bg-white/[.06] p-5 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div>
                <p className="text-xs text-blue-200">CANDIDATE REVIEW</p>
                <p className="mt-1 text-lg font-semibold text-white">Interview insights</p>
              </div>
              <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-200">
                Review ready
              </span>
            </div>
            <div className="hrms-light-panel mt-6 rounded-2xl bg-white p-5 text-[#172440]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-slate-500">AI INTERVIEW RESULT</p>
                  <p className="mt-2 text-3xl font-bold text-[#172440]">
                    82<span className="text-base font-medium text-slate-500">/100</span>
                  </p>
                  <p className="mt-1 text-sm font-semibold text-emerald-700">Strong match</p>
                </div>
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-blue-700">
                  <Bot className="h-6 w-6" />
                </div>
              </div>
              <div className="mt-5 space-y-3">
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full w-[82%] rounded-full bg-blue-600" />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl bg-slate-50 p-3">
                    <p className="text-xs font-bold text-slate-800">Strengths</p>
                    <p className="mt-2 text-xs leading-5 text-slate-600">Relevant experience · Clear communication · Role knowledge</p>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3">
                    <p className="text-xs font-bold text-slate-800">Review points</p>
                    <p className="mt-2 text-xs leading-5 text-slate-600">Availability · Notice period · Follow-up questions</p>
                  </div>
                </div>
              </div>
            </div>
            <p className="mt-4 text-center text-xs text-slate-300">
              Illustrative candidate data — not a real applicant assessment.
            </p>
          </div>
        </div>
      </section>

      {/* ================= ROW 5: visual left / text right (zig-zag) ================= */}
      <section className="hrms-light-section mx-auto grid max-w-7xl gap-8 bg-[#f8fbff] px-4 py-12 sm:px-7 sm:py-14 lg:grid-cols-2 lg:items-center lg:gap-14 lg:px-10 lg:py-16">
        <figure className="hrms-reveal hrms-media order-2 lg:order-1">
          <Image
            src="/products/hrms-workforce-team.png"
            alt="Illustration of a diverse global HR team working together with employee records and workforce tools"
            width={1200}
            height={800}
            sizes="(max-width: 768px) 100vw, 50vw"
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#07112d]/90 to-transparent px-5 py-4 text-xs font-medium text-white sm:text-sm">
            One shared workspace for people, teams and managers
          </figcaption>
        </figure>
        <div className="hrms-reveal order-1 lg:order-2">
          <SectionEyebrow>Built for global operations</SectionEyebrow>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#111d39] sm:text-4xl lg:text-5xl">
            Many countries. One HR workspace.
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-700">
            If your organization operates in the UAE, India, GCC, UK, EU, US or APAC, you should not have to maintain separate HR platforms just to respect local working practices. 4Biz HRMS brings teams together while keeping country and branch settings distinct.
          </p>
          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="grid grid-cols-[.8fr_1fr_1fr] gap-2 border-b border-slate-200 bg-slate-50 px-4 py-3 text-xs font-bold text-slate-700">
              <span>AREA</span><span>UAE / GCC</span><span>INDIA / GLOBAL</span>
            </div>
            {[
              ["Payroll", "AED / USD / local", "INR / USD / GBP / EUR"],
              ["Leave & holidays", "UAE leave settings", "India & global settings"],
              ["Settlements", "Gratuity tracking", "Country-specific rules"],
              ["Records", "Visa & passport alerts", "Employee records"]
            ].map((row) => (
              <div key={row[0]} className="grid grid-cols-[.8fr_1fr_1fr] gap-2 border-b border-slate-100 px-4 py-3 text-xs leading-5 last:border-0 sm:text-sm">
                <span className="font-semibold text-slate-900">{row[0]}</span>
                <span className="text-slate-700">{row[1]}</span>
                <span className="text-slate-700">{row[2]}</span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs leading-5 text-slate-600">
            Country-specific workflows are configured separately. Confirm your organization's applicable statutory requirements during implementation.
          </p>
        </div>
      </section>

      {/* ================= Roles: content left / visual right ================= */}
      <section className="hrms-light-section bg-[#eef3ff] py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-2 lg:gap-14 lg:px-12">
          <div className="hrms-reveal">
            <SectionEyebrow>Designed around real work</SectionEyebrow>
            <h2 className="text-3xl font-semibold tracking-tight text-[#111d39] sm:text-4xl lg:text-5xl">
              A useful view for every role.
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-700">
              Give each person the tools and information that fit the work they do, without losing sight of the bigger picture.
            </p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {roles.slice(0, 4).map(({ title, icon: Icon, text }) => (
                <article key={title} className="hrms-card rounded-2xl border border-white bg-white p-5 shadow-sm">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-700">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-[#172440]">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-700">{text}</p>
                </article>
              ))}
            </div>
          </div>
          <figure className="hrms-reveal hrms-media hrms-editorial-visual">
            <Image
              src="/products/hrms-workforce-team.png"
              alt="Diverse global team collaborating with HRMS dashboards and employee records"
              width={1200}
              height={800}
              sizes="(max-width: 768px) 100vw, 50vw"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#07112d]/90 to-transparent px-5 py-4 text-xs font-medium text-white sm:text-sm">
              One shared workspace for people, teams and managers
            </figcaption>
          </figure>
        </div>
        <div className="mx-auto mt-6 grid max-w-7xl gap-3 px-5 sm:grid-cols-2 sm:px-8 lg:px-12">
          {roles.slice(4).map(({ title, icon: Icon, text }) => (
            <article key={title} className="hrms-card hrms-reveal rounded-2xl border border-white bg-white p-5 shadow-sm">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-700">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-[#172440]">{title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-700">{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ================= Industries ================= */}
      <section className="hrms-light-section mx-auto max-w-7xl bg-white px-4 py-12 sm:px-7 sm:py-14 lg:px-10 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div className="hrms-reveal">
            <SectionEyebrow>Where it fits</SectionEyebrow>
            <h2 className="text-3xl font-semibold tracking-tight text-[#111d39] sm:text-4xl">
              Made for teams with people to look after.
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-700">
              From a single office to a network of branches, the platform supports the day-to-day HR needs of different operating environments.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {industries.map((x) => (
              <div key={x.t} className="hrms-card hrms-reveal rounded-2xl border border-slate-200 bg-white/90 p-5">
                <h3 className="font-semibold text-[#172440]">{x.t}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-700">{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= Why 4Biz: visual left / content right (zig-zag) ================= */}
      <section className="hrms-dark-section bg-[#09152f] py-12 text-white sm:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-2 lg:gap-14 lg:px-12">
          <figure className="hrms-tech-visual hrms-reveal hrms-media order-2 lg:order-1">
            <Image
              src="/products/hrms-hr-technology.png"
              alt="Modern global HR technology workspace with automation, employee access and security visual cues"
              width={1200}
              height={800}
              sizes="(max-width: 768px) 100vw, 50vw"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#07112d]/90 to-transparent px-5 py-4 text-xs font-medium text-white sm:text-sm">
              Connected HR workflows, from everyday tasks to secure employee records
            </figcaption>
          </figure>
          <div className="hrms-reveal order-1 lg:order-2">
            <SectionEyebrow>Why 4Biz HRMS</SectionEyebrow>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Not another disconnected HR tool.
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-200">
              Bring the essentials together instead of stitching together country-specific apps, manual spreadsheets and employee paperwork.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { i: Globe2, t: "Global readiness", d: "Separate local settings and currencies in one system." },
                { i: Smartphone, t: "No mandatory app install", d: "Employees access their workspace through a mobile browser." },
                { i: Bot, t: "AI in the employee journey", d: "An assistant for everyday questions and recruitment support." },
                { i: ScanQrCode, t: "Verifiable HR letters", d: "QR codes help recipients validate official employee letters." },
                { i: ShieldCheck, t: "Role-based access", d: "Permissions, two-step admin sign-in and change history." },
                { i: Workflow, t: "Connected HR lifecycle", d: "Recruitment, onboarding, attendance, payroll and exit workflows." }
              ].map(({ i: Icon, t, d }) => (
                <div key={t} className="hrms-card rounded-2xl border border-white/10 bg-white/[.075] p-5">
                  <Icon className="h-6 w-6 text-cyan-300" />
                  <h3 className="mt-4 font-semibold text-white">{t}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-200">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= HRMS vs HRIS: content left / table right ================= */}
      <section className="hrms-light-section mx-auto grid max-w-7xl gap-8 bg-white px-4 py-12 sm:px-7 sm:py-14 lg:grid-cols-[.8fr_1.2fr] lg:px-10 lg:py-16">
        <div className="hrms-reveal">
          <SectionEyebrow>HRMS or HRIS?</SectionEyebrow>
          <h2 className="text-3xl font-semibold tracking-tight text-[#111d39] sm:text-4xl">
            More than employee records.
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-700">
            An HRIS is commonly centered on employee information. An HRMS extends that foundation into the workflows that keep a workforce moving.
          </p>
        </div>
        <div className="hrms-reveal overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="grid grid-cols-[.8fr_1fr_1fr] gap-2 bg-slate-900 px-4 py-4 text-xs font-bold text-white sm:text-sm">
            <span>CAPABILITY</span><span>HRIS</span><span>4BIZ HRMS</span>
          </div>
          {[
            ["Core focus", "Employee records", "Records + workforce operations"],
            ["Attendance & leave", "Basic or add-on tools", "Mobile check-in, shifts and leave"],
            ["Payroll", "Often separate", "Guided multi-currency payroll"],
            ["Employee experience", "Primarily admin-led", "Self-service, AI assistant and letters"]
          ].map((row) => (
            <div key={row[0]} className="grid grid-cols-[.8fr_1fr_1fr] gap-2 border-b border-slate-100 px-4 py-4 text-xs leading-5 last:border-0 sm:text-sm">
              <span className="font-semibold text-[#172440]">{row[0]}</span>
              <span className="text-slate-600">{row[1]}</span>
              <span className="font-medium text-blue-800">{row[2]}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section id="faq" className="hrms-light-section scroll-mt-20 bg-white py-9 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-7 lg:px-10">
          <header className="hrms-reveal mb-5 max-w-3xl">
            <SectionEyebrow>Frequently asked questions</SectionEyebrow>
            <h2 className="text-3xl font-semibold tracking-tight text-[#111d39] sm:text-4xl">
              Straight answers about 4Biz HRMS.
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-700">
              Learn how the platform supports HR teams and employees across the UAE, India and the rest of the world.
            </p>
          </header>
          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {faqs.map(([q, a], i) => (
              <details key={q} className="group py-4" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-left text-base font-semibold text-[#172440] marker:hidden [&::-webkit-details-marker]:hidden">
                  {q}
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-blue-50 text-blue-700 transition-transform group-open:rotate-45">
                    <span className="text-xl font-normal">+</span>
                  </span>
                </summary>
                <p className="max-w-3xl pt-3 pr-10 text-sm leading-7 text-slate-700">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ================= Final CTA ================= */}
      <section className="hrms-dark-section relative isolate overflow-hidden bg-gradient-to-br from-[#102c70] via-[#123d91] to-[#071b46] py-12 text-white sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-36 h-96 w-96 rounded-full bg-cyan-400/20 blur-[100px]"
        />
        <div className="hrms-reveal relative mx-auto flex max-w-7xl flex-col gap-8 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[.22em] text-cyan-200">
              Bring your people operations together
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              See what a clearer HR day could look like.
            </h2>
            <p className="mt-5 text-base leading-8 text-blue-100">
              Tell us about your team, locations and payroll needs — whether you operate in one country or many. Our team will walk you through the relevant 4Biz HRMS workflows and prepare a tailored proposal.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
            <Link
              href="/contact/"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-cyan-300 px-7 py-4 text-sm font-bold text-[#07112d] transition-colors hover:bg-cyan-200 hrms-animated-cta"
            >
              Book a free demo <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact/"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-white/25 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Request a custom quote <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}