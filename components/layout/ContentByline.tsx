import Link from 'next/link';

export default function ContentByline({ updatedAt, author = 'HireSort Team' }: { updatedAt: string; author?: string }) {
  const date = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(updatedAt));

  return (
    <p className="text-sm text-charcoal-lt">
      By <Link href="/about" className="underline underline-offset-2">{author}</Link>
      {' · Updated '}<time dateTime={updatedAt}>{date}</time>
    </p>
  );
}
