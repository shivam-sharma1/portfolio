import React from "react";
import Comments from "./Comments";

function formatDate(value) {
  try {
    return new Date(value).toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return "";
  }
}

/**
 * Renders a single blog's content plus its comment section.
 * Content is treated as plain text and split into paragraphs to avoid XSS.
 */
function BlogContent({ slug, blog, loading, error }) {
  if (!slug) {
    return (
      <div className="blog-content blog-placeholder">
        <h3>Select a blog to start reading</h3>
        <p>Pick a topic and a title from the panel on the left.</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="blog-content skeleton-card" aria-label="Loading blog content">
        <div className="skeleton-line skeleton-chip" />
        <div className="skeleton-line skeleton-title" />
        <div className="skeleton-line skeleton-meta" />
        <div className="skeleton-block" />
        <div className="skeleton-line" />
        <div className="skeleton-line skeleton-short" />
      </div>
    );
  }

  if (error) return <div className="blog-content">{error}</div>;
  if (!blog) return null;

  const paragraphs = String(blog.content || "")
    .split(/\n{2,}/)
    .filter((p) => p.trim().length > 0);

  return (
    <article className="blog-content">
      <header className="blog-content-header">
        <span className="blog-content-category">{blog.category}</span>
        <h3 className="blog-content-title">{blog.title}</h3>
        <p className="blog-content-meta">
          By {blog.author} · {formatDate(blog.createdAt)}
        </p>
      </header>

      <div className="blog-content-body">
        {paragraphs.map((para, idx) => (
          <p key={idx} style={{ whiteSpace: "pre-wrap" }}>
            {para}
          </p>
        ))}
      </div>

      <Comments blogId={blog._id} />
    </article>
  );
}

export default BlogContent;
