import { prisma } from "@/lib/prisma";
export const dynamic = 'force-dynamic';
import { Nav } from "@/components/nav";
import Link from "next/link";
import { format } from "date-fns";

export default async function ResultsPage() {
  const results = await prisma.result.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
    include: { event: true },
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Nav />
      <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Event Results</h1>
        {results.length === 0 ? (
          <p className="text-gray-600">No results available at this time.</p>
        ) : (
          <div className="space-y-6">
            {results.map((result) => (
              <div
                key={result.id}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
              >
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                  {result.title}
                </h3>
                {result.event && (
                  <p className="text-blue-600 mb-2">
                    <Link href={`/events/${result.event.id}`}>
                      {result.event.title}
                    </Link>
                  </p>
                )}
                <p className="text-gray-500 text-sm mb-4">
                  {format(new Date(result.createdAt), "MMMM d, yyyy")}
                </p>
                {result.description && (
                  <p className="text-gray-600 mb-4">{result.description}</p>
                )}
                {result.resultsData && (
                  <div className="mt-4">
                    <pre className="text-sm bg-gray-50 p-4 rounded overflow-x-auto">
                      {result.resultsData}
                    </pre>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

