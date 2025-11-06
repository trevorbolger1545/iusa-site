import { prisma } from "@/lib/prisma";
export const dynamic = 'force-dynamic';
import { Nav } from "@/components/nav";
import { format } from "date-fns";
import Link from "next/link";

export default async function DocumentsPage() {
  const documents = await prisma.document.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
  });

  const categories = Array.from(
    new Set(documents.map((d) => d.category).filter(Boolean))
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Nav />
      <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Documents</h1>
        {documents.length === 0 ? (
          <p className="text-gray-600">No documents available at this time.</p>
        ) : (
          <div className="space-y-4">
            {documents.map((doc) => (
              <div
                key={doc.id}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {doc.title}
                    </h3>
                    {doc.description && (
                      <p className="text-gray-600 mb-2">{doc.description}</p>
                    )}
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>
                        {format(new Date(doc.createdAt), "MMMM d, yyyy")}
                      </span>
                      {doc.category && (
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded">
                          {doc.category}
                        </span>
                      )}
                      {doc.fileSize && (
                        <span>
                          {(doc.fileSize / 1024 / 1024).toFixed(2)} MB
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="ml-4">
                    <a
                      href={doc.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                    >
                      Download
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

