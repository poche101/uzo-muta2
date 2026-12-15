import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";

import { createPost, deletePost, listPosts } from "@/lib/admin.functions";

type Post = {
  id: number;
  title: string;
  body: string;
  image_path: string | null;
  created_at: string;
};

export const Route = createFileRoute("/admin/posts")({
  loader: () => listPosts() as Promise<Post[]>,
  errorComponent: ({ error }) => <p className="form-error">{error.message}</p>,
  component: PostsPage,
});

function fileToBase64(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? "").split(",")[1] ?? "");
    reader.onerror = () => reject(new Error("The image could not be read."));
    reader.readAsDataURL(file);
  });
}

function PostsPage() {
  const posts = Route.useLoaderData();
  const router = useRouter();
  const publish = useServerFn(createPost);
  const remove = useServerFn(deletePost);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = event.currentTarget;
    const data = new FormData(form);
    const file = data.get("image");
    let imageType: "image/jpeg" | "image/png" | "image/webp" | undefined;
    let imageBase64: string | undefined;
    if (file instanceof File && file.size > 0) {
      if (file.size > 4_000_000) {
        setError("Choose an image under 4 MB.");
        return;
      }
      if (file.type !== "image/jpeg" && file.type !== "image/png" && file.type !== "image/webp") {
        setError("Use a JPG, PNG, or WebP image.");
        return;
      }
      imageType = file.type;
      imageBase64 = await fileToBase64(file);
    }
    setPending(true);
    try {
      await publish({
        data: {
          title: String(data.get("title") ?? ""),
          body: String(data.get("body") ?? ""),
          imageType,
          imageBase64,
        },
      });
      form.reset();
      await router.invalidate();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The post could not be saved.");
    } finally {
      setPending(false);
    }
  }

  return (
    <section>
      <h1>Posts</h1>
      <p className="admin-lede">A published post, with or without a photo, appears on the gallery page.</p>
      <form className="admin-card admin-card--form" onSubmit={onSubmit}>
        <label>
          Title
          <input className="form-control" name="title" required maxLength={160} />
        </label>
        <label>
          Content
          <textarea className="form-control" name="body" required rows={5} maxLength={5000} />
        </label>
        <label>
          Image
          <input className="form-control" name="image" type="file" accept="image/jpeg,image/png,image/webp" />
        </label>
        {error ? <p className="form-error">{error}</p> : null}
        <button className="admin-button" type="submit" disabled={pending}>{pending ? "Publishing…" : "Publish"}</button>
      </form>
      {posts.length === 0 ? <p className="admin-message">No posts yet.</p> : (
        <div className="admin-list">
          {posts.map((post) => (
            <article key={post.id}>
              {post.image_path ? <img src={`/media/${post.image_path}`} alt="" /> : null}
              <header>
                <h2>{post.title}</h2>
                <time>{post.created_at}</time>
              </header>
              <p>{post.body}</p>
              <button
                className="admin-button admin-button--quiet"
                type="button"
                onClick={async () => {
                  if (!window.confirm(`Remove “${post.title}”?`)) return;
                  await remove({ data: { id: post.id } });
                  await router.invalidate();
                }}
              >
                Remove
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
