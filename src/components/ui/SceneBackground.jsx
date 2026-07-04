import { useState, useEffect, useRef } from "react";

export default function SceneBackground({ sceneId, alt, children }) {
  const [loaded, setLoaded] = useState(false);
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const webpSrc = `/images/scene-${sceneId}.webp`;
  const fallbackSrc = `/images/scene-${sceneId}.svg`;

  return (
    <div ref={ref} className="relative min-h-[100dvh] overflow-hidden flex flex-col">
      {inView && (
        <picture className="absolute inset-0">
          <source srcSet={webpSrc} type="image/webp" />
          <img
            src={fallbackSrc}
            alt={alt}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"}`}
            onLoad={() => setLoaded(true)}
          />
        </picture>
      )}

      {(!inView || !loaded) && (
        <div className="absolute inset-0 bg-surface-secondary animate-pulse" />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-surface-primary/85 via-surface-primary/10 to-surface-primary/5 pointer-events-none z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-b from-surface-primary/20 via-transparent to-transparent pointer-events-none z-[1]" />

      <div className="relative z-10 flex flex-col min-h-[100dvh]">
        {children}
      </div>
    </div>
  );
}
