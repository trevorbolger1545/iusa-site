import { prisma } from "@/lib/prisma";
export const dynamic = 'force-dynamic';
import { Nav } from "@/components/nav";
import { notFound } from "next/navigation";
import Image from "next/image";
import { format } from "date-fns";

export default async function NewsItemPage({ params }: { params: { id: string } }) {
  const news = await prisma.news.findUnique({
    where: { id: params.id, published: true },
  });

  if (!news) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Nav />
      <main className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        {news.imageUrl && (
          <div className="mb-8 h-64 md:h-96 relative rounded-lg overflow-hidden">
            <Image
              src={news.imageUrl}
              alt={news.title}
              fill
              className="object-cover"
            />
          </div>
        )}
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{news.title}</h1>
        <p className="text-gray-500 text-sm mb-6">
          {format(new Date(news.createdAt), "MMMM d, yyyy")}
        </p>
        <div className="prose max-w-none">
          <div className="text-gray-700 whitespace-pre-wrap">{news.content}</div>
        </div>
      </main>
    </div>
  );
}

