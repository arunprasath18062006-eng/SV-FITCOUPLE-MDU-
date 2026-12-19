import {
  Brain,
  Baby,
  Eye,
  Heart,
  Leaf,
  Scale,
  ShieldCheck,
  Smile,
  Sprout,
  Sun,
  Trophy,
  Utensils,
  Zap,
  Accessibility,
} from 'lucide-react';
import {
  IMAGES,
  LIVING_AREAS,
  type Language,
  type LivingAreaItem,
} from '../data/content';
import { SafeImage } from './SafeImage';

interface LivingSectionProps {
  lang: Language;
}

function LivingIcon({
  type,
  variant,
}: {
  type: LivingAreaItem['icon'];
  variant: LivingAreaItem['iconVariant'];
}) {
  const cls = `w-6 h-6 shrink-0 ${variant === 'deep' ? 'text-emerald-deep' : 'text-[#2E6F1A]'}`;
  switch (type) {
    case 'shield':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'nutrition':
      return <Utensils className={cls} aria-hidden="true" />;
    case 'kids':
      return <Baby className={cls} aria-hidden="true" />;
    case 'energy':
      return <Zap className={cls} aria-hidden="true" />;
    case 'digestive':
      return <Sprout className={cls} aria-hidden="true" />;
    case 'heart':
      return <Heart className={cls} aria-hidden="true" />;
    case 'eye':
      return <Eye className={cls} aria-hidden="true" />;
    case 'brain':
      return <Brain className={cls} aria-hidden="true" />;
    case 'skin':
      return <Smile className={cls} aria-hidden="true" />;
    case 'joint':
      return <Accessibility className={cls} aria-hidden="true" />;
    case 'weight':
      return <Scale className={cls} aria-hidden="true" />;
    case 'sports':
      return <Trophy className={cls} aria-hidden="true" />;
    case 'aging':
      return <Sun className={cls} aria-hidden="true" />;
  }
}

export function LivingSection({ lang }: LivingSectionProps) {
  return (
    <section className="relative bg-[#74C043] text-obsidian py-16 md:py-24 border-y border-[#579E2E] overflow-hidden">
      <SafeImage
        src={IMAGES.leafBg}
        alt="Fresh leaf green wellness and nutrition symbols background"
        className="absolute inset-0 w-full h-full object-cover opacity-45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-[#74C043]/65 via-[#68B439]/55 to-[#579E2E]/70"
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-12">
        <div className="max-w-4xl flex flex-col gap-4">
          <span className="font-label text-sm font-extrabold uppercase tracking-widest text-emerald-deep">
            {lang === 'en' ? 'LIVE WELL. EVERY DAY.' : 'தினமும் நலமுடன் வாழுங்கள்.'}
          </span>
          <h2 className="font-headline text-[28px] leading-[36px] md:text-[44px] md:leading-[52px] font-extrabold text-obsidian text-balance">
            {lang === 'en'
              ? 'SMALL HEALTHY HABITS. A LIFETIME OF BETTER LIVING.'
              : 'சிறிய ஆரோக்கியப் பழக்கங்கள். வாழ்நாள் முழுவதும் சிறந்த வாழ்க்கை.'}
          </h2>
          <p className="font-body text-lg font-bold text-obsidian">
            {lang === 'en'
              ? 'True wellness is not about following a temporary routine. It is about building habits that stay with you. Our Wellness Living Programme brings together different aspects of everyday health, nutrition and lifestyle awareness.'
              : 'உண்மையான ஆரோக்கியம் என்பது தற்காலிகமான ஒன்றல்ல. அது உங்களுடன் நிலைத்திருக்கும் பழக்கங்களை உருவாக்குவதாகும். எங்கள் ஆரோக்கிய வாழ்க்கைத் திட்டம் தினசரி உடல்நலம், ஊட்டச்சத்து மற்றும் வாழ்க்கை முறை விழிப்புணர்வை ஒருங்கிணைக்கிறது.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
          {LIVING_AREAS.map((area) => (
            <div
              key={area.id}
              className="bg-gradient-to-br from-[#F2FBEB]/95 via-[#E4F5D7]/92 to-[#D4EEBF]/95 backdrop-blur-sm rounded-2xl border-2 border-[#3E841D]/35 hover:border-emerald-deep p-6 flex items-center gap-4 shadow-md transition-all duration-200 hover:-translate-y-0.5"
            >
              <LivingIcon type={area.icon} variant={area.iconVariant} />
              <span className="font-headline text-xl font-extrabold text-obsidian">
                {area.title[lang]}
              </span>
            </div>
          ))}

          <div className="sm:col-span-2 bg-obsidian text-ivory border-2 border-[#3E841D]/50 rounded-2xl p-6 flex items-center gap-4 shadow-lg">
            <Leaf className="w-6 h-6 text-champagne shrink-0" aria-hidden="true" />
            <p className="font-headline text-[22px] leading-[30px] font-extrabold">
              {lang === 'en'
                ? 'Because living well should never be a short-term goal. It should become your way of life.'
                : 'நலமுடன் வாழ்வது ஒரு குறுகிய கால இலக்காக இருக்கக்கூடாது; அது உங்கள் வாழ்க்கை முறையாக மாற வேண்டும்.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
