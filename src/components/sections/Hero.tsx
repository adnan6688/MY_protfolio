import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

import About from './About';
import Skills from './Skills';
import Introduction from './Introduction';
import Projects from './Projects';
import ContactSection from './Contact';

import sound1 from '../../Sounds/one.mp3';
import sound2 from '../../Sounds/sound2.mp3';
import sound3 from '../../Sounds/sound3.mp3';
import { RiVoiceprintFill } from 'react-icons/ri';

gsap.registerPlugin(ScrollTrigger);

export const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isAudioEnabled, setIsAudioEnabled] = useState(false);

  // Audio refs
  const audioRefs = useRef<{ [key: string]: HTMLAudioElement | null }>({
    intro: null,
    about: null,
    skills: null,
    projects: null,
  });

  useEffect(() => {
    // Inisialisasi Audio
    audioRefs.current.intro = new Audio(sound1);
    audioRefs.current.about = new Audio(sound2);
    audioRefs.current.skills = new Audio(sound3);
    audioRefs.current.projects = new Audio(sound1);

    Object.values(audioRefs.current).forEach(audio => {
      if (audio) audio.volume = 0.3;
    });

    const stopAllSounds = () => {
      Object.values(audioRefs.current).forEach(audio => {
        if (audio) {
          audio.pause();
          audio.currentTime = 0;
        }
      });
    };

    const sections = gsap.utils.toArray('.panel') as HTMLElement[];

    // Gunakan matchMedia agar fitur PIN & SNAP mati otomatis di layar HP (< 768px)
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      // CODE KHUSUS DESKTOP (Ada Efek Pin & Snap)
      sections.forEach((panel) => {
        ScrollTrigger.create({
          trigger: panel,
          start: 'top top',
          pin: true,
          pinSpacing: false,
          snap: 1 / (sections.length - 1),
        });
      });
    });

    // TRIGGER SUARA (Berlaku untuk Desktop maupun Mobile)
    sections.forEach((panel) => {
      ScrollTrigger.create({
        trigger: panel,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => {
          stopAllSounds();
          if (isAudioEnabled) {
            audioRefs.current[panel.id]?.play().catch(() => { });
          }
        },
        onEnterBack: () => {
          stopAllSounds();
          if (isAudioEnabled) {
            audioRefs.current[panel.id]?.play().catch(() => { });
          }
        },
      });
    });

    return () => {
      mm.revert();
      ScrollTrigger.getAll().forEach((t) => t.kill());
      stopAllSounds();
    };
  }, [isAudioEnabled]);

  const handleEnableAudio = (e: React.MouseEvent) => {
    // Mencegah trigger ganda jika mengklik tombol floating audio
    e.stopPropagation();
    setIsAudioEnabled(true);

    if (audioRefs.current.intro) {
      audioRefs.current.intro.play().catch(e => console.log(e));
    }
  };

  return (
    <div ref={containerRef} className="relative w-full min-h-screen bg-neutral-950">

      {/* Floating Button Suara */}
      {!isAudioEnabled && (
        <button
          onClick={handleEnableAudio}
          className="fixed bottom-[20px] right-[20px] sm:bottom-[30px] sm:right-[30px] z-[9999] p-3 sm:px-6 sm:py-3 bg-amber-100 text-black border-none rounded-full cursor-pointer font-bold shadow-lg shadow-black/40 flex items-center justify-center gap-2 text-base active:scale-95 transition-transform"
          aria-label="Enable Sound"
        >
          <RiVoiceprintFill className="text-xl sm:text-lg" />
          <span className="hidden sm:inline">Turn Sound On</span>
        </button>
      )}

      {/* Gunakan ID yang sinkron dengan penamaan Audio Refs */}
      <section id="intro" className="panel w-full min-h-screen"><Introduction /></section>
      <section id="about" className="panel w-full min-h-screen"><About /></section>
      <section id="skills" className="panel w-full min-h-screen"><Skills /></section>
      <section id="projects" className="panel w-full min-h-screen"><Projects /></section>
      <section id="contacts" className="panel w-full min-h-screen"><ContactSection /></section>
   
    </div>
  );
};