import { useCallback, useEffect, useRef, useState } from 'react';
import { About } from './components/About';
import { CoachingSection } from './components/CoachingSection';
import { ContactSection } from './components/ContactSection';
import { EvaluationSection } from './components/EvaluationSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LivingSection } from './components/LivingSection';
import { ProgrammesSection } from './components/ProgrammesSection';
import type { Language } from './data/content';

const SECTION_IDS = ['home', 'about', 'evaluation', 'programmes', 'coaching', 'contact'];
const LANG_KEY = 'sv_fitcouple_lang';
const EN_TITLE = 'SV FITCOUPLE MDU | Personal Wellness, Nutrition & Fitness Coaching';
const TA_TITLE = 'SV FITCOUPLE MDU | தனிநபர் ஆரோக்கியம், ஊட்டச்சத்து & உடற்பயிற்சி';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      return localStorage.getItem(LANG_KEY) === 'ta' ? 'ta' : 'en';
    } catch {
      return 'en';
    }
  });
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedTopic, setSelectedTopic] = useState<string>('Free Wellness Evaluation');
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = lang === 'ta' ? TA_TITLE : EN_TITLE;
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    const headerHeight = headerRef.current ? headerRef.current.offsetHeight : 0;
    const targetTop =
      sectionId === 'home'
        ? 0
        : Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerHeight);
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
    setActiveSection(sectionId);
  }, []);

  const handleBookWithTopic = useCallback(
    (topic?: string) => {
      if (topic) {
        setSelectedTopic(topic);
      }
      handleNavigate('contact');
    },
    [handleNavigate]
  );

  return (
    <div className="min-h-screen bg-ivory text-charcoal font-body overflow-x-hidden">
      <Header
        ref={headerRef}
        lang={lang}
        onLanguageChange={setLang}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      <main>
        <Hero lang={lang} onNavigate={handleNavigate} />
        <About lang={lang} onNavigate={handleNavigate} />
        <EvaluationSection lang={lang} onBookEvaluation={handleBookWithTopic} />
        <ProgrammesSection lang={lang} onSelectProgramme={handleBookWithTopic} />
        <LivingSection lang={lang} />
        <CoachingSection lang={lang} onNavigate={handleNavigate} />
        <ContactSection
          lang={lang}
          selectedTopic={selectedTopic}
          onTopicChange={setSelectedTopic}
        />
      </main>

      <Footer lang={lang} onNavigate={handleNavigate} />
    </div>
  );
}
