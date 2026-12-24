import type { Metadata } from 'next';
import CareerBar from '@/components/CareerBar';
import ContactForm from '@/components/ContactForm';
import TenSeconds from '@/components/TenSeconds';
import ThemeToggle from '@/components/ThemeToggle';
import { education, experience, person, services, showContactForm, skills } from '@/data/portfolio';

export const metadata: Metadata = { alternates: { canonical: '/' } };

const nav = [
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

const monthYear = (date: string) =>
  new Date(`${date}-01T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });

function ReleaseCycle() {
  return (
    <figure>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-x-4 gap-y-2" aria-hidden="true">
        <p className="figure-number">2 days</p>
        <p className="figure-number text-muted">
          <span className="text-lg font-normal tracking-normal sm:text-xl">down from </span>10
        </p>
      </div>
      <div className="cells" aria-hidden="true">
        {Array.from({ length: 10 }, (_, i) => (
          <div
            key={i}
            className={`h-16 sm:h-24 ${i < 2 ? 'bg-sun' : 'drain bg-empty'}`}
            style={i < 2 ? undefined : { animationDelay: `${0.6 + (9 - i) * 0.12}s` }}
          />
        ))}
      </div>
      <figcaption className="mt-4 text-lg">
        The CI/CD pipelines I built in Jenkins at Bristlecone cut the release cycle from 10 days to 2.
      </figcaption>
    </figure>
  );
}

function Numbers({ items }: { items: [string, string][] }) {
  return (
    <dl className="mt-8">
      {items.map(([value, label]) => (
        <div key={label} className="flex flex-row-reverse flex-wrap-reverse items-baseline justify-end gap-x-6 border-t border-line py-4">
          <dt className="text-lg">{label}</dt>
          <dd className="figure-number w-24 sm:!text-5xl md:w-32">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function ProxyRouting() {
  const box = 'flex items-center p-2 text-sm font-semibold [overflow-wrap:anywhere] sm:p-4 sm:text-lg';
  const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, vectorEffect: 'non-scaling-stroke' as const };
  return (
    <figure>
      <div className="grid h-40 grid-cols-[1fr_1.5rem_1fr_1.5rem_1.4fr] sm:h-52 sm:grid-cols-[1fr_5rem_1fr_5rem_1.4fr]" aria-hidden="true">
        <div className={`${box} my-auto h-20 bg-empty sm:h-24`}>Clients</div>
        <svg className="size-full text-muted" viewBox="0 0 10 100" preserveAspectRatio="none">
          <path d="M0 50H10" {...line} />
        </svg>
        <div className={`${box} my-auto h-20 bg-sun text-on-sun sm:h-24`}>Proxy service</div>
        <svg className="size-full text-muted" viewBox="0 0 10 100" preserveAspectRatio="none">
          <path d="M0 50H5M10 23H5V77H10" {...line} />
        </svg>
        <div className="grid grid-rows-2 gap-2">
          <div className={`${box} bg-empty`}>Old application</div>
          <div className={`${box} bg-empty`}>New application on AWS</div>
        </div>
      </div>
      <figcaption className="mt-4 text-lg">
        Every client request went through the proxy, which sent it to the old application or the new one.
      </figcaption>
    </figure>
  );
}

function Definitions({ title, items }: { title: string; items: { term: string; detail: string }[] }) {
  return (
    <div>
      <h2 className="subtitle">{title}</h2>
      <dl className="mt-6 space-y-4">
        {items.map(({ term, detail }) => (
          <div key={term}>
            <dt className="font-semibold">{term}</dt>
            <dd className="text-muted">{detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-20 focus:bg-sun focus:p-3 focus:text-on-sun">
        Skip to content
      </a>
      <header className="z-10 bg-bg sm:sticky sm:top-0">
        <div className="wrap flex min-h-16 flex-wrap items-center justify-between gap-x-4">
          <a href="#main" className="hidden py-3 font-semibold sm:block">{person.name}</a>
          <nav aria-label="Main" className="flex flex-1 flex-wrap items-center gap-x-5 sm:flex-none sm:gap-x-7">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="py-3 decoration-sun decoration-2 underline-offset-4 hover:underline">
                {item.label}
              </a>
            ))}
            <span className="ml-auto"><ThemeToggle /></span>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="wrap pb-24 pt-10 sm:pb-40 sm:pt-16">
          <h1 className="max-w-[19ch] text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-6xl lg:text-7xl min-[1600px]:text-[5.5rem]">
            {person.name} builds payment and fraud detection systems.
          </h1>
          <p className="mt-6 max-w-[60ch] text-lg text-muted sm:text-xl">
            I’m a solution architect at Bristlecone, where I led the migration of Experian’s fraud detection platform to
            AWS. Earlier, at HCL, I built SEPA Instant payment processing for European banks.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className="button bg-ink text-bg">See my work</a>
            <a href={`mailto:${person.email}`} className="button border-2 border-ink">Email me</a>
          </div>
          <div className="mt-14 sm:mt-16">
            <ReleaseCycle />
          </div>
        </section>

        <section id="work" aria-label="Work" className="wrap space-y-24 sm:space-y-36">
          <article>
            <div className="grid gap-8 md:grid-cols-2 md:gap-12">
              <div>
                <h2 className="title">Experian’s fraud detection platform, moved to AWS</h2>
                <p className="mt-3 text-muted">Bristlecone</p>
              </div>
              <div>
                <p className="text-lg">
                  I led the migration of the platform to a cloud-native architecture on AWS, and built its Angular front end.
                </p>
                <p className="mt-4 text-lg">
                  The decision that mattered most was to put a proxy service in front of the platform and route client
                  requests through it. That gave us control over how clients moved from the old application to the new one.
                </p>
                <Numbers items={[['30%', 'less deployment time']]} />
              </div>
            </div>
            <div className="mt-12">
              <ProxyRouting />
            </div>
          </article>

          <article>
            <div className="grid gap-8 md:grid-cols-2 md:gap-12">
              <div>
                <h2 className="title">Instant payments for European banks</h2>
                <p className="mt-3 text-muted">HCL Technologies</p>
              </div>
              <p className="text-lg">
                SEPA Instant moves euros between banks in about ten seconds, at any hour of any day. I developed and
                maintained the systems that process those transfers: real-time backend logic tuned for low latency,
                OAuth2 authentication, and encryption in line with European payment regulations.
              </p>
            </div>
            <div className="mt-12">
              <TenSeconds />
            </div>
          </article>

          <article className="grid gap-8 md:grid-cols-2 md:gap-12">
            <div>
              <h2 className="title">A faster supply chain planning dashboard</h2>
              <p className="mt-3 text-muted">Bristlecone</p>
            </div>
            <div>
              <p className="text-lg">
                I architected the pipeline that takes SAP IBP planning data into a versioned data model on SAP HANA
                Cloud, at more than 200,000 rows per snapshot. A caching layer on FastAPI and LangGraph serves it to
                planners, and warms the cache before they ask.
              </p>
              <Numbers
                items={[
                  ['4.5 s', 'less waiting per interaction, at best'],
                  ['17', 'KPI tables computed ahead of time'],
                ]}
              />
            </div>
          </article>
        </section>

        <section id="experience" className="wrap pt-24 sm:pt-40">
          <h2 className="title mb-10">Experience</h2>
          <CareerBar />
          <ol className="mt-10">
            {experience.map((job) => (
              <li key={job.company} className="grid gap-x-12 gap-y-4 border-t border-line py-7 md:grid-cols-2">
                <div>
                  <h3 className="text-xl font-semibold">{job.company}</h3>
                  <p>{job.role}</p>
                  <p className="text-muted">{monthYear(job.start)} to {job.end ? monthYear(job.end) : 'now'}</p>
                </div>
                <ul className="space-y-2">
                  {job.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </li>
            ))}
          </ol>
          <div className="grid gap-x-12 gap-y-4 border-t border-line py-7 md:grid-cols-2">
            <h3 className="text-xl font-semibold">Education</h3>
            <p>{education.degree}, {education.year}<br />{education.school}</p>
          </div>
          <a href={person.resume} download className="link inline-block py-3 text-lg font-semibold">Download my resume (PDF)</a>
        </section>

        <section className="wrap grid gap-x-12 gap-y-16 py-24 sm:pb-32 md:grid-cols-2">
          <Definitions title="Skills" items={skills.map((s) => ({ term: s.area, detail: s.items }))} />
          <Definitions title="What I can help with" items={services.map((s) => ({ term: s.title, detail: s.description }))} />
        </section>
      </main>

      <footer id="contact" className="on-sun bg-sun text-on-sun">
        <div className="wrap py-14 sm:py-20">
          <h2 className="title">Get in touch</h2>
          <a href={`mailto:${person.email}`} className="mt-4 inline-block py-2 text-lg font-semibold underline decoration-2 underline-offset-4 [overflow-wrap:anywhere] sm:text-3xl">
            {person.email}
          </a>
          {showContactForm && <div className="mt-10 max-w-xl"><ContactForm /></div>}
          <div className="mt-8 flex flex-wrap gap-x-8">
            <a href={person.linkedin} className="py-3 underline underline-offset-4">LinkedIn</a>
            <a href={person.github} className="py-3 underline underline-offset-4">GitHub</a>
            <a href={person.resume} download className="py-3 underline underline-offset-4">Resume (PDF)</a>
          </div>
        </div>
      </footer>
    </>
  );
}
