import type { MetadataRoute } from 'next'
import { JOBS } from '@/lib/jobs'

// Required for 'output: export' static HTML builds
export const dynamic = 'force-static'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.4bizinternational.com'

  // 1. Core Pages (Explicit trailing slash for ALL pages)
  const corePages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`, // Home page
      lastModified: new Date('2026-10-15'),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about/`, // About
      lastModified: new Date('2026-10-15'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services/`, // Services
      lastModified: new Date('2026-10-15'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/product/`, 
      lastModified: new Date('2026-11-25'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/hrms-software-uae-india/`,
      lastModified: new Date('2026-12-24'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/product/hrms-software-uae-india-global/`, 
      lastModified: new Date('2026-12-24'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/product/invoicing/`, 
      lastModified: new Date('2026-11-24'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog/`, // Blog listing
      lastModified: new Date('2026-10-15'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/clients/`, // Clients page
      lastModified: new Date('2026-10-15'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact/`, // Contact page
      lastModified: new Date('2026-10-15'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/privacy-policy/`, // Privacy policy page
      lastModified: new Date('2026-10-15'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/terms-and-conditions/`, // Terms and conditions page
      lastModified: new Date('2026-10-15'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ]

  // 2. Service Sub-Pages
  const serviceSubPagesList = [
    'digital-workplace-productivity-solutions',
    'enterprise-business-applications-erp-crm',
    'web-mobile-commerce-solutions',
    'digital-growth-marketing-brand-experience',
    'communication-customer-engagement-solutions',
    'cloud-hosting-infrastructure-services',
    'cybersecurity-digital-protection',
    'digital-transformation-emerging-technologies',
  ]

  const servicePages: MetadataRoute.Sitemap = serviceSubPagesList.map((slug) => ({
    url: `${baseUrl}/services/${slug}/`,
    lastModified: new Date('2026-10-15'),
    changeFrequency: 'monthly',
    priority: 0.75,
  }))

  // 3. Blog Articles 
  const blogPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/blog/cloud-migration-services-uae/`,
      lastModified: new Date('2026-12-26'), // Dec 26, 2026
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/blog/custom-software-development-uae/`,
      lastModified: new Date('2026-12-16'), // Dec 16, 2026
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/blog/best-it-solutions-company-uae/`,
      lastModified: new Date('2026-12-11'), // Dec 12, 2026
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/blog/business-email-hosting-uae/`,
      lastModified: new Date('2026-12-04'), // Dec 04, 2026
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/blog/managed-web-hosting-uae/`,
      lastModified: new Date('2026-11-28'), // Nov 28, 2026
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/blog/cloud-hosting-vs-traditional-hosting-uae/`,
      lastModified: new Date('2026-11-23'), // Nov 23, 2026
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/blog/domain-and-hosting-services-uae/`,
      lastModified: new Date('2026-11-18'), // Nov 18, 2026
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/blog/4biz-international-who-we-are/`,
      lastModified: new Date('2026-07-07'), // Jul 07, 2026
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/blog/what-is-aeo/`,
      lastModified: new Date('2026-09-28'), // Sep 28, 2026
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/blog/digital-marketing-agency-uae/`,
      lastModified: new Date('2026-09-29'), // Sep 29, 2026
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/blog/seo-services-uae/`,
      lastModified: new Date('2026-10-01'), // Oct 01, 2026
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/blog/google-ads-management-services-uae/`,
      lastModified: new Date('2026-10-09'), // Oct 09, 2026
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/blog/website-design-services-uae/`,
      lastModified: new Date('2026-10-15'), // Oct 15, 2026
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/microsoft-365-vs-google-workspace-uae/`,
      lastModified: new Date('2026-10-19'), // Oct 19, 2026
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/server-management-services-uae/`,
      lastModified: new Date('2026-10-22'), // Oct 22, 2026
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/email-security-solutions-uae/`,
      lastModified: new Date('2026-10-29'), // Oct 29, 2026
      changeFrequency: 'monthly',
      priority: 0.7,
    },
      {
      url: `${baseUrl}/blog/best-digital-marketing-agency-uae/`,
      lastModified: new Date('2026-10-31'), // Oct 31, 2026
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/ai-solutions-business-uae/`,
      lastModified: new Date('2026-11-03'), // Nov 03, 2026
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/website-design-seo-user-experience-uae/`,
      lastModified: new Date('2026-11-12'), // Nov 12, 2026
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/web-hosting-uae/`,
      lastModified: new Date('2026-11-14'), // Nov 14, 2026
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ]

  // 4. Careers Pages (listing + apply + every job in JOBS)
  const careersPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/careers/`,
      lastModified: new Date('2026-10-20'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/careers/apply/`,
      lastModified: new Date('2026-10-20'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    // Every job in JOBS generates its own URL — no manual sync needed.
    ...JOBS.map((job) => ({
      url: `${baseUrl}/careers/${job.slug}/`,
      lastModified: new Date(job.postedDate),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]

  // Combine all routes into one clean sitemap array
  return [...corePages, ...servicePages, ...blogPages, ...careersPages]
}