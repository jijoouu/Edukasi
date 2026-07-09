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

  const jpgSrc = `/images/scene-${sceneId}.jpg`;
  const mobileSrc = `/images/scene-${sceneId}-mobile.jpg`;

  const positionMap = {
    "cat-tree": "object-[center_30%]",
    "cobra-room": "object-[center_70%]",
    "car-accident": "object-[center_65%]",
  };

  const objectPos = positionMap[sceneId] || "object-center";

  return (
    <div ref={ref} className="relative min-h-[100dvh] overflow-hidden flex flex-col">
      {inView && (
        <picture className="absolute inset-0">
          <source srcSet={mobileSrc} media="(max-width: 640px)" />
          <img
            src={jpgSrc}
            alt={alt}
            className={`absolute inset-0 w-full h-full object-cover ${objectPos} max-sm:object-center transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"}`}
            onLoad={() => setLoaded(true)}
          />
        </picture>
      )}

      {(!inView || !loaded) && (
        <div className="absolute inset-0 bg-surface-secondary">
          <div className="absolute inset-0 animate-shimmer" />
        </div>
      )}

      {/* Vignette - outer dark ring */}
      <div className="absolute inset-0 bg-gradient-to-t from-surface-primary via-surface-primary/20 to-transparent pointer-events-none z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-b from-surface-primary/40 via-transparent to-transparent pointer-events-none z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-r from-surface-primary/30 via-transparent to-surface-primary/30 pointer-events-none z-[1]" />

      {/* Animated ambient gradient on top */}
      <div className="absolute inset-0 animate-breathe bg-gradient-to-b from-transparent via-transparent to-accent/[0.03] pointer-events-none z-[2]" />

      {/* Grain overlay */}
      <div
        className="absolute inset-0 pointer-events-none z-[3] opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "200px 200px",
        }}
      />

      <div className="relative z-10 flex flex-col min-h-[100dvh]">
        {children}
      </div>
    </div>
  );
}
