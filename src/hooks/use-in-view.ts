import { useEffect, useRef, useState } from "react";

/** Returns a ref and a boolean that flips to true the first time the node enters the viewport. */
export function useInView<T extends HTMLElement>(rootMargin = "-80px") {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || inView) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          obs.disconnect();
        }
      },
      { rootMargin },
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, [inView, rootMargin]);

  return { ref, inView };
}
