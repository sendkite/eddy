import Link from 'next/link';

export default function BlogIndex() {
  const slugs = ['hello', 'world', 'nextjs'];
  return (
    <ul>
      {slugs.map((s) => (
        <li key={s}>
          <Link href={`/blog/${s}`}>{s}</Link>
        </li>
      ))}
    </ul>
  );
}
