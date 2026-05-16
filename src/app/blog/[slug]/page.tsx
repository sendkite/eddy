export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  await new Promise((r) => setTimeout(r, 1500)); // 인위적 지연
  return (
    <article>
      <h1>{slug}</h1>
    </article>
  );
}

export async function generateStaticParams() {
  return [{ slug: 'hello' }, { slug: 'world' }, { slug: 'nextjs' }];
}
