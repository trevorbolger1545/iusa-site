import { prisma } from "@/lib/prisma";
export const dynamic = 'force-dynamic';
import { Nav } from "@/components/nav";
import { notFound } from "next/navigation";
import Image from "next/image";
import { format } from "date-fns";

export default async function EventPage({ params }: { params: { id: string } }) {
  const event = await prisma.event.findUnique({
    where: { id: params.id, published: true },
    include: { results: { where: { published: true } } },
  });

  if (!event) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Nav />
      <main className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        {event.imageUrl && (
          <div className="mb-8 h-64 md:h-96 relative rounded-lg overflow-hidden">
            <Image
              src={event.imageUrl}
              alt={event.title}
              fill
              className="object-cover"
            />
          </div>
        )}
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{event.title}</h1>
        <div className="text-gray-600 mb-6">
          <p className="mb-2">
            <strong>Date:</strong> {format(new Date(event.startDate), "MMMM d, yyyy")}
            {event.endDate &&
              ` - ${format(new Date(event.endDate), "MMMM d, yyyy")}`}
          </p>
          {event.location && (
            <p className="mb-2">
              <strong>Location:</strong> {event.location}
            </p>
          )}
        </div>
        {event.description && (
          <div className="prose max-w-none mb-8">
            <p className="text-gray-700 whitespace-pre-wrap">{event.description}</p>
          </div>
        )}
        {event.results.length > 0 && (
          <div className="mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Results</h2>
            <div className="space-y-4">
              {event.results.map((result) => (
                <div key={result.id} className="bg-white p-4 rounded-lg shadow">
                  <h3 className="text-xl font-semibold mb-2">{result.title}</h3>
                  {result.description && (
                    <p className="text-gray-600 mb-2">{result.description}</p>
                  )}
                  {result.resultsData && (
                    <div className="mt-2">
                      <pre className="text-sm bg-gray-50 p-4 rounded overflow-x-auto">
                        {result.resultsData}
                      </pre>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

