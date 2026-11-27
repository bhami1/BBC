import { useEffect, useState } from 'react';
import {
  ClubUpdate,
  subscribeToPublishedUpdates,
} from '../supabase/updatesService';

function formatUpdateDate(value: string): string {
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat('en', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export default function LatestUpdates() {
  const [updates, setUpdates] = useState<ClubUpdate[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const unsubscribe = subscribeToPublishedUpdates(
      (items) => {
        setUpdates(items);
        setErrorMessage('');
        setLoading(false);
      },
      (error) => {
        setErrorMessage(error.message);
        setLoading(false);
      }
    );
    return unsubscribe;
  }, []);

  return (
    <section id="latest-updates" className="updates-section px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col gap-4 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="section-eyebrow">From the club</p>
            <h2 className="section-heading">Latest updates</h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
              Announcements, milestones and moments worth sharing with our community.
            </p>
          </div>
          <span className="hidden rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-medium text-blue-800 shadow-sm sm:inline-flex">
            CET Better Being Club
          </span>
        </div>

        {loading ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3" aria-label="Loading updates">
            {[0, 1, 2].map((item) => (
              <div key={item} className="h-72 animate-pulse rounded-3xl bg-white/80" />
            ))}
          </div>
        ) : errorMessage ? (
          <div role="status" className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900">
            Latest updates are temporarily unavailable.
          </div>
        ) : updates.length ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {updates.map((update, index) => (
              <article
                key={update.id}
                className="update-card group flex min-h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                {update.image_url && (
                  <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                    <img
                      src={update.image_url}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <time className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700" dateTime={update.date}>
                    {formatUpdateDate(update.date)}
                  </time>
                  <h3 className="mt-3 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                    {update.title}
                  </h3>
                  <p className="mt-3 whitespace-pre-line text-sm leading-6 text-slate-600 sm:text-base">
                    {update.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white/70 px-6 py-12 text-center">
            <p className="text-lg font-semibold text-slate-800">News from our community is on the way.</p>
            <p className="mt-2 text-sm text-slate-500">Published club announcements will appear here.</p>
          </div>
        )}
      </div>
    </section>
  );
}
