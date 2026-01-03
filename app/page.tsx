export default function Home() {
  return (
    <main className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Local News</h1>
          <p className="text-gray-600">Your source for local news and updates</p>
        </header>

        <section className="space-y-6">
          <article className="border-b pb-6">
            <h2 className="text-2xl font-semibold mb-2">Welcome to Local News</h2>
            <p className="text-gray-700 mb-2">
              Stay informed with the latest news from your community.
            </p>
            <p className="text-sm text-gray-500">
              This application is now deployed on Vercel and ready for development.
            </p>
          </article>

          <article className="border-b pb-6">
            <h2 className="text-2xl font-semibold mb-2">Getting Started</h2>
            <p className="text-gray-700">
              This is a Next.js application optimized for Vercel hosting.
              You can now add your local news features, API integrations, and more.
            </p>
          </article>
        </section>
      </div>
    </main>
  )
}
