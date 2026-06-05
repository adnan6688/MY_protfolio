import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
    SiJavascript,
    SiTypescript,
    SiNodedotjs,
    SiExpress,
    SiReact,
    SiTailwindcss,
    SiMongodb,
    SiPostgresql,
    SiStripe,
    SiGithub,
    SiGit,
    SiPython,
    SiLeetcode,
    SiHtml5,
    SiCss,
} from "react-icons/si";
import { ToolCase } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const categories = [
    { id: "all", label: "All Tech" },
    { id: "frontend", label: "Frontend" },
    { id: "backend", label: "Backend & DB" },
    { id: "tools", label: "Tools & Analytics" },
];

const skills = [
    { name: "JavaScript", icon: SiJavascript, category: "frontend", level: "Advanced", desc: "Core language for web mechanics." },
    { name: "TypeScript", icon: SiTypescript, category: "frontend", level: "Advanced", desc: "Type-safe robust architecture." },
    { name: "React", icon: SiReact, category: "frontend", level: "Expert", desc: "SPA & state management wizardry." },
    { name: "Tailwind", icon: SiTailwindcss, category: "frontend", level: "Expert", desc: "Utility-first clean design styling." },
    { name: "HTML", icon: SiHtml5, category: "frontend", level: "Expert", desc: "Semantic structure & accessibility." },
    { name: "CSS", icon: SiCss, category: "frontend", level: "Advanced", desc: "Layouts, variables, and animations." },

    { name: "Node.js", icon: SiNodedotjs, category: "backend", level: "Advanced", desc: "Scalable asynchronous runtimes." },
    { name: "Express.js", icon: SiExpress, category: "backend", level: "Advanced", desc: "RESTful routing and middleware." },
    { name: "MongoDB", icon: SiMongodb, category: "backend", level: "Advanced", desc: "NoSQL document store design." },
    { name: "PostgreSQL", icon: SiPostgresql, category: "backend", level: "Intermediate", desc: "Relational queries & indexing." },
    { name: "Python", icon: SiPython, category: "backend", level: "Intermediate", desc: "Scripts, data structures, and logic." },

    { name: "Firebase", icon: ToolCase, category: "tools", level: "Advanced", desc: "Realtime DB, hosting, and social auth." },
    { name: "Stripe", icon: SiStripe, category: "tools", level: "Advanced", desc: "Secure multi-tier payment gateways." },
    { name: "Git", icon: SiGit, category: "tools", level: "Expert", desc: "Version flow & conflict control." },
    { name: "GitHub", icon: SiGithub, category: "tools", level: "Expert", desc: "CI/CD actions and team collaboration." },
    { name: "LeetCode", icon: SiLeetcode, category: "tools", level: "115+ Solved", desc: "Algorithmic thinking & complex problem solving." },
];

export default function Skills() {
    const [activeTab, setActiveTab] = useState("all");
    const containerRef = useRef<HTMLDivElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);

    const filteredSkills = skills.filter(
        (skill) => activeTab === "all" || skill.category === activeTab
    );

    // Initial Scroll Animation on Mount
    useEffect(() => {
        const ctx = gsap.context(() => {
            // Header animations
            gsap.fromTo(
                ".reveal-text",
                { y: 30, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    stagger: 0.08,
                    duration: 0.6,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 85%",
                    },
                }
            );

            // Bento stats boxes animation - safe for mobile bounds
            gsap.fromTo(
                ".stat-bento",
                { y: 30, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    stagger: 0.1,
                    duration: 0.6,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: ".bento-stats-wrapper",
                        start: "top 90%",
                    },
                }
            );
        }, containerRef);

        return () => ctx.revert();
    }, []);

    // Animate skill grid items dynamically whenever tab filters change
    useEffect(() => {
        const ctx = gsap.context(() => {
            if (gridRef.current) {
                gsap.fromTo(
                    gridRef.current.children,
                    { y: 15, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        stagger: 0.02,
                        duration: 0.35,
                        ease: "power2.out",
                        overwrite: "auto"
                    }
                );
            }
        }, gridRef);

        return () => ctx.revert();
    }, [activeTab]);

    return (
        <section
            ref={containerRef}
            className="relative min-h-screen w-full bg-neutral-950 text-neutral-100 px-4 sm:px-8 md:px-16 lg:px-24 py-16 sm:py-28 overflow-hidden"
        >
            {/* Ambient Background Glow Layer - Scaled safely using percentages */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[80%] max-w-[500px] aspect-square bg-amber-500/5 blur-[100px] sm:blur-[140px] rounded-full pointer-events-none" />
            <div className="absolute bottom-1/4 left-1/4 w-[70%] max-w-[400px] aspect-square bg-blue-500/5 blur-[90px] sm:blur-[120px] rounded-full pointer-events-none" />

            <div className="mx-auto flex flex-col gap-10 sm:gap-16 max-w-7xl">

                {/* TOP HEADER SECTION */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 border-b border-neutral-800/60 pb-8 sm:pb-12">
                    <div className="space-y-3 sm:space-y-4">
                        <div className="reveal-text flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-amber-400/80">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                            Engine and Stack
                        </div>
                        <h2 className="reveal-text text-3xl sm:text-5xl md:text-6xl font-normal tracking-tight max-w-2xl leading-tight sm:leading-none">
                            The architectural <span className="font-light text-neutral-400">arsenal.</span>
                        </h2>
                    </div>
                    <p className="reveal-text text-neutral-400 text-xs sm:text-sm md:text-base leading-relaxed max-w-md font-light">
                        A rigorous compilation of modern web frameworks, structured systems architectures, and production-tested tools I configure daily.
                    </p>
                </div>

                {/* INTERACTIVE INTERFACE: FILTER TABS */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    {/* Native Horizontal Scroll Container for filters on mobile views */}
                    <div className="flex items-center overflow-x-auto gap-1.5 bg-neutral-900/80 p-1.5 rounded-xl border border-neutral-800/80 backdrop-blur-md w-full sm:w-auto [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                        {categories.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`px-4 py-2 text-xs md:text-sm rounded-lg font-medium transition-all duration-300 whitespace-nowrap flex-1 sm:flex-initial text-center min-w-[90px] ${
                                    activeTab === tab.id
                                        ? "bg-neutral-800 text-amber-300 shadow-inner border border-neutral-700/50"
                                        : "text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800/30"
                                }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                    <div className="text-[11px] sm:text-xs font-mono text-neutral-500 self-end sm:self-auto">
                        Showing {filteredSkills.length} of {skills.length} Stack Deployments
                    </div>
                </div>

                {/* THE CORE SKILLS FLEXIBLE GRID */}
                <div
                    ref={gridRef}
                    className="grid grid-cols-1 [screen-and-(min-width:400px)]:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
                >
                    {filteredSkills.map((skill) => {
                        const Icon = skill.icon;
                        return (
                            <div
                                key={skill.name}
                                className="group relative bg-neutral-900/20 border border-neutral-800/70 rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-4 sm:gap-6 transition-all duration-300 hover:bg-neutral-900/50 hover:border-neutral-700/80 hover:shadow-xl hover:shadow-black/40"
                            >
                                {/* Active Radial Corner Hover Highlight */}
                                <div className="absolute inset-0 rounded-2xl bg-radial from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                                <div className="flex items-center justify-between gap-4">
                                    <div className="p-2.5 sm:p-3 bg-neutral-900 rounded-xl border border-neutral-800 group-hover:border-neutral-700/60 group-hover:text-amber-300 transition-all duration-300 text-neutral-400 text-2xl sm:text-3xl shrink-0">
                                        <Icon />
                                    </div>
                                    <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 bg-neutral-900 px-2.5 py-1 rounded-full border border-neutral-800 truncate">
                                        {skill.level}
                                    </span>
                                </div>

                                <div className="space-y-1 relative z-10">
                                    <h4 className="text-base sm:text-lg font-medium text-neutral-200 group-hover:text-white transition-colors">
                                        {skill.name}
                                    </h4>
                                    {/* Removed line-clamp restriction to allow texts to show cleanly on all mobile aspects */}
                                    <p className="text-xs text-neutral-400 font-light leading-normal">
                                        {skill.desc}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* BENTO BOX COMPLEMENTARY STATS LAYER */}
                <div className="bento-stats-wrapper grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4 sm:mt-8">

                    {/* Bento Box Card 1 */}
                    <div className="stat-bento lg:col-span-2 relative overflow-hidden bg-gradient-to-br from-neutral-900/60 to-neutral-900/10 border border-neutral-800/80 rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6 sm:gap-8 group">
                        <div className="space-y-2">
                            <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400/80">Capabilities</span>
                            <h3 className="text-xl sm:text-3xl font-light tracking-tight max-w-md leading-snug">
                                Engineered for complete <span className="text-neutral-400 font-normal">Full-Stack Autonomy.</span>
                            </h3>
                        </div>
                        <p className="text-xs sm:text-sm text-neutral-400 font-light max-w-xl leading-relaxed">
                            Capable of leading products from zero code to cloud-scale infrastructure. Proficient in managing schema structures, scaling REST/GraphQL architectures, and optimizing global asynchronous execution loops.
                        </p>
                    </div>

                    {/* Bento Box Card 2 */}
                    <div className="stat-bento relative overflow-hidden bg-neutral-900/30 border border-neutral-800/80 rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6 sm:gap-12 group hover:border-neutral-700/60 transition-all duration-300">
                        <div className="flex justify-between items-start gap-4">
                            <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">LeetCode Benchmark</span>
                            <div className="text-neutral-700 group-hover:text-amber-400/30 transition-colors text-3xl sm:text-5xl font-mono leading-none">/</div>
                        </div>
                        <div>
                            <div className="text-4xl sm:text-6xl font-light font-mono tracking-tighter text-amber-300 mb-1 sm:mb-2 leading-none">
                                115+
                            </div>
                            <div className="text-xs sm:text-sm font-medium text-neutral-300 mb-1">Algorithms Solved</div>
                            <p className="text-[11px] sm:text-xs text-neutral-400 font-light leading-normal">
                                Deep mechanical calibration across complex arrays, dynamic graph traversals, and runtime matrix optimization models.
                            </p>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
}