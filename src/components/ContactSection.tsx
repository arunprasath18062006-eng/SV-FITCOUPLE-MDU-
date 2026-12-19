import { useState, useEffect, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Camera,
  CheckCircle2,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { CONTACT_INFO, TOPIC_OPTIONS, type Language } from '../data/content';

interface ContactSectionProps {
  lang: Language;
  selectedTopic: string;
  onTopicChange: (topic: string) => void;
}

interface SavedSubmission {
  fullName: string;
  phone: string;
  email: string;
  preferredDate: string;
  topic: string;
  message: string;
  submittedAt: string;
}

const STORAGE_KEY = 'sv_fitcouple_last_enquiry';

export function ContactSection({
  lang,
  selectedTopic,
  onTopicChange,
}: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState<SavedSubmission | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedSubmission;
        if (parsed && parsed.fullName && parsed.phone) {
          setSubmitted(parsed);
        }
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanName = fullName.trim();
    const digitsOnly = phone.replace(/\D/g, '');
    const cleanEmail = email.trim();

    if (cleanName.length < 2) {
      setErrorMsg(
        lang === 'en'
          ? 'Please enter your full name.'
          : 'தயவுசெய்து உங்கள் முழுப் பெயரை உள்ளிடவும்.'
      );
      return;
    }

    if (digitsOnly.length < 10) {
      setErrorMsg(
        lang === 'en'
          ? 'Please enter a valid 10-digit phone number.'
          : 'தயவுசெய்து சரியான 10 இலக்க தொலைபேசி எண்ணை உள்ளிடவும்.'
      );
      return;
    }

    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg(
        lang === 'en'
          ? 'Please enter a valid email address or leave it blank.'
          : 'தயவுசெய்து சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும் அல்லது காலியாக விடவும்.'
      );
      return;
    }

    const record: SavedSubmission = {
      fullName: cleanName,
      phone: phone.trim(),
      email: cleanEmail,
      preferredDate,
      topic: selectedTopic,
      message: message.trim(),
      submittedAt: new Date().toISOString(),
    };

    setSubmitted(record);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage errors
    }

    setFullName('');
    setPhone('');
    setEmail('');
    setPreferredDate('');
    setMessage('');
  };

  const whatsappMessageUrl = submitted
    ? `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
        `Hello Seetha & Vinoth! I'm ${submitted.fullName} (${submitted.phone}). I'd like to enquire about: ${submitted.topic}.${
          submitted.preferredDate ? ` Preferred date: ${submitted.preferredDate}.` : ''
        }${submitted.message ? ` Note: ${submitted.message}` : ''}`
      )}`
    : `https://wa.me/${CONTACT_INFO.whatsappNumber}`;

  return (
    <section
      id="contact"
      className="scroll-mt-28 lg:scroll-mt-48 bg-ivory py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-12">
        <div className="max-w-4xl flex flex-col gap-4">
          <span className="font-label text-sm font-extrabold uppercase tracking-widest text-champagne-dark">
            {lang === 'en'
              ? 'YOUR NEXT CHAPTER STARTS HERE'
              : 'உங்கள் அடுத்த அத்தியாயம் இங்கே தொடங்குகிறது'}
          </span>
          <h2 className="font-headline text-[28px] leading-[36px] md:text-[44px] md:leading-[52px] font-extrabold text-obsidian text-balance">
            {lang === 'en'
              ? "LET'S TAKE THE FIRST STEP TOGETHER."
              : 'முதல் அடியை ஒன்றாக எடுத்து வைப்போம்.'}
          </h2>
          <p className="font-body text-lg font-bold text-charcoal">
            {lang === 'en'
              ? 'Thinking about improving your lifestyle? Want to understand your body better? Or simply looking for guidance to build healthier everyday habits? We would love to hear from you.'
              : 'உங்கள் வாழ்க்கை முறையை மேம்படுத்த விரும்புகிறீர்களா? உங்கள் உடலை நன்கு புரிந்துகொள்ள விரும்புகிறீர்களா? உங்களிடமிருந்து கேட்க நாங்கள் ஆவலாக உள்ளோம்.'}
          </p>
        </div>

        {/* Three Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          <article className="card-lift h-full bg-pure-white rounded-2xl border border-ivory-border p-8 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-1.5">
              <div className="w-11 h-11 rounded-xl bg-emerald-deep text-champagne flex items-center justify-center mb-1.5">
                <Phone className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-headline text-[22px] leading-[30px] font-extrabold text-obsidian">
                {lang === 'en' ? 'CALL US' : 'அழையுங்கள்'}
              </h3>
              <p className="font-body text-base font-bold text-charcoal">
                {lang === 'en'
                  ? 'Connect with our wellness team.'
                  : 'எங்கள் ஆரோக்கியக் குழுவுடன் இணையுங்கள்.'}
              </p>
            </div>
            <div className="flex flex-col gap-1 tabular-nums">
              {CONTACT_INFO.phones.map((num) => (
                <a
                  key={num}
                  href={`tel:+91${num}`}
                  className="font-label text-[17px] font-extrabold text-emerald-deep hover:text-champagne-dark transition-colors"
                >
                  {num}
                </a>
              ))}
            </div>
          </article>

          <article className="card-lift h-full bg-pure-white rounded-2xl border border-ivory-border p-8 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-1.5">
              <div className="w-11 h-11 rounded-xl bg-emerald-deep text-champagne flex items-center justify-center mb-1.5">
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-headline text-[22px] leading-[30px] font-extrabold text-obsidian">
                {lang === 'en' ? 'WHATSAPP US' : 'வாட்ஸ்அப் செய்யுங்கள்'}
              </h3>
              <p className="font-body text-base font-bold text-charcoal">
                {lang === 'en'
                  ? 'Start a direct conversation.'
                  : 'நேரடி உரையாடலைத் தொடங்குங்கள்.'}
              </p>
            </div>
            <div>
              <a
                href={`https://wa.me/${CONTACT_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-label text-[17px] font-extrabold text-emerald-deep hover:text-champagne-dark transition-colors"
              >
                <span>{lang === 'en' ? 'Chat on WhatsApp' : 'வாட்ஸ்அப்பில் உரையாடுங்கள்'}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </article>

          <article className="card-lift h-full bg-pure-white rounded-2xl border border-ivory-border p-8 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-1.5">
              <div className="w-11 h-11 rounded-xl bg-obsidian text-champagne flex items-center justify-center mb-1.5">
                <Camera className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-headline text-[22px] leading-[30px] font-extrabold text-obsidian">
                {lang === 'en' ? 'FOLLOW US' : 'பின்தொடருங்கள்'}
              </h3>
              <p className="font-body text-base font-bold text-charcoal">
                {lang === 'en'
                  ? 'Explore our wellness updates on Instagram.'
                  : 'இன்ஸ்டாகிராமில் எங்கள் ஆரோக்கியப் பதிவுகளைப் பாருங்கள்.'}
              </p>
            </div>
            <div>
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-label text-[17px] font-extrabold text-champagne-dark hover:text-emerald-deep transition-colors"
              >
                <span>{CONTACT_INFO.instagramHandle}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>

        {/* Full-Width Luxury Enquiry Form */}
        <div className="bg-pure-white rounded-3xl border-2 border-ivory-border p-6 sm:p-8 md:p-12 shadow-md">
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-base font-extrabold text-obsidian">
                  {lang === 'en' ? 'Full Name' : 'முழுப் பெயர்'}
                </span>
                <input
                  type="text"
                  name="fullName"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={
                    lang === 'en'
                      ? 'Enter your full name'
                      : 'உங்கள் முழுப் பெயரை உள்ளிடவும்'
                  }
                  className="w-full rounded-lg border-2 border-ivory-border bg-ivory px-4 py-3.5 font-body text-base font-bold text-obsidian placeholder:text-charcoal/55 placeholder:font-medium focus:border-emerald-deep focus:ring-2 focus:ring-emerald-deep focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-base font-extrabold text-obsidian">
                  {lang === 'en' ? 'Phone Number' : 'தொலைபேசி எண்'}
                </span>
                <input
                  type="tel"
                  name="phone"
                  inputMode="numeric"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={lang === 'en' ? 'e.g. 9876543210' : 'எ.கா. 9876543210'}
                  className="w-full rounded-lg border-2 border-ivory-border bg-ivory px-4 py-3.5 font-body text-base font-bold text-obsidian placeholder:text-charcoal/55 placeholder:font-medium focus:border-emerald-deep focus:ring-2 focus:ring-emerald-deep focus:outline-none tabular-nums"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-base font-extrabold text-obsidian">
                  {lang === 'en'
                    ? 'Email Address (optional)'
                    : 'மின்னஞ்சல் முகவரி (விருப்பம்)'}
                </span>
                <input
                  type="email"
                  name="email"
                  inputMode="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border-2 border-ivory-border bg-ivory px-4 py-3.5 font-body text-base font-bold text-obsidian placeholder:text-charcoal/55 placeholder:font-medium focus:border-emerald-deep focus:ring-2 focus:ring-emerald-deep focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-base font-extrabold text-obsidian">
                  {lang === 'en'
                    ? 'Preferred Consultation Date'
                    : 'விரும்பும் ஆலோசனைத் தேதி'}
                </span>
                <input
                  type="date"
                  name="preferredDate"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full rounded-lg border-2 border-ivory-border bg-ivory px-4 py-3.5 font-body text-base font-bold text-obsidian focus:border-emerald-deep focus:ring-2 focus:ring-emerald-deep focus:outline-none"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-base font-extrabold text-obsidian">
                {lang === 'en'
                  ? 'What would you like to know about?'
                  : 'எதைப் பற்றி அறிய விரும்புகிறீர்கள்?'}
              </span>
              <select
                name="topic"
                value={selectedTopic}
                onChange={(e) => onTopicChange(e.target.value)}
                className="w-full rounded-lg border-2 border-ivory-border bg-ivory px-4 py-3.5 font-body text-base font-bold text-obsidian focus:border-emerald-deep focus:ring-2 focus:ring-emerald-deep focus:outline-none"
              >
                {TOPIC_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label[lang]}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-base font-extrabold text-obsidian">
                {lang === 'en' ? 'Message' : 'செய்தி'}
              </span>
              <textarea
                name="message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  lang === 'en'
                    ? 'Share your wellness goals or any questions you have...'
                    : 'உங்கள் ஆரோக்கிய இலக்குகள் அல்லது கேள்விகளைப் பகிரவும்...'
                }
                className="w-full rounded-lg border-2 border-ivory-border bg-ivory px-4 py-3.5 font-body text-base font-bold text-obsidian placeholder:text-charcoal/55 placeholder:font-medium focus:border-emerald-deep focus:ring-2 focus:ring-emerald-deep focus:outline-none"
              />
            </label>

            {errorMsg && (
              <p
                role="alert"
                className="font-body text-sm font-bold text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3"
              >
                {errorMsg}
              </p>
            )}

            <div className="flex flex-col gap-4">
              <button
                type="submit"
                className="w-full sm:w-auto sm:self-start inline-flex items-center justify-center gap-2 rounded-full bg-obsidian text-champagne px-5 sm:px-8 py-3.5 sm:py-4 font-label text-xs sm:text-sm font-extrabold tracking-wide text-center sm:whitespace-nowrap transition-all duration-150 hover:bg-emerald-deep hover:text-ivory hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-obsidian shadow-md cursor-pointer"
              >
                {lang === 'en'
                  ? 'BEGIN MY WELLNESS JOURNEY'
                  : 'என் ஆரோக்கியப் பயணத்தைத் தொடங்குங்கள்'}
              </button>

              {submitted && (
                <div
                  role="status"
                  className="bg-ivory-warm text-emerald-deep rounded-2xl border border-champagne-dark/40 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="flex flex-col gap-0.5">
                      <p className="font-body text-base font-bold">
                        {lang === 'en'
                          ? 'Thank you for reaching out! Our wellness team will connect with you soon.'
                          : 'தொடர்பு கொண்டமைக்கு நன்றி! எங்கள் ஆரோக்கியக் குழு விரைவில் உங்களைத் தொடர்பு கொள்ளும்.'}
                      </p>
                      <p className="font-body text-sm text-charcoal">
                        {submitted.fullName} · {submitted.phone} · {submitted.topic}
                      </p>
                    </div>
                  </div>
                  <a
                    href={whatsappMessageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-full bg-emerald-deep text-ivory px-5 py-2.5 font-label text-xs font-bold text-center sm:whitespace-nowrap hover:bg-emerald-hover transition-colors shrink-0"
                  >
                    <span>
                      {lang === 'en' ? 'Send on WhatsApp' : 'வாட்ஸ்அப்பில் அனுப்பு'}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
