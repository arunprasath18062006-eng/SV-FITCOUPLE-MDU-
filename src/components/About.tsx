import { ArrowRight, User } from 'lucide-react';
import { IMAGES, type Language } from '../data/content';
import { SafeImage } from './SafeImage';

interface AboutProps {
  lang: Language;
  onNavigate: (sectionId: string) => void;
}

export function About({ lang, onNavigate }: AboutProps) {
  return (
    <section
      id="about"
      className="scroll-mt-28 lg:scroll-mt-48 relative bg-sage-light text-charcoal py-16 md:py-24 overflow-hidden"
    >
      <SafeImage
        src={IMAGES.aboutBg}
        alt="Healthy Lifestyle fitness and nutrition background"
        className="absolute inset-0 w-full h-full object-cover opacity-45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-sage-light/70 via-sage-light/55 to-[#D6EBDC]/60"
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Authentic Portrait */}
        <div className="lg:col-span-5">
          <div className="rounded-3xl overflow-hidden border-2 border-emerald-deep/25 bg-pure-white aspect-[3/4] shadow-2xl">
            <SafeImage
              src={IMAGES.aboutPortrait}
              alt="Personal Wellness Coaches Seetha and Vinoth at SV FITCOUPLE MDU"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        {/* Right Editorial Story */}
        <div className="lg:col-span-7 flex flex-col gap-6 bg-sage-light/85 backdrop-blur-sm rounded-3xl p-6 md:p-8 border border-sage-border/70 shadow-sm">
          <span className="font-label text-sm font-extrabold uppercase tracking-widest text-emerald-deep">
            {lang === 'en' ? 'GET TO KNOW US' : 'எங்களைப் பற்றி அறிந்து கொள்ளுங்கள்'}
          </span>

          <h2 className="font-headline text-[28px] leading-[36px] md:text-[44px] md:leading-[52px] font-extrabold text-charcoal text-balance">
            {lang === 'en'
              ? 'YOUR WELLNESS MATTERS. YOUR JOURNEY INSPIRES US.'
              : 'உங்கள் ஆரோக்கியம் முக்கியம். உங்கள் பயணம் எங்களுக்கு உத்வேகம் அளிக்கிறது.'}
          </h2>

          <div className="flex flex-col gap-4 w-full">
            <p className="font-body text-lg font-bold text-charcoal">
              {lang === 'en' ? (
                <>
                  Welcome to <strong className="font-extrabold text-emerald-deep">SV FITCOUPLE MDU</strong>,
                  where every wellness journey begins with understanding, care and personal attention.
                </>
              ) : (
                <>
                  வரவேற்கிறோம் <strong className="font-extrabold text-emerald-deep">SV FITCOUPLE MDU</strong>
                  {' '}— ஒவ்வொரு ஆரோக்கியப் பயணமும் புரிதல், அக்கறை மற்றும் தனிப்பட்ட கவனத்துடன் தொடங்குகிறது.
                </>
              )}
            </p>
            <p className="font-body text-lg font-bold text-charcoal">
              {lang === 'en' ? (
                <>
                  Led by <strong className="font-extrabold text-emerald-deep">Seetha and Vinoth</strong>,
                  our approach is built around a simple belief: a healthier lifestyle starts with the choices we make every day.
                </>
              ) : (
                <>
                  வழிநடத்துவது <strong className="font-extrabold text-emerald-deep">சீதா மற்றும் வினோத்</strong>,
                  எங்கள் அணுகுமுறை ஒரு எளிய நம்பிக்கையை அடிப்படையாகக் கொண்டது: ஆரோக்கியமான வாழ்க்கை முறை நாம் தினமும் எடுக்கும் முடிவுகளில் இருந்து தொடங்குகிறது.
                </>
              )}
            </p>
            <p className="font-body text-lg font-bold text-charcoal">
              {lang === 'en'
                ? 'We help individuals become more aware of their wellness needs through body wellness evaluation, nutrition guidance, fitness awareness and practical lifestyle support.'
                : 'உடல்நல மதிப்பீடு, ஊட்டச்சத்து வழிகாட்டுதல், உடற்பயிற்சி விழிப்புணர்வு மற்றும் நடைமுறை வாழ்க்கை ஆதரவு மூலம் ஒவ்வொருவரும் தங்கள் ஆரோக்கியத் தேவைகளை உணர உதவுகிறோம்.'}
            </p>
            <p className="font-body text-lg font-bold text-charcoal">
              {lang === 'en'
                ? 'Whether you are beginning your wellness journey or looking to improve your everyday habits, we are here to guide you one step at a time.'
                : 'நீங்கள் உங்கள் ஆரோக்கியப் பயணத்தைத் தொடங்கினாலும் அல்லது தினசரி பழக்கங்களை மேம்படுத்த விரும்பினாலும், ஒவ்வொரு அடியிலும் உங்களுக்கு வழிகாட்ட நாங்கள் இருக்கிறோம்.'}
            </p>
          </div>

          <blockquote className="bg-pure-white/90 rounded-2xl border-2 border-emerald-deep/25 p-6 shadow-sm">
            <p className="font-headline text-[22px] leading-[30px] font-extrabold text-emerald-deep">
              {lang === 'en'
                ? `"We don't believe in one lifestyle for everyone. We believe in finding a healthier approach that works for you."`
                : '"அனைவருக்கும் ஒரே வாழ்க்கை முறை பொருந்தும் என்று நாங்கள் நம்பவில்லை. உங்களுக்குப் பொருத்தமான ஆரோக்கிய வழியைக் கண்டறிவதே எங்கள் நம்பிக்கை."'}
            </p>
          </blockquote>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-pure-white/95 rounded-2xl border border-sage-border p-4 flex items-center gap-4 shadow-sm">
              <div className="w-11 h-11 rounded-full bg-emerald-deep text-champagne flex items-center justify-center shrink-0">
                <User className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-headline text-xl font-extrabold text-charcoal">
                  {lang === 'en' ? 'Seetha' : 'சீதா'}
                </p>
                <p className="font-body text-base font-bold text-emerald-deep">
                  {lang === 'en' ? 'Personal Wellness Coach' : 'தனிநபர் ஆரோக்கியப் பயிற்சியாளர்'}
                </p>
              </div>
            </div>

            <div className="bg-pure-white/95 rounded-2xl border border-sage-border p-4 flex items-center gap-4 shadow-sm">
              <div className="w-11 h-11 rounded-full bg-emerald-deep text-champagne flex items-center justify-center shrink-0">
                <User className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-headline text-xl font-extrabold text-charcoal">
                  {lang === 'en' ? 'Vinoth' : 'வினோத்'}
                </p>
                <p className="font-body text-base font-bold text-emerald-deep">
                  {lang === 'en' ? 'Personal Wellness Coach' : 'தனிநபர் ஆரோக்கியப் பயிற்சியாளர்'}
                </p>
              </div>
            </div>
          </div>

          <div className="pt-1">
            <button
              type="button"
              onClick={() => onNavigate('coaching')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-emerald-deep text-ivory px-6 sm:px-8 py-3.5 sm:py-4 font-label text-xs sm:text-sm font-bold text-center sm:whitespace-nowrap transition-all duration-150 hover:bg-emerald-hover hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-deep cursor-pointer"
            >
              <span>
                {lang === 'en' ? 'GET TO KNOW YOUR COACHES' : 'உங்கள் பயிற்சியாளர்களைப் பற்றி அறியுங்கள்'}
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
