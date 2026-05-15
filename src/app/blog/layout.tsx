export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <section>
      <h2>📚 블로그</h2>
      {children}
    </section>
  );
}
