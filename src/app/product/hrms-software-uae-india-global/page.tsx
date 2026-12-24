import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight, ArrowUpRight, Banknote, Bot, BriefcaseBusiness,
  CalendarCheck, Check, CheckCircle2, Clock3, FileCheck2, FileText, Globe2,
  HeartHandshake, Laptop, MessageCircle, ScanQrCode,
  ShieldCheck, Smartphone, Users, Wallet, Workflow, Zap
} from "lucide-react";

const SITE_URL = "https://www.4bizinternational.com";
const PAGE_URL = `${SITE_URL}/product/hrms-software-uae-india-global/`;

const IMAGES = {
  hero: {
    src: "/products/hrms-hero.png",
    alt: "4Biz HRMS software dashboard for UAE, Dubai and India attendance, leave, AED and INR payroll",
    width: 1536,
    height: 1024
  },
  dashboard: {
    src: "/products/hrms-1.png",
    alt: "4Biz HRMS company overview showing AED and INR payroll, attendance, gratuity and HR actions",
    width: 1536,
    height: 1024
  },
  workforce: {
    src: "/products/hrms-2.png",
    alt: "UAE and India workforce and multi-branch HR operations workspace",
    width: 1536,
    height: 1024
  },
  roles: {
    src: "/products/hrms-3.png",
    alt: "Employees, managers, HR teams, accounts, auditors and owners using 4Biz HRMS",
    width: 1536,
    height: 1024
  },
  technology: {
    src: "/products/hrms-4.png",
    alt: "Cloud HRMS with AI HR assistant, QR-verified HR letters and role-based security",
    width: 1536,
    height: 1024
  }
} as const;

export const metadata: Metadata = {
  title: "4Biz HRMS | HRMS Software for UAE, Dubai & India - HR & Payroll",
  description:
    "4Biz HRMS is an AI-powered HR and payroll software for UAE, Dubai, and India companies. Manage mobile attendance, leave, AED & INR payroll, gratuity, and QR-verified HR letters in one system. Request a free demo.",
  keywords: [
    "HRMS Software UAE", "HRMS Software Dubai", "HRMS Software India",
    "HR and Payroll Software UAE", "Human Resource Management Software",
    "Employee Attendance Management Software", "Payroll Management Software UAE",
    "Leave Management System", "Employee Self-Service Portal",
    "AI-Powered HRMS Software", "Multi-Branch HRMS Software",
    "Employee Document Management System", "End-of-Service Gratuity Management Software",
    "HRMS software for small businesses in Dubai",
    "HR and payroll software for UAE companies",
    "HRMS software for companies operating in UAE and India",
    "HRMS software with AI HR assistant", "HRMS software with mobile attendance tracking",
    "global HRMS software", "multi-country payroll software",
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
    title: "4Biz HRMS | HRMS Software for UAE, Dubai & India - HR & Payroll",
    description:
      "4Biz HRMS is an AI-powered HR and payroll software for UAE, Dubai, and India companies. Manage mobile attendance, leave, AED & INR payroll, gratuity, and QR-verified HR letters in one system. Request a free demo.",
    images: [{ url: IMAGES.hero.src, width: IMAGES.hero.width, height: IMAGES.hero.height, alt: IMAGES.hero.alt }]
  },
  twitter: {
    card: "summary_large_image",
    title: "4Biz HRMS | HRMS Software for UAE, Dubai & India - HR & Payroll",
    description:
      "AI-powered HR and payroll software for UAE, Dubai, and India companies: mobile attendance, leave, AED & INR payroll, gratuity, and QR-verified HR letters.",
    images: [IMAGES.hero.src]
  }
};

const features = [
  { icon: CalendarCheck, number: "01", title: "Employee Attendance Management Software", text: "Check in and out from the phone, and see the whole team's day at a glance — with automated follow-ups, reminders, and shift tracking.", points: ["Phone check-in with time and place", "Shifts, breaks, and late marking", "Reminders to check in and out", "Corrections sent for approval"] },
  { icon: BriefcaseBusiness, number: "02", title: "Leave Management System (UAE & India)", text: "Leave built on UAE and India labour law rules, with live balances and one-tap approvals.", points: ["Monthly attendance calendar", "Annual, sick, maternity, and other leave types", "Live balance shown before submitting", "Approval directly on the phone", "Paid and unpaid days calculated automatically"] },
  { icon: Wallet, number: "03", title: "Payroll Management Software (AED & INR)", text: "Guided monthly payroll in five steps and payslips in AED and INR, ready on the employee's phone (plus global currency support).", points: ["Guided monthly payroll run (5 steps)", "Part-month pay calculated automatically", "Payslip PDF on company letterhead", "Pre-release verification checks before salaries are released"] },
  { icon: Banknote, number: "04", title: "End-of-Service Gratuity, Advances & Expenses", text: "Salary advances, expense claims, overtime (OT1 & OT2), and end-of-service settlements in one system.", points: ["Advance repaid from salary automatically", "Expense claims with receipt photo upload", "Gratuity calculated to date", "Final settlement statement generation"] },
  { icon: ScanQrCode, number: "05", title: "HR Letters & QR Verification", text: "20 kinds of HR letters requested from the phone and verified by QR code in seconds.", points: ["Salary certificate, NOC, experience certificate, salary transfer letter & 16 more", "One-page PDF on company letterhead", "QR code confirms the letter is genuine", "Instant verification for banks and embassies"] },
  { icon: FileCheck2, number: "06", title: "Employee Document Management System", text: "Every employee's details, six-tab profile, renewals, and company assets in one place.", points: ["Employee profiles (6 tabs), photos, education & experience", "Passport, visa, ID, and contract copies", "Alerts before documents expire", "Company assets register & self-uploads"] },
  { icon: Users, number: "07", title: "Hiring to Leaving (Full Lifecycle)", text: "From the first job application and AI screening to the final working day and settlement.", points: ["Job openings, AI CV check & AI first interview", "Offer letter by link with online acceptance", "Onboarding checklists & probation end dates", "Performance reviews, transfers, and exits"] },
  { icon: Smartphone, number: "08", title: "Employee Self-Service Portal & App", text: "A personal app for every employee, accessible on any phone browser without app store friction.", points: ["Opens in any phone browser and adds to Home screen", "Today's status, leave, payslips, and HR letters", "Alerts and reminders delivered straight to the phone", "Zero app store download barrier"] },
  { icon: Bot, number: "09", title: "AI-Powered HR Assistant", text: "Employees ask questions in plain words and get instant answers from their own records.", points: ["Built directly into the employee app", "Answers queries like 'How many leave days do I have?'", "Reduces routine questions sent to HR", "AI interview scoring, transcripts & candidate insights"] },
  { icon: Globe2, number: "10", title: "Multi-Branch UAE & India Management", text: "One system for both countries and multiple branches, each with its own rules — plus global expansion.", points: ["Separate time zones and currencies (AED, INR & more)", "Holidays configured per office/branch", "Country-specific leave and gratuity rules", "Optional SAR, QAR, OMR, KWD, BHD, USD, GBP & EUR"] },
  { icon: MessageCircle, number: "11", title: "Announcements, Feedback & Engagement", text: "Reach every team member, confirm reads, and gather anonymous feedback.", points: ["Announcements with 'I have read this' confirmation & read counts", "Anonymous surveys, ready-made surveys & suggestion box", "Birthdays and work anniversaries", "Per-office or company-wide updates"] },
  { icon: ShieldCheck, number: "12", title: "Dashboards, Reports & Role-Based Security", text: "Real-time visibility for HR, managers, auditors, and owners with strict access controls.", points: ["HR dashboard, team view, and owner live overview", "Spreadsheet exports for accounts and auditors", "Role-based access & two-step admin sign-in", "Full audit trail & contracting client timesheets (OT1/OT2, 60-day alerts)"] }
];

const benefits = [
  { title: "Faster, Error-Free Payroll", text: "Automatic part-month pay, paid/unpaid leave syncing, advance repayments, and pre-release checks prevent manual salary errors." },
  { title: "Built-In Compliance Readiness", text: "Separate leave rules, office holidays, currencies (AED & INR), and gratuity calculations support teams operating under UAE and India labour frameworks." },
  { title: "Zero Missed Document Renewals", text: "Automated expiry alerts notify HR before passports, visas, contracts, or 60-day client agreements expire." },
  { title: "Empowered Employee Self-Service", text: "Staff handle check-ins, leave requests, expense claims, payslips, and HR letters from their phone browser." },
  { title: "Instant Document Trust", text: "Official HR letters are issued on company letterhead as one-page PDFs with a scannable QR code for third-party verification." },
  { title: "Real-Time Visibility for Leadership", text: "Daily attendance snapshots, owner overviews, contracting timesheets, and spreadsheet exports keep leadership and auditors aligned." }
];

const recruitmentSteps = [
  {
    step: "01",
    title: "AI CV Screening & Ranking",
    desc: "Applications from your careers page are automatically scored and ranked against role criteria so recruiters focus on top fits first."
  },
  {
    step: "02",
    title: "One-Click AI First Interview",
    desc: "Shortlisted candidates complete a structured initial screening with clear notes, strengths, and follow-up areas compiled for HR."
  },
  {
    step: "03",
    title: "Offer Link & Digital Acceptance",
    desc: "Send a branded offer letter by link where candidates confirm with a tick and typed name — then onboard into payroll in one click."
  }
];

const faqs = [
  ["What is HRMS software?", "HRMS (Human Resource Management Software) is a unified digital system that manages employee records, attendance, leave, payroll, documents, and HR letters in one platform. It replaces disconnected spreadsheets with automated workflows and mobile self-service for employees, managers, HR teams, and business owners."],
  ["Which HRMS software is suitable for small businesses and companies in Dubai & UAE?", "4Biz HRMS is designed specifically for small businesses and multi-branch companies in Dubai, the wider UAE, and India. It combines mobile attendance, UAE labour-law leave and gratuity tracking, AED payroll, expiry alerts, and QR-verified HR letters with zero app store installation required."],
  ["Can 4Biz HRMS manage UAE and India employees together?", "Yes. 4Biz HRMS supports both UAE and India teams in one system, applying separate time zones, currencies (AED and INR), office holidays, leave policies, and end-of-service gratuity rules for each country and branch — and can also support global regions (GCC, UK, EU, US, APAC) and additional currencies."],
  ["How does AI-powered HRMS work in 4Biz HRMS?", "4Biz HRMS includes a built-in AI HR assistant directly inside the employee app plus AI recruitment support (CV scoring and first-round interviews). Employees ask questions in plain language — such as 'How many leave days do I have?' — and receive immediate answers pulled directly from their own HR records without waiting on HR staff."],
  ["How does 4Biz HRMS handle payroll, deductions, and AED/INR payslips?", "It provides a guided five-step monthly payroll run that automatically calculates part-month pay, syncs paid and unpaid leave days, deducts salary advance repayments, integrates expenses and overtime (OT1/OT2), and runs pre-release checks before issuing PDF payslips on company letterhead in AED or INR (plus configured global currencies)."],
  ["Do employees need to download an app from an app store?", "No. The employee self-service portal opens directly in any phone's web browser and can be added to the Home screen in seconds for instant access to attendance check-in, leave balances, payslips, and HR letters."],
  ["How are HR letters verified for authenticity?", "Every HR letter (across 20 supported types, including salary certificates, NOCs, experience certificates, and salary transfer letters) is generated as a one-page PDF on company letterhead featuring a scannable QR code that proves the document is genuine."],
  ["How does 4Biz HRMS protect company and employee data?", "Access is strictly role-based so each user sees only what their role permits. The platform also enforces two-step sign-in for administrators and maintains a complete audit record of who changed what."],
  ["Can our accounts team and auditors export payroll and attendance data?", "Yes. Accounts teams and auditors can export payroll and attendance figures as spreadsheet files for verification, reconciliation, and audit checks."],
  ["How much does HRMS software cost in Dubai and the UAE?", "HRMS pricing varies depending on your number of employees, active branches, and required modules (such as UAE-only, India-only, or dual-country payroll, or contracting/manpower features). 4Biz International provides tailored quotes after a short walkthrough so you only pay for what your team needs."]
] as const;

const roles = [
  { title: "Employees", icon: Smartphone, text: "Check in/out, request leave, upload expense receipts, view payslips, request HR letters, and ask the AI HR assistant directly from the phone." },
  { title: "Managers", icon: Users, text: "Monitor the team's daily attendance and approve leave, overtime, or attendance corrections from mobile or desktop." },
  { title: "HR Teams", icon: BriefcaseBusiness, text: "Manage profiles, documents, expiry alerts, leave rules, guided monthly payroll, HR letters, and hiring-to-exit workflows in one place." },
  { title: "Accounts & Auditors", icon: FileText, text: "Export verified payroll and attendance figures as spreadsheet files for checks, reconciliation, and audits." },
  { title: "Business Owners", icon: Laptop, text: "Track company-wide workforce overviews, salary bills, gratuity owed, and handle key approvals directly from a phone." },
  { title: "Compliance & Admins", icon: ShieldCheck, text: "Enforce role-based permissions, two-step admin sign-in, document expiry alerts, and complete change audit trails." }
];

const industries = [
  { t: "Small & Medium Businesses (SMEs)", d: "Simple browser-based deployment with no app store barriers or heavy IT overhead." },
  { t: "Multi-Branch Retail & Hospitality", d: "Shift tracking, break monitoring, late marking, and branch-specific holiday calendars." },
  { t: "Trading, Logistics & Distribution", d: "Mobile check-ins with time and location, expense receipt uploads, and centralized HR documentation." },
  { t: "Contracting & Field Services / Manpower", d: "Client contracts, 60-day end alerts, daily site timesheets, OT1/OT2, visa/passport expiry tracking, and advance repayments." },
  { t: "Corporate Offices & Professional Services", d: "Full lifecycle HR, AI employee self-service, QR-verified HR letters, and audit-ready spreadsheet exports." },
  { t: "Multi-Country & Global Enterprises", d: "Unified oversight across UAE, India, GCC, UK, EU, US, and APAC with local labour rules and currencies." }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "4Biz International",
      legalName: "4Biz International LLC",
      url: SITE_URL,
      telephone: "+971 52 792 5100",
      email: "info@4bizinternational.com",
      address: { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" }
    },
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "4Biz HRMS | HRMS Software for UAE, Dubai & India - HR & Payroll",
      description:
        "4Biz HRMS is an AI-powered HR and payroll software for UAE, Dubai, and India companies. Manage mobile attendance, leave, AED & INR payroll, gratuity, and QR-verified HR letters in one system. Request a free demo.",
      inLanguage: "en",
      isPartOf: { "@id": `${SITE_URL}/#website` }
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Products", item: `${SITE_URL}/product/` },
        { "@type": "ListItem", position: 3, name: "HRMS Software UAE, Dubai & India", item: PAGE_URL }
      ]
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${PAGE_URL}#software`,
      name: "4Biz HRMS",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web browser, mobile browser",
      description:
        "AI-powered cloud HRMS built by 4Biz International for companies operating in the UAE (including Dubai) and India — unifying mobile attendance, leave, AED & INR payroll, end-of-service gratuity, QR-verified HR letters, documents, AI HR assistant, and contracting timesheets.",
      url: PAGE_URL,
      image: `${SITE_URL}${IMAGES.hero.src}`,
      offers: { "@type": "Offer", description: "Tailored subscription pricing based on employees, branches, and modules; request a free demo or custom quote." },
      publisher: { "@id": `${SITE_URL}/#organization` },
      areaServed: [
        { "@type": "Country", name: "United Arab Emirates" },
        { "@type": "City", name: "Dubai" },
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

function SectionEyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`hrms-eyebrow mb-2 text-xs font-bold uppercase tracking-[.22em] ${light ? "text-cyan-300" : "text-blue-700"}`}>
      {children}
    </p>
  );
}

function HeroBreadcrumb() {
  return (
    <nav aria-label="Breadcrumb" className="hrms-breadcrumb mb-2 flex w-full min-w-0 items-center justify-start">
      <ol className="flex min-w-0 flex-wrap items-center justify-start gap-x-2 gap-y-1 text-xs font-medium text-blue-100 sm:text-sm">
        <li className="min-w-0"><Link href="/" className="hrms-breadcrumb-link transition-colors hover:text-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300">Home</Link></li>
        <li aria-hidden="true" className="shrink-0 text-cyan-300/75">/</li>
        <li className="min-w-0"><Link href="/product/" className="hrms-breadcrumb-link transition-colors hover:text-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300">Products</Link></li>
        <li aria-hidden="true" className="shrink-0 text-cyan-300/75">/</li>
        <li className="min-w-0 max-w-full"><span aria-current="page" className="hrms-breadcrumb-current inline-flex items-center rounded-full border border-cyan-300/35 bg-cyan-300/12 px-2.5 py-0.5 text-cyan-100">HRMS Software UAE, Dubai &amp; India</span></li>
      </ol>
    </nav>
  );
}

function HeroAtmosphere() {
  return (
    <>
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
    </>
  );
}

function ScrollMotionScript() {
  const script = `(function(){
    var root=document.documentElement;
    var prefersReduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(prefersReduced){
      document.querySelectorAll('.hrms-reveal').forEach(function(el){
        el.setAttribute('data-visible','1');
        el.style.setProperty('--hrms-shift','0px');
        el.style.setProperty('--hrms-tilt','0deg');
      });
      return;
    }
    var bar=document.getElementById('hrms-scroll-progress');
    var sections=Array.prototype.slice.call(document.querySelectorAll('section'));
    var reveals=Array.prototype.slice.call(document.querySelectorAll('.hrms-reveal'));
    var lastY=window.scrollY||0;
    var dir=1;
    var vel=0;
    var ticking=false;

    reveals.forEach(function(el,idx){
      el.dataset.dir='1';
      el.dataset.stagger=String(idx%4);
      el.style.setProperty('--hrms-shift','0px');
      el.style.setProperty('--hrms-tilt','0deg');
    });

    function syncMotion(){
      var vh=window.innerHeight||900;
      var clampedVel=Math.max(-18,Math.min(18,vel));
      root.style.setProperty('--hrms-vel',clampedVel.toFixed(2)+'px');

      sections.forEach(function(sec){
        var sr=sec.getBoundingClientRect();
        var sProg=Math.max(0,Math.min(1,(vh - sr.top)/(vh + sr.height)));
        sec.style.setProperty('--sec-p',sProg.toFixed(4));
        var grid=sec.querySelector('.hrms-grid-drift');
        if(grid){
          grid.style.transform='translate3d(0,'+((sProg-0.5)*-28).toFixed(1)+'px,0)';
        }
        var orb1=sec.querySelector('.hrms-orb-primary');
        if(orb1){
          orb1.style.transform='translate3d('+((sProg-0.5)*-36).toFixed(1)+'px,'+((sProg-0.5)*44).toFixed(1)+'px,0) scale('+(0.95+sProg*0.14).toFixed(3)+')';
        }
        var orb2=sec.querySelector('.hrms-orb-secondary');
        if(orb2){
          orb2.style.transform='translate3d('+((sProg-0.5)*42).toFixed(1)+'px,'+((sProg-0.5)*-34).toFixed(1)+'px,0)';
        }
      });

      reveals.forEach(function(el){
        var r=el.getBoundingClientRect();
        var inBand=r.top < vh*0.93 && r.bottom > vh*0.03;
        if(inBand){
          el.setAttribute('data-visible','1');
          el.dataset.dir=dir>0?'1':'-1';
        }else if(r.top >= vh*0.97){
          el.setAttribute('data-visible','0');
          el.dataset.dir='1';
        }else if(r.bottom <= vh*0.02){
          el.setAttribute('data-visible','0');
          el.dataset.dir='-1';
        }
        var centerOffset=(r.top + r.height*0.5 - vh*0.5)/vh;
        var clamped=Math.max(-1,Math.min(1,centerOffset));
        var speed=el.classList.contains('hrms-parallax-fast')?-44:el.classList.contains('hrms-parallax-slow')?22:-18;
        var shift=(clamped*speed) + (clampedVel*0.45);
        var tilt=clamped * (dir>0 ? -1.4 : 1.4);
        el.style.setProperty('--hrms-shift',shift.toFixed(2)+'px');
        el.style.setProperty('--hrms-tilt',tilt.toFixed(2)+'deg');
      });
    }

    function updateScroll(){
      ticking=false;
      var y=window.scrollY||0;
      var delta=y-lastY;
      vel=vel*0.65 + delta*0.35;
      if(Math.abs(delta)>1.5){
        dir=delta>=0?1:-1;
        root.setAttribute('data-scroll-dir',dir>0?'down':'up');
      }
      lastY=y;
      var max=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
      var p=Math.min(1,Math.max(0,y/max));
      root.style.setProperty('--hrms-progress',p.toFixed(4));
      if(bar)bar.style.transform='scaleX('+p.toFixed(4)+')';
      syncMotion();
      if(Math.abs(vel)>0.15){
        vel*=0.86;
        ticking=true;
        window.requestAnimationFrame(updateScroll);
      }
    }

    window.addEventListener('scroll',function(){
      if(!ticking){ticking=true;window.requestAnimationFrame(updateScroll);}
    },{passive:true});
    window.addEventListener('resize',syncMotion,{passive:true});
    updateScroll();
  })();`;
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}

export default function HrmsProductPage() {
  return (
    <main id="main-content" className="hrms-page relative w-full overflow-x-clip bg-[#f8fbff] text-[#14213d] antialiased selection:bg-cyan-300 selection:text-[#07112d]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <ScrollMotionScript />
      <style>{`
        .hrms-page{--hrms-progress:0;--hrms-vel:0px;}
        .hrms-scroll-track{position:fixed;top:0;left:0;right:0;height:3px;z-index:60;pointer-events:none;background:rgba(7,17,45,0.14);}
        .hrms-scroll-bar{height:100%;width:100%;transform-origin:0 50%;transform:scaleX(var(--hrms-progress));background:linear-gradient(90deg,#22d3ee,#3b82f6,#a78bfa);will-change:transform;}
        .hrms-reveal{
          --hrms-shift:0px;
          --hrms-tilt:0deg;
          opacity:0;
          transform:perspective(1100px) translate3d(0,calc(38px + var(--hrms-shift,0px)),0) rotateX(2.4deg) scale(0.965);
          transition:opacity 0.52s cubic-bezier(0.16,1,0.3,1),transform 0.62s cubic-bezier(0.16,1,0.3,1);
          will-change:transform,opacity;
        }
        .hrms-reveal[data-dir="-1"]{
          transform:perspective(1100px) translate3d(0,calc(-36px + var(--hrms-shift,0px)),0) rotateX(-2.4deg) scale(0.968);
        }
        .hrms-reveal[data-visible="1"]{
          opacity:1;
          transform:perspective(1100px) translate3d(0,var(--hrms-shift,0px),0) rotateX(var(--hrms-tilt,0deg)) scale(1);
        }
        .hrms-reveal[data-stagger="1"]{transition-delay:45ms;}
        .hrms-reveal[data-stagger="2"]{transition-delay:90ms;}
        .hrms-reveal[data-stagger="3"]{transition-delay:135ms;}
        .hrms-orb,.hrms-grid-drift{will-change:transform;}
        .hrms-figure{position:relative;width:100%;overflow:hidden;border-radius:1.25rem;background:transparent;box-shadow:0 12px 36px rgba(15,35,75,0.09);line-height:0;}
        .hrms-figure img{width:100%;height:auto;display:block;transform:translate3d(0,var(--hrms-shift,0px),0) scale(1.03);transition:transform 0.25s cubic-bezier(0.16,1,0.3,1);}
        .hrms-card{transition:transform 0.32s cubic-bezier(0.16,1,0.3,1),border-color 0.3s ease,box-shadow 0.3s ease;}
        .hrms-card:hover{transform:translate3d(0,-3px,0);}
        @media (prefers-reduced-motion:reduce){
          .hrms-reveal,.hrms-reveal[data-visible="1"],.hrms-reveal[data-dir="-1"]{opacity:1;transform:none;transition:none;}
          .hrms-figure img,.hrms-card{transform:none;transition:none;}
        }
      `}</style>
      <div aria-hidden="true" className="hrms-scroll-track"><div id="hrms-scroll-progress" className="hrms-scroll-bar" /></div>

      <section className="hrms-dark-section hrms-hero relative isolate overflow-x-clip bg-[#07112d] pt-8 text-white sm:pt-10 lg:pt-12">
        <HeroAtmosphere />
        <div className="hrms-hero-inner relative mx-auto grid max-w-7xl items-start gap-6 px-4 pb-8 pt-1 sm:gap-8 sm:px-7 sm:pb-10 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:gap-9 lg:px-10 lg:pb-10">
          <div className="hrms-reveal hrms-parallax-slow min-w-0 max-w-2xl" data-visible="1">
            <HeroBreadcrumb />
            <h1 className="max-w-3xl text-[clamp(1.75rem,3.3vw,2.95rem)] font-semibold leading-[1.1] tracking-[-.03em] text-white">
              HRMS Software for UAE, Dubai &amp; India:{" "}
              <span className="bg-gradient-to-r from-cyan-200 via-sky-200 to-indigo-200 bg-clip-text text-transparent">
                Attendance, Leave, Payroll &amp; HR Paperwork in One System
              </span>
            </h1>
            <p className="mt-2.5 text-base font-medium text-sky-100 sm:text-lg">People. Process. Progress. — Impacting Infinite!</p>
            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-100">
              4Biz HRMS brings your entire workforce into one connected platform — purpose-built for small &amp; medium businesses and multi-branch companies operating in the UAE (including Dubai) and India, with support for global teams (GCC, UK, EU, US &amp; APAC) and currencies (AED, INR, USD, GBP, EUR). Employees use the mobile self-service portal directly from their phone browser, while HR teams, managers, and owners run operations from mobile or desktop.
            </p>
            <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              <Link href="/contact/" className="inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full bg-cyan-300 px-6 py-2.5 text-sm font-bold text-[#07112d] shadow-[0_12px_36px_rgba(34,211,238,.24)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300 hrms-animated-cta">
                Request a Free Demo <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a href="#hrms-features" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/[.08] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">
                Explore Features <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-100 sm:text-sm">
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-300" /> No app-store download</span>
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-300" /> AED &amp; INR payroll + global currencies</span>
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-300" /> QR-verified HR letters &amp; AI assistant</span>
            </div>
          </div>
          <div className="hrms-reveal hrms-parallax-fast hrms-preview relative mx-auto w-full max-w-[580px]" data-visible="1">
            <div className="hrms-figure relative rounded-[1.5rem] border border-white/15 shadow-[0_24px_70px_rgba(0,0,0,.35)]">
              <Image src={IMAGES.hero.src} alt={IMAGES.hero.alt} width={IMAGES.hero.width} height={IMAGES.hero.height} priority sizes="(max-width: 768px) 100vw, 580px" className="h-auto w-full" />
            </div>
            <p className="mt-2 text-center text-[11px] tracking-wide text-slate-300">Sample company shown — all people and figures are illustrative for demonstration</p>
          </div>
        </div>
        <div className="relative border-t border-white/10 bg-white/[.04]">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-4 py-3 sm:grid-cols-4 sm:px-7 lg:px-10">
            <div><p className="text-[11px] text-slate-300">REGIONS</p><p className="mt-0.5 text-sm font-semibold text-white">UAE · Dubai · India · Global</p></div>
            <div><p className="text-[11px] text-slate-300">CURRENCIES</p><p className="mt-0.5 text-sm font-semibold text-white">AED · INR · USD · GBP · EUR+</p></div>
            <div><p className="text-[11px] text-slate-300">ACCESS</p><p className="mt-0.5 text-sm font-semibold text-white">Phone + Desktop</p></div>
            <div><p className="text-[11px] text-slate-300">EMPLOYEE APP</p><p className="mt-0.5 text-sm font-semibold text-white">Browser-based (0 installs)</p></div>
          </div>
        </div>
      </section>

      <section className="hrms-light-section mx-auto grid max-w-7xl items-start gap-5 bg-[#f8fbff] px-4 py-7 sm:px-7 lg:grid-cols-[.55fr_1.45fr] lg:gap-8 lg:px-10 lg:py-8">
        <div className="hrms-reveal">
          <SectionEyebrow>What Is 4Biz HRMS?</SectionEyebrow>
          <h2 className="text-2xl font-semibold leading-tight tracking-tight text-[#111d39] sm:text-3xl lg:text-[2.15rem]">Less chasing paperwork. More time for people.</h2>
        </div>
        <div className="hrms-reveal max-w-none">
          <p className="text-base leading-7 text-slate-700">
            4Biz HRMS is a cloud-based Human Resource Management Software built by 4Biz International for companies operating in the UAE (including Dubai) and India. It unifies mobile employee attendance, UAE and India leave management, multi-currency payroll (AED &amp; INR), end-of-service gratuity, QR-verified HR letters, employee document management, and an AI HR assistant in one secure system.
          </p>
          <p className="mt-2.5 text-sm leading-6 text-slate-700 sm:text-base sm:leading-7">
            Managing teams across branches, time zones, and labour laws should not rely on spreadsheets, disconnected apps, WhatsApp leave threads, or manual paperwork. Whether an employee is checking in from a phone, a manager is approving leave on the go, or HR is completing a guided monthly payroll run, 4Biz HRMS keeps every person, process, and record synchronized.
          </p>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="hrms-card rounded-xl border border-slate-200 bg-white p-3.5"><Zap className="h-4 w-4 text-blue-700" /><p className="mt-1.5 text-sm font-semibold text-[#111d39]">Less paperwork</p><p className="mt-0.5 text-xs leading-5 text-slate-600">Fewer manual steps &amp; spreadsheets.</p></div>
            <div className="hrms-card rounded-xl border border-slate-200 bg-white p-3.5"><Clock3 className="h-4 w-4 text-blue-700" /><p className="mt-1.5 text-sm font-semibold text-[#111d39]">Fewer questions to HR</p><p className="mt-0.5 text-xs leading-5 text-slate-600">Instant self-service &amp; AI answers.</p></div>
            <div className="hrms-card rounded-xl border border-slate-200 bg-white p-3.5"><HeartHandshake className="h-4 w-4 text-blue-700" /><p className="mt-1.5 text-sm font-semibold text-[#111d39]">Salaries on time</p><p className="mt-0.5 text-xs leading-5 text-slate-600">Guided payroll with pre-release checks.</p></div>
          </div>
        </div>
      </section>

      <section className="hrms-light-section bg-white py-7 sm:py-9">
        <div className="mx-auto grid max-w-7xl items-start gap-6 px-4 sm:px-7 lg:grid-cols-[.88fr_1.12fr] lg:items-center lg:gap-8 lg:px-10">
          <figure className="hrms-figure hrms-reveal hrms-parallax-fast order-2 lg:order-1">
            <Image src={IMAGES.dashboard.src} alt={IMAGES.dashboard.alt} width={IMAGES.dashboard.width} height={IMAGES.dashboard.height} sizes="(max-width: 768px) 100vw, 46vw" loading="lazy" className="h-auto w-full" />
          </figure>
          <div className="hrms-reveal order-1 lg:order-2">
            <SectionEyebrow>Benefits of 4Biz HRMS</SectionEyebrow>
            <h2 className="text-2xl font-semibold leading-tight tracking-tight text-[#111d39] sm:text-3xl">What are the benefits of using 4Biz HRMS?</h2>
            <p className="mt-2.5 text-sm leading-6 text-slate-700 sm:text-base">
              Using 4Biz HRMS helps UAE and India companies eliminate manual payroll errors, automate leave and gratuity tracking, prevent missed visa and passport renewals, and reduce routine HR enquiries through employee self-service — while giving managers and owners real-time workforce visibility.
            </p>
            <ul className="mt-3.5 space-y-2 text-sm leading-6 text-slate-700">
              {benefits.map((b) => (
                <li key={b.title} className="flex gap-2.5"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" /><span><strong className="text-[#111d39]">{b.title}:</strong> {b.text}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Section 1 of 2 placed above "Everything your team needs in one system." */}
      <section className="hrms-light-section mx-auto grid max-w-7xl items-start gap-6 bg-[#f8fbff] px-4 py-7 sm:px-7 lg:grid-cols-[.88fr_1.12fr] lg:items-center lg:gap-8 lg:px-10 lg:py-9">
        <figure className="hrms-figure hrms-reveal hrms-parallax-fast order-2 lg:order-1">
          <Image src={IMAGES.workforce.src} alt={IMAGES.workforce.alt} width={IMAGES.workforce.width} height={IMAGES.workforce.height} sizes="(max-width: 768px) 100vw, 46vw" loading="lazy" className="h-auto w-full" />
        </figure>
        <div className="hrms-reveal order-1 lg:order-2">
          <SectionEyebrow>Dedicated UAE &amp; India Capabilities</SectionEyebrow>
          <h2 className="text-2xl font-semibold leading-tight tracking-tight text-[#111d39] sm:text-3xl">Two countries. One HR system.</h2>
          <p className="mt-2 text-sm leading-6 text-slate-700 sm:text-base">
            4Biz HRMS is designed from the ground up for companies operating across the UAE and India — and can scale to global offices (SAR, QAR, OMR, KWD, BHD, USD, GBP, EUR) — while respecting each country&apos;s distinct rules.
          </p>
          <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="grid grid-cols-[.85fr_1.08fr_1.07fr] gap-2 border-b border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-bold text-slate-700">
              <span>CAPABILITY</span><span>UAE (DUBAI &amp; EMIRATES)</span><span>INDIA (&amp; GLOBAL)</span>
            </div>
            {[
              ["Currency & Payroll", "Payroll and PDF payslips generated in AED with pre-release verification checks.", "Payroll and PDF payslips generated in INR with automatic part-month pay calculation."],
              ["Leave & Holidays", "UAE labour-law aligned leave types (annual, sick, maternity, etc.) and branch-specific holidays.", "India labour-law aligned leave policies with separate office holiday calendars."],
              ["End-of-Service & Settlements", "Gratuity-to-date tracking and final settlement statements aligned with UAE labour regulations.", "Country-specific exit and gratuity calculation rules handled separately from UAE staff."],
              ["Compliance & Records", "Passport, visa, and contract expiry alerts plus QR-verified HR letters (NOC, salary certificates).", "Centralized employee records, onboarding checklists, and official letterhead HR letters."]
            ].map((row) => (
              <div key={row[0]} className="grid grid-cols-[.85fr_1.08fr_1.07fr] gap-2 border-b border-slate-100 px-3.5 py-2.5 text-xs leading-5 last:border-0">
                <span className="font-semibold text-slate-900">{row[0]}</span>
                <span className="text-slate-700">{row[1]}</span>
                <span className="text-slate-700">{row[2]}</span>
              </div>
            ))}
          </div>
          <p className="mt-2 text-xs leading-5 text-slate-600">Country-specific workflows are configured separately. Confirm your organization&apos;s applicable statutory requirements during implementation.</p>
        </div>
      </section>

      {/* Section 2 of 2 placed above "Everything your team needs in one system." */}
      <section className="hrms-light-section bg-[#eef3ff] py-7 sm:py-9">
        <div className="mx-auto grid max-w-7xl items-start gap-6 px-4 sm:px-7 lg:grid-cols-[1.18fr_.82fr] lg:items-center lg:gap-8 lg:px-10">
          <div className="hrms-reveal">
            <SectionEyebrow>Built for Every Role</SectionEyebrow>
            <h2 className="text-2xl font-semibold tracking-tight text-[#111d39] sm:text-3xl">Made for everyone at work.</h2>
            <p className="mt-1.5 text-sm leading-6 text-slate-700 sm:text-base">4Biz HRMS connects every role in your organization with tailored mobile and desktop views so tasks move smoothly without manual follow-ups.</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {roles.slice(0, 4).map(({ title, icon: Icon, text }) => (
                <article key={title} className="hrms-card rounded-xl border border-white bg-white p-4 shadow-sm">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-blue-50 text-blue-700"><Icon className="h-4 w-4" /></span>
                  <h3 className="mt-2.5 text-base font-semibold text-[#172440]">{title}</h3>
                  <p className="mt-1 text-xs leading-5 text-slate-700 sm:text-sm">{text}</p>
                </article>
              ))}
            </div>
          </div>
          <figure className="hrms-figure hrms-reveal hrms-parallax-fast">
            <Image src={IMAGES.roles.src} alt={IMAGES.roles.alt} width={IMAGES.roles.width} height={IMAGES.roles.height} sizes="(max-width: 768px) 100vw, 42vw" loading="lazy" className="h-auto w-full" />
          </figure>
        </div>
        <div className="mx-auto mt-3 grid max-w-7xl gap-3 px-4 sm:grid-cols-2 sm:px-7 lg:px-10">
          {roles.slice(4).map(({ title, icon: Icon, text }) => (
            <article key={title} className="hrms-card hrms-reveal rounded-xl border border-white bg-white p-4 shadow-sm">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-blue-50 text-blue-700"><Icon className="h-4 w-4" /></span>
              <h3 className="mt-2.5 text-base font-semibold text-[#172440]">{title}</h3>
              <p className="mt-1 text-xs leading-5 text-slate-700 sm:text-sm">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="hrms-features" className="hrms-light-section scroll-mt-16 bg-white py-7 sm:py-9">
        <div className="mx-auto max-w-7xl px-4 sm:px-7 lg:px-10">
          <div className="hrms-reveal max-w-3xl">
            <SectionEyebrow>HRMS Features</SectionEyebrow>
            <h2 className="text-2xl font-semibold tracking-tight text-[#111d39] sm:text-4xl">Everything your team needs in one system.</h2>
            <p className="mt-2 text-sm leading-6 text-slate-700 sm:text-base">From the first candidate conversation and AI screening to guided payroll, QR-verified HR letters, contracting timesheets, and final settlement.</p>
          </div>
          <div className="mt-5 grid gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
            {features.map(({ icon: Icon, number, title, text, points }) => (
              <article key={number} className="hrms-card hrms-reveal group rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_6px_22px_rgba(15,35,75,.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200 sm:p-5">
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-700 transition-colors group-hover:bg-blue-700 group-hover:text-white"><Icon className="h-5 w-5" /></span>
                  <span className="text-2xl font-light tracking-tight text-slate-300">{number}</span>
                </div>
                <h3 className="mt-3.5 text-lg font-semibold tracking-tight text-[#172440]">{title}</h3>
                <p className="mt-1.5 text-xs leading-5 text-slate-700 sm:text-sm">{text}</p>
                <ul className="mt-3 space-y-1.5">
                  {points.map((point) => (
                    <li key={point} className="flex gap-2 text-xs leading-5 text-slate-700 sm:text-sm"><Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-700" />{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="hrms-dark-section relative isolate overflow-hidden bg-[#07112d] py-8 text-white sm:py-10">
        <HeroAtmosphere />
        <div className="relative mx-auto grid max-w-7xl gap-6 px-4 sm:px-7 lg:grid-cols-2 lg:items-center lg:gap-9 lg:px-10">
          <div className="hrms-reveal">
            <SectionEyebrow light>Recruitment with AI</SectionEyebrow>
            <h2 className="text-2xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">AI scores every CV and takes the first interview.</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-200 sm:text-base">Every CV is scored by AI. Invite the best candidates in one click, and they talk to the AI interviewer. You get the score, strengths, concerns, and full transcript — followed by offer letters by link, online acceptance, and one-click hiring.</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-100">
              {["Careers page & AI CV check with ranked candidates", "Invite shortlisted candidates to an AI-assisted first interview", "Strengths, concerns, full transcript & offer letter by link", "Online acceptance with tick + typed name, then hired in one click"].map((x) => (
                <li key={x} className="flex gap-2.5"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />{x}</li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-5 text-slate-300">AI outputs are a guide for HR, not a decision. Final hiring decisions remain with your team.</p>
          </div>
          <div className="hrms-reveal hrms-parallax-fast rounded-2xl border border-white/15 bg-gradient-to-b from-white/[.09] to-white/[.03] p-5 shadow-2xl sm:p-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[.18em] text-cyan-300">Hiring Workflow</p>
                <p className="mt-0.5 text-lg font-semibold text-white">From Applicant to Onboarded</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-xs font-semibold text-cyan-200">
                <Workflow className="h-3.5 w-3.5" /> 3 Stages
              </span>
            </div>

            <div className="relative mt-5 space-y-3.5">
              {recruitmentSteps.map((item) => (
                <div
                  key={item.step}
                  className="hrms-card rounded-xl border border-white/10 bg-[#07112d]/75 p-4 transition-colors hover:border-cyan-300/35"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-cyan-300/15 text-xs font-bold tracking-wider text-cyan-200 ring-1 ring-inset ring-cyan-300/30">
                      {item.step}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-white sm:text-base">{item.title}</h3>
                      <p className="mt-1 text-xs leading-5 text-slate-300 sm:text-sm">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-cyan-300" /> Human-in-the-loop approvals
              </span>
              <Link href="/contact/" className="inline-flex items-center gap-1 font-semibold text-cyan-200 hover:text-white">
                See hiring flow in demo <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="hrms-light-section mx-auto max-w-7xl bg-white px-4 py-7 sm:px-7 lg:px-10 lg:py-9">
        <div className="grid gap-6 lg:grid-cols-[.68fr_1.32fr] lg:items-start lg:gap-8">
          <div className="hrms-reveal">
            <SectionEyebrow>Industries We Serve</SectionEyebrow>
            <h2 className="text-2xl font-semibold tracking-tight text-[#111d39] sm:text-3xl">Adapts to single offices and multi-branch teams.</h2>
            <p className="mt-2 text-sm leading-6 text-slate-700 sm:text-base">4Biz HRMS adapts to both single-office small businesses in Dubai and multi-branch organizations spanning the UAE, India, and global sites.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {industries.map((x) => (
              <div key={x.t} className="hrms-card hrms-reveal rounded-xl border border-slate-200 bg-white/90 p-4">
                <h3 className="text-sm font-semibold text-[#172440] sm:text-base">{x.t}</h3>
                <p className="mt-1 text-xs leading-5 text-slate-700 sm:text-sm">{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="hrms-dark-section relative isolate overflow-hidden bg-[#07112d] py-8 text-white sm:py-10">
        <HeroAtmosphere />
        <div className="relative mx-auto grid max-w-7xl items-start gap-6 px-4 sm:px-7 lg:grid-cols-[.88fr_1.12fr] lg:items-center lg:gap-8 lg:px-10">
          <figure className="hrms-figure hrms-reveal hrms-parallax-fast order-2 lg:order-1">
            <Image src={IMAGES.technology.src} alt={IMAGES.technology.alt} width={IMAGES.technology.width} height={IMAGES.technology.height} sizes="(max-width: 768px) 100vw, 45vw" loading="lazy" className="h-auto w-full" />
          </figure>
          <div className="hrms-reveal order-1 lg:order-2">
            <SectionEyebrow light>Why 4Biz HRMS</SectionEyebrow>
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">Not another disconnected HR tool.</h2>
            <p className="mt-2 text-sm leading-6 text-slate-200 sm:text-base">Unlike traditional HR tools that require separate software for UAE and India, mandatory app downloads, or manual spreadsheet reconciliations, 4Biz HRMS delivers dual-country readiness, browser-based mobile access, built-in AI assistance, QR-verified HR letters, role-based access, two-step admin sign-in, and a complete change audit trail in one unified system.</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                { i: Globe2, t: "Dual-country & global readiness", d: "Separate local settings, holidays, and AED/INR currencies in one system." },
                { i: Smartphone, t: "No mandatory app install", d: "Employees access their workspace through any phone browser." },
                { i: Bot, t: "AI in the employee journey", d: "An AI HR assistant for everyday questions and AI CV/interview support." },
                { i: ScanQrCode, t: "QR-verified HR letters", d: "20 letter types with QR codes so banks or embassies validate authenticity." },
                { i: ShieldCheck, t: "Role-based access & audit trail", d: "Permissions, two-step admin sign-in, and full record of every change." },
                { i: Workflow, t: "Connected HR lifecycle", d: "Recruitment, onboarding, attendance, payroll, contracting, and exits." }
              ].map(({ i: Icon, t, d }) => (
                <div key={t} className="hrms-card rounded-xl border border-white/10 bg-white/[.075] p-3.5">
                  <Icon className="h-4 w-4 text-cyan-300" />
                  <h3 className="mt-2 text-sm font-semibold text-white">{t}</h3>
                  <p className="mt-1 text-xs leading-5 text-slate-200">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="hrms-light-section mx-auto grid max-w-7xl items-start gap-5 bg-white px-4 py-7 sm:px-7 lg:grid-cols-[.65fr_1.35fr] lg:items-center lg:gap-8 lg:px-10 lg:py-9">
        <div className="hrms-reveal">
          <SectionEyebrow>HRMS vs. HRIS</SectionEyebrow>
          <h2 className="text-2xl font-semibold tracking-tight text-[#111d39] sm:text-3xl">More than employee records.</h2>
          <p className="mt-2 text-sm leading-6 text-slate-700">An HRIS primarily stores employee records and basic HR data. An HRMS like 4Biz HRMS covers records plus active workforce operations, guided payroll, and self-service.</p>
        </div>
        <div className="hrms-reveal overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="grid grid-cols-[.8fr_1fr_1fr] gap-2 bg-slate-900 px-3.5 py-2.5 text-xs font-bold text-white">
            <span>COMPARISON FACTOR</span><span>HRIS</span><span>HRMS (e.g., 4Biz HRMS)</span>
          </div>
          {[
            ["Core Focus", "Primarily stores employee records, personal details, and basic HR data.", "Covers employee records plus active workforce operations, payroll, and self-service."],
            ["Attendance & Leave", "Basic tracking or requires external add-on tools.", "Integrated mobile check-in, shifts, late marking, and automated leave balances."],
            ["Payroll & Settlements", "Typically outside core scope or requires separate payroll software.", "Guided monthly payroll in AED & INR, advances, expenses, and end-of-service gratuity."],
            ["Employee Experience", "Mainly used by HR administrators.", "Mobile self-service portal, QR-verified HR letters, and an AI HR assistant for every employee."]
          ].map((row) => (
            <div key={row[0]} className="grid grid-cols-[.8fr_1fr_1fr] gap-2 border-b border-slate-100 px-3.5 py-2.5 text-xs leading-5 last:border-0">
              <span className="font-semibold text-[#172440]">{row[0]}</span>
              <span className="text-slate-600">{row[1]}</span>
              <span className="font-medium text-blue-800">{row[2]}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="hrms-light-section border-y border-slate-200 bg-[#f8fbff] py-7 sm:py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-7 lg:px-10">
          <div className="hrms-reveal grid gap-5 lg:grid-cols-[1.3fr_.7fr] lg:items-center">
            <div>
              <SectionEyebrow>Pricing &amp; Demo Enquiry</SectionEyebrow>
              <h2 className="text-xl font-semibold tracking-tight text-[#111d39] sm:text-2xl">How much does HRMS software cost in Dubai and the UAE?</h2>
              <p className="mt-2 text-sm leading-6 text-slate-700">
                HRMS pricing varies depending on your number of employees, active branches, and required modules (such as UAE-only, India-only, or dual-country payroll). 4Biz International provides tailored quotes after a short walkthrough so you only pay for what your team needs.
              </p>
              <p className="mt-1.5 text-xs text-slate-600">
                <strong>4Biz International (Dubai, UAE):</strong> +971 52 792 5100 · info@4bizinternational.com · www.4bizinternational.com
              </p>
            </div>
            <div className="hrms-card rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-blue-700">Request a Custom Quote</p>
              <p className="mt-1 text-xs leading-5 text-slate-700">Contact our team to book a free demo and receive a tailored proposal for your business size and locations.</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Link href="/contact/" className="inline-flex items-center gap-1.5 rounded-full bg-blue-700 px-4 py-2 text-xs font-bold text-white hover:bg-blue-800">Book a Free Demo <ArrowUpRight className="h-3.5 w-3.5" /></Link>
                <a href="tel:+971527925100" className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50">+971 52 792 5100</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="hrms-light-section scroll-mt-16 bg-white py-7 sm:py-9">
        <div className="mx-auto max-w-7xl px-4 sm:px-7 lg:px-10">
          <header className="hrms-reveal mb-3 max-w-3xl">
            <SectionEyebrow>FAQ</SectionEyebrow>
            <h2 className="text-2xl font-semibold tracking-tight text-[#111d39] sm:text-3xl">Straight answers about 4Biz HRMS.</h2>
            <p className="mt-1.5 text-sm leading-6 text-slate-700">Learn how the platform supports HR teams and employees across Dubai, the UAE, India, and global offices.</p>
          </header>
          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {faqs.map(([q, a], i) => (
              <details key={q} className="group py-3" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-sm font-semibold text-[#172440] marker:hidden sm:text-base [&::-webkit-details-marker]:hidden">
                  {q}
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-blue-50 text-blue-700 transition-transform group-open:rotate-45"><span className="text-lg font-normal">+</span></span>
                </summary>
                <p className="max-w-4xl pt-2 pr-8 text-xs leading-6 text-slate-700 sm:text-sm">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="hrms-dark-section relative isolate overflow-hidden bg-gradient-to-br from-[#102c70] via-[#123d91] to-[#071b46] py-8 text-white sm:py-10">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-36 h-96 w-96 rounded-full bg-cyan-400/20 blur-[100px]" />
        <div className="hrms-reveal relative mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-7 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[.22em] text-cyan-200">Ready to Simplify HR &amp; Payroll for Your UAE &amp; India Teams?</p>
            <h2 className="mt-2 text-2xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">Bring your people, processes, and progress into one secure system.</h2>
            <p className="mt-3 text-sm leading-6 text-blue-100 sm:text-base">Schedule a free personalized walkthrough with 4Biz International to see 4Biz HRMS on mobile and desktop — on a sample company you can click through — and get a tailored quote for your team.</p>
          </div>
          <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row lg:flex-col">
            <Link href="/contact/" className="inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full bg-cyan-300 px-6 py-3 text-sm font-bold text-[#07112d] transition-colors hover:bg-cyan-200 hrms-animated-cta">Book a Free Demo <ArrowUpRight className="h-4 w-4" /></Link>
            <Link href="/contact/" className="inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10">Request a Custom Quote <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/contact/" className="inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full border border-white/15 bg-white/[.05] px-6 py-3 text-sm font-medium text-blue-100 transition-colors hover:bg-white/10">Contact Our Team <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}