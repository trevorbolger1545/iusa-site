import { prisma } from "@/lib/prisma";
export const dynamic = 'force-dynamic';
import Link from "next/link";

export default async function AdminDashboard() {
  const [eventsCount, resultsCount, newsCount, photosCount, documentsCount] =
    await Promise.all([
      prisma.event.count(),
      prisma.result.count(),
      prisma.news.count(),
      prisma.photo.count(),
      prisma.document.count(),
    ]);

  const stats = [
    { name: "Events", count: eventsCount, href: "/admin/events" },
    { name: "Results", count: resultsCount, href: "/admin/results" },
    { name: "News", count: newsCount, href: "/admin/news" },
    { name: "Photos", count: photosCount, href: "/admin/photos" },
    { name: "Documents", count: documentsCount, href: "/admin/documents" },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <Link
            key={stat.name}
            href={stat.href}
            className="bg-white overflow-hidden shadow rounded-lg hover:shadow-lg transition-shadow"
          >
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="text-2xl font-bold text-gray-900">
                    {stat.count}
                  </div>
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      {stat.name}
                    </dt>
                  </dl>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

