import { prisma } from "@/lib/prisma";
export const dynamic = 'force-dynamic';
import { Nav } from "@/components/nav";
import Link from "next/link";
import Image from "next/image";
import { format } from "date-fns";

export default async function EventsPage() {
  const events = await prisma.event.findMany({
    where: { published: true },
    orderBy: { startDate: "asc" },
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Nav />
      <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Events</h1>
        {events.length === 0 ? (
          <p className="text-gray-600">No events scheduled at this time.</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <Link
                key={event.id}
                href={`/events/${event.id}`}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
              >
                {event.imageUrl && (
                  <div className="h-48 relative">
                    <Image
                      src={event.imageUrl}
                      alt={event.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {event.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-2">
                    {format(new Date(event.startDate), "MMMM d, yyyy")}
                    {event.endDate &&
                      ` - ${format(new Date(event.endDate), "MMMM d, yyyy")}`}
                  </p>
                  {event.location && (
                    <p className="text-gray-500 text-sm">📍 {event.location}</p>
                  )}
                  {event.description && (
                    <p className="text-gray-600 mt-2 line-clamp-3">
                      {event.description}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

