import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <main className="wrap flex min-h-screen flex-col items-start justify-center">
      <h1 className="title">There’s no page here.</h1>
      <Link href="/" className="link mt-6 py-2 text-lg font-semibold">Go to the homepage</Link>
    </main>
  );
}
