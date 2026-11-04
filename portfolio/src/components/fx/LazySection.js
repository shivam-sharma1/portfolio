import React, { useEffect, useRef, useState } from "react";

// Defers heavy children (PDF viewer, API fetches) until the section is near the viewport.
function LazySection({ children, minHeight = 500 }) {
  const ref = useRef(null);
  const [ready, setReady] = useState(() => typeof IntersectionObserver === "undefined");

  useEffect(() => {
    if (ready) return undefined;
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: "700px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [ready]);

  return (
    <div ref={ref} style={ready ? undefined : { minHeight }}>
      {ready && children}
    </div>
  );
}

export default LazySection;
