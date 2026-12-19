import { BarChart3, Footprints, Leaf, Users, Utensils } from 'lucide-react';
import {
  COACHING_PILLARS,
  IMAGES,
  WHY_CHOOSE_ITEMS,
  type Language,
  type WhyChooseItem,
} from '../data/content';
import { SafeImage } from './SafeImage';

interface CoachingSectionProps {
  lang: Language;
  onNavigate: (sectionId: string) => void;
}

function WhyIcon({ type }: { type: WhyChooseItem['icon'] }) {
  const cls = 'w-6 h-6';
  switch (type) {
    case 'guidance':
      return <Users className={cls} aria-hidden="true" />;
    case 'evaluation':
      return <BarChart3 className={cls} aria-hidden="true" />;
    case 'nutrition':
      return <Utensils className={cls} aria-hidden="true" />;
    case 'fitness':
      return <Footprints className={cls} aria-hidden="true" />;
  }
}

export function CoachingSection({ lang, onNavigate }: CoachingSectionProps) {
  return (
    <>
      {/* 09. Personal Coaching */}
      <section
        id="coaching"
        className="scroll-mt-28 lg:scroll-mt-48 relative bg-[#381A0E] text-ivory py-16 md:py-24 overflow-hidden"
      >
        <SafeImage
          src={IMAGES.coachingBg}
          alt="Royal golden mandala framed by tropical green leaves background"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#1D3B16]/75 via-[#381A0E]/65 to-[#1D3B16]/80"
        />

        <div className="relative max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-12">
          <div className="max-w-4xl flex flex-col gap-4">
            <span className="font-label text-sm font-extrabold uppercase tracking-widest text-champagne">
              {lang === 'en'
                ? 'GUIDANCE THAT UNDERSTANDS YOU'
                : 'உங்களைப் புரிந்துகொள்ளும் வழிகாட்டுதல்'}
            </span>
            <h2 className="font-headline text-[28px] leading-[36px] md:text-[44px] md:leading-[52px] font-extrabold text-ivory text-balance">
              {lang === 'en'
                ? 'PERSONAL GUIDANCE. A MORE CONFIDENT YOU.'
                : 'தனிப்பட்ட வழிகாட்டுதல். தன்னம்பிக்கையான நீங்கள்.'}
            </h2>
            <p className="font-body text-lg font-bold text-champagne-soft">
              {lang === 'en'
                ? "Every person has a different starting point, different challenges and different wellness goals. That's why personal guidance matters. Seetha and Vinoth focus on understanding individual needs, sharing practical lifestyle guidance and helping people develop healthier everyday routines."
                : 'ஒவ்வொருவருக்கும் வெவ்வேறு தொடக்கப் புள்ளி, சவால்கள் மற்றும் ஆரோக்கிய இலக்குகள் உள்ளன. அதனால்தான் தனிப்பட்ட வழிகாட்டுதல் முக்கியமானது. சீதா மற்றும் வினோத் தனிப்பட்ட தேவைகளைப் புரிந்துகொண்டு ஆரோக்கியமான தினசரி பழக்கங்களை வளர்க்க உதவுகிறார்கள்.'}
            </p>
          </div>

          {/* Row 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 rounded-3xl overflow-hidden border-2 border-champagne/40 aspect-[4/3] shadow-xl">
              <SafeImage
                src={IMAGES.coachingCounselling}
                alt="Seetha providing personal wellness counselling"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 flex flex-col gap-6">
              {COACHING_PILLARS.slice(0, 2).map((pillar) => (
                <article
                  key={pillar.number}
                  className="card-lift bg-pure-white/95 backdrop-blur-sm rounded-2xl border-2 border-champagne/40 p-8 flex flex-col gap-2 shadow-lg"
                >
                  <span
                    className={`font-label text-sm font-extrabold tabular-nums ${
                      pillar.kickerTone === 'gold'
                        ? 'text-champagne-dark'
                        : 'text-emerald-deep'
                    }`}
                  >
                    {pillar.kicker[lang]}
                  </span>
                  <h3 className="font-headline text-[22px] leading-[30px] font-extrabold text-obsidian">
                    {pillar.title[lang]}
                  </h3>
                  <p className="font-body text-lg font-bold text-charcoal">
                    {pillar.description[lang]}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col gap-6">
              {COACHING_PILLARS.slice(2, 4).map((pillar) => (
                <article
                  key={pillar.number}
                  className="card-lift bg-pure-white/95 backdrop-blur-sm rounded-2xl border-2 border-champagne/40 p-8 flex flex-col gap-2 shadow-lg"
                >
                  <span
                    className={`font-label text-sm font-extrabold tabular-nums ${
                      pillar.kickerTone === 'gold'
                        ? 'text-champagne-dark'
                        : 'text-emerald-deep'
                    }`}
                  >
                    {pillar.kicker[lang]}
                  </span>
                  <h3 className="font-headline text-[22px] leading-[30px] font-extrabold text-obsidian">
                    {pillar.title[lang]}
                  </h3>
                  <p className="font-body text-lg font-bold text-charcoal">
                    {pillar.description[lang]}
                  </p>
                </article>
              ))}
            </div>
            <div className="lg:col-span-6 order-1 lg:order-2 rounded-3xl overflow-hidden border-2 border-champagne/40 aspect-[3/4] max-w-lg mx-auto w-full shadow-xl bg-pure-white">
              <SafeImage
                src={IMAGES.coachingCouple}
                alt="Seetha and Vinoth — fitness and nutrition lifestyle"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* Quote Banner */}
          <div className="bg-[#162D18]/95 text-ivory rounded-3xl border-2 border-champagne/60 p-6 sm:p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
            <p className="font-headline text-xl sm:text-[22px] leading-[30px] font-bold text-ivory">
              {lang === 'en'
                ? '"Your goals are personal. Your guidance should be personal too."'
                : '"உங்கள் இலக்குகள் தனிப்பட்டவை. உங்கள் வழிகாட்டுதலும் தனிப்பட்டதாகவே இருக்க வேண்டும்."'}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 shrink-0 rounded-full bg-champagne text-obsidian px-5 sm:px-8 py-3.5 sm:py-4 font-label text-xs sm:text-sm font-bold text-center sm:whitespace-nowrap transition-all duration-150 hover:bg-champagne-soft hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne cursor-pointer"
            >
              <Leaf className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {lang === 'en' ? 'CONNECT WITH OUR COACHES' : 'எங்கள் பயிற்சியாளர்களுடன் இணையுங்கள்'}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* 10. Why Choose SV FITCOUPLE MDU */}
      <section className="bg-ivory-warm py-16 md:py-24 border-t border-ivory-border">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-12">
          <div className="max-w-4xl flex flex-col gap-4">
            <h2 className="font-headline text-[28px] leading-[36px] md:text-[44px] md:leading-[52px] font-extrabold text-obsidian text-balance">
              {lang === 'en'
                ? 'BECAUSE YOUR WELLNESS DESERVES PERSONAL ATTENTION.'
                : 'உங்கள் ஆரோக்கியம் தனிப்பட்ட கவனத்திற்கு தகுதியானது.'}
            </h2>
            <p className="font-body text-lg font-bold text-charcoal">
              {lang === 'en'
                ? 'A healthier lifestyle begins with the right understanding and continues with the right support. At SV FITCOUPLE MDU, we focus on four important parts of your wellness journey.'
                : 'ஆரோக்கியமான வாழ்க்கை முறை சரியான புரிதலுடன் தொடங்கி சரியான ஆதரவுடன் தொடர்கிறது. SV FITCOUPLE MDU-வில், உங்கள் பயணத்தின் நான்கு முக்கிய அம்சங்களில் கவனம் செலுத்துகிறோம்.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <article
                key={item.title.en}
                className="card-lift h-full bg-pure-white rounded-2xl border border-ivory-border p-8 flex flex-col gap-4"
              >
                <div
                  className={`w-12 h-12 rounded-xl text-champagne flex items-center justify-center shrink-0 ${
                    item.iconBg === 'emerald' ? 'bg-emerald-deep' : 'bg-obsidian'
                  }`}
                >
                  <WhyIcon type={item.icon} />
                </div>
                <h3 className="font-headline text-xl font-extrabold text-obsidian">
                  {item.title[lang]}
                </h3>
                <p className="font-body text-base font-bold text-charcoal">
                  {item.description[lang]}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Emotional Lifestyle Section */}
      <section className="relative min-h-[540px] flex items-center py-24 overflow-hidden bg-obsidian">
        <SafeImage
          src={IMAGES.lifestyleEmotional}
          alt="Happy Indian couple enjoying an active healthy morning walk"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-obsidian/75" />

        <div className="relative max-w-5xl mx-auto px-6 md:px-12 text-center flex flex-col items-center gap-6 text-ivory">
          <h2 className="font-display text-[28px] leading-[36px] md:text-[44px] md:leading-[52px] font-bold text-ivory text-balance">
            {lang === 'en'
              ? "DON'T WAIT FOR TOMORROW TO FEEL BETTER."
              : 'நன்றாக உணர நாளை வரை காத்திருக்காதீர்கள்.'}
          </h2>
          <p className="font-headline text-[28px] leading-[36px] font-semibold text-champagne">
            {lang === 'en' ? 'START WITH TODAY.' : 'இன்றே தொடங்குங்கள்.'}
          </p>
          <p className="font-body text-lg text-ivory max-w-2xl">
            {lang === 'en'
              ? 'Your health is part of every dream, every relationship and every beautiful moment in life. Make time for yourself. Choose better habits. Give your wellness the attention it deserves.'
              : 'உங்கள் ஆரோக்கியம் வாழ்க்கையின் ஒவ்வொரு கனவிலும், உறவிலும், அழகான தருணத்திலும் உள்ளது. உங்களுக்காக நேரம் ஒதுக்குங்கள். சிறந்த பழக்கங்களைத் தேர்ந்தெடுங்கள்.'}
          </p>
          <div className="pt-2 flex flex-col items-center gap-1">
            <span className="font-display text-[17px] font-bold tracking-wider text-champagne">
              SV FITCOUPLE MDU
            </span>
            <span className="font-body text-sm text-muted-light">
              {lang === 'en'
                ? 'Healthy Life... Happy Life...'
                : 'ஆரோக்கியமான வாழ்க்கை... மகிழ்ச்சியான வாழ்க்கை...'}
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
