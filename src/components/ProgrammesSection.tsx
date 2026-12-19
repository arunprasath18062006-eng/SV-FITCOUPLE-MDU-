import { ArrowUpRight } from 'lucide-react';
import { IMAGES, PROGRAMMES, type Language } from '../data/content';
import { SafeImage } from './SafeImage';

interface ProgrammesSectionProps {
  lang: Language;
  onSelectProgramme: (topicValue: string) => void;
}

export function ProgrammesSection({ lang, onSelectProgramme }: ProgrammesSectionProps) {
  return (
    <section
      id="programmes"
      className="scroll-mt-28 lg:scroll-mt-48 relative bg-[#1B4326] text-ivory py-16 md:py-24 overflow-hidden"
    >
      <SafeImage
        src={IMAGES.programmesBg}
        alt="Botanical green leaves and forest stone background"
        className="absolute inset-0 w-full h-full object-cover opacity-55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#16381F]/70 via-[#1B4326]/55 to-[#122D1A]/75"
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-12">
        <div className="max-w-4xl flex flex-col gap-4">
          <span className="font-label text-sm font-extrabold uppercase tracking-widest text-champagne">
            {lang === 'en' ? 'WELLNESS FOR EVERYDAY LIFE' : 'தினசரி வாழ்க்கைக்கான ஆரோக்கியம்'}
          </span>
          <h2 className="font-headline text-[28px] leading-[36px] md:text-[44px] md:leading-[52px] font-extrabold text-ivory text-balance">
            {lang === 'en'
              ? 'A HEALTHIER LIFESTYLE HAS MANY DIMENSIONS.'
              : 'ஆரோக்கியமான வாழ்க்கை முறைக்கு பல பரிமாணங்கள் உள்ளன.'}
          </h2>
          <p className="font-body text-lg font-bold text-champagne-soft">
            {lang === 'en'
              ? 'Wellness is more than a number on a weighing scale. It is about how you eat, move, feel and care for yourself. Explore our wellness-focused programmes designed around different lifestyle and nutrition needs.'
              : 'ஆரோக்கியம் என்பது எடை இயந்திரத்தின் எண் மட்டுமல்ல. அது நீங்கள் உண்ணும் விதம், இயங்கும் விதம், உணரும் விதம் மற்றும் உங்களைப் பராமரிக்கும் விதம் பற்றியது. பல்வேறு வாழ்க்கை முறை மற்றும் ஊட்டச்சத்து தேவைகளுக்காக வடிவமைக்கப்பட்ட எங்கள் திட்டங்களைப் பாருங்கள்.'}
          </p>
        </div>

        {/* 12 Programme Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {PROGRAMMES.map((programme) => (
            <button
              key={programme.id}
              type="button"
              onClick={() => onSelectProgramme(programme.topicValue)}
              className="card-lift group text-left h-full bg-pure-white rounded-2xl border border-ivory-border hover:border-champagne-dark/50 overflow-hidden flex flex-col shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne cursor-pointer"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-ivory-warm">
                <SafeImage
                  src={programme.image}
                  alt={programme.alt}
                  showFallbackLabel
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex items-start justify-between gap-4 flex-1 w-full">
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-headline text-[22px] leading-[30px] text-obsidian font-extrabold">
                    {programme.title[lang]}
                  </h3>
                  <p className="font-body text-base text-charcoal font-bold">
                    {programme.description[lang]}
                  </p>
                </div>
                <ArrowUpRight
                  className="w-5 h-5 text-emerald-deep shrink-0 mt-1 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
