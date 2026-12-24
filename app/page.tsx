import ContactForm from '@/components/ContactForm';
import TenSeconds from '@/components/TenSeconds';
import ThemeToggle from '@/components/ThemeToggle';
import { experience, person, projects, services, showContactForm, skills } from '@/data/portfolio';

const nav = [
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

const resumeHref = `mailto:${person.email}?subject=${encodeURIComponent('Resume request')}`;

function ReleaseCycle() {
  return (
    <figure>
      <div className="flex gap-1 sm:gap-2" aria-hidden="true">
        {Array.from({ length: 10 }, (_, i) => (
          <div
            key={i}
            className={`h-24 flex-1 sm:h-40 ${i < 2 ? 'bg-sun' : 'drain bg-empty'}`}
            style={i < 2 ? undefined : { animationDelay: `${0.5 + (9 - i) * 0.12}s` }}
          />
        ))}
      </div>
      <figcaption className="mt-4 text-lg">
        Releases at Bristlecone took 10 days. They now take <strong>2</strong>.
      </figcaption>
    </figure>
  );
}

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-20 focus:bg-sun focus:p-3 focus:text-on-sun">
        Skip to content
      </a>
      <header className="sticky top-0 z-10 bg-bg">
        <div className="wrap flex h-16 items-center justify-between gap-4">
          <a href="#main" className="font-semibold">
            <span className="hidden sm:inline">{person.name}</span>
            <span className="sm:hidden" aria-label={person.name}>Biswajit</span>
          </a>
          <nav aria-label="Main" className="flex items-center gap-4 sm:gap-7">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="py-3 decoration-sun decoration-2 underline-offset-4 hover:underline">
                {item.label}
              </a>
            ))}
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="wrap pb-20 pt-12 sm:pb-28 sm:pt-20">
          <h1 className="max-w-[20ch] text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-6xl lg:text-7xl">
            Biswajit Mohanty moves payment and fraud systems to the cloud.
          </h1>
          <p className="mt-6 max-w-[56ch] text-lg text-muted sm:text-xl">
            I’m a technical lead and full-stack architect in India. I lead 12 engineers at Bristlecone and have been
            building with Java, Spring Boot, React and AWS since 2015.
          </p>
          <div className="mt-8 flex gap-3">
            <a href="#work" className="button bg-ink text-bg">See my work</a>
            <a href={`mailto:${person.email}`} className="button border-2 border-ink">Email me</a>
          </div>
          <div className="mt-16 sm:mt-20">
            <ReleaseCycle />
          </div>
        </section>

        <section id="work" className="wrap py-16 sm:py-24">
          <h2 className="text-3xl font-semibold tracking-[-0.02em] sm:text-5xl">Work</h2>

          <article className="mt-12 grid gap-8 lg:grid-cols-2 lg:gap-16">
            <div>
              <h3 className="text-2xl font-semibold">Experian fraud detection, moved to AWS</h3>
              <p className="mt-1 text-muted">Bristlecone, 2022 to now</p>
              <p className="mt-5 text-lg">
                I led the migration of a fraud detection platform to a cloud-native architecture on AWS, and designed
                the microservices that handle its high-volume financial transactions under security and compliance
                controls.
              </p>
              <p className="mt-4 text-lg">
                Jenkins pipelines took over the releases. Splunk and CloudWatch monitoring brought production
                incidents down.
              </p>
            </div>
            <dl className="grid content-start gap-6">
              {[
                ['40%', 'better scalability', 40],
                ['30%', 'less deployment time', 30],
                ['25%', 'fewer production incidents', 25],
              ].map(([value, label, width]) => (
                <div key={label} className="flex flex-col">
                  <dt className="order-2 mt-2 text-muted">{label}</dt>
                  <dd>
                    <span className="text-4xl font-semibold tracking-[-0.02em]">{value}</span>
                    <span className="mt-2 block h-3 bg-empty" aria-hidden="true">
                      <span className="block h-full bg-sun" style={{ width: `${width}%` }} />
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </article>

          <article className="mt-20 grid gap-8 sm:mt-28 lg:grid-cols-2 lg:gap-16">
            <div>
              <h3 className="text-2xl font-semibold">SEPA Instant payments for European banks</h3>
              <p className="mt-1 text-muted">HCL Technologies, 2018 to 2020</p>
              <p className="mt-5 text-lg">
                Instant euro transfers are meant to land within ten seconds, at any hour of any day. I built and
                maintained the systems that process them, tuned the backend for latency, and secured the transaction
                flow with OAuth2 and encryption to European payment regulations.
              </p>
            </div>
            <TenSeconds />
          </article>

          <article className="mt-20 sm:mt-28">
            <h3 className="text-2xl font-semibold">A platform for breaking things before production does</h3>
            <p className="mt-1 text-muted">Perforator, 2020 to 2022</p>
            <p className="mt-5 max-w-[65ch] text-lg">
              I led end-to-end development of a performance testing platform that simulates heavy traffic and shows
              where a system gives way. Spring Boot services feed live performance charts, and automated Jenkins
              workflows cut manual deployment effort by 40%.
            </p>
          </article>
        </section>

        <section id="experience" className="wrap py-16 sm:py-24">
          <h2 className="text-3xl font-semibold tracking-[-0.02em] sm:text-5xl">Experience</h2>
          <ol className="mt-10">
            {experience.map((job) => (
              <li key={job.company} className="grid gap-x-8 gap-y-2 border-t border-line py-7 sm:grid-cols-[9rem_1fr_2fr]">
                <p className="tabular-nums text-muted">{job.start} to {job.end.toLowerCase()}</p>
                <h3>
                  <span className="block text-lg font-semibold">{job.company}</span>
                  <span className="text-muted">{job.role}</span>
                </h3>
                <ul className="mt-2 space-y-2 sm:mt-0">
                  {job.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </li>
            ))}
          </ol>
          <a href={resumeHref} className="link mt-4 inline-block py-2 text-lg font-semibold">Request my resume</a>
        </section>

        <section className="wrap py-16 sm:py-24">
          <h2 className="text-3xl font-semibold tracking-[-0.02em] sm:text-5xl">Projects</h2>
          <ul className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <li key={project.title}>
                <h3 className="text-xl font-semibold">{project.title}</h3>
                <p className="mt-2">{project.description}</p>
                <p className="mt-2 text-muted">{project.tech}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap grid gap-16 py-16 sm:py-24 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold tracking-[-0.02em]">Skills</h2>
            <dl className="mt-8 space-y-5">
              {skills.map((skill) => (
                <div key={skill.area}>
                  <dt className="font-semibold">{skill.area}</dt>
                  <dd className="text-muted">{skill.items}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="text-3xl font-semibold tracking-[-0.02em]">Services</h2>
            <dl className="mt-8 space-y-5">
              {services.map((service) => (
                <div key={service.title}>
                  <dt className="font-semibold">{service.title}</dt>
                  <dd className="text-muted">{service.description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <footer id="contact" className="mt-16 bg-sun text-on-sun">
        <div className="wrap py-16 sm:py-24">
          <h2 className="text-3xl font-semibold tracking-[-0.02em] sm:text-5xl">Email is the best way to reach me.</h2>
          <a href={`mailto:${person.email}`} className="mt-6 inline-block break-all text-lg font-semibold underline decoration-2 underline-offset-4 sm:text-2xl">
            {person.email}
          </a>
          {showContactForm && <div className="mt-10 max-w-xl"><ContactForm /></div>}
          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-2">
            <a href={person.linkedin} className="py-2 underline underline-offset-4">LinkedIn</a>
            <a href={person.github} className="py-2 underline underline-offset-4">GitHub</a>
            <a href={resumeHref} className="py-2 underline underline-offset-4">Request my resume</a>
          </div>
        </div>
      </footer>
    </>
  );
}
