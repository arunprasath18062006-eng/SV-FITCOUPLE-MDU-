import { ArrowUpRight, Dumbbell, Leaf, Sparkles, Utensils } from 'lucide-react';
import { IMAGES, type Language } from '../data/content';
import { SafeImage } from './SafeImage';

interface HeroProps {
  lang: Language;
  onNavigate: (sectionId: string) => void;
}

export function Hero({ lang, onNavigate }: HeroProps) {
  return (
    <>
      <section
        id="home"
        className="relative min-h-[92vh] flex items-center bg-obsidian pt-24 sm:pt-32 lg:pt-52 pb-14 sm:pb-16 lg:pb-32 overflow-hidden"
      >
        <SafeImage
          src={IMAGES.heroBg}
          alt="SV FITCOUPLE MDU grand fitness, nutrition, and transformation wellness background"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover opacity-65 animate-grand-bg"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-obsidian/95 via-obsidian/80 to-obsidian/45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-champagne/20 blur-3xl animate-golden-shimmer"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Hero Left Copy */}
          <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6">
            <p className="animate-hero-in self-start font-label text-xs sm:text-sm font-bold uppercase tracking-[0.14em] sm:tracking-[0.2em] text-champagne border-b border-champagne/40 pb-2">
              {lang === 'en'
                ? 'YOUR JOURNEY TO BETTER LIVING BEGINS HERE'
                : 'சிறந்த வாழ்க்கைக்கான உங்கள் பயணம் இங்கே தொடங்குகிறது'}
            </p>

            <h1 className="animate-hero-in animate-hero-delay-1 font-cinzel text-[28px] leading-[1.18] sm:text-[46px] lg:text-[60px] lg:leading-[1.08] font-black tracking-[0.02em] text-ivory text-balance drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]">
              {lang === 'en' ? 'FEEL BETTER.' : 'சிறப்பாக உணருங்கள்.'}{' '}
              <span className="block sm:inline font-playfair italic font-extrabold bg-gradient-to-r from-pure-white via-champagne-soft to-champagne bg-clip-text text-transparent drop-shadow-[0_2px_18px_rgba(229,199,107,0.35)]">
                {lang === 'en' ? 'LIVE HEALTHIER.' : 'ஆரோக்கியமாக வாழுங்கள்.'}
              </span>{' '}
              {lang === 'en' ? 'BE HAPPIER.' : 'மகிழ்ச்சியாக இருங்கள்.'}
            </h1>

            <div className="animate-hero-in animate-hero-delay-2 flex flex-col gap-4 max-w-xl border-l-2 border-champagne/75 pl-4">
              <p className="font-display text-base sm:text-lg md:text-xl font-semibold text-ivory/95 leading-relaxed">
                {lang === 'en'
                  ? "A healthier life doesn't happen overnight. It begins with small choices, better habits and the right guidance."
                  : 'ஆரோக்கியமான வாழ்க்கை ஒரே இரவில் உருவாகாது. அது சிறிய தேர்வுகள், நல்ல பழக்கங்கள் மற்றும் சரியான வழிகாட்டுதலுடன் தொடங்குகிறது.'}
              </p>
            </div>

            <div className="animate-hero-in animate-hero-delay-3 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-champagne via-champagne-soft to-champagne text-obsidian px-5 sm:px-8 py-3.5 sm:py-4 font-label text-xs sm:text-sm font-extrabold tracking-wide text-center sm:whitespace-nowrap shadow-[0_8px_28px_rgba(229,199,107,0.32)] transition-all duration-150 hover:brightness-105 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne cursor-pointer"
              >
                <span>
                  {lang === 'en'
                    ? 'Book Your Free Wellness Evaluation'
                    : 'உங்கள் இலவச உடல்நல மதிப்பீட்டைப் பதிவு செய்யுங்கள்'}
                </span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('programmes')}
                className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-obsidian-card/85 backdrop-blur-sm text-ivory border-2 border-champagne/60 px-5 sm:px-8 py-3.5 sm:py-4 font-label text-xs sm:text-sm font-bold tracking-wide text-center sm:whitespace-nowrap transition-all duration-150 hover:border-champagne hover:text-champagne hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne cursor-pointer"
              >
                {lang === 'en' ? 'Explore Our Programmes' : 'எங்கள் திட்டங்களைப் பாருங்கள்'}
              </button>
            </div>

            <p className="animate-hero-in animate-hero-delay-3 font-playfair italic text-base font-semibold text-champagne-soft flex items-center gap-2 pt-1">
              <Leaf className="w-4 h-4 text-champagne shrink-0" aria-hidden="true" />
              <span>
                {lang === 'en'
                  ? 'A Better You Begins With One Small Step.'
                  : 'சிறந்த நீங்களாக மாறுவது ஒரு சிறிய அடியிலிருந்து தொடங்குகிறது.'}
              </span>
            </p>
          </div>

          {/* Hero Right Portrait */}
          <div className="lg:col-span-5 relative animate-hero-in animate-hero-delay-2">
            <div className="relative rounded-3xl overflow-hidden border border-champagne/40 bg-obsidian-card aspect-[3/4] shadow-2xl">
              <SafeImage
                src={IMAGES.heroPortrait}
                alt="Seetha and Vinoth, Personal Wellness Coaches at SV FITCOUPLE MDU"
                loading="eager"
                className="w-full h-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-obsidian/90 to-transparent"
              />
            </div>

            {/* Floating Luxury Coach Card */}
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-left-6 bg-obsidian-card rounded-2xl border border-champagne/50 p-6 max-w-xs shadow-xl animate-float-slow animate-glow-pulse">
              <p className="font-label text-xs uppercase tracking-widest text-champagne font-bold mb-1">
                {lang === 'en' ? 'PERSONAL WELLNESS COACHING' : 'தனிநபர் ஆரோக்கியப் பயிற்சி'}
              </p>
              <p className="font-headline text-xl font-bold text-ivory">
                {lang === 'en' ? 'Seetha & Vinoth' : 'சீதா & வினோத்'}
              </p>
              <p className="font-body text-sm text-muted-light">
                {lang === 'en'
                  ? 'Healthy Living Starts Here.'
                  : 'ஆரோக்கியமான வாழ்க்கை இங்கே தொடங்குகிறது.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Luxury Three-Pillar Band */}
      <section
        aria-label="Core Wellness Pillars"
        className="bg-emerald-deep text-ivory border-y border-champagne/30 py-8"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x divide-champagne/25">
          <div className="flex items-center gap-4 pt-2 md:pt-0 md:pr-6">
            <div className="w-12 h-12 rounded-full bg-obsidian-card border border-champagne/40 text-champagne flex items-center justify-center shrink-0">
              <Dumbbell className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-headline text-[17px] font-bold text-champagne tracking-wide">
                {lang === 'en' ? 'FITNESS' : 'உடற்பயிற்சி'}
              </p>
              <p className="font-body text-sm text-ivory">
                {lang === 'en'
                  ? 'Practical movement routines tailored to your lifestyle.'
                  : 'உங்கள் வாழ்க்கை முறைக்கு ஏற்ப எளிய உடற்பயிற்சி முறைகள்.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 pt-4 md:pt-0 md:px-6">
            <div className="w-12 h-12 rounded-full bg-obsidian-card border border-champagne/40 text-champagne flex items-center justify-center shrink-0">
              <Utensils className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-headline text-[17px] font-bold text-champagne tracking-wide">
                {lang === 'en' ? 'NUTRITION' : 'ஊட்டச்சத்து'}
              </p>
              <p className="font-body text-sm text-ivory">
                {lang === 'en'
                  ? 'Balanced daily eating awareness for lasting energy.'
                  : 'நீடித்த ஆற்றலுக்கான சமச்சீர் தினசரி உணவு விழிப்புணர்வு.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 pt-4 md:pt-0 md:pl-6">
            <div className="w-12 h-12 rounded-full bg-obsidian-card border border-champagne/40 text-champagne flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-headline text-[17px] font-bold text-champagne tracking-wide">
                {lang === 'en' ? 'TRANSFORMATION' : 'வாழ்க்கை மாற்றம்'}
              </p>
              <p className="font-body text-sm text-ivory">
                {lang === 'en'
                  ? 'Change Your Mindset. Change Your Lifestyle.'
                  : 'உங்கள் எண்ணத்தை மாற்றுங்கள். உங்கள் வாழ்க்கை முறையை மாற்றுங்கள்.'}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
