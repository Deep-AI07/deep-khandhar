import { motion } from 'motion/react';
import { Reveal } from '../components/Reveal';
import { PORTFOLIO_ASSETS } from '../types';
import { MediaImage } from '../components/MediaImage';

const EDUCATION_CREDENTIALS = [
  {
    period: '2025 – 2027 (PURSUING)',
    title: 'Master of Computer Applications (MCA)',
    institution: 'Atmiya University, Rajkot',
    metric: 'CGPA: 8.30 (Sem I: 8.13, Sem II: 8.48)',
    description: null,
  },
  {
    period: 'MAY 2025 · 3 MONTHS',
    title: 'Web Design & Web Development Training',
    institution:
      'eMatrix Infotech Pvt. Ltd., Jamnagar · Cert No. ematrix/2024/071',
    metric: null,
    description:
      'Covered core PHP, MySQL integration, dynamic web application development, and UI design principles—applied to build Luxefurnish.',
  },
  {
    period: '2022 – 2025',
    title: 'Bachelor of Computer Applications (BCA)',
    institution:
      'National Computer College, Jamnagar (Affiliated to Saurashtra University)',
    metric: 'CGPA: 7.47',
    description: null,
  },
  {
    period: '2020 – 2022',
    title: 'Higher Secondary Certificate (H.S.C.)',
    institution: 'V.H. & V.H. Highschool, G.S.H.S.E.B. Board',
    metric: '73.29%',
    description: null,
  },
];

const PHILOSOPHY_CARDS = [
  {
    title: 'Data-First Architecture',
    body: 'Every reliable web application starts with clean schema normalization, clear foreign-key boundaries, and defensive server-side validation.',
  },
  {
    title: 'Technical Curiosity',
    body: 'Alongside full-stack PHP, Node.js, and React.js development, I actively study Data Structures, OOP, SDLC practices, and Machine Learning fundamentals.',
  },
];

const ACHIEVEMENTS = [
  {
    tag: 'NOV 2025',
    title: 'Code Crafters Competition',
    body: 'Participated in the university-level coding event at Atmiya University.',
  },
  {
    tag: 'CERTIFICATION',
    title: 'AICSM Certificate in General Knowledge',
    body: 'Earned national-level recognition in general knowledge assessment.',
  },
  {
    tag: 'VOLUNTEERING',
    title: 'BAPS Community Volunteer',
    body: 'Active volunteer contributing to coordinated, team-based community service initiatives.',
  },
];

export function AboutPage() {
  return (
    <main className="flex-1 pt-20">
      {/* Editorial About Me First Section */}
      <section className="max-w-[1320px] mx-auto px-6 md:px-page-margin pt-12 pb-16 md:pt-20 md:pb-24 border-b border-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col gap-8"
          >
            <h1 className="font-headline text-[2.45rem] sm:text-[3.35rem] md:text-[4.15rem] leading-[1.03] tracking-tight text-on-surface">
              Curious by <span className="italic text-primary">nature.</span>
              <br />
              Thoughtful by <span className="italic text-primary">craft.</span>
              <br />
              Driven to <span className="italic text-primary">learn.</span>
            </h1>

            <div className="flex flex-col gap-5 sm:pl-10 border-l border-outline-variant/60 pl-5">
              <span
                className="w-2.5 h-2.5 rounded-full bg-primary -ml-[26px] sm:-ml-[46px]"
                aria-hidden="true"
              />

              <p className="font-body text-body-lg text-on-surface-variant max-w-xl leading-relaxed text-pretty">
                I&apos;m Deep Khandhar, a BCA graduate pursuing my MCA at Atmiya
                University, Rajkot. I care about building software that feels
                clear, reliable, and genuinely helpful to the people using it.
              </p>

              <p className="font-body text-body-md text-on-surface-variant max-w-xl leading-relaxed text-pretty">
                From my 3-month web development training at eMatrix Infotech to
                full-stack and Android builds like Luxefurnish, Akshar Mandir,
                and ResumeForge, I focus on normalized SQL databases, clean
                APIs, and steady growth through hands-on work.
              </p>

              <p className="font-headline italic text-headline-sm text-primary pt-1">
                Beyond code, I enjoy exploring new tools, contributing to
                community volunteering, and improving a little every day.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <figure className="w-full max-w-[360px] flex flex-col gap-3">
              <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-sm bg-[#f4f4ef] border border-outline-variant shadow-2xl">
                <MediaImage
                  src={PORTFOLIO_ASSETS.profilePortrait}
                  alt="Deep Khandhar studio portrait"
                  fallbackTitle="Deep Khandhar"
                  className="w-full h-full object-cover object-top"
                  eager
                />
                <span
                  className="absolute bottom-3.5 right-3.5 w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-[#f4f4ef]/80"
                  aria-hidden="true"
                />
              </div>

              <figcaption className="flex items-center justify-between gap-4 pt-1 border-t border-outline-variant/60 font-label text-[11px] uppercase tracking-wider text-on-surface-variant">
                <span>Deep Khandhar</span>
                <span>Code · Craft</span>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </section>

      {/* Education & Certification */}
      <Reveal>
        <section className="max-w-[1320px] mx-auto px-6 md:px-page-margin py-16 md:py-24 border-b border-outline-variant">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-4">
              <span className="font-label text-label-md uppercase text-secondary">
                Academic &amp; Training
              </span>
              <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface mt-2">
                Education &amp; Credentials
              </h2>
            </div>

            <div className="lg:col-span-8 flex flex-col divide-y divide-outline-variant border-t border-b border-outline-variant">
              {EDUCATION_CREDENTIALS.map((item) => (
                <div
                  key={item.title}
                  className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4"
                >
                  <span className="md:col-span-4 font-label text-label-md text-secondary tabular-nums">
                    {item.period}
                  </span>
                  <div className="md:col-span-8 flex flex-col gap-1">
                    <h3 className="font-title text-title-lg text-on-surface">
                      {item.title}
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant">
                      {item.institution}
                    </p>
                    {item.metric && (
                      <p className="font-label text-label-md text-primary tabular-nums pt-1">
                        {item.metric}
                      </p>
                    )}
                    {item.description && (
                      <p className="font-body text-body-sm text-on-surface-variant pt-1">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Development Philosophy & Achievements */}
      <Reveal>
        <section className="bg-surface-container-low/40 backdrop-blur-[2px] py-16 md:py-24">
          <div className="max-w-[1320px] mx-auto px-6 md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-6 flex flex-col gap-6">
              <span className="font-label text-label-md uppercase text-secondary">
                Philosophy &amp; Interests
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                How I approach software
              </h2>
              <div className="flex flex-col gap-4">
                {PHILOSOPHY_CARDS.map((card) => (
                  <div
                    key={card.title}
                    className="bg-surface border border-outline-variant rounded-xl p-6 flex flex-col gap-2"
                  >
                    <h3 className="font-title text-title-lg text-on-surface">
                      {card.title}
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant">
                      {card.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-6">
              <span className="font-label text-label-md uppercase text-secondary">
                Recognition &amp; Community
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                Achievements &amp; Activities
              </h2>
              <div className="flex flex-col gap-4">
                {ACHIEVEMENTS.map((item) => (
                  <div
                    key={item.title}
                    className="bg-surface border border-outline-variant rounded-xl p-6 flex flex-col gap-1"
                  >
                    <span className="font-label text-label-md text-secondary">
                      {item.tag}
                    </span>
                    <h3 className="font-title text-title-lg text-on-surface">
                      {item.title}
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}
