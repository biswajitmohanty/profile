import { experience } from '@/data/portfolio';

const toMonths = (date: string) => {
  const [year, month] = date.split('-').map(Number);
  return year * 12 + month - 1;
};

export default function CareerBar() {
  const now = new Date();
  const current = now.getFullYear() * 12 + now.getMonth();
  const jobs = [...experience].reverse();
  const first = toMonths(jobs[0].start);
  const total = current + 1 - first;

  return (
    <div aria-hidden="true">
      <p className="figure-number mb-4">{Math.floor(total / 12)} years</p>
      <div className="relative h-16 [forced-color-adjust:none] sm:h-24">
        {jobs.map((job, i) => {
          const start = toMonths(job.start);
          const end = jobs[i + 1] ? Math.min(toMonths(job.end!) + 1, toMonths(jobs[i + 1].start)) : current + 1;
          return (
            <div
              key={job.company}
              className={`absolute inset-y-0 ${job.end ? 'pr-1 sm:pr-2' : ''}`}
              style={{ left: `${((start - first) / total) * 100}%`, width: `${((end - start) / total) * 100}%` }}
            >
              <div className={`h-full p-1.5 text-sm sm:p-2.5 sm:text-base ${job.end ? 'bg-empty' : 'bg-sun text-on-sun'}`}>
                <span className="tabular-nums">
                  <span className="hidden sm:inline">{job.start.slice(0, 4)}</span>
                  <span className="sm:hidden">’{job.start.slice(2, 4)}</span>
                </span>
                <span className="hidden font-semibold lg:block">{job.company}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
