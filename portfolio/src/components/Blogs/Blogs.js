import React, { useEffect, useRef, useState } from "react";
import BlogSidebar from "./BlogSidebar";
import BlogContent from "./BlogContent";
import { getBlogBootstrap, getBlogBySlug } from "../../services/api";

function Blogs() {
  const [categories, setCategories] = useState({});
  const [activeSlug, setActiveSlug] = useState("");
  const [activeBlog, setActiveBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadingBlog, setLoadingBlog] = useState(false);
  const [error, setError] = useState("");
  const blogCacheRef = useRef({});

  useEffect(() => {
    let active = true;

    setLoading(true);
    setError("");

    getBlogBootstrap()
      .then((data) => {
        if (!active) return;

        const normalized = data?.categories || {};
        const initialBlog = data?.initialBlog || null;

        setCategories(normalized);
        setActiveBlog(initialBlog);

        if (initialBlog?.slug) {
          setActiveSlug(initialBlog.slug);
          blogCacheRef.current = { [initialBlog.slug]: initialBlog };
        } else {
          setActiveSlug("");
          blogCacheRef.current = {};
        }
      })
      .catch(() => active && setError("Articles are temporarily unavailable. Please check back soon."))
      .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;

    if (!activeSlug) {
      setActiveBlog(null);
      setLoadingBlog(false);
      return undefined;
    }

    if (activeBlog && activeBlog.slug === activeSlug) {
      setLoadingBlog(false);
      return undefined;
    }

    const cachedBlog = blogCacheRef.current[activeSlug];
    if (cachedBlog) {
      setActiveBlog(cachedBlog);
      setLoadingBlog(false);
      return undefined;
    }

    setLoadingBlog(true);
    setError("");

    getBlogBySlug(activeSlug)
      .then((data) => {
        if (!active) return;
        setActiveBlog(data);
        blogCacheRef.current = { ...blogCacheRef.current, [activeSlug]: data };
      })
      .catch(() => active && setError("Could not load this blog."))
      .finally(() => active && setLoadingBlog(false));

    return () => {
      active = false;
    };
  }, [activeSlug, activeBlog]);

  const hasBlogs = Object.keys(categories).length > 0;

  const renderInitialSkeleton = () => (
    <div className="blog-layout" aria-label="Loading blogs">
      <div className="blog-sidebar skeleton-card">
        <div className="skeleton-line skeleton-heading" />
        <div className="skeleton-line skeleton-wide" />
        <div className="skeleton-line" />
        <div className="skeleton-line skeleton-short" />
        <div className="skeleton-line skeleton-wide" />
        <div className="skeleton-line" />
      </div>
      <div className="blog-content skeleton-card">
        <div className="skeleton-line skeleton-chip" />
        <div className="skeleton-line skeleton-title" />
        <div className="skeleton-line skeleton-meta" />
        <div className="skeleton-block" />
        <div className="skeleton-line" />
        <div className="skeleton-line skeleton-short" />
      </div>
    </div>
  );

  return (
    <div className="blogs">
      {error && !loading && <p className="notice">{error}</p>}
      {loading && !error && renderInitialSkeleton()}

      {!loading && !error && !hasBlogs && <p className="notice">No blogs published yet.</p>}

      {!loading && hasBlogs && (
        <div className="blog-layout">
          <BlogSidebar categories={categories} activeSlug={activeSlug} onSelect={setActiveSlug} />
          <BlogContent slug={activeSlug} blog={activeBlog} loading={loadingBlog} error={error} />
        </div>
      )}
    </div>
  );
}

export default Blogs;
