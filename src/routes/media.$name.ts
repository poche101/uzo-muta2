import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/media/$name")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const { readUpload } = await import("@/lib/uploads.server");
        const file = await readUpload(params.name);
        if (!file) return new Response("Not found", { status: 404 });
        return new Response(new Uint8Array(file.bytes), {
          headers: {
            "content-type": file.mime,
            "cache-control": "public, max-age=86400",
          },
        });
      },
    },
  },
});
