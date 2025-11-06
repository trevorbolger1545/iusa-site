import { prisma } from "@/lib/prisma";
export const dynamic = 'force-dynamic';
import Link from "next/link";
import Image from "next/image";

export default async function AdminPhotosPage() {
  const photos = await prisma.photo.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Photos</h1>
        <Link
          href="/admin/photos/new"
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
        >
          Add Photo
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {photos.map((photo) => (
          <Link
            key={photo.id}
            href={`/admin/photos/${photo.id}`}
            className="relative aspect-square rounded-lg overflow-hidden hover:opacity-90 transition-opacity bg-gray-100"
          >
            <Image
              src={photo.thumbnailUrl || photo.imageUrl}
              alt={photo.title || "Photo"}
              fill
              className="object-cover"
            />
            {!photo.published && (
              <div className="absolute top-2 right-2 bg-yellow-500 text-white text-xs px-2 py-1 rounded">
                Draft
              </div>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}

