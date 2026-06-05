import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiArrowUpRight, FiGithub, FiLayers } from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

const projects = Array.from({ length: 8 }).map((_, i) => ({
  id: `0${i + 1}`,
  title: `Enterprise Platform ${i + 1}`,
  category: i % 2 === 0 ? "Fintech Infrastructure" : "AI Automation Layer",
  desc: "Engineered a highly distributed pipeline balancing low-latency client state synchronization with automated structural data schema processing.",
  img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
  tech: ["Next.js", "TypeScript", "PostgreSQL", "Redis"],
  liveUrl: "#",
  githubUrl: "#",
}));

export default function Projects() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      if (!track) return;

      // Calculate total horizontal distance to slide right-to-left
      const getScrollAmount = () => {
        return -(track.scrollWidth - window.innerWidth + (window.innerWidth * 0.1));
      };

      // Create responsive matchMedia for professional handling across Desktop vs Mobile
      const mm = gsap.matchMedia();

      // Desktop Timeline (Horizontal pinning track mechanism)
      mm.add("(min-width: 1024px)", () => {
        gsap.fromTo(
          track,
          { x: 0 },
          {
            x: getScrollAmount,
            ease: "none",
            scrollTrigger: {
              trigger: triggerRef.current,
              pin: true,
              scrub: 1,
              start: "top top",
              end: () => `+=${track.scrollWidth - window.innerWidth}`,
              invalidateOnRefresh: true, // Fixes sizing dynamically if user changes screen dimension
            },
          }
        );

        // Smooth text reveal cascade for pinned left section
        gsap.fromTo(
          ".reveal-heading-text",
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: triggerRef.current,
              start: "top 60%",
            },
          }
        );
      });

      // Mobile Layout Animations (Standard smooth vertical reveal without pinning track)
      mm.add("(max-width: 1023px)", () => {
        gsap.fromTo(
          ".project-card-wrapper",
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.15,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: track,
              start: "top 80%",
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="bg-[#FFF6DE] text-neutral-100 select-none">
      <div ref={triggerRef} className="relative min-h-screen lg:h-screen w-full overflow-hidden flex flex-col lg:flex-row items-stretch">
        
        {/* LEFT COLUMN: FIXED BRANDING CONTEXT (Pins natively on large viewports) */}
        <div className="w-full lg:w-[30%] bg-neutral-950 px-6 sm:px-12 py-16 lg:py-0 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-neutral-900 z-20 relative">
          <div className="lg:my-auto space-y-6">
            <div className="reveal-heading-text flex items-center gap-2 text-xs font-mono tracking-widest text-neutral-500 uppercase">
              <span>02 // Production builds</span>
            </div>
            
            <h2 className="reveal-heading-text text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-none text-white">
              Selected <br />
              <span className="text-neutral-500 font-extralight">Artifacts.</span>
            </h2>

            <p className="reveal-heading-text text-sm text-neutral-400 font-light leading-relaxed max-w-sm">
              A precise portfolio index displaying scalable software paradigms, microservice engineering, and highly structured interactive components.
            </p>
          </div>

          <div className="hidden lg:flex items-center gap-4 text-xs font-mono text-neutral-600">
            <span>SCROLL DOWN TO DRIFT</span>
            <span className="w-12 h-px bg-neutral-800" />
            <span>[ {projects.length} UNITS ]</span>
          </div>
        </div>

        {/* RIGHT COLUMN: SCROLL TRACK CANVAS */}
        <div className="w-full lg:w-[70%] flex items-center px-6 sm:px-12 lg:px-0 py-12 lg:py-0 overflow-visible">
          <div
            ref={trackRef}
            className="flex flex-col lg:flex-row gap-8 lg:gap-10 lg:pl-16 lg:pr-[10vw] items-stretch w-full lg:w-auto"
          >
            {projects.map((project) => (
               <div
                key={project.id}
                className="project-card-wrapper group relative w-full lg:w-110 lg:min-w-110 bg-neutral-900/40 border border-neutral-800/60 rounded-4xl p-6 flex flex-col justify-between transition-all duration-500 ease-out hover:bg-neutral-900/80 hover:border-neutral-700 hover:shadow-2xl hover:shadow-black/50"
              >
                {/* Subtle Top-Border Highlight */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[85%] h-px bg-linear-to-r from-transparent via-neutral-700 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div>
                  {/* CINEMATIC MEDIA LAYOUT */}
                  <div className="relative aspect-video rounded-2xl overflow-hidden mb-6 bg-neutral-950 p-1.5 border border-neutral-800/80 shadow-inner">
                    <div className="w-full h-full rounded-xl overflow-hidden relative">
                      <img
                        src={project.img}
                        alt={project.title}
                        className="h-full w-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-neutral-950 via-transparent to-transparent opacity-80 group-hover:opacity-20 transition-opacity duration-500" />
                    </div>

                    {/* Unique Floating Index Tag */}
                    <span className="absolute top-4 left-4 px-3 py-1 text-[10px] font-mono bg-neutral-950/80 backdrop-blur-md text-neutral-400 rounded-lg border border-neutral-800 tracking-wider">
                      {project.id}
                    </span>

                    {/* Integrated Micro Category Tag */}
                    <span className="absolute bottom-4 left-4 flex items-center gap-1.5 px-3 py-1 text-[10px] font-mono bg-neutral-900/90 backdrop-blur-md text-neutral-300 rounded-lg border border-neutral-800">
                      <FiLayers className="text-neutral-500" />
                      {project.category}
                    </span>
                  </div>

                  {/* PROJECT META HEADING */}
                  <div className="space-y-2 mb-4">
                    <h3 className="text-2xl font-light text-neutral-200 group-hover:text-white transition-colors flex items-center justify-between">
                      {project.title}
                      <div className="w-8 h-8 rounded-full border border-neutral-800 flex items-center justify-center bg-neutral-950/40 text-neutral-500 group-hover:text-white group-hover:border-neutral-600 transition-all duration-300">
                        <FiArrowUpRight className="group-hover:rotate-45 transition-transform duration-300" />
                      </div>
                    </h3>
                  </div>

                  {/* HIGHLY SCANNABLE PARAGRAPH CONTENT */}
                  <p className="text-xs text-neutral-400 font-light leading-relaxed mb-6 line-clamp-3 group-hover:text-neutral-300 transition-colors">
                    {project.desc}
                  </p>
                </div>

                {/* STRUCTURAL INTERACTION FOOTER BAR */}
                <div className="pt-5 border-t border-neutral-800/80 flex flex-col gap-4">
                  {/* Embedded Tech Stack Badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-mono px-2.5 py-1 rounded-md bg-neutral-950/50 border border-neutral-800/80 text-neutral-400 tracking-wide"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Dual Clean Access Actions */}
                  <div className="flex items-center gap-2 mt-1">
                    <a
                      href={project.liveUrl}
                      className="flex-1 py-2.5 rounded-xl bg-white text-neutral-950 font-mono text-[11px] font-semibold tracking-wider text-center hover:bg-neutral-200 transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                    >
                      DEPLOYMENT LIVE
                    </a>
                    <a
                      href={project.githubUrl}
                      className="p-2.5 rounded-xl bg-neutral-950 border border-neutral-800 hover:bg-neutral-800 hover:border-neutral-700 hover:text-white transition text-neutral-400 flex items-center justify-center"
                      title="Explore Source Infrastructure"
                    >
                      <FiGithub size={16} />
                    </a>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}