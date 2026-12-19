import { useState, useEffect } from 'react';
import {
  Activity,
  Bone,
  Droplets,
  Dumbbell,
  HeartPulse,
  Hourglass,
  PieChart,
  Ruler,
  X,
  Zap,
} from 'lucide-react';
import {
  EVALUATION_METRICS,
  IMAGES,
  type EvaluationMetric,
  type Language,
} from '../data/content';
import { SafeImage } from './SafeImage';

interface EvaluationSectionProps {
  lang: Language;
  onBookEvaluation: (topic?: string) => void;
}

function MetricIcon({ type }: { type: EvaluationMetric['icon'] }) {
  const cls = 'w-7 h-7';
  switch (type) {
    case 'water':
      return <Droplets className={cls} aria-hidden="true" />;
    case 'physique':
      return <Activity className={cls} aria-hidden="true" />;
    case 'fat':
      return <PieChart className={cls} aria-hidden="true" />;
    case 'bone':
      return <Bone className={cls} aria-hidden="true" />;
    case 'muscle':
      return <Dumbbell className={cls} aria-hidden="true" />;
    case 'visceral':
      return <HeartPulse className={cls} aria-hidden="true" />;
    case 'metabolicAge':
      return <Hourglass className={cls} aria-hidden="true" />;
    case 'metabolicRate':
      return <Zap className={cls} aria-hidden="true" />;
    case 'heightWeight':
      return <Ruler className={cls} aria-hidden="true" />;
  }
}

export function EvaluationSection({ lang, onBookEvaluation }: EvaluationSectionProps) {
  const [selectedMetric, setSelectedMetric] = useState<EvaluationMetric | null>(null);

  useEffect(() => {
    if (!selectedMetric) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedMetric(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedMetric]);

  return (
    <section
      id="evaluation"
      className="scroll-mt-28 lg:scroll-mt-48 relative bg-[#74C043] text-obsidian py-16 md:py-24 border-y border-[#579E2E] overflow-hidden"
    >
      <SafeImage
        src={IMAGES.leafBg}
        alt="Body composition and wellness symbols background"
        className="absolute inset-0 w-full h-full object-cover opacity-50"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-[#74C043]/60 via-[#68B439]/55 to-[#579E2E]/65"
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-12">
        <div className="max-w-3xl flex flex-col gap-4">
          <span className="font-label text-xs font-bold uppercase tracking-widest text-emerald-deep">
            {lang === 'en' ? 'KNOW YOUR BODY BETTER' : 'உங்கள் உடலை நன்கு அறிந்து கொள்ளுங்கள்'}
          </span>
          <h2 className="font-headline text-[26px] leading-[34px] md:text-[36px] md:leading-[44px] font-bold text-obsidian text-balance">
            {lang === 'en'
              ? 'UNDERSTANDING YOUR BODY IS THE FIRST STEP TOWARDS BETTER WELLNESS.'
              : 'உங்கள் உடலைப் புரிந்துகொள்வது சிறந்த ஆரோக்கியத்திற்கான முதல் படியாகும்.'}
          </h2>
          <p className="font-body text-base font-bold text-obsidian max-w-prose">
            {lang === 'en'
              ? "Every individual is different. Understanding your body's composition can help you become more aware of your wellness and lifestyle goals. Our wellness evaluation introduces you to important body composition measurements and helps you understand where to begin."
              : 'ஒவ்வொரு மனிதரும் வேறுபட்டவர்கள். உங்கள் உடலின் அமைப்பைப் புரிந்துகொள்வது உங்கள் ஆரோக்கியம் மற்றும் வாழ்க்கை முறை இலக்குகளை அறிய உதவும். எங்கள் மதிப்பீடு முக்கிய உடல் அளவீடுகளை அறிமுகப்படுத்தி, எங்கிருந்து தொடங்க வேண்டும் என்பதைக் காட்டுகிறது.'}
          </p>
        </div>

        {/* 9 Assessment Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {EVALUATION_METRICS.map((metric) => (
            <button
              key={metric.id}
              type="button"
              onClick={() => setSelectedMetric(metric)}
              className="card-lift group relative text-left overflow-hidden h-full bg-gradient-to-br from-[#F2FBEB]/95 via-[#E4F5D7]/92 to-[#D4EEBF]/95 backdrop-blur-sm rounded-3xl border-2 border-[#3E841D]/35 hover:border-emerald-deep p-8 flex flex-col gap-4 shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-obsidian cursor-pointer"
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#5CB83C] via-[#2E6F1A] to-[#5CB83C]"
              />
              <div className="flex items-center justify-between gap-4 w-full">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#3E841D] to-emerald-deep text-champagne-soft flex items-center justify-center shadow-md border border-[#5CB83C]/50 shrink-0">
                  <MetricIcon type={metric.icon} />
                </div>
                <span className="font-label text-sm font-extrabold text-emerald-deep tabular-nums">
                  {metric.number}
                </span>
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-headline text-[22px] leading-[30px] font-bold text-obsidian tracking-tight">
                  {metric.title[lang]}
                </h3>
                <p className="font-body text-base font-bold text-emerald-deep">
                  {metric.description[lang]}
                </p>
              </div>
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
          <button
            type="button"
            onClick={() => onBookEvaluation('Free Wellness Evaluation')}
            className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-obsidian text-champagne px-5 sm:px-8 py-3.5 sm:py-4 font-label text-xs sm:text-sm font-bold text-center sm:whitespace-nowrap transition-all duration-150 hover:bg-emerald-deep hover:text-ivory hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-obsidian shadow-lg cursor-pointer"
          >
            {lang === 'en'
              ? 'BOOK YOUR FREE WELLNESS EVALUATION'
              : 'உங்கள் இலவச உடல்நல மதிப்பீட்டைப் பதிவு செய்யுங்கள்'}
          </button>
          <p className="font-body text-sm font-bold text-obsidian">
            {lang === 'en'
              ? 'Body composition measurements are for general wellness awareness and are not a medical diagnosis.'
              : 'உடல் அமைப்பு அளவீடுகள் பொது ஆரோக்கிய விழிப்புணர்வுக்காக மட்டுமே; இவை மருத்துவப் பரிசோதனை அல்ல.'}
          </p>
        </div>
      </div>

      {/* Interactive Measurement Detail Modal */}
      {selectedMetric && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="metric-modal-title"
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-obsidian/70 backdrop-blur-sm"
          onClick={() => setSelectedMetric(null)}
        >
          <div
            className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl bg-ivory text-obsidian border-2 border-champagne/60 p-6 sm:p-8 shadow-2xl flex flex-col gap-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#3E841D] to-emerald-deep text-champagne-soft flex items-center justify-center shrink-0">
                  <MetricIcon type={selectedMetric.icon} />
                </div>
                <div>
                  <p className="font-label text-xs font-bold text-emerald-deep tabular-nums">
                    {selectedMetric.number} · {lang === 'en' ? 'Wellness Evaluation' : 'உடல்நல மதிப்பீடு'}
                  </p>
                  <h3
                    id="metric-modal-title"
                    className="font-headline text-2xl font-bold text-obsidian"
                  >
                    {selectedMetric.title[lang]}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedMetric(null)}
                aria-label={lang === 'en' ? 'Close details' : 'மூடுக'}
                className="w-10 h-10 rounded-full bg-ivory-warm text-obsidian flex items-center justify-center hover:bg-emerald-deep hover:text-ivory transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <p className="font-body text-base font-bold text-emerald-deep">
              {selectedMetric.description[lang]}
            </p>
            <p className="font-body text-base text-charcoal leading-relaxed">
              {selectedMetric.detail[lang]}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setSelectedMetric(null);
                  onBookEvaluation('Free Wellness Evaluation');
                }}
                className="inline-flex items-center justify-center rounded-full bg-obsidian text-champagne px-6 py-3 font-label text-sm font-bold whitespace-nowrap hover:bg-emerald-deep hover:text-ivory transition-colors cursor-pointer"
              >
                {lang === 'en' ? 'Book Free Evaluation' : 'இலவச மதிப்பீடு பதிவு'}
              </button>
              <button
                type="button"
                onClick={() => setSelectedMetric(null)}
                className="inline-flex items-center justify-center rounded-full border border-ivory-border bg-pure-white text-obsidian px-6 py-3 font-label text-sm font-bold whitespace-nowrap hover:bg-ivory-warm transition-colors cursor-pointer"
              >
                {lang === 'en' ? 'Close' : 'மூடுக'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
