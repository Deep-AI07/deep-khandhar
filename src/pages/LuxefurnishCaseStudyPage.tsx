import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { GitHubIcon } from '../components/BrandIcons';
import { MediaImage } from '../components/MediaImage';
import { NavigateOptions, PORTFOLIO_ASSETS, RouteId, SOCIAL_LINKS } from '../types';

interface LuxefurnishCaseStudyPageProps {
  onNavigate: (route: RouteId, options?: NavigateOptions) => void;
}

const TECH_TAGS = ['PHP', 'MySQL', 'HTML5', 'CSS3', 'Bootstrap', 'JavaScript'];

const CHALLENGES = [
  {
    label: 'Challenge 01 · Relational Integrity',
    title: 'Maintaining consistency across products, customers, and orders',
    solution:
      'Designed a normalized MySQL database schema using explicit foreign-key constraints between product, customer, and transaction tables to prevent orphaned records.',
  },
  {
    label: 'Challenge 02 · Input & Query Security',
    title: 'Protecting dynamic PHP endpoints from SQL injection',
    solution:
      'Implemented parameterized database queries paired with server-side input validation across authentication, cart, and checkout forms.',
  },
  {
    label: 'Challenge 03 · Cross-Device Usability',
    title: 'Adapting product browsing and checkout for smaller viewports',
    solution:
      'Built a mobile-first layout using Bootstrap and custom CSS3 breakpoints so catalog grids and forms remain scannable on phones, tablets, and desktops.',
  },
];

export function LuxefurnishCaseStudyPage({
  onNavigate,
}: LuxefurnishCaseStudyPageProps) {
  return (
    <main className="flex-1 pt-20">
      {/* Case Study Header */}
      <section className="max-w-[1320px] mx-auto px-6 md:px-page-margin pt-10 pb-12 md:pt-16 md:pb-16">
        <div className="flex items-center gap-2 pb-6">
          <button
            type="button"
            onClick={() => onNavigate('work')}
            className="inline-flex items-center gap-1.5 font-label text-label-md text-secondary hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Selected Work</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-outline-variant">
          <div className="lg:col-span-8 flex flex-col gap-4">
            <span className="font-label text-label-md uppercase text-secondary tabular-nums">
              Project 01 · Full-Stack E-Commerce
            </span>
            <h1 className="font-headline text-display-xl-mobile md:text-display-xl text-on-surface text-balance">
              Luxefurnish
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              A complete online furniture e-commerce platform developed
              independently—uniting a responsive storefront, normalized
              relational database, and administrative control panel.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-5 py-2.5 font-body text-label-lg font-semibold hover:bg-primary-container transition-colors whitespace-nowrap shrink-0"
            >
              <GitHubIcon className="w-4 h-4" />
              <span>GitHub Profile</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Metadata Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-6 border-b border-outline-variant">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-md uppercase text-on-surface-variant">
              My Role
            </span>
            <span className="font-body text-title-md text-on-surface">
              Solo Full-Stack Developer
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-md uppercase text-on-surface-variant">
              Context
            </span>
            <span className="font-body text-title-md text-on-surface">
              eMatrix Training Application
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-md uppercase text-on-surface-variant">
              Database
            </span>
            <span className="font-body text-title-md text-on-surface">
              Normalized MySQL
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-md uppercase text-on-surface-variant">
              Core Stack
            </span>
            <span className="font-body text-title-md text-on-surface">
              PHP · Bootstrap · JS
            </span>
          </div>
        </div>

        {/* Large Cover Image */}
        <div className="pt-10">
          <div className="aspect-[16/9] w-full overflow-hidden rounded border border-outline-variant bg-surface-container-high">
            <MediaImage
              src={PORTFOLIO_ASSETS.luxefurnishHero}
              alt="Luxefurnish editorial furniture e-commerce cover showcase"
              fallbackTitle="Luxefurnish Showcase"
              eager
            />
          </div>
        </div>
      </section>

      {/* Project Overview & Problem/Objective */}
      <section className="max-w-[1320px] mx-auto px-6 md:px-page-margin py-12 md:py-16 border-t border-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4">
            <span className="font-label text-label-md uppercase text-secondary">
              01 / Overview
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mt-2">
              Project Overview &amp; Objective
            </h2>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col gap-3">
              <h3 className="font-title text-title-lg text-on-surface">
                Problem &amp; Goal
              </h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Applying core PHP and MySQL training from eMatrix Infotech Pvt.
                Ltd., the objective was to architect a production-structured
                furniture e-commerce application from scratch—covering customer
                browsing, account authentication, cart state, checkout, and
                inventory administration without relying on pre-built CMS
                plugins.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <h3 className="font-title text-title-lg text-on-surface">
                Technologies Used
              </h3>
              <div className="flex flex-wrap gap-2 pt-1">
                {TECH_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-outline-variant bg-surface-container-low px-3.5 py-1.5 font-label text-label-md text-on-surface"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Features & Screenshots */}
      <section className="bg-surface-container-low/40 backdrop-blur-[2px] border-y border-outline-variant py-12 md:py-16">
        <div className="max-w-[1320px] mx-auto px-6 md:px-page-margin flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-md uppercase text-secondary">
              02 / Architecture &amp; Screens
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Main Features &amp; Interface
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 overflow-hidden rounded border border-outline-variant bg-surface">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <MediaImage
                  src={PORTFOLIO_ASSETS.luxefurnishAdmin}
                  alt="Luxefurnish responsive interface and admin workflow preview"
                  fallbackTitle="Storefront & Admin UI"
                />
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="bg-surface border border-outline-variant rounded p-6 flex flex-col gap-2">
                <h3 className="font-title text-title-lg text-on-surface">
                  Customer Storefront
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Mobile-first responsive product catalog, user registration and
                  authentication, persistent shopping cart, and end-to-end order
                  processing.
                </p>
              </div>
              <div className="bg-surface border border-outline-variant rounded p-6 flex flex-col gap-2">
                <h3 className="font-title text-title-lg text-on-surface">
                  Admin Dashboard
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Dedicated administrative controls for managing furniture
                  listings, product records, and incoming customer transactions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Development Process & Challenges / Solutions */}
      <section className="max-w-[1320px] mx-auto px-6 md:px-page-margin py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4">
            <span className="font-label text-label-md uppercase text-secondary">
              03 / Engineering
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mt-2">
              Development Process &amp; Technical Solutions
            </h2>
          </div>

          <div className="lg:col-span-8 flex flex-col gap-6">
            {CHALLENGES.map((item) => (
              <article
                key={item.label}
                className="bg-surface-container-low border border-outline-variant rounded p-6 flex flex-col gap-2"
              >
                <span className="font-label text-label-md text-primary">
                  {item.label}
                </span>
                <h3 className="font-title text-title-lg text-on-surface">
                  {item.title}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  <strong className="text-on-surface">Solution:</strong>{' '}
                  {item.solution}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Next Project Navigation */}
      <section className="border-t border-outline-variant bg-surface-container/40 backdrop-blur-[2px] py-14 md:py-20">
        <div className="max-w-[1320px] mx-auto px-6 md:px-page-margin flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-md uppercase text-secondary">
              Next Project · 02
            </span>
            <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface">
              Akshar Mandir
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              React.js · Node.js · Express.js · SQLite — Home Mandir E-Commerce
              Platform
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('work', { anchor: 'akshar-mandir' })}
            className="inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3 font-body text-label-lg hover:bg-primary-container transition-colors shrink-0 whitespace-nowrap"
          >
            <span>View Next Project</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </main>
  );
}
