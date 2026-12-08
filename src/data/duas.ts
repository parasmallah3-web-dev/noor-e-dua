import type { DhikrItem, DuaCategory, DuaItem } from '../types';

export const HERO_IMAGE =
  '/src/assets/images/hero_courtyard_arch_1796728838831.jpg';

export const CATEGORIES: DuaCategory[] = [
  {
    id: 'quranic-rabbana',
    index: '01',
    name: 'Quranic Duas',
    urduName: 'قرآنی دعائیں',
    romanSubtitle: 'Rabbana o Ambiya ki Duain',
    description:
      'Timeless supplications revealed in the Noble Quran, prayed by the Prophets for mercy, steadfastness, and goodness in both worlds.',
    image: '/src/assets/images/cat_quranic_manuscript_1796728841310.jpg',
    imageAlt:
      'Ivory leather-bound Islamic book resting on a carved white marble stand with a deep emerald silk ribbon',
    featured: true,
  },
  {
    id: 'morning-evening',
    index: '02',
    name: 'Morning & Evening',
    urduName: 'صبح و شام کے اذکار',
    romanSubtitle: 'Subah o Sham ke Azkar',
    description:
      'Authentic Prophetic remembrances for dawn and dusk that anchor the heart in gratitude, peace, and reliance upon Allah.',
    image: '/src/assets/images/cat_morning_evening_1796728841995.jpg',
    imageAlt:
      'Sunlit carved white stone mashrabiya lattice window with morning light and an emerald ceramic vase',
    featured: true,
  },
  {
    id: 'prayer-masjid',
    index: '03',
    name: 'Prayer & Masjid',
    urduName: 'نماز اور مسجد',
    romanSubtitle: 'Namaz, Wudu o Masjid',
    description:
      'Supplications for entering and leaving the mosque, after wudu, following the Adhan, and completing obligatory prayers.',
    image: '/src/assets/images/cat_masjid_serenity_1796728841951.jpg',
    imageAlt:
      'Tranquil deep emerald reflection pool framed by symmetrical white marble mosque courtyard arches',
    featured: true,
  },
  {
    id: 'forgiveness',
    index: '04',
    name: 'Forgiveness & Tawbah',
    urduName: 'توبہ اور استغفار',
    romanSubtitle: 'Istighfar o Maghfirat',
    description:
      'Heartfelt invocations seeking Allah’s pardon, mercy, and spiritual renewal including Sayyid al-Istighfar.',
  },
  {
    id: 'protection',
    index: '05',
    name: 'Protection & Peace',
    urduName: 'حفاظت اور سکون',
    romanSubtitle: 'Hifazat, Sukoon o Aafiyat',
    description:
      'Shielding words from the Sunnah against anxiety, grief, hardship, and every visible or unseen harm.',
  },
  {
    id: 'daily-routine',
    index: '06',
    name: 'Daily Routine',
    urduName: 'روزمرہ کی دعائیں',
    romanSubtitle: 'Rozmarra Masnoon Duain',
    description:
      'Everyday Sunnah prayers for waking up, sleeping, meals, leaving home, and embarking upon a journey.',
  },
  {
    id: 'health-shifa',
    index: '07',
    name: 'Health & Shifa',
    urduName: 'صحت اور شفاء',
    romanSubtitle: 'Bimari se Shifa o Aafiyat',
    description:
      'Comforting supplications for physical well-being, visiting the sick, and asking Allah for complete healing.',
  },
  {
    id: 'guidance-rizq',
    index: '08',
    name: 'Guidance & Provision',
    urduName: 'ہدایت، علم اور رزق',
    romanSubtitle: 'Hidayat, Ilm o Halal Rizq',
    description:
      'Prayers for beneficial knowledge, lawful sustenance, righteous family, and clarity in life’s decisions.',
  },
];

export const DUAS: DuaItem[] = [
  // 1. QURANIC DUAS (Rabbana & Prophets)
  {
    id: 'rabbana-atina',
    slug: 'rabbana-atina-fid-dunya',
    number: '01',
    title: 'Goodness in Both Worlds',
    urduTitle: 'دنیا و آخرت کی بھلائی کی دعا',
    category: 'quranic-rabbana',
    kind: 'quranic',
    arabic:
      'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    romanUrdu:
      'Rabbana aatina fid-dunya hasanatanw wa fil-aakhirati hasanatanw wa qinaa azaaban-naar.',
    urdu:
      'اے ہمارے رب! ہمیں دنیا میں بھلائی عطا فرما اور آخرت میں بھی بھلائی عطا فرما، اور ہمیں آگ کے عذاب سے بچا لے۔',
    english:
      'Our Lord, grant us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.',
    reference: 'Surah Al-Baqarah 2:201',
    repeatCount: 1,
    repeatLabel: 'Recite frequently',
    occasion: 'Anytime & during Tawaf',
    virtue:
      'Narrated by Anas ibn Malik (RA) that this was the most frequent supplication of the Prophet Muhammad (peace be upon him) (Sahih al-Bukhari 6389).',
    keywords: ['rabbana', 'dunya', 'akhirah', 'goodness', 'hasanah', 'comprehensive'],
  },
  {
    id: 'rabbana-la-tuzigh',
    slug: 'rabbana-la-tuzigh-qulubana',
    number: '02',
    title: 'Steadfastness of the Heart',
    urduTitle: 'دل کی استقامت اور ہدایت کی دعا',
    category: 'quranic-rabbana',
    kind: 'quranic',
    arabic:
      'رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً ۚ إِنَّكَ أَنْتَ الْوَهَّابُ',
    romanUrdu:
      'Rabbana laa tuzigh quloobanaa ba‘da iz hadaytanaa wa hab lanaa mil-ladunka rahmah, innaka antal-Wahhaab.',
    urdu:
      'اے ہمارے رب! ہمارے دلوں کو ٹیڑھا نہ کر بعد اس کے کہ تو نے ہمیں ہدایت عطا فرمائی، اور ہمیں اپنے پاس سے رحمت عطا فرما، بے شک تو ہی بڑا عطا فرمانے والا ہے۔',
    english:
      'Our Lord, let not our hearts deviate after You have guided us, and grant us from Yourself mercy. Indeed, You are the Bestower.',
    reference: 'Surah Aal-e-Imran 3:8',
    repeatCount: 1,
    repeatLabel: 'Recite 1 time',
    occasion: 'After Salah & quiet reflection',
    virtue:
      'A prayer of those deeply grounded in knowledge, asking Allah to safeguard their faith and bless them with lasting mercy.',
    keywords: ['heart', 'guidance', 'hidayat', 'rahmah', 'mercy', 'steadfast', 'rabbana'],
  },
  {
    id: 'dua-parents',
    slug: 'rabbir-hamhuma-parents',
    number: '03',
    title: 'Mercy for Parents',
    urduTitle: 'والدین کے لیے رحمت کی دعا',
    category: 'quranic-rabbana',
    kind: 'quranic',
    arabic: 'رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
    romanUrdu: 'Rabbir-hamhumaa kamaa rabbayaanee sagheeraa.',
    urdu:
      'اے میرے رب! ان دونوں (والدین) پر رحم فرما جیسا کہ انہوں نے بچپن میں میری پرورش کی۔',
    english:
      'My Lord, have mercy upon them both as they brought me up when I was small.',
    reference: 'Surah Al-Isra 17:24',
    repeatCount: 1,
    repeatLabel: 'Recite daily',
    occasion: 'In every prayer for parents',
    virtue:
      'Allah commands humility and kindness toward parents and teaches this tender supplication for both living and deceased parents.',
    keywords: ['parents', 'waldain', 'mother', 'father', 'mercy', 'rahm'],
  },
  {
    id: 'dua-yunus',
    slug: 'dua-of-prophet-yunus',
    number: '04',
    title: 'Supplication of Prophet Yunus (AS)',
    urduTitle: 'آیتِ کریمہ — مصیبت سے نجات کی دعا',
    category: 'quranic-rabbana',
    kind: 'quranic',
    arabic:
      'لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ',
    romanUrdu:
      'Laa ilaaha illaa anta subhaanaka innee kuntu minaz-zaalimeen.',
    urdu:
      'تیرے سوا کوئی معبود نہیں، تو پاک ہے، بے شک میں ہی قصورواروں میں سے ہوں۔',
    english:
      'There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.',
    reference: 'Surah Al-Anbiya 21:87',
    repeatCount: 3,
    repeatLabel: 'Recite with sincerity',
    occasion: 'In distress, hardship, or repentance',
    virtue:
      'The Prophet (peace be upon him) said: No Muslim supplicates with these words for anything except that Allah answers their prayer (Jami` at-Tirmidhi 3505).',
    keywords: ['ayat karima', 'yunus', 'distress', 'relief', 'mushkil', 'calamity'],
  },
  {
    id: 'rabbana-hab-lana',
    slug: 'rabbana-hab-lana-family',
    number: '05',
    title: 'Righteous Spouse & Children',
    urduTitle: 'نیک بیوی اور اولاد کی دعا',
    category: 'quranic-rabbana',
    kind: 'quranic',
    arabic:
      'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا',
    romanUrdu:
      'Rabbana hab lanaa min azwaajinaa wa zurriyyaatinaa qurrata a‘yuninw waj‘alnaa lil-muttaqeena imaamaa.',
    urdu:
      'اے ہمارے رب! ہمیں ہماری بیویوں اور ہماری اولاد کی طرف سے آنکھوں کی ٹھنڈک عطا فرما، اور ہمیں پرہیزگاروں کا پیشوا بنا دے۔',
    english:
      'Our Lord, grant us from among our wives and offspring comfort to our eyes, and make us an example for the righteous.',
    reference: 'Surah Al-Furqan 25:74',
    repeatCount: 1,
    repeatLabel: 'Recite daily',
    occasion: 'For family harmony & children',
    virtue:
      'The distinctive supplication of the honoured servants of the Most Merciful (‘Ibad ar-Rahman) for peace and faith within the home.',
    keywords: ['family', 'spouse', 'children', 'aulad', 'marriage', 'home', 'rabbana'],
  },
  {
    id: 'rabbi-ishrah-li',
    slug: 'rabbi-ishrah-li-sadri',
    number: '06',
    title: 'Ease, Confidence & Clarity of Speech',
    urduTitle: 'شرحِ صدر اور کام کی آسانی کی دعا',
    category: 'quranic-rabbana',
    kind: 'quranic',
    arabic:
      'رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي ۝ وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي ۝ يَفْقَهُوا قَوْلِي',
    romanUrdu:
      'Rabbish-rah lee sadree, wa yassir lee amree, wahlul ‘uqdatam-mil-lisaanee, yafqahoo qawlee.',
    urdu:
      'اے میرے رب! میرا سینہ میرے لیے کھول دے، اور میرا کام میرے لیے آسان فرما دے، اور میری زبان کی گرہ کھول دے تاکہ لوگ میری بات سمجھ سکیں۔',
    english:
      'My Lord, expand for me my chest, ease for me my task, and untie the knot from my tongue so that they may understand my speech.',
    reference: 'Surah Ta-Ha 20:25–28',
    repeatCount: 1,
    repeatLabel: 'Recite 1 time',
    occasion: 'Before exams, interviews, or speaking',
    virtue:
      'The timeless prayer of Prophet Musa (AS) when entrusted with a great responsibility, seeking calmness of heart and eloquence.',
    keywords: ['musa', 'exam', 'interview', 'speech', 'ease', 'confidence', 'chest'],
  },
  {
    id: 'rabbi-zidni-ilma',
    slug: 'rabbi-zidni-ilma',
    number: '07',
    title: 'Increase in Beneficial Knowledge',
    urduTitle: 'علم میں اضافے کی دعا',
    category: 'guidance-rizq',
    kind: 'quranic',
    arabic: 'رَبِّ زِدْنِي عِلْمًا',
    romanUrdu: 'Rabbi zidnee ‘ilmaa.',
    urdu: 'اے میرے رب! میرے علم میں اضافہ فرما۔',
    english: 'My Lord, increase me in knowledge.',
    reference: 'Surah Ta-Ha 20:114',
    repeatCount: 3,
    repeatLabel: 'Recite before studying',
    occasion: 'When studying, reading, or learning',
    virtue:
      'The only thing Allah directly instructed His Messenger (peace be upon him) to ask for an increase in is sacred and beneficial knowledge.',
    keywords: ['knowledge', 'ilm', 'study', 'student', 'exam', 'wisdom'],
  },
  {
    id: 'rabbana-zalamna',
    slug: 'rabbana-zalamna-anfusana',
    number: '08',
    title: 'Repentance of Adam & Hawwa (AS)',
    urduTitle: 'حضرت آدم علیہ السلام کی توبہ کی دعا',
    category: 'forgiveness',
    kind: 'quranic',
    arabic:
      'رَبَّنَا ظَلَمْنَا أَنْفُسَنَا وَإِنْ لَمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ',
    romanUrdu:
      'Rabbana zalamnaa anfusanaa wa il-lam taghfir lanaa wa tarhamnaa lanakoonanna minal-khaasireen.',
    urdu:
      'اے ہمارے رب! ہم نے اپنی جانوں پر ظلم کیا، اور اگر تو نے ہمیں معاف نہ کیا اور ہم پر رحم نہ فرمایا تو ہم ضرور نقصان اٹھانے والوں میں سے ہو جائیں گے۔',
    english:
      'Our Lord, we have wronged ourselves, and if You do not forgive us and have mercy upon us, we will surely be among the losers.',
    reference: 'Surah Al-A‘raf 7:23',
    repeatCount: 1,
    repeatLabel: 'Recite in repentance',
    occasion: 'When seeking sincere forgiveness',
    virtue:
      'The very first prayer of repentance taught to humanity, through which Allah forgave Prophet Adam (AS) and Hawwa.',
    keywords: ['adam', 'tawbah', 'forgiveness', 'maghfirat', 'rabbana', 'mercy'],
  },
  {
    id: 'rabbi-inni-lima',
    slug: 'rabbi-inni-lima-anzalta',
    number: '09',
    title: 'Seeking Good & Provision (Dua of Musa AS)',
    urduTitle: 'خیر و برکت اور رزق کی دعا',
    category: 'guidance-rizq',
    kind: 'quranic',
    arabic: 'رَبِّ إِنِّي لِمَا أَنْزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ',
    romanUrdu: 'Rabbi innee limaa anzalta ilayya min khayrin faqeer.',
    urdu:
      'اے میرے رب! تو جو بھی بھلائی میری طرف نازل فرمائے میں اس کا محتاج ہوں۔',
    english:
      'My Lord, indeed I am in need of whatever good You would send down to me.',
    reference: 'Surah Al-Qasas 28:24',
    repeatCount: 3,
    repeatLabel: 'Recite with humility',
    occasion: 'Seeking work, marriage, or sustenance',
    virtue:
      'Prayed by Prophet Musa (AS) in complete humility while exhausted in Madyan; Allah immediately answered him with shelter, employment, and a righteous spouse.',
    keywords: ['rizq', 'job', 'marriage', 'provision', 'musa', 'khair', 'sustenance'],
  },
  {
    id: 'rabbana-afrigh',
    slug: 'rabbana-afrigh-alayna-sabra',
    number: '10',
    title: 'Patience & Perseverance',
    urduTitle: 'صبر اور ثابت قدمی کی دعا',
    category: 'quranic-rabbana',
    kind: 'quranic',
    arabic:
      'رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَتَوَفَّنَا مُسْلِمِينَ',
    romanUrdu: 'Rabbana afrigh ‘alaynaa sabranw wa tawaffanaa muslimeen.',
    urdu:
      'اے ہمارے رب! ہم پر صبر انڈیل دے اور ہمیں فرماں برداری (اسلام) کی حالت میں وفات عطا فرما۔',
    english:
      'Our Lord, pour upon us patience and let us die as Muslims in submission to You.',
    reference: 'Surah Al-A‘raf 7:126',
    repeatCount: 1,
    repeatLabel: 'Recite during trials',
    occasion: 'During patience-testing hardships',
    virtue:
      'Asks Allah not merely for a small measure of patience, but to pour patience gently over the believer’s heart.',
    keywords: ['sabr', 'patience', 'trials', 'steadfast', 'muslim', 'rabbana'],
  },

  // 2. MORNING & EVENING ADHKAR
  {
    id: 'morning-asbahna',
    slug: 'asbahna-wa-asbahal-mulk',
    number: '11',
    title: 'Morning Remembrance of Sovereignty',
    urduTitle: 'صبح کے وقت کی جامع دعا',
    category: 'morning-evening',
    kind: 'daily',
    arabic:
      'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
    romanUrdu:
      'Asbahnaa wa asbahal-mulku lillaah, wal-hamdu lillaah, laa ilaaha illallaahu wahdahu laa shareeka lah, lahul-mulku wa lahul-hamdu wa huwa ‘alaa kulli shay’in qadeer.',
    urdu:
      'ہم نے صبح کی اور اللہ کے ملک نے بھی صبح کی، اور تمام تعریفیں اللہ ہی کے لیے ہیں۔ اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے، اس کا کوئی شریک نہیں، اسی کے لیے بادشاہی اور اسی کے لیے تعریف ہے، اور وہ ہر چیز پر قادر ہے۔',
    english:
      'We have reached the morning and at this very time all sovereignty belongs to Allah, and all praise is for Allah. None has the right to be worshipped except Allah alone, without partner; to Him belongs all sovereignty and praise, and He is over all things Omnipotent.',
    reference: 'Sahih Muslim 2723',
    repeatCount: 1,
    repeatLabel: 'Recite 1 time in morning',
    occasion: 'After Fajr prayer',
    virtue:
      'Establishes gratitude and pure monotheism at the very opening of the day. In the evening, replace “Asbahna” with “Amsayna”.',
    keywords: ['morning', 'subah', 'adhkar', 'fajr', 'mulk', 'sovereignty'],
  },
  {
    id: 'raditu-billahi',
    slug: 'raditu-billahi-rabba',
    number: '12',
    title: 'Contentment with Allah as Lord',
    urduTitle: 'اللہ، اسلام اور رسول ﷺ پر راضی ہونے کی دعا',
    category: 'morning-evening',
    kind: 'daily',
    arabic:
      'رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا',
    romanUrdu:
      'Radeetu billaahi rabbaa, wa bil-islaami deenaa, wa bi-Muhammadin (sallallaahu ‘alayhi wa sallam) nabiyyaa.',
    urdu:
      'میں اللہ کے رب ہونے پر، اسلام کے دین ہونے پر، اور محمد ﷺ کے نبی ہونے پر دل سے راضی ہوں۔',
    english:
      'I am pleased with Allah as my Lord, with Islam as my religion, and with Muhammad (peace be upon him) as my Prophet.',
    reference: 'Sunan Abi Dawud 5072 · Ahmad 4/337',
    repeatCount: 3,
    repeatLabel: 'Recite 3 times morning & evening',
    occasion: 'Morning & Evening',
    virtue:
      'Whoever recites this three times each morning and evening, it is a promise upon Allah to please them on the Day of Resurrection.',
    keywords: ['morning', 'evening', 'contentment', 'subah', 'sham', 'pleased', 'islam'],
  },
  {
    id: 'bismillahil-lazi',
    slug: 'bismillahil-lazi-la-yadurru',
    number: '13',
    title: 'Complete Shield Against Harm',
    urduTitle: 'ہر قسم کے نقصان سے حفاظت کی دعا',
    category: 'morning-evening',
    kind: 'daily',
    arabic:
      'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    romanUrdu:
      'Bismillaahil-lazee laa yadurru ma‘as-mihi shay’un fil-ardi wa laa fis-samaa’i wa huwas-Samee‘ul-‘Aleem.',
    urdu:
      'اللہ کے نام کے ساتھ، جس کے نام کی برکت سے زمین اور آسمان کی کوئی چیز نقصان نہیں پہنچا سکتی، اور وہ خوب سننے والا، سب کچھ جاننے والا ہے۔',
    english:
      'In the Name of Allah, with Whose Name nothing can cause harm in the earth nor in the heavens, and He is the All-Hearing, the All-Knowing.',
    reference: 'Sunan Abi Dawud 5088 · Jami` at-Tirmidhi 3388',
    repeatCount: 3,
    repeatLabel: 'Recite 3 times morning & evening',
    occasion: 'Morning & Evening',
    virtue:
      'Narrated by ‘Uthman ibn ‘Affan (RA) that whoever recites this three times in the morning and evening will not be afflicted by sudden calamity.',
    keywords: ['protection', 'hifazat', 'morning', 'evening', 'harm', 'shield', 'bismillah'],
  },
  {
    id: 'hasbiyallahu',
    slug: 'hasbiyallahu-la-ilaha-illa-huwa',
    number: '14',
    title: 'Sufficiency of Allah in All Affairs',
    urduTitle: 'دنیا و آخرت کی فکروں سے کفایت کی دعا',
    category: 'morning-evening',
    kind: 'daily',
    arabic:
      'حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ ۖ عَلَيْهِ تَوَكَّلْتُ ۖ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ',
    romanUrdu:
      'Hasbiyallaahu laa ilaaha illaa huwa, ‘alayhi tawakkaltu, wa huwa Rabbul-‘Arshil-‘Azeem.',
    urdu:
      'مجھے اللہ ہی کافی ہے، اس کے سوا کوئی معبود نہیں، اسی پر میں نے بھروسہ کیا، اور وہ عرشِ عظیم کا رب ہے۔',
    english:
      'Allah is sufficient for me; there is no deity except Him. On Him I have relied, and He is the Lord of the Great Throne.',
    reference: 'Surah At-Tawbah 9:129 · Sunan Abi Dawud 5081',
    repeatCount: 7,
    repeatLabel: 'Recite 7 times morning & evening',
    occasion: 'Morning, Evening & times of worry',
    virtue:
      'Whoever recites this seven times in the morning and evening, Allah will be sufficient for whatever concerns them in this world and the next.',
    keywords: ['hasbiyallah', 'tawakkul', 'trust', 'worry', 'morning', 'evening'],
  },
  {
    id: 'allahumma-bika-asbahna',
    slug: 'allahumma-bika-asbahna',
    number: '15',
    title: 'Entrusting the Day to Allah',
    urduTitle: 'نئے دن کا آغاز اللہ کے سپرد کرنے کی دعا',
    category: 'morning-evening',
    kind: 'daily',
    arabic:
      'اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ',
    romanUrdu:
      'Allaahumma bika asbahnaa, wa bika amsaynaa, wa bika nahyaa, wa bika namootu, wa ilaykan-nushoor.',
    urdu:
      'اے اللہ! تیرے ہی فضل سے ہم نے صبح کی، اور تیرے ہی فضل سے ہم نے شام کی، تیرے ہی حکم سے ہم زندہ ہیں اور تیرے ہی حکم سے ہم مریں گے، اور تیری ہی طرف ہمیں اٹھ کر جانا ہے۔',
    english:
      'O Allah, by Your leave we have reached the morning and by Your leave we have reached the evening; by Your leave we live and die, and unto You is our resurrection.',
    reference: 'Jami` at-Tirmidhi 3391 · Sunan Abi Dawud 5068',
    repeatCount: 1,
    repeatLabel: 'Recite 1 time at dawn',
    occasion: 'Morning after Fajr',
    virtue:
      'The Prophet (peace be upon him) taught his Companions to open their mornings with this concise declaration of humility and return to Allah.',
    keywords: ['morning', 'subah', 'life', 'dawn', 'fajr'],
  },

  // 3. FORGIVENESS & TAWBAH
  {
    id: 'sayyid-al-istighfar',
    slug: 'sayyid-al-istighfar',
    number: '16',
    title: 'Sayyid al-Istighfar (Master Supplication for Forgiveness)',
    urduTitle: 'سید الاستغفار — مغفرت کی سب سے افضل دعا',
    category: 'forgiveness',
    kind: 'daily',
    arabic:
      'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَىٰ عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
    romanUrdu:
      'Allaahumma anta Rabbee laa ilaaha illaa anta, khalaqtanee wa ana ‘abduka, wa ana ‘alaa ‘ahdika wa wa‘dika mastata‘tu. A‘oozu bika min sharri maa sana‘tu, aboo’u laka bini‘matika ‘alayya, wa aboo’u bi-zanbee faghfir lee, fa-innahu laa yaghfiruz-zunooba illaa anta.',
    urdu:
      'اے اللہ! تو میرا رب ہے، تیرے سوا کوئی معبود نہیں۔ تو نے مجھے پیدا کیا اور میں تیرا بندہ ہوں، اور میں اپنی استطاعت کے مطابق تیرے عہد اور وعدے پر قائم ہوں۔ میں اپنے کیے ہوئے برے اعمال کے شر سے تیری پناہ مانگتا ہوں، مجھ پر تیری نعمتوں کا اقرار کرتا ہوں اور اپنے گناہوں کا اعتراف کرتا ہوں، پس مجھے بخش دے، کیونکہ تیرے سوا کوئی گناہوں کو معاف کرنے والا نہیں۔',
    english:
      'O Allah, You are my Lord; none has the right to be worshipped except You. You created me and I am Your servant, and I abide to Your covenant and promise as best I can. I seek refuge in You from the evil of what I have done. I acknowledge Your favor upon me and I acknowledge my sin, so forgive me, for verily none can forgive sins except You.',
    reference: 'Sahih al-Bukhari 6306',
    repeatCount: 1,
    repeatLabel: 'Recite morning & evening',
    occasion: 'Morning, Evening & sincere Tawbah',
    virtue:
      'Whoever recites this with conviction during the day or night and passes away before evening or morning enters Paradise by Allah’s mercy.',
    keywords: ['istighfar', 'sayyid', 'forgiveness', 'tawbah', 'paradise', 'jannah', 'morning', 'evening'],
  },
  {
    id: 'astaghfirullah-al-azeem',
    slug: 'astaghfirullah-allazi-la-ilaha',
    number: '17',
    title: 'Seeking Pardon from the Ever-Living',
    urduTitle: 'گناہوں کی معافی کی خاص دعا',
    category: 'forgiveness',
    kind: 'daily',
    arabic:
      'أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ وَأَتُوبُ إِلَيْهِ',
    romanUrdu:
      'Astaghfirullaahal-‘Azeemal-lazee laa ilaaha illaa huwal-Hayyul-Qayyoomu wa atoobu ilayh.',
    urdu:
      'میں اللہ عظیم سے بخشش مانگتا ہوں جس کے سوا کوئی معبود نہیں، جو ہمیشہ زندہ رہنے والا اور سب کا تھامنے والا ہے، اور میں اسی کی طرف توبہ کرتا ہوں۔',
    english:
      'I seek the forgiveness of Allah the Almighty, besides Whom there is no deity, the Ever-Living, the Sustainer of all, and I turn to Him in repentance.',
    reference: 'Sunan Abi Dawud 1517 · Jami` at-Tirmidhi 3577',
    repeatCount: 3,
    repeatLabel: 'Recite 3 times',
    occasion: 'Anytime & after prayer',
    virtue:
      'An expansive phrase of repentance beloved for erasing sins and softening the heart.',
    keywords: ['astaghfirullah', 'tawbah', 'forgiveness', 'repentance', 'maghfirat'],
  },
  {
    id: 'dua-laylatul-qadr',
    slug: 'allahumma-innaka-afuwwun',
    number: '18',
    title: 'Asking for Complete Pardon (Laylatul Qadr)',
    urduTitle: 'شبِ قدر اور عفو و درگزر کی دعا',
    category: 'forgiveness',
    kind: 'daily',
    arabic:
      'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',
    romanUrdu: 'Allaahumma innaka ‘Afuwwun tuhibbul-‘afwa fa‘fu ‘annee.',
    urdu:
      'اے اللہ! بے شک تو بہت معاف کرنے والا ہے اور معاف کرنے کو پسند فرماتا ہے، پس مجھے معاف فرما دے۔',
    english:
      'O Allah, indeed You are Pardoning and You love to pardon, so pardon me.',
    reference: 'Jami` at-Tirmidhi 3513 · Sunan Ibn Majah 3850',
    repeatCount: 3,
    repeatLabel: 'Recite abundantly',
    occasion: 'Ramadan nights & anytime',
    virtue:
      'Taught by the Prophet (peace be upon him) to ‘Aishah (RA) when she asked what to say on the Night of Decree (Laylatul Qadr).',
    keywords: ['ramadan', 'laylatul qadr', 'afuww', 'pardon', 'forgiveness'],
  },

  // 4. PRAYER & MASJID
  {
    id: 'entering-masjid',
    slug: 'dua-entering-masjid',
    number: '19',
    title: 'Entering the Masjid',
    urduTitle: 'مسجد میں داخل ہونے کی دعا',
    category: 'prayer-masjid',
    kind: 'daily',
    arabic: 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
    romanUrdu: 'Allaahummaf-tah lee abwaaba rahmatik.',
    urdu: 'اے اللہ! میرے لیے اپنی رحمت کے دروازے کھول دے۔',
    english: 'O Allah, open for me the gates of Your mercy.',
    reference: 'Sahih Muslim 713',
    repeatCount: 1,
    repeatLabel: 'Recite 1 time',
    occasion: 'Stepping inside the masjid with the right foot',
    virtue:
      'Sunnah to precede this with Bismillah and sending blessings upon the Prophet (peace be upon him).',
    keywords: ['masjid', 'mosque', 'entering', 'mercy', 'prayer'],
  },
  {
    id: 'leaving-masjid',
    slug: 'dua-leaving-masjid',
    number: '20',
    title: 'Leaving the Masjid',
    urduTitle: 'مسجد سے نکلنے کی دعا',
    category: 'prayer-masjid',
    kind: 'daily',
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ',
    romanUrdu: 'Allaahumma innee as’aluka min fadlik.',
    urdu: 'اے اللہ! بے شک میں تجھ سے تیرے فضل کا سوال کرتا ہوں۔',
    english: 'O Allah, indeed I ask You from Your bounty.',
    reference: 'Sahih Muslim 713',
    repeatCount: 1,
    repeatLabel: 'Recite 1 time',
    occasion: 'Stepping outside the masjid with the left foot',
    virtue:
      'Invites Allah’s lawful bounty and blessing as you return to daily life after prayer.',
    keywords: ['masjid', 'mosque', 'leaving', 'bounty', 'fadl'],
  },
  {
    id: 'after-wudu',
    slug: 'dua-after-wudu',
    number: '21',
    title: 'Upon Completing Wudu',
    urduTitle: 'وضو کے بعد کی دعا',
    category: 'prayer-masjid',
    kind: 'daily',
    arabic:
      'أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ، اللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ',
    romanUrdu:
      'Ash-hadu al-laa ilaaha illallaahu wahdahu laa shareeka lahu wa ash-hadu anna Muhammadan ‘abduhu wa rasooluh. Allaahummaj-‘alnee minat-tawwaabeena waj-‘alnee minal-mutatahhireen.',
    urdu:
      'میں گواہی دیتا ہوں کہ اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے اس کا کوئی شریک نہیں، اور میں گواہی دیتا ہوں کہ محمد ﷺ اس کے بندے اور رسول ہیں۔ اے اللہ! مجھے کثرت سے توبہ کرنے والوں اور پاک صاف رہنے والوں میں شامل فرما۔',
    english:
      'I bear witness that none has the right to be worshipped except Allah alone, without partner, and I bear witness that Muhammad is His servant and Messenger. O Allah, make me among those who repent and make me among those who purify themselves.',
    reference: 'Sahih Muslim 234 · Jami` at-Tirmidhi 55',
    repeatCount: 1,
    repeatLabel: 'Recite 1 time after wudu',
    occasion: 'After completing ablution',
    virtue:
      'The Prophet (peace be upon him) said that the eight gates of Paradise are opened for whoever perfects wudu and recites this testimony.',
    keywords: ['wudu', 'ablution', 'purity', 'prayer', 'shahadah'],
  },
  {
    id: 'after-salah-help',
    slug: 'allahumma-ainni-ala-dhikrika',
    number: '22',
    title: 'Help in Remembrance & Gratitude',
    urduTitle: 'ذکر، شکر اور بہترین عبادت کی دعا',
    category: 'prayer-masjid',
    kind: 'daily',
    arabic:
      'اللَّهُمَّ أَعِنِّي عَلَىٰ ذِكْرِكَ، وَشُكْرِكَ، وَحُسْنِ عِبَادَتِكَ',
    romanUrdu:
      'Allaahumma a‘innee ‘alaa zikrika, wa shukrika, wa husni ‘ibaadatik.',
    urdu:
      'اے اللہ! اپنے ذکر، اپنے شکر اور اپنی بہترین عبادت پر میری مدد فرما۔',
    english:
      'O Allah, help me to remember You, to give thanks to You, and to worship You in the best of manners.',
    reference: 'Sunan Abi Dawud 1522 · An-Nasa’i 1303',
    repeatCount: 1,
    repeatLabel: 'Recite after every Salah',
    occasion: 'At the end of every obligatory prayer',
    virtue:
      'The Prophet (peace be upon him) took Mu‘adh ibn Jabal (RA) by the hand, declared his love for him, and advised him never to omit this dua after any prayer.',
    keywords: ['salah', 'namaz', 'dhikr', 'shukr', 'gratitude', 'worship'],
  },

  // 5. PROTECTION & PEACE
  {
    id: 'anxiety-and-grief',
    slug: 'dua-for-anxiety-and-grief',
    number: '23',
    title: 'Relief from Anxiety, Grief & Debt',
    urduTitle: 'پریشانی، غم اور قرض سے نجات کی دعا',
    category: 'protection',
    kind: 'daily',
    arabic:
      'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ',
    romanUrdu:
      'Allaahumma innee a‘oozu bika minal-hammi wal-hazan, wal-‘ajzi wal-kasal, wal-bukhli wal-jubn, wa dala‘id-dayni wa ghalabatir-rijaal.',
    urdu:
      'اے اللہ! میں تیری پناہ مانگتا ہوں فکر اور غم سے، عاجزی اور سستی سے، بخل اور بزدلی سے، قرض کے بوجھ اور لوگوں کے غلبے سے۔',
    english:
      'O Allah, I seek refuge in You from worry and grief, from helplessness and laziness, from miserliness and cowardice, and from the burden of debt and being overpowered by people.',
    reference: 'Sahih al-Bukhari 6369',
    repeatCount: 1,
    repeatLabel: 'Recite morning & evening',
    occasion: 'When feeling stressed, anxious, or burdened',
    virtue:
      'A comprehensive Prophetic remedy encompassing emotional peace, personal vitality, generosity, courage, and financial relief.',
    keywords: ['anxiety', 'stress', 'depression', 'grief', 'debt', 'qarz', 'peace', 'sukoon'],
  },
  {
    id: 'ya-hayyu-ya-qayyum',
    slug: 'ya-hayyu-ya-qayyum-bi-rahmatika',
    number: '24',
    title: 'Seeking Allah’s Mercy & Rectification',
    urduTitle: 'رحمت اور تمام معاملات کی درستی کی دعا',
    category: 'protection',
    kind: 'daily',
    arabic:
      'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَىٰ نَفْسِي طَرْفَةَ عَيْنٍ',
    romanUrdu:
      'Yaa Hayyu yaa Qayyoomu bi-rahmatika astagheeth, aslih lee sha’nee kullahu wa laa takilnee ilaa nafsee tarfata ‘ayn.',
    urdu:
      'اے ہمیشہ زندہ رہنے والے! اے سب کے تھامنے والے! میں تیری رحمت کے وسیلے سے فریاد کرتا ہوں، میرے تمام معاملات درست فرما دے اور مجھے پلک جھپکنے کے برابر بھی میرے نفس کے حوالے نہ کر۔',
    english:
      'O Ever-Living, O Sustainer, in Your mercy I seek relief; rectify for me all of my affairs and do not leave me to myself even for the blink of an eye.',
    reference: 'Sunan al-Kubra an-Nasa’i 10330 · Al-Mustadrak 1/545',
    repeatCount: 1,
    repeatLabel: 'Recite morning & evening',
    occasion: 'Morning, evening & moments of overwhelm',
    virtue:
      'Advised directly by the Prophet (peace be upon him) to his beloved daughter Fatimah (RA) to recite every morning and evening.',
    keywords: ['hayyu', 'qayyum', 'mercy', 'relief', 'fatimah', 'peace', 'overwhelm'],
  },

  // 6. DAILY ROUTINE
  {
    id: 'before-sleeping',
    slug: 'dua-before-sleeping',
    number: '25',
    title: 'Before Going to Sleep',
    urduTitle: 'سونے سے پہلے کی دعا',
    category: 'daily-routine',
    kind: 'daily',
    arabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
    romanUrdu: 'Bismikallaahumma amootu wa ahyaa.',
    urdu: 'اے اللہ! تیرے ہی نام کے ساتھ میں مرتا (سوتا) ہوں اور زندہ ہوتا (جاگتا) ہوں۔',
    english: 'In Your Name, O Allah, I die and I live.',
    reference: 'Sahih al-Bukhari 6324',
    repeatCount: 1,
    repeatLabel: 'Recite 1 time before sleep',
    occasion: 'Lying down to rest on the right side',
    virtue:
      'Ends the day in remembrance and peaceful surrender to Allah’s care.',
    keywords: ['sleep', 'night', 'bedtime', 'sonay', 'rest'],
  },
  {
    id: 'waking-up',
    slug: 'dua-upon-waking-up',
    number: '26',
    title: 'Upon Waking Up',
    urduTitle: 'نیند سے بیدار ہونے کی دعا',
    category: 'daily-routine',
    kind: 'daily',
    arabic:
      'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
    romanUrdu:
      'Al-hamdu lillaahil-lazee ahyaanaa ba‘da maa amaatanaa wa ilayhin-nushoor.',
    urdu:
      'تمام تعریفیں اللہ کے لیے ہیں جس نے ہمیں موت (نیند) دینے کے بعد دوبارہ زندگی عطا فرمائی، اور اسی کی طرف ہمیں اٹھ کر جانا ہے۔',
    english:
      'All praise is for Allah who gave us life after having taken it from us, and unto Him is the resurrection.',
    reference: 'Sahih al-Bukhari 6312',
    repeatCount: 1,
    repeatLabel: 'Recite 1 time upon waking',
    occasion: 'First words upon waking',
    virtue:
      'Transforms the very first conscious breath of each morning into an act of gratitude.',
    keywords: ['waking', 'morning', 'uthnay', 'sleep', 'gratitude'],
  },
  {
    id: 'leaving-home',
    slug: 'dua-leaving-home',
    number: '27',
    title: 'Leaving the Home',
    urduTitle: 'گھر سے نکلتے وقت کی دعا',
    category: 'daily-routine',
    kind: 'daily',
    arabic:
      'بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
    romanUrdu:
      'Bismillaah, tawakkaltu ‘alallaah, wa laa hawla wa laa quwwata illaa billaah.',
    urdu:
      'اللہ کے نام کے ساتھ، میں نے اللہ پر بھروسہ کیا، اور گناہ سے بچنے کی طاقت اور نیکی کرنے کی قوت صرف اللہ کی توفیق سے ہے۔',
    english:
      'In the Name of Allah, I place my trust in Allah, and there is no might nor power except with Allah.',
    reference: 'Sunan Abi Dawud 5095 · Jami` at-Tirmidhi 3426',
    repeatCount: 1,
    repeatLabel: 'Recite 1 time',
    occasion: 'When stepping outside the door',
    virtue:
      'It is announced to the one who recites this: “You are guided, defended, and protected,” and Satan turns away from them.',
    keywords: ['home', 'ghar', 'leaving', 'travel', 'commute', 'protection'],
  },
  {
    id: 'traveling-safar',
    slug: 'dua-for-traveling',
    number: '28',
    title: 'When Starting a Journey (Safar)',
    urduTitle: 'سفر شروع کرنے کی دعا',
    category: 'daily-routine',
    kind: 'daily',
    arabic:
      'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَىٰ رَبِّنَا لَمُنْقَلِبُونَ',
    romanUrdu:
      'Subhaanal-lazee sakh-khara lanaa haazaa wa maa kunnaa lahu muqrineen, wa innaa ilaa Rabbinaa lamunqaliboon.',
    urdu:
      'پاک ہے وہ ذات جس نے اس سواری کو ہمارے تابع کر دیا حالانکہ ہم اسے قابو میں لانے والے نہ تھے، اور بے شک ہم اپنے رب ہی کی طرف لوٹ کر جانے والے ہیں۔',
    english:
      'Glory be to Him who has subjected this to us, and we could never have accomplished it by ourselves. And indeed, to our Lord we will surely return.',
    reference: 'Surah Az-Zukhruf 43:13–14 · Sahih Muslim 1342',
    repeatCount: 1,
    repeatLabel: 'Recite when boarding',
    occasion: 'Driving, flying, or starting any journey',
    virtue:
      'Brings barakah, safety, and awareness of Allah throughout the journey.',
    keywords: ['safar', 'travel', 'journey', 'car', 'flight', 'driving'],
  },

  // 7. HEALTH & SHIFA
  {
    id: 'dua-shifa',
    slug: 'allahumma-rabban-nas-shifa',
    number: '29',
    title: 'Complete Healing (Shifa)',
    urduTitle: 'مکمل شفاء کی مسنون دعا',
    category: 'health-shifa',
    kind: 'daily',
    arabic:
      'اللَّهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَاسَ، اشْفِهِ وَأَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا',
    romanUrdu:
      'Allaahumma Rabban-naasi az-hibil-ba’s, ishfi wa antash-Shaafee, laa shifaa’a illaa shifaa’uka, shifaa’al-laa yughaadiru saqamaa.',
    urdu:
      'اے اللہ! لوگوں کے رب! تکلیف دور فرما دے، شفاء عطا فرما، تو ہی شفاء دینے والا ہے۔ تیری شفاء کے سوا کوئی شفاء نہیں، ایسی شفاء عطا فرما جو کسی بیماری کو باقی نہ چھوڑے۔',
    english:
      'O Allah, Lord of mankind, remove the affliction and heal, for You are the Healer. There is no healing except Your healing—a healing that leaves no illness behind.',
    reference: 'Sahih al-Bukhari 5743 · Sahih Muslim 2191',
    repeatCount: 3,
    repeatLabel: 'Recite 3 times',
    occasion: 'For yourself or when visiting someone ill',
    virtue:
      'The Prophet (peace be upon him) used to recite this prayer while gently comforting those who were ill in his family.',
    keywords: ['shifa', 'healing', 'health', 'sick', 'illness', 'bimari', 'recovery'],
  },
  {
    id: 'dua-aafiyat',
    slug: 'allahumma-afini-fi-badani',
    number: '30',
    title: 'Well-Being in Body, Hearing & Sight',
    urduTitle: 'جسم، کان اور آنکھ کی عافیت کی دعا',
    category: 'health-shifa',
    kind: 'daily',
    arabic:
      'اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَٰهَ إِلَّا أَنْتَ',
    romanUrdu:
      'Allaahumma ‘aafinee fee badanee, Allaahumma ‘aafinee fee sam‘ee, Allaahumma ‘aafinee fee basaree, laa ilaaha illaa ant.',
    urdu:
      'اے اللہ! مجھے میرے جسم میں عافیت عطا فرما، اے اللہ! مجھے میری سماعت (کانوں) میں عافیت عطا فرما، اے اللہ! مجھے میری بصارت (آنکھوں) میں عافیت عطا فرما، تیرے سوا کوئی معبود نہیں۔',
    english:
      'O Allah, grant me health in my body; O Allah, grant me health in my hearing; O Allah, grant me health in my sight. None has the right to be worshipped except You.',
    reference: 'Sunan Abi Dawud 5090',
    repeatCount: 3,
    repeatLabel: 'Recite 3 times morning & evening',
    occasion: 'Morning & Evening',
    virtue:
      'Preserves gratitude for the subtle daily blessings of health, hearing, and vision.',
    keywords: ['aafiyat', 'health', 'body', 'eyes', 'sehat', 'wellbeing'],
  },

  // 8. GUIDANCE & PROVISION
  {
    id: 'dua-halal-rizq',
    slug: 'allahumma-inni-asaluka-ilman-nafian',
    number: '31',
    title: 'Beneficial Knowledge, Pure Rizq & Accepted Deeds',
    urduTitle: 'علمِ نافع، رزقِ حلال اور مقبول عمل کی دعا',
    category: 'guidance-rizq',
    kind: 'daily',
    arabic:
      'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا',
    romanUrdu:
      'Allaahumma innee as’aluka ‘ilman naafi‘aa, wa rizqan tayyibaa, wa ‘amalam-mutaqabbalaa.',
    urdu:
      'اے اللہ! بے شک میں تجھ سے نفع بخش علم، پاکیزہ (حلال) رزق اور مقبول عمل کا سوال کرتا ہوں۔',
    english:
      'O Allah, indeed I ask You for beneficial knowledge, good and lawful provision, and deeds that are accepted.',
    reference: 'Sunan Ibn Majah 925',
    repeatCount: 1,
    repeatLabel: 'Recite 1 time after Fajr',
    occasion: 'Immediately after the salam of Fajr prayer',
    virtue:
      'Narrated by Umm Salamah (RA) that the Prophet (peace be upon him) regularly began his day with these three noble requests after Fajr.',
    keywords: ['rizq', 'halal', 'knowledge', 'fajr', 'deeds', 'work', 'barakah'],
  },
  {
    id: 'dua-hidayat-taqwa',
    slug: 'allahumma-inni-asalukal-huda',
    number: '32',
    title: 'Guidance, Piety, Chastity & Self-Sufficiency',
    urduTitle: 'ہدایت، تقویٰ، پاک دامنی اور غنا کی دعا',
    category: 'guidance-rizq',
    kind: 'daily',
    arabic:
      'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَىٰ، وَالتُّقَىٰ، وَالْعَفَافَ، وَالْغِنَىٰ',
    romanUrdu:
      'Allaahumma innee as’alukal-hudaa, wat-tuqaa, wal-‘afaafa, wal-ghinaa.',
    urdu:
      'اے اللہ! بے شک میں تجھ سے ہدایت، تقویٰ، پاک دامنی اور بے نیازی (دل کی غنا) کا سوال کرتا ہوں۔',
    english:
      'O Allah, indeed I ask You for guidance, piety, chastity, and contentment of the heart.',
    reference: 'Sahih Muslim 2721',
    repeatCount: 1,
    repeatLabel: 'Recite daily',
    occasion: 'In sujood or after prayer',
    virtue:
      'Four concise words summarizing spiritual direction, God-consciousness, dignity, and true richness of soul.',
    keywords: ['guidance', 'hidayat', 'taqwa', 'contentment', 'wealth', 'ghina'],
  },
];

export const DHIKR_LIST: DhikrItem[] = [
  {
    id: 'subhanallah',
    arabic: 'سُبْحَانَ اللَّهِ',
    romanUrdu: 'SubhaanAllaah',
    urdu: 'اللہ پاک ہے',
    english: 'Glory be to Allah',
    defaultTarget: 33,
    reference: 'Sahih Muslim 597',
  },
  {
    id: 'alhamdulillah',
    arabic: 'الْحَمْدُ لِلَّهِ',
    romanUrdu: 'Al-hamdu lillaah',
    urdu: 'تمام تعریفیں اللہ کے لیے ہیں',
    english: 'All praise is for Allah',
    defaultTarget: 33,
    reference: 'Sahih Muslim 597',
  },
  {
    id: 'allahuakbar',
    arabic: 'اللَّهُ أَكْبَرُ',
    romanUrdu: 'Allaahu Akbar',
    urdu: 'اللہ سب سے بڑا ہے',
    english: 'Allah is the Greatest',
    defaultTarget: 34,
    reference: 'Sahih Muslim 597',
  },
  {
    id: 'astaghfirullah',
    arabic: 'أَسْتَغْفِرُ اللَّهَ',
    romanUrdu: 'Astaghfirullaah',
    urdu: 'میں اللہ سے بخشش مانگتا ہوں',
    english: 'I seek forgiveness from Allah',
    defaultTarget: 100,
    reference: 'Sahih Muslim 2702',
  },
  {
    id: 'subhanallahi-wa-bihamdihi',
    arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
    romanUrdu: 'SubhaanAllaahi wa bihamdih',
    urdu: 'اللہ اپنی حمد کے ساتھ پاک ہے',
    english: 'Glory be to Allah and praise Him',
    defaultTarget: 100,
    reference: 'Sahih al-Bukhari 6405',
  },
  {
    id: 'durood-short',
    arabic: 'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ',
    romanUrdu: 'Allaahumma salli ‘alaa Muhammad',
    urdu: 'اے اللہ! محمد ﷺ پر رحمت نازل فرما',
    english: 'O Allah, send blessings upon Muhammad',
    defaultTarget: 33,
    reference: 'Sahih Muslim 408',
  },
];

export function getCategoryById(id: string): DuaCategory | undefined {
  return CATEGORIES.find((cat) => cat.id === id);
}

/** Deterministic daily featured dua based on calendar date */
export function getDailyFeaturedDua(): DuaItem {
  const featuredIds = [
    'rabbana-atina',
    'sayyid-al-istighfar',
    'rabbana-la-tuzigh',
    'dua-yunus',
    'dua-halal-rizq',
    'rabbi-ishrah-li',
    'ya-hayyu-ya-qayyum',
  ];
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) /
      (1000 * 60 * 60 * 24)
  );
  const chosenId = featuredIds[Math.abs(dayOfYear) % featuredIds.length];
  return DUAS.find((d) => d.id === chosenId) ?? DUAS[0];
}
