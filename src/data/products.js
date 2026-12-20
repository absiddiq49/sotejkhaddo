export const toBnNumber = (num) => {
  const digits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(num).replace(/\d/g, (d) => digits[Number(d)]);
};

export const HERO_STAGES = [
  {
    id: 'dawn',
    time: 'ভোর ৪টা',
    title: 'রস নামানো',
    desc: 'শীতের কুয়াশায়, রাতভর জমা টাটকা রস নামানো হয় সূর্য ওঠার আগেই।',
    isPhoto: true,
    image: '/images/hero-dawn.jpg',
    linkLabel: null,
    price: null,
    category: 'jaggery',
  },
  {
    id: 'jhola',
    time: 'সকাল ৮টা',
    title: 'ঝোলা গুড়',
    desc: 'মাটির চুলায় ধীরে ধীরে জ্বাল দেওয়া প্রথম কড়াইয়ের সুগন্ধি তরল খেজুরের গুড়।',
    isPhoto: false,
    image: '/images/jaggery-liquid.jpg',
    price: 400,
    linkLabel: 'ঝোলা গুড় দেখুন →',
    productId: 'jhola-gur',
  },
  {
    id: 'beej',
    time: 'সকাল ১০টা',
    title: 'বীজ গুড়',
    desc: 'দানা দানা, চকলেটের মতো ঘন। এক চামচ মুখে দিলেই গলে যায়।',
    isPhoto: false,
    image: '/images/jaggery-seed.jpg',
    price: 500,
    linkLabel: 'চকলেট বীজ গুড় দেখুন →',
    productId: 'chocolate-beej-gur',
  },
  {
    id: 'patali',
    time: 'দুপুর ১২টা',
    title: 'পাটালি',
    desc: 'জমে শক্ত, ভাঙলে মুচমুচে। পিঠা-পায়েসের আসল ঐতিহ্যবাহী স্বাদ।',
    isPhoto: false,
    image: '/images/jaggery-patali.jpg',
    price: 400,
    linkLabel: 'লম্বা পাটালি গুড় দেখুন →',
    productId: 'lomba-patali-gur',
  },
];

export const CATEGORIES = [
  {
    id: 'mango',
    num: '০১',
    title: 'ফ্রেশ আম',
    en: 'FRESH MANGO · শীঘ্রই',
    bg: 'var(--pastel-mango)',
    image: '/images/fresh-mango.jpg',
    filterKey: 'all',
  },
  {
    id: 'homemade',
    num: '০২',
    title: 'হোমমেড',
    en: 'HOMEMADE · ২টি পণ্য',
    bg: 'var(--pastel-homemade)',
    image: '/images/pumpkin-bori.jpg',
    filterKey: 'homemade',
  },
  {
    id: 'jaggery',
    num: '০৩',
    title: 'গুড়',
    en: 'JAGGERY · ৮টি পণ্য',
    bg: 'var(--pastel-jaggery)',
    image: '/images/jaggery-patali.jpg',
    filterKey: 'jaggery',
  },
];

export const PROMISES = [
  '১–৩ দিনে ডেলিভারি, সারা দেশে',
  '৳০ ডেলিভারি চার্জ, ৳২,৬০০+ অর্ডারে',
  '১০০% খাঁটি খেজুরের রস',
  '০ গ্রাম চিনি বা রং',
];

export const PRODUCTS = [
  {
    id: 'jhola-combo',
    title: 'ঝোলা গুড় কম্বো',
    subtitle: 'LIQUID DATE JAGGERY COMBO',
    price: 1090,
    originalPrice: null,
    weight: '৩ কেজি',
    category: 'jaggery',
    image: '/images/jaggery-combo.jpg',
    description:
      'পরিবারের সবার জন্য ৩ কেজির সাশ্রয়ী ঝোলা গুড় ও পাটালি কম্বো। রাজশাহীর বাগান থেকে সংগৃহীত শতভাগ খাঁটি রস থেকে তৈরি, কোনো চিনি বা প্রিজারভেটিভ নেই।',
  },
  {
    id: 'jaggery-25-combo',
    title: 'গুড়ের ২.৫ কেজি কম্বো',
    subtitle: '2.5 KG JAGGERY COMBO',
    price: 990,
    originalPrice: null,
    weight: '২.৫ কেজি',
    category: 'jaggery',
    image: '/images/jaggery-combo.jpg',
    description:
      '৫ রকমের ৫০০ গ্রাম করে গুড়ের দারুণ কম্বো প্যাকেজ—ফয়েল পাটালি, গোল পাটালি, ঝোলা গুড়, বীজ গুড় এবং দানাদার গুড় একসাথে।',
  },
  {
    id: 'foil-patali',
    title: 'ফয়েল পাটালি',
    subtitle: 'FOIL-WRAPPED PATALI JAGGERY',
    price: 410,
    originalPrice: 650,
    weight: '১ কেজি',
    category: 'jaggery',
    image: '/images/jaggery-foil-patali.jpg',
    description:
      'স্বাস্থ্যসম্মত ফয়েল ট্রেতে সংরক্ষিত নরম-মুচমুচে খেজুরের পাটালি গুড়। দীর্ঘদিন সতেজ ও সুগন্ধি থাকে।',
  },
  {
    id: 'gol-patali',
    title: 'গোল পাটালি',
    subtitle: 'ROUND PATALI JAGGERY',
    price: 400,
    originalPrice: 650,
    weight: '১ কেজি',
    category: 'jaggery',
    image: '/images/jaggery-round-patali.jpg',
    description:
      'ঐতিহ্যবাহী মাটির ছাঁচে তৈরি খাঁটি গোল পাটালি। দুধ চিতই, পায়েস কিংবা শুধু খাওয়ার জন্য অতুলনীয়।',
  },
  {
    id: 'chocolate-beej-gur',
    title: 'চকলেট বীজ গুড়',
    subtitle: 'CHOCOLATE SEED JAGGERY',
    price: 500,
    originalPrice: 750,
    weight: '১ কেজি',
    category: 'jaggery',
    image: '/images/jaggery-seed.jpg',
    description:
      'দানা দানা ও চকলেটের মতো ঘন রঙের বিশেষ বীজ গুড়। সকালের নাশতায় রুটি বা মুড়ির সাথে দারুণ জমে।',
  },
  {
    id: 'danadar-gur',
    title: 'দানাদার গুড়',
    subtitle: 'GRANULATED JAGGERY',
    price: 410,
    originalPrice: null,
    weight: '১ কেজি',
    category: 'jaggery',
    image: '/images/jaggery-seed.jpg',
    description:
      'হাতে ঝরানো সোনালী দানাদার গুড়। চা, কফি, দই কিংবা যেকোনো মিষ্টি পদে চিনির প্রাকৃতিক বিকল্প।',
  },
  {
    id: 'jhola-gur',
    title: 'ঝোলা গুড়',
    subtitle: 'LIQUID DATE JAGGERY',
    price: 400,
    originalPrice: null,
    weight: '১ কেজি',
    category: 'jaggery',
    image: '/images/jaggery-liquid.jpg',
    description:
      'ফুড-গ্রেড কাঁচের বয়ামে প্যাক করা সতেজ তরল ঝোলা গুড়। পিঠা ভেজানো কিংবা ভাপা পিঠার জন্য সেরা।',
  },
  {
    id: 'lomba-patali-gur',
    title: 'লম্বা পাটালি গুড়',
    subtitle: 'LONG PATALI JAGGERY',
    price: 400,
    originalPrice: null,
    weight: '১ কেজি',
    category: 'jaggery',
    image: '/images/jaggery-patali.jpg',
    description:
      'গাঢ় লালচে-বাদামী রঙের খাঁটি লম্বা পাটালি গুড়। ভাঙলেই মিষ্টি ঘ্রাণ ছড়িয়ে পড়ে।',
  },
  {
    id: 'kumro-bori',
    title: 'হোমমেড কুমড়ো বড়ি',
    subtitle: 'HOMEMADE PUMPKIN BORI',
    price: 700,
    originalPrice: null,
    weight: '১ কেজি',
    category: 'homemade',
    image: '/images/pumpkin-bori.jpg',
    description:
      'ঘরে তৈরি চালকুমড়া ও মাসকলাই ডালের রোদে শুকানো কুমড়ো বড়ি। লাউ, শাক কিংবা মাছের ঝোলে বাঙালির রান্নাঘরের পুরোনো এক স্বাদ।',
  },
  {
    id: 'amsotto-achar',
    title: 'আমসত্ত্ব আচার',
    subtitle: 'MANGO LEATHER PICKLE',
    price: 700,
    originalPrice: 800,
    weight: '১ কেজি',
    category: 'homemade',
    image: '/images/mango-pickle.jpg',
    description:
      'খাঁটি আমসত্ত্ব দিয়ে তৈরি সুস্বাদু আচার, যেখানে মিষ্টি, টক ও ঝালের রয়েছে দারুণ সমন্বয়। বাছাই করা মসলা ও ঐতিহ্যবাহী স্বাদে তৈরি।',
  },
];

export const POPULAR_SEARCHES = [
  'ঝোলা গুড়',
  'ফয়েল পাটালি',
  'চকলেট বীজ গুড়',
  'কুমড়ো বড়ি',
  'আমসত্ত্ব আচার',
];

export const INFO_MODAL_CONTENT = {
  privacy: {
    title: 'গোপনীয়তা নীতি',
    body: 'সতেজ খাদ্য আপনার ব্যক্তিগত তথ্যের সর্বোচ্চ গোপনীয়তা রক্ষা করে। অর্ডার প্রক্রিয়াকরণ এবং ডেলিভারির প্রয়োজনে কেবল আপনার নাম, ঠিকানা ও ফোন নম্বর ব্যবহৃত হয়।',
  },
  refund: {
    title: 'রিফান্ড ও রিটার্ন নীতি',
    body: 'পণ্য ডেলিভারির সময় কোনো ত্রুটি বা ক্ষতি থাকলে সাথে সাথে আমাদের হটলাইনে জানান। ২৪ ঘণ্টার মধ্যে বিনামূল্যে পরিবর্তন বা সম্পূর্ণ রিফান্ড প্রদান করা হয়।',
  },
  shipping: {
    title: 'শিপিং ও ডেলিভারি নীতি',
    body: 'ঢাকার ভেতরে ১–২ কর্মদিবসে এবং সারা দেশে ২–৩ কর্মদিবসে হোম ডেলিভারি করা হয়। ৳২,৬০০ বা তার বেশি অর্ডারে ডেলিভারি চার্জ সম্পূর্ণ ফ্রি।',
  },
  faq: {
    title: 'সাধারণ প্রশ্নোত্তর (FAQ)',
    body: 'আমাদের সকল গুড় রাজশাহীর নিজস্ব বাগান থেকে সরাসরি সংগৃহীত রসে তৈরি। কোনো চিনি, হাইড্রোজ বা কৃত্রিম রং ব্যবহার করা হয় না। ক্যাশ অন ডেলিভারিতে সারা দেশে অর্ডার করতে পারেন।',
  },
  track: {
    title: 'অর্ডার ট্র্যাকিং',
    body: 'আপনার অর্ডার নম্বর বা ফোন নম্বর দিয়ে হোয়াটসঅ্যাপে যোগাযোগ করলে তাৎক্ষণিক ডেলিভারি আপডেট জানিয়ে দেওয়া হবে।',
  },
};
