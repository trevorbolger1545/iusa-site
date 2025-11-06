import { prisma } from "@/lib/prisma";
export const dynamic = 'force-dynamic';
import { Nav } from "@/components/nav";
import Link from "next/link";
import Image from "next/image";

export default async function PhotosPage() {
  const photos = await prisma.photo.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
  });

  const categories = Array.from(new Set(photos.map((p) => p.category).filter(Boolean)));

  return (
    <div className="min-h-screen bg-gray-50">
      <Nav />
      <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Photo Gallery</h1>
        {photos.length === 0 ? (
          <p className="text-gray-600">No photos available at this time.</p>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {photos.map((photo) => (
              <Link
                key={photo.id}
                href={`/photos/${photo.id}`}
                className="relative aspect-square rounded-lg overflow-hidden hover:opacity-90 transition-opacity group"
              >
                <Image
                  src={photo.thumbnailUrl || photo.imageUrl}
                  alt={photo.title || "Photo"}
                  fill
                  className="object-cover"
                />
                {photo.title && (
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all flex items-center justify-center">
                    <p className="text-white opacity-0 group-hover:opacity-100 text-center px-4">
                      {photo.title}
                    </p>
                  </div>
                )}
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

