import type { ReactNode } from 'react';
import {
  Blocks,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Layers,
  Laptop,
  Lightbulb,
  Link2,
  Network,
  Server,
  Smartphone,
  Table2,
  Terminal,
  Workflow,
} from 'lucide-react';

interface SkillItem {
  name: string;
  icon: ReactNode;
}

interface SkillGroup {
  title: string;
  subtitle: string;
  items: SkillItem[];
}

function BrandSvg({
  viewBox = '0 0 24 24',
  children,
}: {
  viewBox?: string;
  children: ReactNode;
}) {
  return (
    <svg
      viewBox={viewBox}
      fill="currentColor"
      className="w-5 h-5 shrink-0"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const ICONS = {
  react: (
    <BrandSvg viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="2.1" />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4.2"
        transform="rotate(60 12 12)"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4.2"
        transform="rotate(120 12 12)"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </BrandSvg>
  ),
  node: (
    <BrandSvg viewBox="0 0 24 24">
      <path d="M12 1.85c-.38 0-.76.1-1.1.29L3.1 6.64a2.2 2.2 0 0 0-1.1 1.9v9c0 .79.42 1.52 1.1 1.91l7.8 4.5a2.2 2.2 0 0 0 2.2 0l7.8-4.5c.68-.39 1.1-1.12 1.1-1.91v-9c0-.78-.42-1.51-1.1-1.9l-7.8-4.5a2.2 2.2 0 0 0-1.1-.29zm0 2.18 6.95 4.02v8.04L12 20.11l-6.95-4.02V8.05L12 4.03z" />
      <path d="M11.15 9.1h1.7v5.8h-1.7z" />
    </BrandSvg>
  ),
  express: (
    <BrandSvg viewBox="0 0 24 24">
      <path d="M24 18.59a1.53 1.53 0 0 1-1.9-.72l-3.45-4.77-.5-.67-4 5.44a1.47 1.47 0 0 1-1.8.71l5.16-6.92-4.8-6.25a1.6 1.6 0 0 1 1.9.67l3.58 4.83 3.6-4.81a1.44 1.44 0 0 1 1.79-.67L21.7 7.9l-2.52 3.28a.67.67 0 0 0 0 1L24 18.59zM0 11.58l.42-2.08C1.58 5.4 6.28 3.69 9.52 6.23c1.9 1.49 2.37 3.6 2.28 5.97H1.12c-.17 4.25 2.89 6.81 6.8 5.5a4.08 4.08 0 0 0 2.58-2.88c.21-.66.55-.78 1.17-.58a5.42 5.42 0 0 1-2.59 3.95 6.27 6.27 0 0 1-7.3-.93A6.58 6.58 0 0 1 .14 13.4c0-.23-.08-.45-.14-.66v-1.16zm1.13-.29h9.65c-.06-3.08-2-5.26-4.59-5.28-2.88-.04-4.94 2.1-5.06 5.28z" />
    </BrandSvg>
  ),
  python: (
    <BrandSvg viewBox="0 0 24 24">
      <path d="M11.91 2C7.33 2 7.62 3.98 7.62 3.98l.01 2.05h4.37v.62H5.89S3 6.32 3 10.95c0 4.63 2.53 4.46 2.53 4.46h1.51v-2.15s-.08-2.53 2.49-2.53h4.29s2.41.04 2.41-2.33V4.49S16.6 2 11.91 2zm-2.38 1.44a.78.78 0 1 1 0 1.56.78.78 0 0 1 0-1.56z" />
      <path d="M12.09 22c4.58 0 4.29-1.98 4.29-1.98l-.01-2.05H12v-.62h6.11S21 17.68 21 13.05c0-4.63-2.53-4.46-2.53-4.46h-1.51v2.15s.08 2.53-2.49 2.53h-4.29s-2.41-.04-2.41 2.33v3.91S7.4 22 12.09 22zm2.38-1.44a.78.78 0 1 1 0-1.56.78.78 0 0 1 0 1.56z" />
    </BrandSvg>
  ),
  github: (
    <BrandSvg viewBox="0 0 24 24">
      <path d="M12 .5A11.5 11.5 0 0 0 .5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.42.36.79 1.06.79 2.14v3.17c0 .31.21.67.8.55A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5z" />
    </BrandSvg>
  ),
  javascript: (
    <BrandSvg viewBox="0 0 24 24">
      <rect x="2" y="2" width="20" height="20" rx="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <text
        x="12"
        y="16"
        textAnchor="middle"
        fontSize="9.5"
        fontWeight="700"
        fontFamily="monospace"
      >
        JS
      </text>
    </BrandSvg>
  ),
  php: (
    <BrandSvg viewBox="0 0 24 24">
      <ellipse cx="12" cy="12" rx="10.5" ry="6.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text
        x="12"
        y="14.8"
        textAnchor="middle"
        fontSize="7.5"
        fontWeight="700"
        fontFamily="monospace"
      >
        PHP
      </text>
    </BrandSvg>
  ),
};

const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Frontend Development',
    subtitle: 'Responsive UI & client architecture',
    items: [
      { name: 'React.js', icon: ICONS.react },
      { name: 'HTML5', icon: <FileCode2 className="w-5 h-5 shrink-0" aria-hidden="true" /> },
      { name: 'CSS3', icon: <Layers className="w-5 h-5 shrink-0" aria-hidden="true" /> },
      { name: 'Bootstrap', icon: <Blocks className="w-5 h-5 shrink-0" aria-hidden="true" /> },
    ],
  },
  {
    title: 'Backend Development',
    subtitle: 'Server logic, APIs & MVC frameworks',
    items: [
      { name: 'Node.js', icon: ICONS.node },
      { name: 'Express.js', icon: ICONS.express },
      { name: 'Laravel', icon: <Server className="w-5 h-5 shrink-0" aria-hidden="true" /> },
      { name: 'PHP', icon: ICONS.php },
    ],
  },
  {
    title: 'Programming Languages',
    subtitle: 'General-purpose & systems foundations',
    items: [
      { name: 'JavaScript', icon: ICONS.javascript },
      { name: 'Python', icon: ICONS.python },
      { name: 'Java', icon: <Code2 className="w-5 h-5 shrink-0" aria-hidden="true" /> },
      { name: 'Kotlin', icon: <Smartphone className="w-5 h-5 shrink-0" aria-hidden="true" /> },
      { name: 'C#', icon: <Terminal className="w-5 h-5 shrink-0" aria-hidden="true" /> },
      { name: 'C', icon: <Cpu className="w-5 h-5 shrink-0" aria-hidden="true" /> },
      { name: 'SQL', icon: <Table2 className="w-5 h-5 shrink-0" aria-hidden="true" /> },
    ],
  },
  {
    title: 'Database Systems',
    subtitle: 'Relational modeling & query integrity',
    items: [
      { name: 'MySQL', icon: <Database className="w-5 h-5 shrink-0" aria-hidden="true" /> },
      { name: 'SQLite', icon: <Database className="w-5 h-5 shrink-0" aria-hidden="true" /> },
      { name: 'DBMS', icon: <Table2 className="w-5 h-5 shrink-0" aria-hidden="true" /> },
      { name: 'Joins & Normalization', icon: <Link2 className="w-5 h-5 shrink-0" aria-hidden="true" /> },
    ],
  },
  {
    title: 'Core Concepts & AI',
    subtitle: 'Engineering principles & ML fundamentals',
    items: [
      { name: 'OOP', icon: <Blocks className="w-5 h-5 shrink-0" aria-hidden="true" /> },
      { name: 'Data Structures', icon: <Network className="w-5 h-5 shrink-0" aria-hidden="true" /> },
      { name: 'SDLC', icon: <Workflow className="w-5 h-5 shrink-0" aria-hidden="true" /> },
      { name: 'Problem-Solving', icon: <Lightbulb className="w-5 h-5 shrink-0" aria-hidden="true" /> },
      { name: 'Machine Learning (Basics)', icon: <BrainCircuit className="w-5 h-5 shrink-0" aria-hidden="true" /> },
    ],
  },
  {
    title: 'Tools & IDEs',
    subtitle: 'Version control & daily development suite',
    items: [
      { name: 'Git', icon: <GitBranch className="w-5 h-5 shrink-0" aria-hidden="true" /> },
      { name: 'GitHub', icon: ICONS.github },
      { name: 'VS Code', icon: <Terminal className="w-5 h-5 shrink-0" aria-hidden="true" /> },
      { name: 'Visual Studio', icon: <Laptop className="w-5 h-5 shrink-0" aria-hidden="true" /> },
      { name: 'Android Studio', icon: <Smartphone className="w-5 h-5 shrink-0" aria-hidden="true" /> },
    ],
  },
];

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="max-w-[1320px] mx-auto px-6 md:px-page-margin py-16 md:py-24"
    >
      <div className="flex flex-col gap-3 pb-12 border-b border-outline-variant">
        <p className="font-label text-label-md uppercase text-secondary">
          Skills
        </p>
        <h2
          id="skills-heading"
          className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance"
        >
          Technologies I Work With.
        </h2>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {SKILL_GROUPS.map((group) => (
          <article
            key={group.title}
            className="rounded-2xl border border-outline-variant bg-surface-container-low p-6 md:p-8 transition-transform duration-300 ease-out hover:-translate-y-1.5 hover:border-outline/60"
          >
            <div className="mb-6 flex flex-col gap-1">
              <h3 className="font-title text-headline-sm text-on-surface">
                {group.title}
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                {group.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {group.items.map((skill) => (
                <div
                  key={`${group.title}-${skill.name}`}
                  className="group/item flex items-center gap-3 rounded-xl border border-outline-variant/60 bg-surface-container px-4 py-3.5 transition-colors duration-state-change ease-state-change hover:border-primary/50 hover:bg-surface-container-high"
                >
                  <span className="text-primary transition-transform duration-state-change group-hover/item:scale-110">
                    {skill.icon}
                  </span>
                  <span className="font-body text-title-md text-on-surface leading-snug">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
