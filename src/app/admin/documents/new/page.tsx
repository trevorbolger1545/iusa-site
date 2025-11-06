"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const documentSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  fileUrl: z.string().url("Valid file URL is required"),
  fileName: z.string().min(1, "File name is required"),
  fileSize: z.string().optional(),
  category: z.string().optional(),
  published: z.boolean(),
});

type DocumentFormData = z.infer<typeof documentSchema>;

export default function NewDocumentPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DocumentFormData>({
    resolver: zodResolver(documentSchema),
    defaultValues: {
      published: false,
    },
  });

  const onSubmit = async (data: DocumentFormData) => {
    setError("");
    setLoading(true);

    try {
      const fileSize = data.fileSize ? parseInt(data.fileSize) : undefined;
      const response = await fetch("/api/documents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          fileSize,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to create document");
      }

      router.push("/admin/documents");
      router.refresh();
    } catch (err) {
      setError("Failed to create document. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">New Document</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-white p-6 rounded-lg shadow">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Title *
          </label>
          <input
            type="text"
            {...register("title")}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          />
          {errors.title && (
            <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Description
          </label>
          <textarea
            {...register("description")}
            rows={4}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            File URL *
          </label>
          <input
            type="url"
            {...register("fileUrl")}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            placeholder="https://example.com/document.pdf"
          />
          {errors.fileUrl && (
            <p className="mt-1 text-sm text-red-600">{errors.fileUrl.message}</p>
          )}
          <p className="mt-1 text-sm text-gray-500">
            Upload your document to a service like Vercel Blob Storage, AWS S3, or Google Drive and paste the URL here.
          </p>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            File Name *
          </label>
          <input
            type="text"
            {...register("fileName")}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            placeholder="document.pdf"
          />
          {errors.fileName && (
            <p className="mt-1 text-sm text-red-600">{errors.fileName.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            File Size (bytes, optional)
          </label>
          <input
            type="number"
            {...register("fileSize")}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            placeholder="1024000"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Category
          </label>
          <input
            type="text"
            {...register("category")}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            placeholder="e.g., rules, forms, minutes"
          />
        </div>
        <div className="flex items-center">
          <input
            type="checkbox"
            {...register("published")}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label className="ml-2 block text-sm text-gray-900">Published</label>
        </div>
        <div className="flex justify-end space-x-3">
          <button
            type="button"
            onClick={() => router.back()}
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Creating..." : "Create Document"}
          </button>
        </div>
      </form>
    </div>
  );
}

