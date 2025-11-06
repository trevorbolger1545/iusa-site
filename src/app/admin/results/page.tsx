import { prisma } from "@/lib/prisma";
export const dynamic = 'force-dynamic';
import Link from "next/link";
import { format } from "date-fns";

export default async function AdminResultsPage() {
  const results = await prisma.result.findMany({
    orderBy: { createdAt: "desc" },
    include: { event: true },
  });

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Results</h1>
        <Link
          href="/admin/results/new"
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
        >
          Add Result
        </Link>
      </div>
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {results.map((result) => (
            <li key={result.id}>
              <Link
                href={`/admin/results/${result.id}`}
                className="block hover:bg-gray-50"
              >
                <div className="px-4 py-4 sm:px-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <p className="text-sm font-medium text-blue-600 truncate">
                        {result.title}
                      </p>
                      {!result.published && (
                        <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                          Draft
                        </span>
                      )}
                    </div>
                    <div className="ml-2 flex-shrink-0 flex">
                      <p className="text-sm text-gray-500">
                        {format(new Date(result.createdAt), "MMM d, yyyy")}
                      </p>
                    </div>
                  </div>
                  {result.event && (
                    <div className="mt-2">
                      <p className="text-sm text-gray-500">
                        Event: {result.event.title}
                      </p>
                    </div>
                  )}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

