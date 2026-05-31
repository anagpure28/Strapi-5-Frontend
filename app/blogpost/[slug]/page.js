export default async function BlogPostPage({ params }) {
  const { slug } = await params;

  // fetch from Strapi here

  return (
    <main>
      <h1>{slug}</h1>
    </main>
  );
}