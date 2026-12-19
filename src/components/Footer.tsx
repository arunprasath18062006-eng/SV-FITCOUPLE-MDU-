import { CONTACT_INFO, NAV_ITEMS, type Language } from '../data/content';

interface FooterProps {
  lang: Language;
  onNavigate: (sectionId: string) => void;
}

export function Footer({ lang, onNavigate }: FooterProps) {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    onNavigate(sectionId);
  };

  return (
    <footer className="w-full bg-obsidian text-ivory border-t border-champagne/30 py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-display text-[28px] md:text-[34px] leading-tight font-extrabold text-champagne tracking-wide">
                SV FITCOUPLE MDU
              </span>
              <span className="font-body text-lg font-bold text-ivory">
                {lang === 'en'
                  ? 'Healthy Life... Happy Life...'
                  : 'ஆரோக்கியமான வாழ்க்கை... மகிழ்ச்சியான வாழ்க்கை...'}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-headline text-[22px] font-extrabold text-ivory">
                {lang === 'en' ? 'Seetha & Vinoth' : 'சீதா & வினோத்'}
              </span>
              <span className="font-body text-base font-bold text-ivory/85">
                {lang === 'en'
                  ? 'Personal Wellness Coaches'
                  : 'தனிநபர் ஆரோக்கியப் பயிற்சியாளர்கள்'}
              </span>
            </div>
          </div>

          <div className="md:col-span-4 flex flex-col gap-4">
            <h3 className="font-label text-sm font-extrabold uppercase tracking-widest text-champagne">
              {lang === 'en' ? 'QUICK LINKS' : 'விரைவு இணைப்புகள்'}
            </h3>
            <nav
              aria-label="Footer navigation"
              className="grid grid-cols-2 gap-x-8 gap-y-2.5"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className="font-body text-base font-bold text-ivory hover:text-champagne transition-colors duration-150"
                >
                  {item.label[lang]}
                </a>
              ))}
            </nav>
          </div>

          <div className="md:col-span-3 flex flex-col gap-6 md:items-end md:text-right">
            <div className="flex flex-col gap-1.5">
              <h3 className="font-label text-sm font-extrabold uppercase tracking-widest text-champagne">
                {lang === 'en' ? 'FOLLOW US' : 'பின்தொடருங்கள்'}
              </h3>
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-base font-bold text-ivory hover:text-champagne transition-colors duration-150"
              >
                {lang === 'en'
                  ? `Instagram: ${CONTACT_INFO.instagramHandle}`
                  : `இன்ஸ்டாகிராம்: ${CONTACT_INFO.instagramHandle}`}
              </a>
            </div>
            <div className="flex flex-col gap-1.5">
              <h3 className="font-label text-sm font-extrabold uppercase tracking-widest text-champagne">
                {lang === 'en' ? 'CONTACT' : 'தொடர்புக்கு'}
              </h3>
              <div className="flex flex-wrap md:justify-end gap-4 tabular-nums">
                {CONTACT_INFO.phones.map((num) => (
                  <a
                    key={num}
                    href={`tel:+91${num}`}
                    className="font-body text-[17px] font-extrabold text-ivory hover:text-champagne transition-colors duration-150"
                  >
                    {num}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-obsidian-border pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-body text-base font-bold text-ivory/90">
            {lang === 'en'
              ? '© 2026 SV FITCOUPLE MDU. All Rights Reserved.'
              : '© 2026 SV FITCOUPLE MDU. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.'}
          </p>
          <p className="font-body text-base font-bold text-ivory/90 sm:text-right">
            Created, Designed, and Developed By:{' '}
            <span className="text-champagne font-extrabold">C.ArunPrasath</span> B.Sc
            (DS) and Master Full Stack
          </p>
        </div>
      </div>
    </footer>
  );
}
