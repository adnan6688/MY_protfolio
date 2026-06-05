import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
    FiMail,
    FiPhone,
    FiMapPin,
    FiGithub,
    FiLinkedin,
    FiSend,
} from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
    const sectionRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Title Split Reveal Animation
            gsap.fromTo(
                ".title-reveal",
                { y: 70, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1.1,
                    stagger: 0.12,
                    ease: "power4.out",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 75%",
                    },
                }
            );

            // Left Info Cards Reveal Animation
            gsap.fromTo(
                ".info-card-reveal",
                { x: -40, opacity: 0 },
                {
                    x: 0,
                    opacity: 1,
                    duration: 0.9,
                    stagger: 0.1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: ".contact-grid-wrapper",
                        start: "top 75%",
                    },
                }
            );

            // Right Form Interactive Cascade Reveal
            gsap.fromTo(
                ".form-reveal",
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    stagger: 0.08,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: ".form-container-trigger",
                        start: "top 75%",
                    },
                }
            );
        }, sectionRef);

        ScrollTrigger.refresh();
        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="min-h-screen bg-neutral-950 text-neutral-100 py-20 px-6 md:px-10 lg:px-20 flex items-center overflow-hidden relative select-none"
        >
            {/* Background Texture Accents */}
            <div className="absolute top-0 right-0 w-125 h-125 bg-neutral-900/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-100 h-100 bg-neutral-900/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="w-full mx-auto max-w-7xl z-10">
                
                {/* TOP HEADER SECTION */}
                <div className="mb-14 md:mb-20 space-y-4">
                    <div className="title-reveal flex items-center gap-2 text-xs font-mono tracking-widest text-neutral-500 uppercase">
                        <span className="w-2 h-2 rounded-full bg-neutral-700" />
                        <span>03 // Transmission Channels</span>
                    </div>

                    <h1 className="title-reveal text-5xl sm:text-7xl lg:text-8xl font-light tracking-tight leading-none text-white uppercase">
                        Let’s <br />
                        <span className="text-neutral-500 font-extralight">Connect.</span>
                    </h1>

                    <p className="title-reveal mt-6 max-w-lg text-neutral-400 text-sm md:text-base font-light leading-relaxed">
                        Have a project pipeline in mind or looking to scale your engineering framework? Reach out to initiate an interface setup.
                    </p>
                </div>

                {/* MAIN GRID LAYOUT */}
                <div className="contact-grid-wrapper grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
                    
                    {/* LEFT COLUMN (INFO CARDS) */}
                    <div className="lg:col-span-5 space-y-4 w-full">
                        {[
                            {
                                icon: <FiMail size={18} />,
                                title: "Email Endpoint",
                                value: "adnan@example.com",
                                href: "mailto:adnan@example.com"
                            },
                            {
                                icon: <FiPhone size={18} />,
                                title: "Voice Pipeline",
                                value: "+880 1234 567890",
                                href: "tel:+8801234567890"
                            },
                            {
                                icon: <FiMapPin size={18} />,
                                title: "Base Location",
                                value: "Dhaka, Bangladesh",
                                href: "#"
                            },
                        ].map((item, i) => (
                            <a
                                href={item.href}
                                key={i}
                                className="info-card-reveal group block bg-neutral-900/30 border border-neutral-900/80 rounded-3xl p-5 transition-all duration-500 ease-out hover:bg-neutral-900/70 hover:border-neutral-800 hover:shadow-xl"
                            >
                                <div className="flex items-center gap-5">
                                    <div className="w-11 h-11 rounded-xl bg-neutral-950 border border-neutral-800 text-neutral-400 flex items-center justify-center group-hover:bg-white group-hover:text-black group-hover:border-white transition-all duration-500 shadow-inner">
                                        {item.icon}
                                    </div>

                                    <div className="space-y-0.5">
                                        <p className="text-[10px] font-mono tracking-wider uppercase text-neutral-500 group-hover:text-neutral-400 transition-colors">
                                            {item.title}
                                        </p>
                                        <h2 className="text-base sm:text-lg font-light text-neutral-200 group-hover:text-white transition-colors break-all">
                                            {item.value}
                                        </h2>
                                    </div>
                                </div>
                            </a>
                        ))}

                        {/* SOCIAL FOOTER BADGES */}
                        <div className="info-card-reveal flex items-center gap-3 pt-4">
                            <span className="text-[11px] font-mono text-neutral-600 uppercase tracking-widest mr-2">Sync:</span>
                            {[
                                { icon: FiGithub, label: "Github Profile", url: "#" },
                                { icon: FiLinkedin, label: "Linkedin Registry", url: "#" }
                            ].map((social, i) => (
                                <a
                                    href={social.url}
                                    key={i}
                                    aria-label={social.label}
                                    className="w-11 h-11 rounded-xl border border-neutral-900 bg-neutral-900/20 text-neutral-400 flex items-center justify-center transition-all duration-500 hover:bg-white hover:text-black hover:scale-105 hover:border-white"
                                >
                                    <social.icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* RIGHT COLUMN (INTERACTIVE PREMIUM FORM) */}
                    <div className="form-container-trigger lg:col-span-7 w-full bg-neutral-900/20 border border-neutral-900/60 rounded-4xl p-6 md:p-10 relative overflow-hidden backdrop-blur-sm shadow-2xl">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-px bg-linear-to-r from-transparent via-neutral-800 to-transparent" />

                        <div className="space-y-2 mb-8 form-reveal">
                            <h2 className="text-2xl md:text-3xl font-light text-white">Send Message</h2>
                            <p className="text-xs text-neutral-500 font-mono">SECURE DISPATCH PIPELINE</p>
                        </div>

                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                            
                            {/* NAME INPUT CONTAINER */}
                            <div className="form-reveal relative group">
                                <input
                                    type="text"
                                    required
                                    placeholder="Your Name"
                                    className="w-full h-14 rounded-xl bg-neutral-950/60 border border-neutral-900 px-4 outline-none text-sm text-white placeholder:text-neutral-600 focus:border-neutral-700 focus:bg-neutral-950 transition-all font-light"
                                />
                                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-neutral-400 group-focus-within:w-full transition-all duration-500 ease-out" />
                            </div>

                            {/* EMAIL INPUT CONTAINER */}
                            <div className="form-reveal relative group">
                                <input
                                    type="email"
                                    required
                                    placeholder="Your Email Address"
                                    className="w-full h-14 rounded-xl bg-neutral-950/60 border border-neutral-900 px-4 outline-none text-sm text-white placeholder:text-neutral-600 focus:border-neutral-700 focus:bg-neutral-950 transition-all font-light"
                                />
                                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-neutral-400 group-focus-within:w-full transition-all duration-500 ease-out" />
                            </div>

                            {/* TEXTAREA MESSAGE CONTAINER */}
                            <div className="form-reveal relative group">
                                <textarea
                                    rows={4}
                                    required
                                    placeholder="Write your brief project overview or message..."
                                    className="w-full rounded-xl bg-neutral-950/60 border border-neutral-900 px-4 py-4 outline-none text-sm text-white placeholder:text-neutral-600 focus:border-neutral-700 focus:bg-neutral-950 resize-none transition-all font-light leading-relaxed"
                                />
                                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-neutral-400 group-focus-within:w-full transition-all duration-500 ease-out" />
                            </div>

                            {/* DISPATCH SUBMIT BUTTON */}
                            <button
                                type="submit"
                                className="form-reveal group w-full h-14 rounded-xl bg-white text-neutral-950 font-mono text-xs font-semibold tracking-widest flex items-center justify-center gap-2 transition-all duration-500 hover:bg-neutral-200 shadow-md uppercase"
                            >
                                <span>Dispatch Message</span>
                                <FiSend className="text-neutral-950 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" size={13} />
                            </button>

                        </form>
                    </div>

                </div>
            </div>
        </section>
    );
}