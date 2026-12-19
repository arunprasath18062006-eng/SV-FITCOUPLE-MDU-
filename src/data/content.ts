export type Language = 'en' | 'ta';

export type LocalizedText = {
  en: string;
  ta: string;
};

export interface EvaluationMetric {
  id: string;
  number: string;
  icon:
    | 'water'
    | 'physique'
    | 'fat'
    | 'bone'
    | 'muscle'
    | 'visceral'
    | 'metabolicAge'
    | 'metabolicRate'
    | 'heightWeight';
  title: LocalizedText;
  description: LocalizedText;
  detail: LocalizedText;
}

export interface ProgrammeItem {
  id: string;
  topicValue: string;
  image: string;
  alt: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface LivingAreaItem {
  id: string;
  icon:
    | 'shield'
    | 'nutrition'
    | 'kids'
    | 'energy'
    | 'digestive'
    | 'heart'
    | 'eye'
    | 'brain'
    | 'skin'
    | 'joint'
    | 'weight'
    | 'sports'
    | 'aging';
  iconVariant: 'deep' | 'leaf';
  title: LocalizedText;
}

export interface CoachingPillar {
  number: string;
  kicker: LocalizedText;
  kickerTone: 'gold' | 'emerald';
  title: LocalizedText;
  description: LocalizedText;
}

export interface WhyChooseItem {
  icon: 'guidance' | 'evaluation' | 'nutrition' | 'fitness';
  iconBg: 'emerald' | 'obsidian';
  title: LocalizedText;
  description: LocalizedText;
}

export const IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrDzfE_QRgCzhg6ilEt0TELo6-43HX6GlQ--UKkcJcR3NXrDdHcJm0855rz-iOuo3iSZ3jy1d97Aj0-GRfAwuCHoPn8X6YuJHesejX51e1DA-LgYWzZqB-rlAUOwR1eNzGrxpbYhwb4ZcCo6RRNO-DWbIeMfOYwAYJOA678W3-V9sLMbClHd9fw9Xhzt4k8mQXY4cyffH4t7SNM-CRiRo-niD24fp0-5UcmH0aB01rsPb_WGL2U_9q5Pbn8T',
  heroBg: 'https://lh3.googleusercontent.com/aida/ALJJyrBf4g0ZexYeQQUBIT1ZHgLFW_N93-Af0aV4GaD4fSdxF0TwUs_eNsrxBbvlEkUbwssBnd9_-GAJv4rFDjsyHdXX5YvlPXbq0gl4v0fL6e8zaAydtVUoQ5t3Tsf6ZFma4YnxMaPv8zSETvpqwmr4nOBBergRVHfDSeHMzDW2fS0qfO5v0WIpTpBkFE5W3-mDba94GWTD3GP6fY1cdpqv4hjEWo3svL6cA0xB0LmwSL8mDAAVEFXcZewCu2Lj',
  heroPortrait: 'https://lh3.googleusercontent.com/aida/ALJJyrDiif0580bZJAumfL0Dhr6lKG6YX-3WJFgFYvJb5JWhK_Z8Msy9Zo_UslIOGX3iXCEEIWUQvYSZP7QBSncL9kPAEbKNvZ12CK_AxG7u4hcq-1vctWOtg5d4NcuQWDMitaXrhETgu7jwj0nM4x44sk8TjIiewbu7OVdi3Qn9ycO8tOcZdT0mPkUQmEMOeAO6q2VPsQy75iHjmUlMv19Z4NF1UflFc-F9K-hy3wSiz7K776v3F4pO2z8DUX_I',
  aboutBg: 'https://lh3.googleusercontent.com/aida/ALJJyrDu9yDvZ6e9EboJTYtgmIP_VlhItI7ecWzHY1eDarOEWNBjTB5hVAdIkykcWvF0dgmy-MKtYqNaYLi3qGuYZOS5X2EitgJotk_EQPKmceG5jZdq4Qe2AutL3cdE9B1r-t2jbp9A9gV-5WukVIKyPoHetcUgSDZLmrz8_xRnDUeoapx-ozqazq_OekC3SQgj-wNo_2NHKbS8DlW3PWv1_SpLZpNTSAABUZgVinBh4RF70NAFQEiwM1LZjX26',
  aboutPortrait: 'https://lh3.googleusercontent.com/aida/ALJJyrBA7Fga35IpJfv_wHgOM27SqhF5Yc6_Z7eUN9FUWm7Aj65lNcOs7pe-yr6jabrf7YE9fp25Ghg1bJ1eF9661fjCYXhfmzb1D7AVmur6e20_zksfVheJ_LVoXnjTwpIZszHeRrJERmtxK40JmpTgzF08B-6BXOqHLisPaJ2S3R88LO6nyuohp7xPn_nyaPUGEQjGxx4xbVD349modskKjTpwN0TXai-c_zgzDmQunLd5JX2tUQmNx4v6sLBW',
  leafBg: 'https://lh3.googleusercontent.com/aida/ALJJyrB-hCACM-UdMyTPVs4NWZqIa4XxF6Z8GtdqoLiXHV7reDb0O-EQ0cUQK-udbttLEKsnk57XSCZeISMpW1-nyRQIeDYhu3WCqh-jw57-YDMVNzrM-jqkqOtrR8NLVrnpSi9RIBGzIxs8Av4MLn6PzjnQHLEAXJF56_bVrf2BIA92YRb9Pudv-vvr8O3uQhsJG3FWpq64DpqMIAHogWLuWWLKV0ToRCf-9n_8weyRcepLWgYIwTFnwtEGLF_u',
  programmesBg: 'https://lh3.googleusercontent.com/aida/ALJJyrBTg2MQ3CR3uSshECQQ_X3RG42D2FQPB8hPAK_gJDu2AK8YNQfThh3CJ9p-EwsiP8eStylWwd7wF4oeEceLfZz7gjo-dhE9pDXxWJDXdPph5pr3-XH5D6Q2eIhJhLyMZW1DBi7XQW0tSFJa7n-IHskMOHJ6_JfpTDxGRPGq5fPoXqxN8f_0UgwVM_qzlB8263O5JZ_zpRbYh6jeowaqxR85TrlyfYXMWZZNksUKsDKMIKzMwuSdEZz6ZnI',
  coachingBg: 'https://lh3.googleusercontent.com/aida/ALJJyrCAddzLWoS_zuSuQ42-Qg9xl5y6QfwvtdI7GNoHcBuG95IWedUS1eBfK82IOf0AQbD7h9OC4o2e3ABXcvW2pVP4rRbFiS-8dxpAGGpTdwn6mGw1d-dSRApgTwzOkFUU85g9x6QqJaGh6-F1lh84wPLS0xu1Od7QFIO0MgKIejbwKLqibX229EfTcSF2poh1i1rEVD51icMbJ_meU5Fls7VPs5Wsjz72pdIbKBmu73BEcr39LJPSxAQMCSFl',
  coachingCounselling: 'https://lh3.googleusercontent.com/aida/ALJJyrBgCOAdNBPISBoq1vO-jsMM1dVuaZ8ibm2Go8oQY4fFMm9V2J7YW8SNOGl04KqokwBnVPHc9E1xlUWcbDEEQuE48Oz4Ms0e0SGk3LCGG42u_w1ApLPhSMTLMxYT2-tS8FXcS3jfR0KMENPpn6aOFKjgJcpgKC8j1x3CgdCjYUNTPiC_JRbXN8RsNyaANt9MBVWkwGRS0JFN97x3INRLf8CZ2ATsVFdvKxPkEbJW9bojXMsO3ZusCcmAKcSWrA',
  coachingCouple: 'https://lh3.googleusercontent.com/aida/ALJJyrCvPDBLcQC3XA_7l3JWucQ7dFf7k1usgiveaXvhm2pxQ4tlPrkjDoFDGgMIPQTLir4HsdBLhUL0F3PhoEt2k9yztIPOdHwEnzW4NpNHP4L4oepVMbXB9LZX2MLcAP6l9IM9kN-1160MC3bSRRWatH9G_Uf0m4wKE4LgOhuhDTn0ZHd7VfNALigUApKKVEzwnpxYO8co_lyYvgoUIE7tD0VLAx3snIpdyy809dF0LRHmUU6F3wZ_sWum4kLm',
  lifestyleEmotional: 'https://lh3.googleusercontent.com/aida/ALJJyrA4UR7iQIpqKi_88FHu2p3ahExmV2uckkaj8__SYjS5cm7qOaZ8ru-Las98q4pqyFcrNNFlVe8X4RbNL_jTngdLV4MWMYIP5WCZNACyXO4_yQCRPrPy8JMr0CmV1feXw14SPKBCieRYP9BBEJjPEjyzUMbsklAx5NLCQUHvPeBwckEl20wQ96-FHbgrXFGUh1lnXGKVOC3vcpQU20tBt6VTLzc4i3FV_oZkQAvbwoXt6M-3qjvDRUbCauhayXE',
} as const;

export const NAV_ITEMS: { id: string; label: LocalizedText }[] = [
  { id: 'home', label: { en: 'Home', ta: 'முகப்பு' } },
  { id: 'about', label: { en: 'About Us', ta: 'எங்களைப் பற்றி' } },
  { id: 'evaluation', label: { en: 'Wellness Evaluation', ta: 'உடல்நல மதிப்பீடு' } },
  { id: 'programmes', label: { en: 'Programmes', ta: 'திட்டங்கள்' } },
  { id: 'coaching', label: { en: 'Personal Coaching', ta: 'தனிநபர் பயிற்சி' } },
  { id: 'contact', label: { en: 'Contact', ta: 'தொடர்பு' } },
];

export const EVALUATION_METRICS: EvaluationMetric[] = [
  {
    id: 'body-water',
    number: '01',
    icon: 'water',
    title: { en: 'Body Water', ta: 'உடல் நீர்ச்சத்து' },
    description: {
      en: "Understand your body's water composition.",
      ta: 'உங்கள் உடலின் நீர்ச்சத்து அளவைப் புரிந்து கொள்ளுங்கள்.',
    },
    detail: {
      en: 'Hydration supports daily energy, digestion, and recovery. During your evaluation, we review your total body water reading and discuss simple everyday hydration habits.',
      ta: 'நீர்ச்சத்து தினசரி ஆற்றல், செரிமானம் மற்றும் உடல் புத்துணர்ச்சிக்கு உதவுகிறது. மதிப்பீட்டின் போது உங்கள் உடல் நீர்ச்சத்து அளவைப் பார்த்து, எளிய தினசரி பழக்கங்களை விவாதிக்கிறோம்.',
    },
  },
  {
    id: 'physique-rating',
    number: '02',
    icon: 'physique',
    title: { en: 'Physique Rating', ta: 'உடல் அமைப்பு மதிப்பீடு' },
    description: {
      en: 'Explore your overall body composition profile.',
      ta: 'உங்கள் ஒட்டுமொத்த உடல் அமைப்பு நிலையை அறிந்து கொள்ளுங்கள்.',
    },
    detail: {
      en: 'Physique rating looks at the balance between body fat and muscle mass together, giving you a clearer starting picture than weight on a scale alone.',
      ta: 'உடல் அமைப்பு மதிப்பீடு உடல் கொழுப்பு மற்றும் தசை நிறை ஆகிய இரண்டின் சமநிலையைக் காட்டுகிறது; இது வெறும் எடை இயந்திர எண்ணைவிட தெளிவான புரிதலைத் தருகிறது.',
    },
  },
  {
    id: 'body-fat',
    number: '03',
    icon: 'fat',
    title: { en: 'Body Fat', ta: 'உடல் கொழுப்பு' },
    description: {
      en: 'Understand your body fat measurement.',
      ta: 'உங்கள் உடல் கொழுப்பு அளவீட்டைப் புரிந்து கொள்ளுங்கள்.',
    },
    detail: {
      en: 'Knowing your body fat percentage helps distinguish between healthy energy stores and excess fat so lifestyle goals remain realistic and sustainable.',
      ta: 'உங்கள் உடல் கொழுப்பு சதவீதத்தை அறிந்துகொள்வது, யதார்த்தமான மற்றும் நிலையான ஆரோக்கிய இலக்குகளை அமைக்க உதவுகிறது.',
    },
  },
  {
    id: 'bone-mass',
    number: '04',
    icon: 'bone',
    title: { en: 'Bone Mass', ta: 'எலும்பு நிறை' },
    description: {
      en: 'Explore your bone mass measurement.',
      ta: 'உங்கள் எலும்பு நிறை அளவீட்டைப் புரிந்து கொள்ளுங்கள்.',
    },
    detail: {
      en: 'Bone mass estimates the mineral content in your skeletal system. Pairing this awareness with calcium-rich food habits and active movement supports long-term mobility.',
      ta: 'எலும்பு நிறை உங்கள் எலும்புகளின் தாது அளவை மதிப்பிடுகிறது. இதைச் சமச்சீர் உணவு மற்றும் இயக்கப் பழக்கங்களுடன் இணைப்பது நீண்டகால ஆரோக்கியத்திற்கு உதவும்.',
    },
  },
  {
    id: 'muscle-mass',
    number: '05',
    icon: 'muscle',
    title: { en: 'Muscle Mass', ta: 'தசை நிறை' },
    description: {
      en: 'Understand your muscle composition.',
      ta: 'உங்கள் தசை அமைப்பைப் புரிந்து கொள்ளுங்கள்.',
    },
    detail: {
      en: 'Muscle tissue supports posture, strength, and everyday metabolic activity. Tracking muscle alongside fat helps keep your wellness journey focused on feeling stronger.',
      ta: 'தசைகள் உடல் தோரணை, வலிமை மற்றும் வளர்சிதை மாற்றத்தை ஆதரிக்கின்றன. கொழுப்புடன் தசையையும் கவனிப்பது உங்களை வலிமையாக உணர உதவும்.',
    },
  },
  {
    id: 'visceral-fat',
    number: '06',
    icon: 'visceral',
    title: { en: 'Visceral Fat', ta: 'உள்ளுறுப்பு கொழுப்பு' },
    description: {
      en: 'Learn about fat stored around internal organs.',
      ta: 'உள் உறுப்புகளைச் சுற்றி சேரும் கொழுப்பைப் பற்றி அறியுங்கள்.',
    },
    detail: {
      en: 'Visceral fat sits deep inside the abdominal area. Becoming aware of this reading encourages mindful daily eating, movement, and sleep routines.',
      ta: 'உள்ளுறுப்பு கொழுப்பு வயிற்றுப் பகுதியில் ஆழமாகச் சேர்கிறது. இதைப் பற்றிய விழிப்புணர்வு சிறந்த உணவு, இயக்கம் மற்றும் தூக்கப் பழக்கங்களை ஊக்குவிக்கும்.',
    },
  },
  {
    id: 'metabolic-age',
    number: '07',
    icon: 'metabolicAge',
    title: { en: 'Metabolic Age', ta: 'வளர்சிதை மாற்ற வயது' },
    description: {
      en: 'Explore your estimated metabolic age.',
      ta: 'உங்கள் மதிப்பிடப்பட்ட வளர்சிதை மாற்ற வயதை அறியுங்கள்.',
    },
    detail: {
      en: 'Metabolic age compares your estimated basal metabolic rate with average profiles across age groups—serving as an encouraging benchmark for everyday habit building.',
      ta: 'வளர்சிதை மாற்ற வயது உங்கள் ஆற்றல் செலவைப் பல்வேறு வயதினருடன் ஒப்பிட்டுக் காட்டுகிறது; இது தினசரி பழக்கங்களை மேம்படுத்த ஒரு ஊக்கமான அளவீடாகும்.',
    },
  },
  {
    id: 'metabolic-rate',
    number: '08',
    icon: 'metabolicRate',
    title: { en: 'Metabolic Rate', ta: 'வளர்சிதை மாற்ற விகிதம்' },
    description: {
      en: 'Understand your estimated energy expenditure.',
      ta: 'உங்கள் மதிப்பிடப்பட்ட ஆற்றல் செலவைப் புரிந்து கொள்ளுங்கள்.',
    },
    detail: {
      en: 'Resting metabolic rate estimates how much energy your body uses daily at rest, helping inform balanced meal portions and practical nutrition awareness.',
      ta: 'ஓய்வில் இருக்கும்போது உங்கள் உடல் பயன்படுத்தும் ஆற்றல் அளவை இது மதிப்பிடுகிறது; இது சமச்சீர் உணவு அளவுகளைப் புரிந்துகொள்ள உதவுகிறது.',
    },
  },
  {
    id: 'height-weight',
    number: '09',
    icon: 'heightWeight',
    title: { en: 'Height & Weight', ta: 'உயரம் & எடை' },
    description: {
      en: 'Review your basic body measurements.',
      ta: 'உங்கள் அடிப்படை உடல் அளவீடுகளைப் பாருங்கள்.',
    },
    detail: {
      en: 'Your foundational height and weight readings provide context for every other composition metric and act as a simple baseline for tracking progress over time.',
      ta: 'உங்கள் அடிப்படை உயரம் மற்றும் எடை அளவீடுகள் மற்ற அனைத்து உடல் அமைப்பு அளவீடுகளுக்கும் அடிப்படையாக அமைகின்றன.',
    },
  },
];

export const PROGRAMMES: ProgrammeItem[] = [
  {
    id: 'daily-diet',
    topicValue: 'Daily Balanced Diet & Weight Management',
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrAnxLcAK-mSbBfCBoD2Obe5bbK_azUeHu2hhSTkfzLm4gqOUtH8qJCIuCGr3iqHMBUHizih8bHgf9ML6YwHIEwSisNsyr6UfgptjY2HUk_qt_aCdU9f17HG15N9Fm6kJ9orKKl20nUatpjpc1D6PHcEk_4M32m-4ecRg93zxwOCqhJd7K6DfYTC4sBtfRHHVpkCQjDaRP1GY1g2c8cnevDwImUxa0meLPK8LRky40V1DYgMubOV0zmypjs',
    alt: 'Balanced daily Indian wellness meal bowl',
    title: { en: 'Daily Balanced Diet', ta: 'தினசரி சமச்சீர் உணவு' },
    description: {
      en: 'Build better eating habits with balanced nutrition awareness.',
      ta: 'சமச்சீர் ஊட்டச்சத்து விழிப்புணர்வுடன் சிறந்த உணவுப் பழக்கங்களை உருவாக்குங்கள்.',
    },
  },
  {
    id: 'weight-management',
    topicValue: 'Daily Balanced Diet & Weight Management',
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrAaLU1CGOz226eAL6Zr6gfL22S0z8Z4fprWD9gaffeoRSuZrNBBlKIgHABZ39cFRwn8mU7YPKZNWlEaYcZ9u78EQSkdVP0I4MhUbkrGFNx2Dm1dPnP-WORUHajhCWJTjnwl8sdnsigQBkj4fdsJyinfvdRVegz02HcU1REKiLBMxK3Gs-aRnisJGa-Lvt3s96AZpEesIZXJvz3zf-mI_i2mnCIErT2oAZYkLjteLZVvgLtraDNpHvVrBD7AWBPX7Q8d',
    alt: 'Mindful nutrition and herbal tea for sustainable weight management',
    title: { en: 'Weight Management', ta: 'எடை மேலாண்மை' },
    description: {
      en: 'Work towards sustainable weight-related lifestyle goals.',
      ta: 'நிலையான எடை மேலாண்மை வாழ்க்கை முறை இலக்குகளை நோக்கிச் செயல்படுங்கள்.',
    },
  },
  {
    id: 'inch-fat-loss',
    topicValue: 'Inch / Fat Loss',
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrAEeFU87F1wuXrQUHiB-Z8AxoLsyw9nqCsj1coV7g1orMBAHI-Z3lGfHh7anwAM7k0puKAkpl5ZCj9Papvp8EcU7WzN8T7w9IcbYiJKSY8uFYuln2QGnAm2ysyonvb2y79k5TJN3gbjQT7IgpNGEIy-S9mf3LzexGq2VXu1oNaFBLfaDtFUewrQXlvJVBJX7eugBAaAcWHeBmgbxU0gbRRXyR1BNqWRBNOAyrNJhnuYmte-PgcVkGX4Gg',
    alt: 'Morning stretching and healthy body composition habits',
    title: { en: 'Inch / Fat Loss', ta: 'அங்குலம் / கொழுப்பு குறைப்பு' },
    description: {
      en: 'Understand body composition and healthy lifestyle habits.',
      ta: 'உடல் அமைப்பு மற்றும் ஆரோக்கிய வாழ்க்கை பழக்கங்களைப் புரிந்து கொள்ளுங்கள்.',
    },
  },
  {
    id: 'strong-immunity',
    topicValue: 'Wellness Living Programme',
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrCxuaFL_PAtRYpDV7VmuyYk3Edv9jMUHsbzzW2AmsYtekIM5eOxM0SR1WcndnoyK7QBNtv4D2mDWq4NtT-RrNwbFnit7y6CudPu2-lQy_QwdkSyXee6wodTi6h3ue-U_q6yO55xBOve1TUnpO1QojjhCm5CIZQTVSmrhaF4glBtmfL0KQwnZpsnWyv9jMIIFPry1_yQxYAbOSptjbNWsil50PEu49U5tJOf4agHvEiitap_-sjwnbZX',
    alt: 'Fresh botanicals, turmeric, ginger, and herbal infusion for immunity',
    title: { en: 'Strong Immunity', ta: 'வலுவான நோய் எதிர்ப்பு சக்தி' },
    description: {
      en: 'Learn everyday habits that support general wellbeing.',
      ta: 'பொது நலனை ஆதரிக்கும் தினசரி பழக்கங்களைக் கற்றுக்கொள்ளுங்கள்.',
    },
  },
  {
    id: 'sports-nutrition',
    topicValue: 'Sports Nutrition & Fitness',
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrAvQkMte6OYfw7_QD112Bv77WRu0HioUq_xyCniUZfM2b1fBS_C4l8NzAV8KdmqiEeTpCm3ekrba3IP_S3prZNhnezYu4wLXIgjUMp-_fwVxPyBLGkutMjI9RfEnsj4HVx7j62X2e7QXeckah0pPoOn2BASL2MCPc2V0gc4sX10O5eG6GYG6GT7nnOdBYx4iRKcPC_A6SsfqB5SLIhT0G2s5v3-wRRiq38dDiAepSGHLjqy_ztMUrjRBE6SoWmYtvk',
    alt: 'Active lifestyle nutrition and post-run hydration',
    title: { en: 'Sports Nutrition', ta: 'விளையாட்டு ஊட்டச்சத்து' },
    description: {
      en: 'Explore nutrition awareness for active lifestyles.',
      ta: 'சுறுசுறுப்பான வாழ்க்கை முறைக்கான ஊட்டச்சத்து விழிப்புணர்வை அறியுங்கள்.',
    },
  },
  {
    id: 'bone-joint',
    topicValue: 'Wellness Living Programme',
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrBwA4Itahpd3uWSY75_z-JSvrdMC-W65RuiZSRYjpKM87e1U3VZYYKaNUa4Ja18I7wROLiAE4e0ALA2wn6rEgaxEGhsGW41oHkkvilwX_d7KdkB6B9F1CUGWFAuhJLrQ84CwQLDpWJvgZTxj0G9pyZbXPsg31uOrIRJBAEPtaV2RDzmYmBNvRAdFrwtj_8S6qU2ayhOOmbUy5mgpNU8wJ5_GIJoDSfDk3E7_mUwivhOPKuaKMXTflSqKLc',
    alt: 'Outdoor mobility and gentle yoga for bone and joint health',
    title: { en: 'Bone & Joint Health', ta: 'எலும்பு & மூட்டு ஆரோக்கியம்' },
    description: {
      en: 'Discover nutrition and movement habits for everyday mobility.',
      ta: 'தினசரி இயக்கத்திற்கான ஊட்டச்சத்து மற்றும் உடற்பயிற்சி பழக்கங்களை அறியுங்கள்.',
    },
  },
  {
    id: 'digestive-health',
    topicValue: 'Wellness Living Programme',
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrD2AQqm312SMnuK1UM7PuL6rXQqkeOm1O_np3QO8Jc0jr86_GSwLn9DeLtOcULtjIBaZBtS3_r4p5d4EOwnx7Q1VQZQDW9aBR6x1cXJZje6d74XbAEuHpH21H5rFMms5ozurOTtksFSpPKWldE11SH6IjO_OGgrMBFR6o7-Jg8I97uC7yLyDJZimYPdhE6zG-5RzHu0Z7eFtw4ilINWu04tsbRpTGaGG9MR4-Jw93cDHbkPrFf6xbq_',
    alt: 'Fresh probiotic foods, mint, and fiber-rich greens for digestive wellness',
    title: { en: 'Digestive Health', ta: 'செரிமான ஆரோக்கியம்' },
    description: {
      en: 'Build awareness around balanced eating and digestive wellness.',
      ta: 'சமச்சீர் உணவு மற்றும் செரிமான ஆரோக்கியம் குறித்த விழிப்புணர்வை உருவாக்குங்கள்.',
    },
  },
  {
    id: 'heart-health',
    topicValue: 'Wellness Living Programme',
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrBBK5ljCyD-Tgjr54dK-sWUVpO3Vo5X3QLSMK7YlmvZ4KyEWK0wQ7CuMmt2PRIQMIJvzjCEhtfIPzqLQM5nBERPnhaKzQu4MD3VqyGwgwgdxZCNmo7MGgakxYDcznJkallu9vfRBRO54ESnoktkWoscV5ZXLrPiPErDBbUejiUfs0zjEzNMzkdRfg4s729QIUaIbHes29k0jfif6tjIuaV2-nbM8KiW6v-HKRjdJqWvZUku3TyqAMsv2G48Zw',
    alt: 'Heart-conscious whole foods including walnuts, berries, and leafy greens',
    title: { en: 'Heart Health', ta: 'இதய ஆரோக்கியம்' },
    description: {
      en: 'Explore heart-conscious lifestyle and nutrition habits.',
      ta: 'இதயத்திற்கு உகந்த வாழ்க்கை முறை மற்றும் ஊட்டச்சத்து பழக்கங்களை அறியுங்கள்.',
    },
  },
  {
    id: 'brain-health',
    topicValue: 'Wellness Living Programme',
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrDZN2_rGVN9UojPhsBTf2XmVa39FP4OCLZJBro9ELs5hE-1aAtbLz3ZZNw9dUgJwbKgOj62Yb6qndS9kdj5ZBCzOc3mPNikdrgDC2P9WbcFjTu31TfgXBU7J3iigh_2Ee-ZTvvVARwrhZ7OPIGAYdSt2yd1u6eCyAys8VNkbRW1TVBsYyFwlhTvIfWm-4JX-hcU5VbgI8A0nvTM258HEy9Z9aYVo1aXUiDJWVBQKC2rmc9OKLW-3CyqzdMB',
    alt: 'Calm morning ritual with green tea and almonds for brain health',
    title: { en: 'Brain Health', ta: 'மூளை ஆரோக்கியம்' },
    description: {
      en: 'Support everyday wellbeing through healthy lifestyle practices.',
      ta: 'ஆரோக்கியமான வாழ்க்கை முறை பழக்கங்கள் மூலம் தினசரி நலனை ஆதரியுங்கள்.',
    },
  },
  {
    id: 'kids-nutrition',
    topicValue: 'Wellness Living Programme',
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrDUQyVfBVEo8HiCDbh-jLcuXpJdPJWlzSOY4LQeDiCTOLjGcLgUJsNpIP5DhAjw63KHF16OgmajjXsD8b69sSpu96cWlcv3-rMCUsOZIjAQrqyWnsyNs-ys0RaQjc46kEW9JXZ6xKf7kA46y88WTlO-7fo3Q8FV-Y6vFMv2gfh86UNT-mnBiFv6tGf_XTxKMQsxFUOuPjd4vMaxfzcWl_uYc7S0voYA-V4GM1w6Kd6Dz0gV4h5LaConOTYsggnS',
    alt: 'Indian mother and child preparing colorful fresh fruits',
    title: { en: 'Kids Nutrition', ta: 'குழந்தைகள் ஊட்டச்சத்து' },
    description: {
      en: 'Encourage healthy food habits during childhood.',
      ta: 'குழந்தைப் பருவத்தில் ஆரோக்கியமான உணவுப் பழக்கங்களை ஊக்குவிக்குங்கள்.',
    },
  },
  {
    id: 'eye-health',
    topicValue: 'Wellness Living Programme',
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrAsZjPBHjkH2G4HCEhHZHsvMRBEx2qJXC1G00Cefr3rFfJdwxGgIlmTcCIz2QOC1b2T4mcfU7DQSGoLBJ1WbPXYK9tsCnCCOFC-vC0NX8CA1yOvcVEdCzJd7Z9BsTRGeRF81jBbjiFToidQw5j-yyasdRd3ILNXgrWnaH_QxRVuxtpkTaBfWMFS9SU29Gk4D8P7Ub_lljSsh0gB-KX8W4jdShJbjttbg99GnCaJh3opqR4Ubz4ic-4vmzo',
    alt: 'Fresh carrots, blueberries, and spinach for everyday eye care',
    title: { en: 'Eye Health', ta: 'கண் ஆரோக்கியம்' },
    description: {
      en: 'Learn about nutrition and everyday eye-care habits.',
      ta: 'ஊட்டச்சத்து மற்றும் தினசரி கண் பராமரிப்பு பழக்கங்களைப் பற்றி அறியுங்கள்.',
    },
  },
  {
    id: 'outer-nutrition',
    topicValue: 'Outer Nutrition & Skincare',
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrDnO4A5Ci_sMKaR2XjIuqgAyuyLPsDACk69Y_V1j3G8pVQGpahnczAXqGEgCChsWbILedPamHBWJ1OJYRNynvQdWRssz0oNMSkG1gA-gz24WJO3h5r48MZ3QJtIgKyeSoRDEhupEI5UEcNndPK2whfbP5ecZZKugDT9Hehzg6NBUV2Th3MqrgUfj2FTAnP2cwqkR6-zXRvIe9wrFcx7y84txycBWRDC36727g35kq-G0Pka2aWhvo2qeg6c0JPg',
    alt: 'Minimalist botanical skincare routine essentials',
    title: { en: 'Outer Nutrition', ta: 'வெளிப்புற ஊட்டச்சத்து (சரும பராமரிப்பு)' },
    description: {
      en: 'Discover simple skincare and personal care routines.',
      ta: 'எளிய சருமம் மற்றும் தனிநபர் பராமரிப்பு முறைகளைக் கண்டறியுங்கள்.',
    },
  },
];

export const LIVING_AREAS: LivingAreaItem[] = [
  { id: 'immunity', icon: 'shield', iconVariant: 'deep', title: { en: 'Strong Immunity', ta: 'வலுவான நோய் எதிர்ப்பு சக்தி' } },
  { id: 'daily-diet', icon: 'nutrition', iconVariant: 'leaf', title: { en: 'Daily Balanced Diet', ta: 'தினசரி சமச்சீர் உணவு' } },
  { id: 'kids', icon: 'kids', iconVariant: 'deep', title: { en: 'Kids Nutrition', ta: 'குழந்தைகள் ஊட்டச்சத்து' } },
  { id: 'energy', icon: 'energy', iconVariant: 'leaf', title: { en: 'Energy & Fitness', ta: 'ஆற்றல் & உடற்பயிற்சி' } },
  { id: 'digestive', icon: 'digestive', iconVariant: 'deep', title: { en: 'Digestive Health', ta: 'செரிமான ஆரோக்கியம்' } },
  { id: 'heart', icon: 'heart', iconVariant: 'leaf', title: { en: 'Heart Health', ta: 'இதய ஆரோக்கியம்' } },
  { id: 'eye', icon: 'eye', iconVariant: 'deep', title: { en: 'Eye Health', ta: 'கண் ஆரோக்கியம்' } },
  { id: 'brain', icon: 'brain', iconVariant: 'leaf', title: { en: 'Brain Health', ta: 'மூளை ஆரோக்கியம்' } },
  { id: 'skin', icon: 'skin', iconVariant: 'deep', title: { en: 'Skin Health', ta: 'சரும ஆரோக்கியம்' } },
  { id: 'joint', icon: 'joint', iconVariant: 'leaf', title: { en: 'Bone & Joint Health', ta: 'எலும்பு & மூட்டு ஆரோக்கியம்' } },
  { id: 'weight', icon: 'weight', iconVariant: 'deep', title: { en: 'Weight Loss & Gain', ta: 'எடை குறைப்பு & அதிகரிப்பு' } },
  { id: 'sports', icon: 'sports', iconVariant: 'leaf', title: { en: 'Sports Nutrition', ta: 'விளையாட்டு ஊட்டச்சத்து' } },
  { id: 'aging', icon: 'aging', iconVariant: 'deep', title: { en: 'Healthy Aging', ta: 'ஆரோக்கியமான முதுமை' } },
];

export const COACHING_PILLARS: CoachingPillar[] = [
  {
    number: '01',
    kickerTone: 'gold',
    kicker: {
      en: '01 — PERSONAL WELLNESS COUNSELLING',
      ta: '01 — தனிநபர் ஆரோக்கிய ஆலோசனை',
    },
    title: {
      en: 'Friendly Conversations & Clarity',
      ta: 'நட்பான உரையாடல் & தெளிவு',
    },
    description: {
      en: 'Understand your wellness goals through friendly conversations and individual guidance.',
      ta: 'நட்பான உரையாடல்கள் மற்றும் தனிப்பட்ட வழிகாட்டுதல் மூலம் உங்கள் ஆரோக்கிய இலக்குகளைப் புரிந்து கொள்ளுங்கள்.',
    },
  },
  {
    number: '02',
    kickerTone: 'emerald',
    kicker: {
      en: '02 — FOOD & LIFESTYLE GUIDANCE',
      ta: '02 — உணவு & வாழ்க்கை முறை வழிகாட்டுதல்',
    },
    title: {
      en: 'Thoughtful Everyday Habits',
      ta: 'சிந்தனைமிக்க தினசரி பழக்கங்கள்',
    },
    description: {
      en: 'Make everyday food choices and lifestyle habits more thoughtful and balanced.',
      ta: 'தினசரி உணவுத் தேர்வுகள் மற்றும் வாழ்க்கை முறை பழக்கங்களைச் சமச்சீராக மாற்றுங்கள்.',
    },
  },
  {
    number: '03',
    kickerTone: 'emerald',
    kicker: {
      en: '03 — PERSONAL FITNESS TRAINING',
      ta: '03 — தனிநபர் உடற்பயிற்சிப் பயிற்சி',
    },
    title: {
      en: 'Practical Movement Routines',
      ta: 'நடைமுறை உடற்பயிற்சி முறைகள்',
    },
    description: {
      en: 'Explore practical movement and fitness routines suited to your activity level.',
      ta: 'உங்கள் செயல்பாட்டு நிலைக்கு ஏற்ற நடைமுறை உடற்பயிற்சிகளை ஆராயுங்கள்.',
    },
  },
  {
    number: '04',
    kickerTone: 'gold',
    kicker: {
      en: '04 — HEALTH AWARENESS PROGRAMMES',
      ta: '04 — ஆரோக்கிய விழிப்புணர்வுத் திட்டங்கள்',
    },
    title: {
      en: 'Everyday Wellness Education',
      ta: 'தினசரி ஆரோக்கியக் கல்வி',
    },
    description: {
      en: 'Learn more about everyday wellness, nutrition and healthy lifestyle practices.',
      ta: 'தினசரி ஆரோக்கியம், ஊட்டச்சத்து மற்றும் ஆரோக்கியமான வாழ்க்கை முறைகளைப் பற்றி மேலும் அறியுங்கள்.',
    },
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    icon: 'guidance',
    iconBg: 'emerald',
    title: { en: 'PERSONALIZED WELLNESS GUIDANCE', ta: 'தனிப்பயனாக்கப்பட்ட ஆரோக்கிய வழிகாட்டுதல்' },
    description: {
      en: 'Guidance that starts by understanding your individual needs.',
      ta: 'உங்கள் தனிப்பட்ட தேவைகளைப் புரிந்துகொண்டு தொடங்கும் வழிகாட்டுதல்.',
    },
  },
  {
    icon: 'evaluation',
    iconBg: 'obsidian',
    title: { en: 'BODY WELLNESS EVALUATION', ta: 'உடல் ஆரோக்கிய மதிப்பீடு' },
    description: {
      en: 'Become more aware of your body composition and measurements.',
      ta: 'உங்கள் உடல் அமைப்பு மற்றும் அளவீடுகள் குறித்து அதிக விழிப்புணர்வு பெறுங்கள்.',
    },
  },
  {
    icon: 'nutrition',
    iconBg: 'emerald',
    title: { en: 'NUTRITION & LIFESTYLE AWARENESS', ta: 'ஊட்டச்சத்து & வாழ்க்கை முறை விழிப்புணர்வு' },
    description: {
      en: 'Discover practical ways to make healthier everyday choices.',
      ta: 'தினமும் ஆரோக்கியமான தேர்வுகளைச் செய்வதற்கான நடைமுறை வழிகளைக் கண்டறியுங்கள்.',
    },
  },
  {
    icon: 'fitness',
    iconBg: 'obsidian',
    title: { en: 'FITNESS & HEALTHY LIVING SUPPORT', ta: 'உடற்பயிற்சி & ஆரோக்கிய வாழ்க்கை ஆதரவு' },
    description: {
      en: 'Build positive habits through movement, fitness awareness and guidance.',
      ta: 'இயக்கம், உடற்பயிற்சி விழிப்புணர்வு மற்றும் வழிகாட்டுதல் மூலம் நல்ல பழக்கங்களை உருவாக்குங்கள்.',
    },
  },
];

export const TOPIC_OPTIONS: { value: string; label: LocalizedText }[] = [
  { value: 'Free Wellness Evaluation', label: { en: 'Free Wellness Evaluation', ta: 'இலவச உடல்நல மதிப்பீடு' } },
  {
    value: 'Daily Balanced Diet & Weight Management',
    label: { en: 'Daily Balanced Diet & Weight Management', ta: 'தினசரி சமச்சீர் உணவு & எடை மேலாண்மை' },
  },
  { value: 'Inch / Fat Loss', label: { en: 'Inch / Fat Loss', ta: 'அங்குலம் / கொழுப்பு குறைப்பு' } },
  { value: 'Personal Wellness Coaching', label: { en: 'Personal Wellness Coaching', ta: 'தனிநபர் ஆரோக்கியப் பயிற்சி' } },
  { value: 'Sports Nutrition & Fitness', label: { en: 'Sports Nutrition & Fitness', ta: 'விளையாட்டு ஊட்டச்சத்து & உடற்பயிற்சி' } },
  { value: 'Wellness Living Programme', label: { en: 'Wellness Living Programme', ta: 'ஆரோக்கிய வாழ்க்கைத் திட்டம்' } },
  { value: 'Outer Nutrition & Skincare', label: { en: 'Outer Nutrition & Skincare', ta: 'வெளிப்புற ஊட்டச்சத்து & சரும பராமரிப்பு' } },
];

export const CONTACT_INFO = {
  phones: ['8148282822', '9952203441'],
  whatsappNumber: '918148282822',
  instagramHandle: '@vk07wellnesscoach',
  instagramUrl: 'https://www.instagram.com/vk07wellnesscoach/',
} as const;
