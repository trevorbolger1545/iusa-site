import { prisma } from "@/lib/prisma";
export const dynamic = 'force-dynamic';
import { Nav } from "@/components/nav";
import { notFound } from "next/navigation";
import Image from "next/image";
import { format } from "date-fns";

export default async function PhotoPage({ params }: { params: { id: string } }) {
  const photo = await prisma.photo.findUnique({
    where: { id: params.id, published: true },
  });

  if (!photo) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Nav />
      <main className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="relative aspect-video">
            <Image
              src={photo.imageUrl}
              alt={photo.title || "Photo"}
              fill
              className="object-contain"
            />
          </div>
          <div className="p-6">
            {photo.title && (
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {photo.title}
              </h1>
            )}
            {photo.description && (
              <p className="text-gray-600 mb-4">{photo.description}</p>
            )}
            <p className="text-gray-500 text-sm">
              {format(new Date(photo.createdAt), "MMMM d, yyyy")}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

