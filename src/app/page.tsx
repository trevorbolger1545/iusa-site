import { prisma } from "@/lib/prisma";
import { Nav } from "@/components/nav";
import Link from "next/link";
import Image from "next/image";
import { format } from "date-fns";

export const dynamic = 'force-dynamic';

export default async function Home() {
  const [featuredEvents, featuredNews, featuredPhotos] = await Promise.all([
    prisma.event.findMany({
      where: { published: true },
      orderBy: { startDate: "asc" },
      take: 3,
    }),
    prisma.news.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
      take: 3,
    }),
    prisma.photo.findMany({
      where: { published: true, featured: true },
      orderBy: { createdAt: "desc" },
      take: 6,
    }),
  ]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Nav />
      <main>
        {/* Hero Section */}
        <div className="bg-blue-600 text-white">
          <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-extrabold sm:text-5xl md:text-6xl">
              Irish University Sailing Association
            </h1>
            <p className="mt-3 max-w-md text-xl text-blue-100 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
              Promoting and organizing university sailing competitions across Ireland
            </p>
          </div>
        </div>

        {/* Upcoming Events */}
        {featuredEvents.length > 0 && (
          <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-gray-900">Upcoming Events</h2>
              <Link
                href="/events"
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featuredEvents.map((event) => (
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
                      <p className="text-gray-600 mt-2 line-clamp-2">
                        {event.description}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Latest News */}
        {featuredNews.length > 0 && (
          <div className="bg-white">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-gray-900">Latest News</h2>
                <Link
                  href="/news"
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  View all →
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {featuredNews.map((news) => (
                  <Link
                    key={news.id}
                    href={`/news/${news.id}`}
                    className="bg-gray-50 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                  >
                    {news.imageUrl && (
                      <div className="h-48 relative">
                        <Image
                          src={news.imageUrl}
                          alt={news.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div className="p-6">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {news.title}
                      </h3>
                      <p className="text-gray-500 text-sm mb-2">
                        {format(new Date(news.createdAt), "MMMM d, yyyy")}
                      </p>
                      {news.excerpt && (
                        <p className="text-gray-600 line-clamp-3">{news.excerpt}</p>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Featured Photos */}
        {featuredPhotos.length > 0 && (
          <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-gray-900">Featured Photos</h2>
              <Link
                href="/photos"
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {featuredPhotos.map((photo) => (
                <Link
                  key={photo.id}
                  href={`/photos/${photo.id}`}
                  className="relative aspect-square rounded-lg overflow-hidden hover:opacity-90 transition-opacity"
                >
                  <Image
                    src={photo.thumbnailUrl || photo.imageUrl}
                    alt={photo.title || "Photo"}
                    fill
                    className="object-cover"
                  />
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-12">
        <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-400">
            © {new Date().getFullYear()} Irish University Sailing Association. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
