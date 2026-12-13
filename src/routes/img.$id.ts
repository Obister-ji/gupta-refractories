import { createFileRoute } from "@tanstack/react-router";

/** Serves images uploaded through the admin panel (stored in MongoDB). */
export const Route = createFileRoute("/img/$id")({
  server: {
    handlers: {
      GET: async ({ params }: { params: { id: string } }) => {
        const { mongoGetImage } = await import("@/lib/mongodb.server");
        const img = await mongoGetImage(params.id);
        if (!img) return new Response("Not found", { status: 404 });
        return new Response(new Uint8Array(img.data), {
          headers: {
            "Content-Type": img.contentType,
            "Cache-Control": "public, max-age=31536000, immutable",
          },
        });
      },
    },
  },
});
