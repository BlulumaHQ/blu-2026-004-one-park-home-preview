// "Look inside": the towers fill the hero, and One Park's own ring logo becomes a lens.
// Wherever the ring goes (it follows the cursor, or drifts by itself) the home inside shows through.
import { useEffect, useRef } from "react";
import gsap from "gsap";

// The three crescents of the client's logo, copied 1:1 from their SVG. Never redraw.
const MARK = ["M38.913 25.5121C41.5475 19.366 40.5791 12.2624 36.3867 6.999C32.1914 1.73263 25.4457 -0.855677 18.7993 0.254451L18.7361 0.26642C18.1978 0.365165 17.6414 0.469894 17.1031 0.61053C16.5617 0.754158 16.0354 0.939679 15.5182 1.11323L15.449 1.13717C4.02975 5.066 -2.35504 17.0799 0.805777 28.6899C0.902015 29.046 1.00728 29.3991 1.12156 29.7491C1.00427 29.1597 0.911037 28.5642 0.847881 27.9628C0.017829 19.9884 4.32448 12.3881 11.6085 8.96791C18.8925 5.55075 27.581 7.05286 33.3162 12.7232C36.7356 16.1433 38.7325 20.7095 38.913 25.5091V25.5121Z", "M17.7106 8.00739C11.0431 8.80931 5.34705 13.196 2.8599 19.4408C0.372746 25.6857 1.49452 32.7953 5.78312 37.9689L5.82523 38.0168C6.18011 38.4297 6.55002 38.8576 6.94399 39.2526C7.33797 39.6475 7.76202 40.0066 8.17404 40.3657L8.22817 40.4136C17.3587 48.2862 31.0065 47.7805 39.5326 39.2526C39.7942 38.9922 40.0468 38.7259 40.2965 38.4506C39.8423 38.8486 39.3702 39.2256 38.88 39.5787C32.3568 44.2825 23.5871 44.3723 16.9678 39.8031C10.3514 35.2369 7.31391 26.9963 9.38302 19.2224C10.6522 14.5664 13.6265 10.5628 17.7136 8.00439L17.7106 8.00739Z", "M13.0762 35.0304C17.1091 40.3746 23.7736 43.0915 30.4531 42.1101C37.1326 41.1286 42.7596 36.6103 45.1174 30.3266L45.1384 30.2667C45.3189 29.755 45.5084 29.2224 45.6557 28.6868C45.8031 28.1512 45.9023 27.6036 46.0106 27.071L46.0256 26.9992C48.3143 15.1947 41.0483 3.68647 29.3644 0.607432C29.0066 0.514672 28.6487 0.427896 28.2848 0.350098C28.8592 0.541602 29.4216 0.763029 29.978 1.00839C37.3311 4.27893 41.7972 11.7895 41.1295 19.7758C40.4619 27.7622 34.8109 34.4978 27.0066 36.6013C22.321 37.8371 17.3467 37.2746 13.0762 35.0304Z"] as const;

export function LensSlide({ outside, inside, alt }: { outside: string; inside: string; alt: string }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    const host = el?.closest("section");
    if (!el || !host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const home = window.innerWidth < 1024 ? { x: 74, y: 27 } : { x: 73, y: 53 };
    const pos = { ...home };
    const paint = () => {
      el.style.setProperty("--x", `${pos.x}%`);
      el.style.setProperty("--y", `${pos.y}%`);
    };
    const spin = gsap.to(el.querySelector("[data-ring]"), { rotate: 360, duration: 90, ease: "none", repeat: -1, transformOrigin: "50% 50%" });
    const drift = () => {
      gsap.to(pos, { x: home.x - 5, y: home.y + 3, duration: 5, ease: "sine.inOut", yoyo: true, repeat: -1, onUpdate: paint });
    };
    drift();
    const move = (ev: Event) => {
      if (window.innerWidth < 1024) return;
      const e = ev as PointerEvent;
      const r = host.getBoundingClientRect();
      // stays clear of the copy on the left
      const x = Math.max(58, ((e.clientX - r.left) / r.width) * 100);
      gsap.to(pos, { x, y: ((e.clientY - r.top) / r.height) * 100, duration: 0.9, ease: "power3.out", overwrite: true, onUpdate: paint });
    };
    const leave = () => gsap.to(pos, { ...home, duration: 1.2, ease: "power3.out", overwrite: true, onUpdate: paint, onComplete: drift });
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      spin.kill();
      gsap.killTweensOf(pos);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, []);
  return (
    <div
      ref={root}
      className="absolute inset-0 overflow-hidden [--r:min(23vw,92px)] [--x:74%] [--y:27%] md:[--r:min(20vw,150px)] lg:[--r:min(20vw,32svh)] lg:[--x:73%] lg:[--y:53%]"
    >
      <img src={outside} alt={alt} className="absolute inset-0 h-full w-full object-cover object-[72%_center]" />
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(0deg,rgba(24,28,36,.94)_0%,rgba(24,28,36,.78)_50%,rgba(24,28,36,.12)_78%,rgba(24,28,36,.5)_100%)] lg:bg-[linear-gradient(90deg,rgba(24,28,36,.88)_0%,rgba(24,28,36,.62)_34%,rgba(24,28,36,.12)_62%,rgba(24,28,36,.05)_100%),linear-gradient(180deg,rgba(24,28,36,.6)_0%,rgba(24,28,36,0)_26%)]" />
      <div
        aria-hidden
        className="absolute -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full"
        style={{ left: "var(--x)", top: "var(--y)", width: "calc(var(--r) * 1.7)", height: "calc(var(--r) * 1.7)" }}
      >
        <img src={inside} alt="" className="h-full w-full object-cover object-[62%_center]" />
      </div>
      <svg
        aria-hidden
        viewBox="0 0 46.5 46"
        className="absolute -translate-x-1/2 -translate-y-1/2 overflow-visible drop-shadow-[0_18px_40px_rgba(0,0,0,.45)]"
        style={{ left: "var(--x)", top: "var(--y)", width: "calc(var(--r) * 2)", height: "calc(var(--r) * 2)" }}
      >
        <g data-ring>
          {MARK.map((d, i) => (
            <path key={i} d={d} fill="#ffffff" fillOpacity={[1, 0.82, 0.6][i % 3]} />
          ))}
        </g>
      </svg>
    </div>
  );
}
