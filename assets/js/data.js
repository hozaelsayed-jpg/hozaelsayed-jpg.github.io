/**
 * قاعدة بيانات شاملة لتطبيق وموقع أنوار الفرقان
 */
const ANWAR_DATA = {
  // بيانات الأذكار
  azkarCategories: [
    { id: 'morning', name: 'أذكار الصباح', icon: '🌅' },
    { id: 'evening', name: 'أذكار المساء', icon: '🌇' },
    { id: 'sleep', name: 'أذكار النوم', icon: '🌙' },
    { id: 'wake', name: 'الاستيقاظ', icon: '☀️' },
    { id: 'prayer', name: 'بعد الصلاة', icon: '🕌' },
    { id: 'mosque', name: 'المسجد', icon: '🕋' },
    { id: 'travel', name: 'السفر', icon: '🚗' },
    { id: 'ruqyah', name: 'الرقية الشرعية', icon: '🛡️' }
  ],
  azkar: {
    morning: [
      { id: 'm1', text: 'أَصْبَحْنَا وَأَصْبَحَ المُلْكُ لِلَّهِ، وَالحَمْدُ لِلَّهِ لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ المُلْكُ وَلَهُ الحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.', count: 1, reward: 'حفظ اليوم وبركته' },
      { id: 'm2', text: 'اللَّهُمَّ أَنْتَ رَبِّي لاَ إِلَهَ إِلاَّ أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لاَ يَغْفِرُ الذُّنُوبَ إِلاَّ أَنْتَ.', count: 1, reward: 'سيد الاستغفار: من قاله موقناً به فمات دخل الجنة' },
      { id: 'm3', text: 'اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لاَ إِلَهَ إِلاَّ أَنْتَ.', count: 3, reward: 'حفظ الجوارح والصحة' },
      { id: 'm4', text: 'بِسْمِ اللَّهِ الَّذِي لاَ يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الأَرْضِ وَلاَ فِي السَّمَاءِ وَهُوَ السَّمِيعُ العَلِيمُ.', count: 3, reward: 'لم يضره شيء من فجأة بلاء' },
      { id: 'm5', text: 'رَضِيتُ بِاللَّهِ رَبَّاً، وَبِالإِسْلاَمِ دِيناً، وَبِمُحَمَّدٍ صلى الله عليه وسلم نَبِيّاً.', count: 3, reward: 'كان حقاً على الله أن يرضيه' },
      { id: 'm6', text: 'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلاَ تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.', count: 1, reward: 'صلاح الشأن كله' },
      { id: 'm7', text: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ.', count: 3, reward: 'مضاعفة الأجر والميزان' },
      { id: 'm8', text: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.', count: 100, reward: 'حُطت خطاياه وإن كانت مثل زبد البحر' },
      { id: 'm9', text: 'لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ المُلْكُ وَلَهُ الحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.', count: 10, reward: 'عدل أربع رقاب وحرز من الشيطان' },
      { id: 'm10', text: 'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ.', count: 10, reward: 'أدركته شفاعة النبي ﷺ' }
    ],
    evening: [
      { id: 'e1', text: 'أَمْسَيْنَا وَأَمْسَى المُلْكُ لِلَّهِ، وَالحَمْدُ لِلَّهِ لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ المُلْكُ وَلَهُ الحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.', count: 1, reward: 'حفظ الليل وبركته' },
      { id: 'e2', text: 'اللَّهُمَّ أَنْتَ رَبِّي لاَ إِلَهَ إِلاَّ أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لاَ يَغْفِرُ الذُّنُوبَ إِلاَّ أَنْتَ.', count: 1, reward: 'سيد الاستغفار' },
      { id: 'e3', text: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.', count: 3, reward: 'حفظ من كل شر وهامة ولذغة' },
      { id: 'e4', text: 'بِسْمِ اللَّهِ الَّذِي لاَ يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الأَرْضِ وَلاَ فِي السَّمَاءِ وَهُوَ السَّمِيعُ العَلِيمُ.', count: 3, reward: 'حماية وأمان' },
      { id: 'e5', text: 'اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ المَصِيرُ.', count: 1, reward: 'التفويض والتوكل' },
      { id: 'e6', text: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.', count: 100, reward: 'غفران الذنوب' }
    ],
    sleep: [
      { id: 's1', text: 'بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ.', count: 1, reward: 'حفظ الروح عند النوم' },
      { id: 's2', text: 'سُبْحَانَ اللَّهِ (33) ، الحَمْدُ لِلَّهِ (33) ، اللَّهُ أَكْبَرُ (34).', count: 1, reward: 'خيرٌ من خادم ويعطي قوة للبدن' },
      { id: 's3', text: 'قراءة آية الكرسي (اللَّهُ لاَ إِلَهَ إِلاَّ هُوَ الحَيُّ القَيُّومُ...) وخواتيم سورة البقرة.', count: 1, reward: 'لا يزال عليك من الله حافظ ولا يقربك شيطان' },
      { id: 's4', text: 'اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ، رَغْبَةً وَرَهْبَةً إِلَيْكَ.', count: 1, reward: 'الموت على الفطرة' }
    ],
    wake: [
      { id: 'w1', text: 'الحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ.', count: 1, reward: 'شكر نعمة الحياة المتجددة' },
      { id: 'w2', text: 'الحَمْدُ لِلَّهِ الَّذِي عَافَانِي فِي جَسَدِي، وَرَدَّ عَلَيَّ رُوحِي، وَأَذِنَ لِي بِذِكْرِهِ.', count: 1, reward: 'الاستبشار بحمد الله' }
    ],
    prayer: [
      { id: 'p1', text: 'أَسْتَغْفِرُ اللَّهَ، أَسْتَغْفِرُ اللَّهَ، أَسْتَغْفِرُ اللَّهَ. اللَّهُمَّ أَنْتَ السَّلاَمُ وَمِنْكَ السَّلاَمُ، تَبَارَكْتَ يَا ذَا الجَلاَلِ وَالإِكْرَامِ.', count: 1, reward: 'سنة بعد كل صلاة مكتوبة' },
      { id: 'p2', text: 'لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ المُلْكُ وَلَهُ الحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، لاَ حَوْلَ وَلاَ قُوَّةَ إِلاَّ بِاللَّهِ.', count: 1, reward: 'توحيد الله وإفراده بالعبادة' },
      { id: 'p3', text: 'سُبْحَانَ اللَّهِ (33)، الحَمْدُ لِلَّهِ (33)، اللَّهُ أَكْبَرُ (33)، تمام المائة: لا إله إلا الله وحده لا شريك له.', count: 1, reward: 'غفرت خطاياه ولو كانت مثل زبد البحر' },
      { id: 'p4', text: 'قراءة آية الكرسي، وسورة الإخلاص، والمعوذتين.', count: 1, reward: 'آية الكرسي دبر كل صلاة: لم يمنعه من دخول الجنة إلا أن يموت (صححه الألباني)' }
    ],
    mosque: [
      { id: 'mo1', text: 'دعاء الدخول: بِسْمِ اللَّهِ، وَالصَّلاَةُ وَالسَّلاَمُ عَلَى رَسُولِ اللَّهِ، اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ.', count: 1, reward: 'فتح أبواب الرحمة' },
      { id: 'mo2', text: 'دعاء الخروج: اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ، اللَّهُمَّ اعْصِمْنِي مِنَ الشَّيْطَانِ الرَّجِيمِ.', count: 1, reward: 'طلب فضل الله والعصمة' }
    ],
    travel: [
      { id: 't1', text: 'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ. اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا البِرَّ وَالتَّقْوَى.', count: 1, reward: 'حفظ السفر وتيسيره' }
    ],
    ruqyah: [
      { id: 'r1', text: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّةِ مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لاَمَّةٍ.', count: 3, reward: 'التحصين من العين والحسد' },
      { id: 'r2', text: 'بِسْمِ اللَّهِ أَرْقِيكَ، مِنْ كُلِّ شَيْءٍ يُؤْذِيكَ، مِنْ شَرِّ كُلِّ نَفْسٍ أَوْ عَيْنِ حَاسِدٍ اللَّهُ يَشْفِيكَ.', count: 3, reward: 'رقية النبي ﷺ' }
    ]
  },

  // فهرس سور القرآن الـ 114 بالترتيب
  surahs: [
    { id: 1, name: 'الفاتحة', englishName: 'Al-Fatiha', ayahs: 7, type: 'مكية', page: 1 },
    { id: 2, name: 'البقرة', englishName: 'Al-Baqarah', ayahs: 286, type: 'مدنية', page: 2 },
    { id: 3, name: 'آل عمران', englishName: 'Ali \'Imran', ayahs: 200, type: 'مدنية', page: 50 },
    { id: 4, name: 'النساء', englishName: 'An-Nisa', ayahs: 176, type: 'مدنية', page: 77 },
    { id: 5, name: 'المائدة', englishName: 'Al-Ma\'idah', ayahs: 120, type: 'مدنية', page: 106 },
    { id: 6, name: 'الأنعام', englishName: 'Al-An\'am', ayahs: 165, type: 'مكية', page: 128 },
    { id: 7, name: 'الأعراف', englishName: 'Al-A\'raf', ayahs: 206, type: 'مكية', page: 151 },
    { id: 8, name: 'الأنفال', englishName: 'Al-Anfal', ayahs: 75, type: 'مدنية', page: 177 },
    { id: 9, name: 'التوبة', englishName: 'At-Tawbah', ayahs: 129, type: 'مدنية', page: 187 },
    { id: 10, name: 'يونس', englishName: 'Yunus', ayahs: 109, type: 'مكية', page: 208 },
    { id: 11, name: 'هود', englishName: 'Hud', ayahs: 123, type: 'مكية', page: 221 },
    { id: 12, name: 'يوسف', englishName: 'Yusuf', ayahs: 111, type: 'مكية', page: 235 },
    { id: 13, name: 'الرعد', englishName: 'Ar-Ra\'d', ayahs: 43, type: 'مدنية', page: 249 },
    { id: 14, name: 'إبراهيم', englishName: 'Ibrahim', ayahs: 52, type: 'مكية', page: 255 },
    { id: 15, name: 'الحجر', englishName: 'Al-Hijr', ayahs: 99, type: 'مكية', page: 262 },
    { id: 16, name: 'النحل', englishName: 'An-Nahl', ayahs: 128, type: 'مكية', page: 267 },
    { id: 17, name: 'الإسراء', englishName: 'Al-Isra', ayahs: 111, type: 'مكية', page: 282 },
    { id: 18, name: 'الكهف', englishName: 'Al-Kahf', ayahs: 110, type: 'مكية', page: 293 },
    { id: 19, name: 'مريم', englishName: 'Maryam', ayahs: 98, type: 'مكية', page: 305 },
    { id: 20, name: 'طه', englishName: 'Ta-Ha', ayahs: 135, type: 'مكية', page: 312 },
    { id: 21, name: 'الأنبياء', englishName: 'Al-Anbiya', ayahs: 112, type: 'مكية', page: 322 },
    { id: 22, name: 'الحج', englishName: 'Al-Hajj', ayahs: 78, type: 'مدنية', page: 332 },
    { id: 23, name: 'المؤمنون', englishName: 'Al-Mu\'minun', ayahs: 118, type: 'مكية', page: 342 },
    { id: 24, name: 'النور', englishName: 'An-Nur', ayahs: 64, type: 'مدنية', page: 350 },
    { id: 25, name: 'الفرقان', englishName: 'Al-Furqan', ayahs: 77, type: 'مكية', page: 359 },
    { id: 26, name: 'الشعراء', englishName: 'Ash-Shu\'ara', ayahs: 227, type: 'مكية', page: 367 },
    { id: 27, name: 'النمل', englishName: 'An-Naml', ayahs: 93, type: 'مكية', page: 377 },
    { id: 28, name: 'القصص', englishName: 'Al-Qasas', ayahs: 88, type: 'مكية', page: 385 },
    { id: 29, name: 'العنكبوت', englishName: 'Al-\'Ankabut', ayahs: 69, type: 'مكية', page: 396 },
    { id: 30, name: 'الروم', englishName: 'Ar-Rum', ayahs: 60, type: 'مكية', page: 404 },
    { id: 31, name: 'لقمان', englishName: 'Luqman', ayahs: 34, type: 'مكية', page: 411 },
    { id: 32, name: 'السجدة', englishName: 'As-Sajdah', ayahs: 30, type: 'مكية', page: 415 },
    { id: 33, name: 'الأحزاب', englishName: 'Al-Ahzab', ayahs: 73, type: 'مدنية', page: 418 },
    { id: 34, name: 'سبإ', englishName: 'Saba\'', ayahs: 54, type: 'مكية', page: 428 },
    { id: 35, name: 'فاطر', englishName: 'Fatir', ayahs: 45, type: 'مكية', page: 434 },
    { id: 36, name: 'يس', englishName: 'Ya-Sin', ayahs: 83, type: 'مكية', page: 440 },
    { id: 37, name: 'الصافات', englishName: 'As-Saffat', ayahs: 182, type: 'مكية', page: 446 },
    { id: 38, name: 'ص', englishName: 'Sad', ayahs: 88, type: 'مكية', page: 453 },
    { id: 39, name: 'الزمر', englishName: 'Az-Zumar', ayahs: 75, type: 'مكية', page: 458 },
    { id: 40, name: 'غافر', englishName: 'Ghafir', ayahs: 85, type: 'مكية', page: 467 },
    { id: 41, name: 'فصلت', englishName: 'Fussilat', ayahs: 54, type: 'مكية', page: 477 },
    { id: 42, name: 'الشورى', englishName: 'Ash-Shura', ayahs: 53, type: 'مكية', page: 483 },
    { id: 43, name: 'الزخرف', englishName: 'Az-Zukhruf', ayahs: 89, type: 'مكية', page: 489 },
    { id: 44, name: 'الدخان', englishName: 'Ad-Dukhan', ayahs: 59, type: 'مكية', page: 496 },
    { id: 45, name: 'الجاثية', englishName: 'Al-Jathiyah', ayahs: 37, type: 'مكية', page: 499 },
    { id: 46, name: 'الأحقاف', englishName: 'Al-Ahqaf', ayahs: 35, type: 'مكية', page: 502 },
    { id: 47, name: 'محمد', englishName: 'Muhammad', ayahs: 38, type: 'مدنية', page: 507 },
    { id: 48, name: 'الفتح', englishName: 'Al-Fath', ayahs: 29, type: 'مدنية', page: 511 },
    { id: 49, name: 'الحجرات', englishName: 'Al-Hujurat', ayahs: 18, type: 'مدنية', page: 515 },
    { id: 50, name: 'ق', englishName: 'Qaf', ayahs: 45, type: 'مكية', page: 518 },
    { id: 51, name: 'الذاريات', englishName: 'Adh-Dhariyat', ayahs: 60, type: 'مكية', page: 520 },
    { id: 52, name: 'الطور', englishName: 'At-Tur', ayahs: 49, type: 'مكية', page: 523 },
    { id: 53, name: 'النجم', englishName: 'An-Najm', ayahs: 62, type: 'مكية', page: 526 },
    { id: 54, name: 'القمر', englishName: 'Al-Qamar', ayahs: 55, type: 'مكية', page: 528 },
    { id: 55, name: 'الرحمن', englishName: 'Ar-Rahman', ayahs: 78, type: 'مدنية', page: 531 },
    { id: 56, name: 'الواقعة', englishName: 'Al-Waqi\'ah', ayahs: 96, type: 'مكية', page: 534 },
    { id: 57, name: 'الحديد', englishName: 'Al-Hadid', ayahs: 29, type: 'مدنية', page: 537 },
    { id: 58, name: 'المجادلة', englishName: 'Al-Mujadila', ayahs: 22, type: 'مدنية', page: 542 },
    { id: 59, name: 'الحشر', englishName: 'Al-Hashr', ayahs: 24, type: 'مدنية', page: 545 },
    { id: 60, name: 'الممتحنة', englishName: 'Al-Mumtahanah', ayahs: 13, type: 'مدنية', page: 549 },
    { id: 61, name: 'الصف', englishName: 'As-Saff', ayahs: 14, type: 'مدنية', page: 551 },
    { id: 62, name: 'الجمعة', englishName: 'Al-Jumu\'ah', ayahs: 11, type: 'مدنية', page: 553 },
    { id: 63, name: 'المنافقون', englishName: 'Al-Munafiqun', ayahs: 11, type: 'مدنية', page: 554 },
    { id: 64, name: 'التغابن', englishName: 'At-Taghabun', ayahs: 18, type: 'مدنية', page: 556 },
    { id: 65, name: 'الطلاق', englishName: 'At-Talaq', ayahs: 12, type: 'مدنية', page: 558 },
    { id: 66, name: 'التحريم', englishName: 'At-Tahrim', ayahs: 12, type: 'مدنية', page: 560 },
    { id: 67, name: 'الملك', englishName: 'Al-Mulk', ayahs: 30, type: 'مكية', page: 562 },
    { id: 68, name: 'القلم', englishName: 'Al-Qalam', ayahs: 52, type: 'مكية', page: 564 },
    { id: 69, name: 'الحاقة', englishName: 'Al-Haqqah', ayahs: 52, type: 'مكية', page: 566 },
    { id: 70, name: 'المعارج', englishName: 'Al-Ma\'arij', ayahs: 44, type: 'مكية', page: 568 },
    { id: 71, name: 'نوح', englishName: 'Nuh', ayahs: 28, type: 'مكية', page: 570 },
    { id: 72, name: 'الجن', englishName: 'Al-Jinn', ayahs: 28, type: 'مكية', page: 572 },
    { id: 73, name: 'المزمل', englishName: 'Al-Muzzammil', ayahs: 20, type: 'مكية', page: 574 },
    { id: 74, name: 'المدثر', englishName: 'Al-Muddaththir', ayahs: 56, type: 'مكية', page: 575 },
    { id: 75, name: 'القيامة', englishName: 'Al-Qiyamah', ayahs: 40, type: 'مكية', page: 577 },
    { id: 76, name: 'الإنسان', englishName: 'Al-Insan', ayahs: 31, type: 'مدنية', page: 578 },
    { id: 77, name: 'المرسلات', englishName: 'Al-Mursalat', ayahs: 50, type: 'مكية', page: 580 },
    { id: 78, name: 'النبإ', englishName: 'An-Naba', ayahs: 40, type: 'مكية', page: 582 },
    { id: 79, name: 'النازعات', englishName: 'An-Nazi\'at', ayahs: 46, type: 'مكية', page: 583 },
    { id: 80, name: 'عبس', englishName: '\'Abasa', ayahs: 42, type: 'مكية', page: 585 },
    { id: 81, name: 'التكوير', englishName: 'At-Takwir', ayahs: 29, type: 'مكية', page: 586 },
    { id: 82, name: 'الانفطار', englishName: 'Al-Infitar', ayahs: 19, type: 'مكية', page: 587 },
    { id: 83, name: 'المطففين', englishName: 'Al-Mutaffifin', ayahs: 36, type: 'مكية', page: 587 },
    { id: 84, name: 'الانشقاق', englishName: 'Al-Inshiqaq', ayahs: 25, type: 'مكية', page: 589 },
    { id: 85, name: 'البروج', englishName: 'Al-Buruj', ayahs: 22, type: 'مكية', page: 590 },
    { id: 86, name: 'الطارق', englishName: 'At-Tariq', ayahs: 17, type: 'مكية', page: 591 },
    { id: 87, name: 'الأعلى', englishName: 'Al-A\'la', ayahs: 19, type: 'مكية', page: 591 },
    { id: 88, name: 'الغاشية', englishName: 'Al-Ghashiyah', ayahs: 26, type: 'مكية', page: 592 },
    { id: 89, name: 'الفجر', englishName: 'Al-Fajr', ayahs: 30, type: 'مكية', page: 593 },
    { id: 90, name: 'البلد', englishName: 'Al-Balad', ayahs: 20, type: 'مكية', page: 594 },
    { id: 91, name: 'الشمس', englishName: 'Ash-Shams', ayahs: 15, type: 'مكية', page: 595 },
    { id: 92, name: 'الليل', englishName: 'Al-Layl', ayahs: 21, type: 'مكية', page: 595 },
    { id: 93, name: 'الضحى', englishName: 'Ad-Duha', ayahs: 11, type: 'مكية', page: 596 },
    { id: 94, name: 'الشرح', englishName: 'Ash-Sharh', ayahs: 8, type: 'مكية', page: 596 },
    { id: 95, name: 'التين', englishName: 'At-Tin', ayahs: 8, type: 'مكية', page: 597 },
    { id: 96, name: 'العلق', englishName: 'Al-\'Alaq', ayahs: 19, type: 'مكية', page: 597 },
    { id: 97, name: 'القدر', englishName: 'Al-Qadr', ayahs: 5, type: 'مكية', page: 598 },
    { id: 98, name: 'البينة', englishName: 'Al-Bayyinah', ayahs: 8, type: 'مدنية', page: 598 },
    { id: 99, name: 'الزلزلة', englishName: 'Az-Zalzalah', ayahs: 8, type: 'مدنية', page: 599 },
    { id: 100, name: 'العاديات', englishName: 'Al-\'Adiyat', ayahs: 11, type: 'مكية', page: 599 },
    { id: 101, name: 'القارعة', englishName: 'Al-Qari\'ah', ayahs: 11, type: 'مكية', page: 600 },
    { id: 102, name: 'التكاثر', englishName: 'At-Takathur', ayahs: 8, type: 'مكية', page: 600 },
    { id: 103, name: 'العصر', englishName: 'Al-\'Asr', ayahs: 3, type: 'مكية', page: 601 },
    { id: 104, name: 'الهمزة', englishName: 'Al-Humazah', ayahs: 9, type: 'مكية', page: 601 },
    { id: 105, name: 'الفيل', englishName: 'Al-Fil', ayahs: 5, type: 'مكية', page: 601 },
    { id: 106, name: 'قريش', englishName: 'Quraysh', ayahs: 4, type: 'مكية', page: 602 },
    { id: 107, name: 'الماعون', englishName: 'Al-Ma\'un', ayahs: 7, type: 'مكية', page: 602 },
    { id: 108, name: 'الكوثر', englishName: 'Al-Kawthar', ayahs: 3, type: 'مكية', page: 602 },
    { id: 109, name: 'الكافرون', englishName: 'Al-Kafirun', ayahs: 6, type: 'مكية', page: 603 },
    { id: 110, name: 'النصر', englishName: 'An-Nasr', ayahs: 3, type: 'مدنية', page: 603 },
    { id: 111, name: 'المسد', englishName: 'Al-Masad', ayahs: 5, type: 'مكية', page: 603 },
    { id: 112, name: 'الإخلاص', englishName: 'Al-Ikhlas', ayahs: 4, type: 'مكية', page: 604 },
    { id: 113, name: 'الفلق', englishName: 'Al-Falaq', ayahs: 5, type: 'مكية', page: 604 },
    { id: 114, name: 'الناس', englishName: 'An-Nas', ayahs: 6, type: 'مكية', page: 604 }
  ],

  // قراء القرآن المتاحون (معرفات متوافقة مع API التلاوات الصوتية)
  reciters: [
    { id: 'ar.alafasy', name: 'مشاري راشد العفاسي', sub: 'رواية حفص عن عاصم', mp3Server: 'https://server8.mp3quran.net/afs/' },
    { id: 'ar.abdulbasitmurattal', name: 'عبد الباسط عبد الصمد (مرتل)', sub: 'رواية حفص عن عاصم', mp3Server: 'https://server7.mp3quran.net/basit/' },
    { id: 'ar.minshawi', name: 'محمد صديق المنشاوي', sub: 'رواية حفص عن عاصم', mp3Server: 'https://server10.mp3quran.net/minsh/' },
    { id: 'ar.husary', name: 'محمود خليل الحصري', sub: 'رواية حفص عن عاصم', mp3Server: 'https://server13.mp3quran.net/husr/' },
    { id: 'ar.abdurrahmaansudais', name: 'عبد الرحمن السديس', sub: 'رواية حفص عن عاصم', mp3Server: 'https://server11.mp3quran.net/sds/' },
    { id: 'ar.mahermuaiqly', name: 'ماهر المعيقلي', sub: 'رواية حفص عن عاصم', mp3Server: 'https://server12.mp3quran.net/maher/' },
    { id: 'ar.ahmedajamy', name: 'أحمد بن علي العجمي', sub: 'رواية حفص عن عاصم', mp3Server: 'https://server10.mp3quran.net/ajm/' },
    { id: 'ar.shaatree', name: 'أبو بكر الشاطري', sub: 'رواية حفص عن عاصم', mp3Server: 'https://server11.mp3quran.net/shatri/' },
    { id: 'ar.hudhaify', name: 'علي بن عبد الرحمن الحذيفي', sub: 'رواية حفص عن عاصم', mp3Server: 'https://server9.mp3quran.net/hthfi/' },
    { id: 'ar.muhammadayyoub', name: 'محمد أيوب', sub: 'رواية حفص عن عاصم', mp3Server: 'https://server8.mp3quran.net/ayyub/' },
    { id: 'ar.saoodshuraym', name: 'سعود الشريم', sub: 'رواية حفص عن عاصم', mp3Server: 'https://server7.mp3quran.net/shur/' },
    { id: 'ea:khalefa_al_tunaiji_64kbps', name: 'خليفة الطنيجي (المصحف المعلم)', sub: 'حفص عن عاصم — تعليمي للتحفيظ', everyAyah: 'khalefa_al_tunaiji_64kbps' },
    { id: 'ea:warsh/warsh_ibrahim_aldosary_128kbps', name: 'إبراهيم الدوسري (رواية ورش)', sub: 'رواية ورش عن نافع (صوتي)', everyAyah: 'warsh/warsh_ibrahim_aldosary_128kbps' },
    { id: 'ea:warsh/warsh_Abdul_Basit_128kbps', name: 'عبد الباسط عبد الصمد (رواية ورش)', sub: 'رواية ورش عن نافع (صوتي)', everyAyah: 'warsh/warsh_Abdul_Basit_128kbps' }
  ],

  // ترجمات معاني القرآن الكريم (9 لغات عالمية موثقة — مثل برنامج آيات / Tanzil)
  translations: [
    { id: 'none', name: 'بدون ترجمة جانبية', dir: 'rtl', lang: 'ar' },
    { id: 'en.sahih', name: 'English — Sahih International', dir: 'ltr', lang: 'en' },
    { id: 'ur.jalandhry', name: 'اردو — فتح محمد جالندھری', dir: 'rtl', lang: 'ur' },
    { id: 'fr.hamidullah', name: 'Français — Muhammad Hamidullah', dir: 'ltr', lang: 'fr' },
    { id: 'id.indonesian', name: 'Bahasa Indonesia — Kemenag RI', dir: 'ltr', lang: 'id' },
    { id: 'tr.diyanet', name: 'Türkçe — Diyanet İşleri', dir: 'ltr', lang: 'tr' },
    { id: 'ru.kuliev', name: 'Русский — Эльмир Кулиев', dir: 'ltr', lang: 'ru' },
    { id: 'bn.bengali', name: 'বাংলা — মুহিউদ্দীন খান', dir: 'ltr', lang: 'bn' },
    { id: 'de.bubenheim', name: 'Deutsch — Bubenheim & Elyas', dir: 'ltr', lang: 'de' },
    { id: 'es.cortes', name: 'Español — Julio Cortés', dir: 'ltr', lang: 'es' }
  ],

  // الترجمات الصوتية المسموعة بعد الآية (EveryAyah — مثل برنامج آيات)
  audioTranslations: [
    { id: 'none', name: 'بدون ترجمة صوتية', folder: '' },
    { id: 'en', name: 'English (Ibrahim Walk — Sahih Int.)', folder: 'English/Sahih_Intnl_Ibrahim_Walk_192kbps' },
    { id: 'ur', name: 'اردو (شمشاد علی خان)', folder: 'translations/urdu_shamshad_ali_khan_46kbps' }
  ],

  // إصدارات المصحف
  quranEditions: [
    { id: 'quran-uthmani', name: 'الرسم العثماني (حفص)' },
    { id: 'quran-tajweed', name: 'مصحف التجويد الملون' },
    { id: 'quran-simple', name: 'الرسم الإملائي المبسط' },
    { id: 'quran-uthmani-quran-academy', name: 'مصحف مجمع الملك فهد' }
  ],

  // التفاسير والترجمات المتاحة
  tafsirs: [
    { id: 'ar.muyassar', name: 'التفسير الميسر' },
    { id: 'ar.jalalayn', name: 'تفسير الجلالين' },
    { id: 'cdn:ar-tafsir-ibn-kathir', name: 'تفسير ابن كثير' },
    { id: 'cdn:ar-tafsir-al-tabari', name: 'تفسير الطبري' },
    { id: 'cdn:ar-tafsir-al-mukhtasar', name: 'المختصر في التفسير' },
    { id: 'cdn:ar-tafseer-al-saddi', name: 'تفسير السعدي' },
    { id: 'cdn:ar-tafseer-al-qurtubi', name: 'تفسير القرطبي' },
    { id: 'cdn:ar-tafsir-al-baghawi', name: 'تفسير البغوي' },
    { id: 'ar.waseet', name: 'التفسير الوسيط' },
    { id: 'cdn:ar-tafseer-tahrir-al-tanwir', name: 'التحرير والتنوير (ابن عاشور)' },
    { id: 'cdn:al-i-rab-al-muyassar', name: 'إعراب القرآن الكريم' },
    { id: 'en.sahih', name: 'English Translation (Sahih International)' }
  ],

  // أجزاء القرآن الكريم الـ 30
  juzList: [
    { id: 1, name: 'الجزء الأول', start: 'الفاتحة: 1', page: 1 },
    { id: 2, name: 'الجزء الثاني', start: 'البقرة: 142', page: 22 },
    { id: 3, name: 'الجزء الثالث', start: 'البقرة: 253', page: 42 },
    { id: 4, name: 'الجزء الرابع', start: 'آل عمران: 93', page: 62 },
    { id: 5, name: 'الجزء الخامس', start: 'النساء: 24', page: 82 },
    { id: 6, name: 'الجزء السادس', start: 'النساء: 148', page: 102 },
    { id: 7, name: 'الجزء السابع', start: 'المائدة: 82', page: 121 },
    { id: 8, name: 'الجزء الثامن', start: 'الأنعام: 111', page: 142 },
    { id: 9, name: 'الجزء التاسع', start: 'الأعراف: 88', page: 162 },
    { id: 10, name: 'الجزء العاشر', start: 'الأنفال: 41', page: 182 },
    { id: 11, name: 'الجزء الحادي عشر', start: 'التوبة: 93', page: 201 },
    { id: 12, name: 'الجزء الثاني عشر', start: 'هود: 6', page: 222 },
    { id: 13, name: 'الجزء الثالث عشر', start: 'يوسف: 53', page: 242 },
    { id: 14, name: 'الجزء الرابع عشر', start: 'الحجر: 1', page: 262 },
    { id: 15, name: 'الجزء الخامس عشر', start: 'الإسراء: 1', page: 282 },
    { id: 16, name: 'الجزء السادس عشر', start: 'الكهف: 75', page: 302 },
    { id: 17, name: 'الجزء السابع عشر', start: 'الأنبياء: 1', page: 322 },
    { id: 18, name: 'الجزء الثامن عشر', start: 'المؤمنون: 1', page: 342 },
    { id: 19, name: 'الجزء التاسع عشر', start: 'الفرقان: 21', page: 362 },
    { id: 20, name: 'الجزء العشرون', start: 'النمل: 56', page: 382 },
    { id: 21, name: 'الجزء الحادي والعشرون', start: 'العنكبوت: 46', page: 402 },
    { id: 22, name: 'الجزء الثاني والعشرون', start: 'الأحزاب: 31', page: 422 },
    { id: 23, name: 'الجزء الثالث والعشرون', start: 'يس: 28', page: 442 },
    { id: 24, name: 'الجزء الرابع والعشرون', start: 'الزمر: 32', page: 462 },
    { id: 25, name: 'الجزء الخامس والعشرون', start: 'فصلت: 47', page: 482 },
    { id: 26, name: 'الجزء السادس والعشرون', start: 'الأحقاف: 1', page: 502 },
    { id: 27, name: 'الجزء السابع والعشرون', start: 'الذاريات: 31', page: 522 },
    { id: 28, name: 'الجزء الثامن والعشرون', start: 'المجادلة: 1', page: 542 },
    { id: 29, name: 'الجزء التاسع والعشرون', start: 'الملك: 1', page: 562 },
    { id: 30, name: 'الجزء الثلاثون', start: 'النبأ: 1', page: 582 }
  ],

  // دليل ألوان التجويد
  tajweedRules: [
    { code: 'g', name: 'غنة (نون وميم مشددتان)', color: '#22c55e', desc: 'تُخرج من الخيشوم بمقدار حركتين في النون والميم المشددتين.' },
    { code: 'f', name: 'إخفاء حقيقي وشفوي', color: '#f472b6', desc: 'نطق النون الساكنة أو التنوين أو الميم الساكنة بصفة بين الإظهار والإدغام مع غنة.' },
    { code: 'a', name: 'إدغام (بغنة وبغير غنة)', color: '#14b8a6', desc: 'إدخال حرف ساكن في حرف متحرك بحيث يصيران حرفاً واحداً مشدداً.' },
    { code: 'q', name: 'قلقلة (قطب جد)', color: '#38bdf8', desc: 'اضطراب الصوت عند النطق بأحد حروف (ق ط ب ج د) حال سكونها.' },
    { code: 'm', name: 'مد لازم / متصل / منفصل', color: '#ef4444', desc: 'إطالة الصوت بحرف المد بمقدار 4 أو 5 أو 6 حركات حسب نوع المد.' },
    { code: 'p', name: 'مد عارض للسكون', color: '#fb923c', desc: 'مد الحرف قبل الأخير عند الوقف بمقدار 2 أو 4 أو 6 حركات.' },
    { code: 'n', name: 'مد طبيعي / خنجري', color: '#eab308', desc: 'مد بمقدار حركتين فقط دون همز أو سكون بعده.' },
    { code: 'i', name: 'إقلاب', color: '#ec4899', desc: 'قلب النون الساكنة أو التنوين ميماً مخفاة عند الباء مع الغنة.' },
    { code: 'h', name: 'همزة وصل / لام شمسية / صامت', color: '#94a3b8', desc: 'حروف تُكتب ولا تُنطق في الوصل أو الإدغام.' }
  ],

  // طرق حساب مواقيت الصلاة المعتمدة عالمياً (AlAdhan API)
  prayerMethods: {
    5: 'الهيئة المصرية العامة للمساحة (مصر)',
    4: 'جامعة أم القرى (مكة المكرمة)',
    3: 'رابطة العالم الإسلامي (عالمي)',
    2: 'الجمعية الإسلامية بأمريكا الشمالية (ISNA)',
    8: 'دائرة الشؤون الإسلامية بدبي (الإمارات)',
    9: 'وزارة الأوقاف الكويتية (الكويت)',
    10: 'قطر (التقويم القطري)',
    11: 'مجلس الشؤون الإسلامية (سنغافورة)',
    12: 'اتحاد المنظمات الإسلامية (فرنسا)',
    13: 'رئاسة الشؤون الدينية (تركيا)',
    14: 'الإدارة الدينية (روسيا)',
    17: 'إدارة التنمية الإسلامية (ماليزيا JAKIM)',
    18: 'وزارة الشؤون الدينية (تونس)',
    19: 'وزارة الشؤون الدينية (الجزائر)',
    20: 'وزارة الشؤون الدينية (إندونيسيا)',
    21: 'وزارة الأوقاف والشؤون الإسلامية (المغرب)',
    23: 'وزارة الأوقاف (الأردن وفلسطين)'
  },

  // المدن المعتمدة محلياً وعالمياً للوصول السريع وبحث الخريطة
  cities: [
    // محافظات مصر
    { id: 'mansoura', name: 'المنصورة، مصر', lat: 31.0409, lng: 31.3785, method: 5 },
    { id: 'cairo', name: 'القاهرة، مصر', lat: 30.0444, lng: 31.2357, method: 5 },
    { id: 'giza', name: 'الجيزة، مصر', lat: 30.0131, lng: 31.2089, method: 5 },
    { id: 'alex', name: 'الإسكندرية، مصر', lat: 31.2001, lng: 29.9187, method: 5 },
    { id: 'tanta', name: 'طنطا، مصر', lat: 30.7865, lng: 31.0004, method: 5 },
    { id: 'zagazig', name: 'الزقازيق، مصر', lat: 30.5877, lng: 31.5020, method: 5 },
    { id: 'mahalla', name: 'المحلة الكبرى، مصر', lat: 30.9706, lng: 31.1669, method: 5 },
    { id: 'damietta', name: 'دمياط، مصر', lat: 31.4175, lng: 31.8144, method: 5 },
    { id: 'portsaid', name: 'بورسعيد، مصر', lat: 31.2653, lng: 32.3019, method: 5 },
    { id: 'ismailia', name: 'الإسماعيلية، مصر', lat: 30.5965, lng: 32.2715, method: 5 },
    { id: 'suez', name: 'السويس، مصر', lat: 29.9668, lng: 32.5498, method: 5 },
    { id: 'banha', name: 'بنها، مصر', lat: 30.4660, lng: 31.1848, method: 5 },
    { id: 'shebin', name: 'شبين الكوم، مصر', lat: 30.5503, lng: 31.0106, method: 5 },
    { id: 'kafrsheikh', name: 'كفر الشيخ، مصر', lat: 31.1107, lng: 30.9388, method: 5 },
    { id: 'damanhur', name: 'دمنهور، مصر', lat: 31.0379, lng: 30.4726, method: 5 },
    { id: 'fayoum', name: 'الفيوم، مصر', lat: 29.3084, lng: 30.8428, method: 5 },
    { id: 'benisuef', name: 'بني سويف، مصر', lat: 29.0661, lng: 31.0994, method: 5 },
    { id: 'minya', name: 'المنيا، مصر', lat: 28.0871, lng: 30.7618, method: 5 },
    { id: 'asyut', name: 'أسيوط، مصر', lat: 27.1783, lng: 31.1859, method: 5 },
    { id: 'sohag', name: 'سوهاج، مصر', lat: 26.5569, lng: 31.6948, method: 5 },
    { id: 'qena', name: 'قنا، مصر', lat: 26.1551, lng: 32.7160, method: 5 },
    { id: 'luxor', name: 'الأقصر، مصر', lat: 25.6872, lng: 32.6396, method: 5 },
    { id: 'aswan', name: 'أسوان، مصر', lat: 24.0889, lng: 32.8998, method: 5 },
    { id: 'hurghada', name: 'الغردقة، مصر', lat: 27.2579, lng: 33.8116, method: 5 },
    { id: 'sharm', name: 'شرم الشيخ، مصر', lat: 27.9158, lng: 34.3300, method: 5 },
    { id: 'matruh', name: 'مرسى مطروح، مصر', lat: 31.3543, lng: 27.2373, method: 5 },
    // السعودية والخليج والشام والعراق وشمال أفريقيا
    { id: 'makkah', name: 'مكة المكرمة، السعودية', lat: 21.4225, lng: 39.8262, method: 4 },
    { id: 'madinah', name: 'المدينة المنورة، السعودية', lat: 24.4672, lng: 39.6111, method: 4 },
    { id: 'riyadh', name: 'الرياض، السعودية', lat: 24.7136, lng: 46.6753, method: 4 },
    { id: 'jeddah', name: 'جدة، السعودية', lat: 21.4858, lng: 39.1925, method: 4 },
    { id: 'dammam', name: 'الدمام، السعودية', lat: 26.4207, lng: 50.0888, method: 4 },
    { id: 'dubai', name: 'دبي، الإمارات', lat: 25.2048, lng: 55.2708, method: 8 },
    { id: 'abudhabi', name: 'أبوظبي، الإمارات', lat: 24.4539, lng: 54.3773, method: 8 },
    { id: 'doha', name: 'الدوحة، قطر', lat: 25.2854, lng: 51.5310, method: 10 },
    { id: 'kuwait', name: 'مدينة الكويت، الكويت', lat: 29.3759, lng: 47.9774, method: 9 },
    { id: 'manama', name: 'المنامة، البحرين', lat: 26.2285, lng: 50.5860, method: 8 },
    { id: 'muscat', name: 'مسقط، عُمان', lat: 23.5880, lng: 58.3829, method: 8 },
    { id: 'amman', name: 'عمّان، الأردن', lat: 31.9454, lng: 35.9284, method: 23 },
    { id: 'quds', name: 'القدس، فلسطين', lat: 31.7683, lng: 35.2137, method: 23 },
    { id: 'damascus', name: 'دمشق، سوريا', lat: 33.5138, lng: 36.2765, method: 3 },
    { id: 'beirut', name: 'بيروت، لبنان', lat: 33.8938, lng: 35.5018, method: 3 },
    { id: 'baghdad', name: 'بغداد، العراق', lat: 33.3152, lng: 44.3661, method: 3 },
    { id: 'sanaa', name: 'صنعاء، اليمن', lat: 15.3694, lng: 44.1910, method: 4 },
    { id: 'khartoum', name: 'الخرطوم، السودان', lat: 15.5007, lng: 32.5599, method: 5 },
    { id: 'tripoli', name: 'طرابلس، ليبيا', lat: 32.8872, lng: 13.1913, method: 5 },
    { id: 'tunis', name: 'تونس، تونس', lat: 36.8065, lng: 10.1815, method: 18 },
    { id: 'algiers', name: 'الجزائر، الجزائر', lat: 36.7538, lng: 3.0588, method: 19 },
    { id: 'rabat', name: 'الرباط، المغرب', lat: 34.0209, lng: -6.8416, method: 21 },
    { id: 'casablanca', name: 'الدار البيضاء، المغرب', lat: 33.5731, lng: -7.5898, method: 21 },
    // مدن العالم
    { id: 'istanbul', name: 'إسطنبول، تركيا', lat: 41.0082, lng: 28.9784, method: 13 },
    { id: 'ankara', name: 'أنقرة، تركيا', lat: 39.9334, lng: 32.8597, method: 13 },
    { id: 'london', name: 'لندن، المملكة المتحدة', lat: 51.5074, lng: -0.1278, method: 3 },
    { id: 'paris', name: 'باريس، فرنسا', lat: 48.8566, lng: 2.3522, method: 12 },
    { id: 'berlin', name: 'برلين، ألمانيا', lat: 52.5200, lng: 13.4050, method: 3 },
    { id: 'amsterdam', name: 'أمستردام، هولندا', lat: 52.3676, lng: 4.9041, method: 3 },
    { id: 'madrid', name: 'مدريد، إسبانيا', lat: 40.4168, lng: -3.7038, method: 3 },
    { id: 'rome', name: 'روما، إيطاليا', lat: 41.9028, lng: 12.4964, method: 3 },
    { id: 'moscow', name: 'موسكو، روسيا', lat: 55.7558, lng: 37.6173, method: 14 },
    { id: 'kuala_lumpur', name: 'كوالالمبور، ماليزيا', lat: 3.1390, lng: 101.6869, method: 17 },
    { id: 'jakarta', name: 'جاكرتا، إندونيسيا', lat: -6.2088, lng: 106.8456, method: 20 },
    { id: 'karachi', name: 'كراتشي، باكستان', lat: 24.8607, lng: 67.0011, method: 1 },
    { id: 'newyork', name: 'نيويورك، أمريكا', lat: 40.7128, lng: -74.0060, method: 2 },
    { id: 'toronto', name: 'تورونتو، كندا', lat: 43.6532, lng: -79.3832, method: 2 },
    { id: 'tokyo', name: 'طوكيو، اليابان', lat: 35.6762, lng: 139.6503, method: 3 },
    { id: 'sydney', name: 'سيدني، أستراليا', lat: -33.8688, lng: 151.2093, method: 3 }
  ],

  // صيغ التسبيح والأذكار
  tasbihPhrases: [
    { text: 'سُبْحَانَ اللَّهِ', target: 33 },
    { text: 'الْحَمْدُ لِلَّهِ', target: 33 },
    { text: 'لاَ إِلَهَ إِلاَّ اللَّهُ', target: 100 },
    { text: 'اللَّهُ أَكْبَرُ', target: 34 },
    { text: 'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ', target: 100 },
    { text: 'اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ', target: 100 },
    { text: 'لاَ حَوْلَ وَلاَ قُوَّةَ إِلاَّ بِاللَّهِ', target: 100 },
    { text: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ', target: 100 },
    { text: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ', target: 100 },
    { text: 'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ', target: 100 },
    { text: 'لاَ إِلَهَ إِلاَّ أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ', target: 100 }
  ],

  // محتوى يومي متجدد (حديث، آية، قصة، دعاء) يتبدل يومياً
  dailyContent: [
    {
      hadith: {
        text: '«الطُّهُورُ شَطْرُ الإِيمَانِ، وَالْحَمْدُ لِلَّهِ تَمْلأُ الْمِيزَانَ، وَسُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ تَمْلآنِ - أَوْ تَمْلأُ - مَا بَيْنَ السَّمَاوَاتِ وَالأَرْضِ»',
        source: 'رواه مسلم',
        explanation: 'الطهارة نصف الإيمان، والثناء على الله بحمده يملأ ميزان العبد بالحسنات يوم القيامة، وذكر الله يعمر الكون بالبركة والنور.'
      },
      ayah: {
        text: '﴿فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ﴾',
        surah: 'البقرة: 152',
        surahId: 2,
        tafseer: 'من يذكر الله في ملأ وطاعة يذكره الله في ملأ خير منهم، والشكر قيد النعم وضمان استمرارها.'
      },
      story: {
        title: 'صدق كعب بن مالك رضي الله عنه',
        body: 'تخلف كعب عن غزوة تبوك بلا عذر، فلما قدم النبي ﷺ لم يعتذر بالأعذار الكاذبة كالمنافقين، بل صدق وقال: يا رسول الله، ما كان لي من عذر. فقوطع خمسين ليلة حتى ضاقت عليه الأرض بما رحبت، فأنزل الله توبته في القرآن الكريم جزاء صدقه.',
        lesson: 'الصدق منجاة، وإن كان في أوله مشقة فإن عاقبته الفرح الأبدي ورضوان الله.'
      },
      dua: {
        text: 'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَاماً',
        source: 'الفرقان: 74'
      }
    },
    {
      hadith: {
        text: '«مَنْ سَلَكَ طَرِيقاً يَلْتَمِسُ فِيهِ عِلْماً سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقاً إِلَى الْجَنَّةِ»',
        source: 'رواه مسلم',
        explanation: 'السعي في طلب العلوم النافعة، وعلى رأسها علوم الشريعة والقرآن، سبب من أسباب تيسير الدخول إلى الجنة.'
      },
      ayah: {
        text: '﴿أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ﴾',
        surah: 'الرعد: 28',
        surahId: 13,
        tafseer: 'لا تسكن النفوس الحائرة ولا ترتاح القلوب القلقة إلا حين تلوذ بذكر الله والقرآن واستشعار قربه.'
      },
      story: {
        title: 'إخلاص أبي طلحة الأنصاري وبستان بيرحاء',
        body: 'لما نزل قول الله تعالى: ﴿لَن تَنَالُوا الْبِرَّ حَتَّىٰ تُنفِقُوا مِمَّا تُحِبُّونَ﴾ جاء أبو طلحة إلى النبي ﷺ وقال: يا رسول الله، إن أحب أموالي إليَّ بيرحاء (بستان عظيم فيه ماء عذب)، وإنها صدقة لله أرجو برها وذخرها عند الله، فاجعلها يا رسول الله حيث أراك الله.',
        lesson: 'أعظم العطاء ما تقدمه لله وأنت تحبه، والتجارة مع الله هي التجارة الرابحة التي لا تبور.'
      },
      dua: {
        text: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى',
        source: 'دعاء نبوي شريف'
      }
    },
    {
      hadith: {
        text: '«خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ»',
        source: 'رواه البخاري',
        explanation: 'أفضل الناس وأرفعهم قدراً عند الله هم أهل القرآن الذين يتعلمون تلاوته وتدبره والعمل به ثم ينقلونه لغيرهم.'
      },
      ayah: {
        text: '﴿وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا ۝ وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ﴾',
        surah: 'الطلاق: 2-3',
        surahId: 65,
        tafseer: 'من راقب الله والتزم أوامره واجتنب نواهيه يسر الله له كل ضيق وفتح له أبواب الرزق من طرق لا تخطر على باله.'
      },
      story: {
        title: 'ثبات بلال بن رباح رضي الله عنه',
        body: 'عُذب بلال في رمضاء مكة الحارقة ووُضع الصخر العظيم على صدره ليترك دينه، فكان يردد كلمة واحدة تهز الجبال: أحدٌ أحد. فأكرمه الله بالعتق على يد أبي بكر الصديق، وصار مؤذن رسول الله ﷺ الذي يُسمع قرع نعليه في الجنة.',
        lesson: 'الثبات على المبدأ في الشدائد يرفع صاحبه في الدنيا والآخرة.'
      },
      dua: {
        text: 'يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ',
        source: 'رواه الترمذي'
      }
    },
    {
      hadith: {
        text: '«عَجَباً لأَمْرِ الْمُؤْمِنِ، إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ، وَلَيْسَ ذَاكَ لأَحَدٍ إِلاَّ لِلْمُؤْمِنِ، إِنْ أَصَابَتْهُ سَرَّاءُ شَكَرَ فَكَانَ خَيْراً لَهُ، وَإِنْ أَصَابَتْهُ ضَرَّاءُ صَبَرَ فَكَانَ خَيْراً لَهُ»',
        source: 'رواه مسلم',
        explanation: 'المؤمن رابح في كل أحواله؛ ففي النعمة يرتقي بالشكر، وفي البلاء يعلو بالصبر والرضا.'
      },
      ayah: {
        text: '﴿إِنَّ مَعَ الْعُسْرِ يُسْرًا﴾',
        surah: 'الشرح: 6',
        surahId: 94,
        tafseer: 'بشارة ربانية مؤكدة بأن الفرج مقارن للشدة، ولن يغلب عسرٌ يسرين.'
      },
      story: {
        title: 'أمانة الراعي في عهد عمر بن الخطاب',
        body: 'مرّ عبد الله بن عمر رضي الله عنهما براعي غنم، فأراد أن يختبر أمانته فقال له: بعني شاةً من هذا الغنم. قال الراعي: ليست لي، إنها لمولاي. فقال ابن عمر: قل لمولاك أكلها الذئب! فصاح الراعي: فأين الله؟ فبكى ابن عمر واشترى الراعي وأعتقه واشترى له الغنم.',
        lesson: 'مراقبة الله في الخلوات هي حقيقة التقوى ومفتاح البركة والعتق.'
      },
      dua: {
        text: 'اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ',
        source: 'رواه أبو داود'
      }
    },
    {
      hadith: {
        text: '«اقْرَءُوا الْقُرْآنَ فَإِنَّهُ يَأْتِي يَوْمَ الْقِيَامَةِ شَفِيعاً لأَصْحَابِهِ»',
        source: 'رواه مسلم',
        explanation: 'المواظبة على تلاوة القرآن وتدبره والعمل بما فيه تجعل القرآن شفيعاً لصاحبه يوم العرض على الله.'
      },
      ayah: {
        text: '﴿وَقُل رَّبِّ زِدْنِي عِلْمًا﴾',
        surah: 'طه: 114',
        surahId: 20,
        tafseer: 'لم يأمر الله نبيه ﷺ بطلب الزيادة من شيء إلا من العلم النافع، لما فيه من رفعة وإيمان.'
      },
      story: {
        title: 'رفق النبي ﷺ بالأعرابي في المسجد',
        body: 'دخل أعرابي المسجد وبال في ناحية منه، فزجره الصحابة، فنهاهم النبي ﷺ وقال: لا تزرموه، ثم دعا بدلو من ماء فأهريق عليه، ثم ناداه برفق وعلمه أن المساجد إنما هي لذكر الله والصلاة وقراءة القرآن، فدعا الأعرابي: اللهم ارحمني ومحمداً ولا ترحم معنا أحداً.',
        lesson: 'الرفق واللين في الدعوة والتعليم يفتحان مغاليق القلوب.'
      },
      dua: {
        text: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
        source: 'البقرة: 201'
      }
    },
    {
      hadith: {
        text: '«أَحَبُّ الأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ»',
        source: 'متفق عليه',
        explanation: 'المداومة على ورد ثابت من القرآن أو الذكر أو الصدقة وإن كان قليلاً أحب عند الله من عمل كثير ينقطع صاحبه عنه.'
      },
      ayah: {
        text: '﴿وَاصْبِرْ فَإِنَّ اللَّهَ لَا يُضِيعُ أَجْرَ الْمُحْسِنِينَ﴾',
        surah: 'هود: 115',
        surahId: 11,
        tafseer: 'تسلية وتثبيت لكل سائر على طريق الخير بأن إحسانه وصبره محفوظان عند الله ولا يضيع منهما مثقال ذرة.'
      },
      story: {
        title: 'قصة أصحاب الغار الثلاثة والعمل الخالص',
        body: 'انطبقت صخرة على ثلاثة رجال في غار، فتوسل كل واحد منهم بأخلص عمل عمله لله: الأول ببره بوالديه، والثاني بعفته وخوفه من الله، والثالث بحفظه أمانة أجير عنده وتنميتها، فانفرجت الصخرة عنهم وخرجوا يمشون.',
        lesson: 'الأعمال الصالحة الخالصة تكون ذخراً للعبد وتنجيه في أشد الكربات.'
      },
      dua: {
        text: 'اللَّهُمَّ اغْفِرْ لِي ذَنْبِي كُلَّهُ، دِقَّهُ وَجِلَّهُ، وَأَوَّلَهُ وَآخِرَهُ، وَعَلَانِيَتَهُ وَسِرَّهُ',
        source: 'رواه مسلم'
      }
    },
    {
      hadith: {
        text: '«مَنْ قَرَأَ حَرْفاً مِنْ كِتَابِ اللَّهِ فَلَهُ بِهِ حَسَنَةٌ، وَالْحَسَنَةُ بِعَشْرِ أَمْثَالِهَا»',
        source: 'رواه الترمذي',
        explanation: 'فضل عظيم لقارئ القرآن الكريم؛ فكل حرف يقرؤه يُضاعف له بعشر حسنات دون نقصان.'
      },
      ayah: {
        text: '﴿إِنَّ هَٰذَا الْقُرْآنَ يَهْدِي لِلَّتِي هِيَ أَقْوَمُ﴾',
        surah: 'الإسراء: 9',
        surahId: 17,
        tafseer: 'القرآن الكريم يرشد البشرية إلى أعدل الطرق وأصلحها في العقيدة والأخلاق والمعاملات.'
      },
      story: {
        title: 'حلم الأحنف بن قيس وكظم الغيظ',
        body: 'شتم رجلٌ الأحنفَ بن قيس وتبعه حتى اقترب من حيه، فوقف الأحنف وقال له: يا هذا، إن كان بقي في نفسك شيء فهاته ها هنا، فإني أخاف إن دخلت الحي أن يسمعك سفهاء قومي فيؤذوك!',
        lesson: 'كظم الغيظ والحلم عند القدرة من شيم الكبار وأهل الإيمان.'
      },
      dua: {
        text: 'رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي',
        source: 'طه: 25-26'
      }
    },
    {
      hadith: {
        text: '«مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلْيَقُلْ خَيْراً أَوْ لِيَصْمُتْ»',
        source: 'متفق عليه (البخاري ومسلم)',
        explanation: 'ضبط اللسان علامة كمال الإيمان؛ فلا ينطق المؤمن إلا بكلمة طيبة أو نصيحة نافعة أو يصمت عن اللغو والأذى.'
      },
      ayah: {
        text: '﴿وَقُولُوا لِلنَّاسِ حُسْنًا﴾',
        surah: 'البقرة: 83',
        surahId: 2,
        tafseer: 'أمر رباني شامل بمخاطبة جميع الناس بأجمل الكلام وألطفه وألينه بلا غلظة ولا تجريح.'
      },
      story: {
        title: 'أبو بكر الصديق وكفالة مسطح بن أثاثة',
        body: 'كان أبو بكر الصديق رضي الله عنه ينفق على قريبه الفقير مسطح، فلما تكلم مسطح في حادثة الإفك أقسم أبو بكر ألا ينفق عليه أبداً، فنزل قول الله: ﴿وَلَا يَأْتَلِ أُولُو الْفَضْلِ مِنكُمْ... وَلْيَعْفُوا وَلْيَصْفَحُوا ۗ أَلَا تُحِبُّونَ أَن يَغْفِرَ اللَّهُ لَكُمْ﴾، فقال الصديق: بلى والله إني أحب أن يغفر الله لي، وأعاد النفقة إليه.',
        lesson: 'العفو والصفح عند المقدرة يجلب مغفرة الله ويصفي القلوب.'
      },
      dua: {
        text: 'رَبَّنَا اغْفِرْ لَنَا وَلِإِخْوَانِنَا الَّذِينَ سَبَقُونَا بِالْإِيمَانِ وَلَا تَجْعَلْ فِي قُلُوبِنَا غِلًّا لِّلَّذِينَ آمَنُوا',
        source: 'الحشر: 10'
      }
    },
    {
      hadith: {
        text: '«اتَّقِ اللَّهَ حَيْثُمَا كُنْتَ، وَأَتْبِعِ السَّيِّئَةَ الْحَسَنَةَ تَمْحُهَا، وَخَالِقِ النَّاسَ بِخُلُقٍ حَسَنٍ»',
        source: 'رواه الترمذي',
        explanation: 'وصية جامعة لحقوق الله وحقوق النفس وحقوق العباد: التقوى في السر والعلن، ومحو الذنب بالطاعة، وحسن الخلق مع الناس.'
      },
      ayah: {
        text: '﴿إِنَّ الْحَسَنَاتِ يُذْهِبْنَ السَّيِّئَاتِ﴾',
        surah: 'هود: 114',
        surahId: 11,
        tafseer: 'الصلوات والأعمال الصالحة تمحو صغائر الذنوب وتزيل أثرها من القلب والصحيفة.'
      },
      story: {
        title: 'حسان بن ثابت وشهادة الفاروق للخلق الجميل',
        body: 'دخل عمر بن الخطاب على بعض أمراء الشام فرأى تواضعهم في معايشهم وخدمتهم للناس، وكان عمر نفسه يتفقد الأرامل ليلاً ويحمل لهن الدقيق والزيت على ظهره وهو أمير المؤمنين، قائلاً: والله ما أريد أن ألقى الله وبي من مظالم العباد شيء.',
        lesson: 'القرب الحقيقي من الله يقاس بخشيته في السر والخدمة المتواضعة لعباده.'
      },
      dua: {
        text: 'اللَّهُمَّ آتِ نَفْسِي تَقْوَاهَا، وَزَكِّهَا أَنْتَ خَيْرُ مَنْ زَكَّاهَا، أَنْتَ وَلِيُّهَا وَمَوْلَاهَا',
        source: 'رواه مسلم'
      }
    },
    {
      hadith: {
        text: '«لاَ تَحْقِرَنَّ مِنَ الْمَعْرُوفِ شَيْئاً، وَلَوْ أَنْ تَلْقَى أَخَاكَ بِوَجْهٍ طَلْقٍ»',
        source: 'رواه مسلم',
        explanation: 'كل خير ولو كان صغيراً في أعين الناس كالابتسامة الصادقة والكلمة الطيبة له وزن عظيم عند الله.'
      },
      ayah: {
        text: '﴿فَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ﴾',
        surah: 'الزلزلة: 7',
        surahId: 99,
        tafseer: 'لا يضيع عند الله أدنى عمل صالح؛ بل يراه العبد مسروراً به في ميزانه يوم القيامة.'
      },
      story: {
        title: 'البسمة واللطف مع الأطفال في السنة النبوية',
        body: 'كان أنس بن مالك يروي أن النبي ﷺ كان يزور الأنصار فيسلم على صبيانهم ويمسح رؤوسهم ويدعو لهم بالبركة، بل وكان يمازح طفلاً صغيراً مات طائره فيقول له: يا أبا عمير، ما فعل النغير؟',
        lesson: 'الرحمة وجبر الخواطر سنة نبوية عظيمة تشمل الكبار والصغار.'
      },
      dua: {
        text: 'اللَّهُمَّ اهْدِنِي لِأَحْسَنِ الْأَخْلَاقِ لَا يَهْدِي لِأَحْسَنِهَا إِلَّا أَنْتَ',
        source: 'رواه مسلم'
      }
    },
    {
      hadith: {
        text: '«مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ، وَمَا زَادَ اللَّهُ عَبْداً بِعَفْوٍ إِلاَّ عِزّاً، وَمَا تَوَاضَعَ أَحَدٌ لِلَّهِ إِلاَّ رَفَعَهُ اللَّهُ»',
        source: 'رواه مسلم',
        explanation: 'ثلاث موازين إلهية تخالف أوهام البشر: الصدقة تزيد البركة، والعفو يزيد العزة، والتواضع لله سبب الرفعة.'
      },
      ayah: {
        text: '﴿وَمَا أَنفَقْتُم مِّن شَيْءٍ فَهُوَ يُخْلِفُهُ ۖ وَهُوَ خَيْرُ الرَّازِقِينَ﴾',
        surah: 'سبأ: 39',
        surahId: 34,
        tafseer: 'كل نفقة في سبيل الله يعوض الله صاحبها خيراً منها بركةً في المال وصحةً وسعادةً في الدنيا وثواباً في الآخرة.'
      },
      story: {
        title: 'سخاء عثمان بن عفان يوم قافلة المدينة',
        body: 'أصاب الناس قحط في المدينة فجاءت قافلة ضخمة لعثمان رضي الله عنه من الشام محملة بالقمح والزيت، فدفع له التجار أرباحاً مضاعفة، فقال: قد أعطاني الله بكل درهم عشراً، أشهدكم أني جعلتها صدقة لفقراء المدينة لله تعالى.',
        lesson: 'اليقين بموعود الله يجعل الإنفاق في الشدة راحةً وربحاً باقياً.'
      },
      dua: {
        text: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْماً نَافِعاً وَرِزْقاً طَيِّباً وَعَمَلاً مُتَقَبَّلاً',
        source: 'رواه ابن ماجه'
      }
    },
    {
      hadith: {
        text: '«يَسِّرُوا وَلاَ تُعَسِّرُوا، وَبَشِّرُوا وَلاَ تُنَفِّرُوا»',
        source: 'متفق عليه (البخاري ومسلم)',
        explanation: 'منهج الإسلام في التعليم والدعوة والمعاملة يقوم على التيسير بالحق وبعث الأمل والرجاء في قلوب الناس.'
      },
      ayah: {
        text: '﴿يُرِيدُ اللَّهُ بِكُمُ الْيُسْرَ وَلَا يُرِيدُ بِكُمُ الْعُسْرَ﴾',
        surah: 'البقرة: 185',
        surahId: 2,
        tafseer: 'شريعة الإسلام مبنية على السماحة ورفع الحرج والمشقة عن المكلفين في كل الأحكام.'
      },
      story: {
        title: 'وصية النبي ﷺ لمعاذ وأبي موسى عند إرسالهما لليمن',
        body: 'لما بعث النبي ﷺ معاذ بن جبل وأبا موسى الأشعري رضي الله عنهما إلى اليمن ليعلموا الناس الإسلام، أوصاهما قائلاً: يسرا ولا تعسرا، وبشرا ولا تنفرا، وتطاوعا ولا تختلفا، فانطلقا فأحبهما أهل اليمن وأسلموا طوعاً.',
        lesson: 'الوحدة والتيسير وحسن العرض مفاتيح نجاح أي دعوة أو عمل.'
      },
      dua: {
        text: 'رَبَّنَا لَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا',
        source: 'البقرة: 286'
      }
    },
    {
      hadith: {
        text: '«مَنْ أَحَبَّ أَنْ يُبْسَطَ لَهُ فِي رِزْقِهِ، وَيُنْسَأَ لَهُ فِي أَثَرِهِ، فَلْيَصِلْ رَحِمَهُ»',
        source: 'متفق عليه (البخاري ومسلم)',
        explanation: 'صلة الأقارب والأهل بالزيارة والسؤال والإحسان سبب مباشر للبركة في الرزق وطول العمر المقرون بالطاعة.'
      },
      ayah: {
        text: '﴿وَاعْبُدُوا اللَّهَ وَلَا تُشْرِكُوا بِهِ شَيْئًا ۖ وَبِالْوَالِدَيْنِ إِحْسَانًا وَبِذِي الْقُرْبَىٰ﴾',
        surah: 'النساء: 36',
        surahId: 4,
        tafseer: 'قرن الله تعالى توحيده بالإحسان إلى الوالدين والأقارب والجيران، مما يدل على عظم شأن الروابط الأسرية.'
      },
      story: {
        title: 'بر أويس القرني بأمه ودعاء الصالحين',
        body: 'أخبر النبي ﷺ أصحابه عن رجل من اليمن يُدعى أويساً القرني لم ير النبي ﷺ؛ إذ منعه بره بأمه العاجزة من السفر، وقال ﷺ: كان بأمه باراً، لو أقسم على الله لأبره، فمن استطاع منكم أن يستغفر له فليفعل.',
        lesson: 'بر الوالدين يبلغ بالعبد منزلةً عظيمة عند الله ولو لم يُعرف بين الناس.'
      },
      dua: {
        text: 'رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
        source: 'الإسراء: 24'
      }
    },
    {
      hadith: {
        text: '«لَا يَدْخُلُ الْجَنَّةَ مَنْ كَانَ فِي قَلْبِهِ مِثْقَالُ ذَرَّةٍ مِنْ كِبْرٍ»',
        source: 'رواه مسلم',
        explanation: 'الكبر بطر الحق (رده) وغمط الناس (احتقارهم)، وهو من أخطر أمراض القلوب التي تنافي العبودية لله.'
      },
      ayah: {
        text: '﴿وَعِبَادُ الرَّحْمَٰنِ الَّذِينَ يَمْشُونَ عَلَى الْأَرْضِ هَوْنًا﴾',
        surah: 'الفرقان: 63',
        surahId: 25,
        tafseer: 'أولى صفات عباد الرحمن هي التواضع والوقار والسكينة في مشيتهم وتواضعهم مع خلق الله.'
      },
      story: {
        title: 'تواضع النبي ﷺ يوم فتح مكة',
        body: 'دخل النبي ﷺ مكة فاتحاً منتصراً على رأس عشرة آلاف مجاهد، فلم يرفع رأسه زهواً أو تكبراً، بل طأطأ رأسه الشريف تواضعاً لله حتى كادت لحيته تمس رحل ناقته، متواضعاً شاكراً لربه.',
        lesson: 'كلما ارتفع شأن المسلم وعلا قدره زاد تواضعه وانكساره لله.'
      },
      dua: {
        text: 'رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَىٰ وَالِدَيَّ',
        source: 'النمل: 19'
      }
    },
    {
      hadith: {
        text: '«الرَّاحِمُونَ يَرْحَمُهُمُ الرَّحْمَنُ، ارْحَمُوا مَنْ فِي الأَرْضِ يَرْحَمْكُمْ مَنْ فِي السَّمَاءِ»',
        source: 'رواه أبو داود والترمذي',
        explanation: 'رحمة الخلق من بشر وحيوان وضعفاء سبب أصيل لنزول رحمة الله تعالى ولطفه بالعبد.'
      },
      ayah: {
        text: '﴿وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ﴾',
        surah: 'الأنبياء: 107',
        surahId: 21,
        tafseer: 'رسالة النبي ﷺ جاءت رحمة وهداية وسلاماً للعالمين في الدنيا والآخرة.'
      },
      story: {
        title: 'رجل سقى كلباً فغفر الله له',
        body: 'ذكر النبي ﷺ أن رجلاً اشتد عليه العطش في سفره فنزل بئراً فشرب، فلما خرج رأى كلباً يلهث يأكل الثرى من شدة العطش، فرجع البئر وملأ خفه ماءً وسقى الكلب، فشكر الله له ذلك وغفر له ذنوبه.',
        lesson: 'الرحمة بأضعف مخلوقات الله خالصةً لوجه الله تفتح أبواب المغفرة.'
      },
      dua: {
        text: 'رَبَّنَا آمَنَّا فَاغْفِرْ لَنَا وَارْحَمْنَا وَأَنتَ خَيْرُ الرَّاحِمِينَ',
        source: 'المؤمنون: 109'
      }
    },
    {
      hadith: {
        text: '«أَقْرَبُ مَا يَكُونُ الْعَبْدُ مِنْ رَبِّهِ وَهُوَ سَاجِدٌ، فَأَكْثِرُوا الدُّعَاءَ»',
        source: 'رواه مسلم',
        explanation: 'السجود أذل موضع يضع فيه العبد جبهته لله، وفيه ينال أعظم القرب والإجابة عند صدق الإقبال.'
      },
      ayah: {
        text: '﴿وَاسْجُدْ وَاقْتَرِب﴾',
        surah: 'العلق: 19',
        surahId: 96,
        tafseer: 'الصلة الحقيقية والقرب من الله تعالى تتحققان بالخضوع والخشوع في السجود.'
      },
      story: {
        title: 'ربيعة بن كعب ومرافقة النبي ﷺ في الجنة',
        body: 'كان ربيعة بن كعب الأسلمي رضي الله عنه يخدم النبي ﷺ، فقال له النبي ﷺ يوماً: سلني حاجتك. فقال ربيعة: أسألك مرافقتك في الجنة. فقال ﷺ: أو غير ذلك؟ قال: هو ذاك! فقال له النبي ﷺ: فأعنّي على نفسك بكثرة السجود.',
        lesson: 'علو الهمة في طلب الفردوس الأعلى يُعان عليه بكثرة الصلاة والسجود.'
      },
      dua: {
        text: 'اللَّهُمَّ اغْفِرْ لِي وَارْحَمْنِي وَاهْدِنِي وَعَافِنِي وَارْزُقْنِي',
        source: 'رواه مسلم'
      }
    },
    {
      hadith: {
        text: '«لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ»',
        source: 'متفق عليه (البخاري ومسلم)',
        explanation: 'صفاء القلب للمسلمين وتمني الخير لهم كما تحبه لنفسك من أركان الإيمان الكامل.'
      },
      ayah: {
        text: '﴿إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ فَأَصْلِحُوا بَيْنَ أَخَوَيْكُمْ﴾',
        surah: 'الحجرات: 10',
        surahId: 49,
        tafseer: 'الإيمان يربط المسلمين بأقوى رابطة أخوة توجب النصرة والإصلاح والمودة.'
      },
      story: {
        title: 'بشرى الجنة للصحابي صاحب القلب السليم',
        body: 'أخبر النبي ﷺ ثلاث مرات بأن رجلاً من الأنصار سيدخل من أهل الجنة، فبات عنده عبد الله بن عمرو ليراقب عبادته فلم يره كثير صيام ولا قيام، ثم سأله عن سر ذلك فقال: ما أبيت وفي صدري غلّ لأحد من المسلمين ولا أحسد أحداً على خير أعطاه الله إياه.',
        lesson: 'سلامة الصدر من الحسد والغل توصل صاحبها لأعلى المنازل عند الله.'
      },
      dua: {
        text: 'اللَّهُمَّ أَلِّفْ بَيْنَ قُلُوبِنَا وَأَصْلِحْ ذَاتَ بَيْنِنَا وَاهْدِنَا سُبُلَ السَّلَامِ',
        source: 'رواه أبو داود'
      }
    },
    {
      hadith: {
        text: '«سَبْعَةٌ يُظِلُّهُمُ اللَّهُ فِي ظِلِّهِ يَوْمَ لاَ ظِلَّ إِلاَّ ظِلُّهُ»',
        source: 'متفق عليه (البخاري ومسلم)',
        explanation: 'منهم شاب نشأ في عبادة ربه، ورجل قلبه معلق بالمساجد، ومتصدق أخفى صدقته، وذاكر لله خالياً ففاضت عيناه.'
      },
      ayah: {
        text: '﴿تَتَجَافَىٰ جُنُوبُهُمْ عَنِ الْمَضَاجِعِ يَدْعُونَ رَبَّهُمْ خَوْفًا وَطَمَعًا﴾',
        surah: 'السجدة: 16',
        surahId: 32,
        tafseer: 'أهل الإيمان يتركون لذة النوم للقيام بين يدي الله ودعائه في جوف الليل رغبةً في رحمته.'
      },
      story: {
        title: 'إخفاء الصدقة عند علي بن الحسين (زين العابدين)',
        body: 'كان علي بن الحسين يحمل أكياس الطعام ليلاً على ظهره ويضعها على أبواب المساكين في المدينة سراً، فلم يعلم أهل تلك البيوت من كان ينفق عليهم إلا بعد وفاته حين انقطع عنهم الطعام ورأوا أثر الحبال على ظهره.',
        lesson: 'العمل الخفي بينك وبين الله هو الأكثر إخلاصاً وأعظم أجراً يوم العرض.'
      },
      dua: {
        text: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ حُبَّكَ وَحُبَّ مَنْ يُحِبُّكَ وَحُبَّ عَمَلٍ يُقَرِّبُنِي إِلَى حُبِّكَ',
        source: 'رواه الترمذي'
      }
    },
    {
      hadith: {
        text: '«كَلِمَتَانِ خَفِيفَتَانِ عَلَى اللِّسَانِ، ثَقِيلَتَانِ فِي الْمِيزَانِ، حَبِيبَتَانِ إِلَى الرَّحْمَنِ: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ»',
        source: 'متفق عليه (البخاري ومسلم)',
        explanation: 'ذكر يسير لا يأخذ ثواني معدودة، لكنه يرجّح كفة الحسنات ويجلب محبة الرحمن.'
      },
      ayah: {
        text: '﴿فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ ۚ إِنَّهُ كَانَ تَوَّابًا﴾',
        surah: 'النصر: 3',
        surahId: 110,
        tafseer: 'ختام الأعمال والفتوحات يكون بالتسبيح والحمد والاستغفار تعبيراً عن التواضع والشكر لله.'
      },
      story: {
        title: 'فضل أم المؤمنين جويرية والتسبيح المضاعف',
        body: 'خرج النبي ﷺ من عند أم المؤمنين جويرية وهي تسبح في مصلاها، ثم عاد الضحى وهي ما زالت في مكانها، فعلمها أربع كلمات لو وزنت بما قالته لوزنتهن: «سبحان الله وبحمده، عدد خلقه، ورضا نفسه، وزنة عرشه، ومداد كلماته».',
        lesson: 'الذكر المأثور عن النبي ﷺ يجمع الأجور العظيمة بأيسر الألفاظ.'
      },
      dua: {
        text: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ عَدَدَ خَلْقِهِ وَرِضَا نَفْسِهِ وَزِنَةَ عَرْشِهِ وَمِدَادَ كَلِمَاتِهِ',
        source: 'رواه مسلم'
      }
    },
    {
      hadith: {
        text: '«الدُّعَاءُ هُوَ الْعِبَادَةُ»',
        source: 'رواه أبو داود والترمذي',
        explanation: 'الدعاء يظهر افتقار العبد التام لربه ويقينه أن الخزائن كلها بيد الله وحده.'
      },
      ayah: {
        text: '﴿وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ﴾',
        surah: 'البقرة: 186',
        surahId: 2,
        tafseer: 'لم يقل الله «فقل لهم إني قريب»، بل أجاب مباشرة بقوله «فإني قريب» لقرب الله من الداعين بلا واسطة.'
      },
      story: {
        title: 'دعاء سعد بن أبي وقاص واستجابة الله له',
        body: 'دعا النبي ﷺ لسعد بن أبي وقاص رضي الله عنه: «اللهم سدد رميته وأجب دعوته»، ثم أوصى سعداً بإطابة مطعمه من الحلال؛ فصار سعد مستجاب الدعوة لا يكاد يرفع يديه إلا استجاب الله له.',
        lesson: 'أكل الحلال واليقين في الله مفتاح إجابة الدعاء.'
      },
      dua: {
        text: 'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ',
        source: 'رواه النسائي والحاكم'
      }
    },
    {
      hadith: {
        text: '«تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ»',
        source: 'رواه الترمذي',
        explanation: 'البشاشة ونشر السرور بين الناس وإزالة الأذى عن الطريق كلها صدقات يكتبها الله لمن أحسن النية.'
      },
      ayah: {
        text: '﴿هَلْ جَزَاءُ الْإِحْسَانِ إِلَّا الْإِحْسَانُ﴾',
        surah: 'الرحمن: 60',
        surahId: 55,
        tafseer: 'من أحسن في عبادة الله ومعاملة خلقه، أحسن الله إليه بأضعاف ما عمل في الدنيا والنعيم المقيم.'
      },
      story: {
        title: 'وصف جرير بن عبد الله لتبسم النبي ﷺ',
        body: 'قال الصحابي جرير بن عبد الله البجلي رضي الله عنه: ما حجبني رسول الله ﷺ منذ أسلمت، ولا رآني إلا تبسم في وجهي؛ فكان ذلك التبسم يملأ قلب كل صحابي حباً وقرباً.',
        lesson: 'الابتسامة الصادقة في وجوه الناس صدقة يومية لا تكلف مالاً وتكسب القلوب.'
      },
      dua: {
        text: 'اللَّهُمَّ بَارِكْ لَنَا فِي أَوْقَاتِنَا وَأَعْمَالِنَا وَاجْعَلْنَا مَفَاتِيحَ لِلْخَيْرِ',
        source: 'دعاء مطلق مستحب'
      }
    },
    {
      hadith: {
        text: '«اغْتَنِمْ خَمْساً قَبْلَ خَمْسٍ: شَبَابَكَ قَبْلَ هَرَمِكَ، وَصِحَّتَكَ قَبْلَ سَقَمِكَ، وَغِنَاكَ قَبْلَ فَقْرِكَ، وَفَرَاغَكَ قَبْلَ شُغْلِكَ، وَحَيَاتَكَ قَبْلَ مَوْتِكَ»',
        source: 'رواه الحاكم وصححه الألباني',
        explanation: 'توجيه نبوي لإدارة العمر واغتنام فرص الصحة والشباب والفراغ في الطاعة والعلم النافع.'
      },
      ayah: {
        text: '﴿وَالْعَصْرِ ۝ إِنَّ الْإِنسَانَ لَفِي خُسْرٍ ۝ إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ﴾',
        surah: 'العصر: 1-3',
        surahId: 103,
        tafseer: 'رأس مال الإنسان هو وقته وعمره؛ فمن لم يستثمره في الإيمان والعمل الصالح والتواصي بالحق والصبر خسر.'
      },
      story: {
        title: 'حفظ الوقت عند السلف وابن مسعود',
        body: 'قال عبد الله بن مسعود رضي الله عنه: ما ندمت على شيء ندمي على يوم غربت شمسه نقص فيه أجلي ولم يزد فيه عملي؛ فكانوا يحاسبون أنفسهم كل مساء على ساعات يومهم.',
        lesson: 'الوعي بقيمة اليوم الواحد يوقظ الهمة ويبعد التسويف.'
      },
      dua: {
        text: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْعَجْزِ وَالْكَسَلِ وَالْجُبْنِ وَالْبُخْلِ وَغَلَبَةِ الدَّيْنِ',
        source: 'رواه البخاري'
      }
    },
    {
      hadith: {
        text: '«لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ»',
        source: 'متفق عليه (البخاري ومسلم)',
        explanation: 'القوة الحقيقية هي القدرة على التحكم في النفس والغضب وقت الاستفزاز لا عضلات البدن فقط.'
      },
      ayah: {
        text: '﴿وَالْكَاظِمِينَ الْغَيْظَ وَالْعَافِينَ عَنِ النَّاسِ ۗ وَاللَّهُ يُحِبُّ الْمُحْسِنِينَ﴾',
        surah: 'آل عمران: 134',
        surahId: 3,
        tafseer: 'من أعظم صفات أهل الجنة كتم الغضب ثم التجاوز والعفو والإحسان لمن أساء.'
      },
      story: {
        title: 'الوصية المتكررة: لا تغضب!',
        body: 'جاء رجل إلى النبي ﷺ وقال: أوصني. قال: لا تغضب. فردد الرجل الطلب مراراً يطلب المزيد، وفي كل مرة يجيبه النبي ﷺ بالحكمة البليغة نفسها: لا تغضب.',
        lesson: 'ضبط الغضب يحفظ الأسر والعلاقات والدين من الندم.'
      },
      dua: {
        text: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ كَلِمَةَ الْحَقِّ فِي الرِّضَا وَالْغَضَبِ',
        source: 'رواه النسائي'
      }
    },
    {
      hadith: {
        text: '«إِنَّ اللَّهَ يُحِبُّ إِذَا عَمِلَ أَحَدُكُمْ عَمَلاً أَنْ يُتْقِنَهُ»',
        source: 'رواه أبو يعلى والبيهقي وحسنه الألباني',
        explanation: 'الإتقان والأمانة في الدراسة والعمل والمهن عبادة يؤجر عليها المسلم إذا أخلص النية.'
      },
      ayah: {
        text: '﴿وَقُلِ اعْمَلُوا فَسَيَرَى اللَّهُ عَمَلَكُمْ وَرَسُولُهُ وَالْمُؤْمِنُونَ﴾',
        surah: 'التوبة: 105',
        surahId: 9,
        tafseer: 'حث على الجد والاجتهاد وإحسان العمل لأن الله مطلع على كل ما يصنعه العبد.'
      },
      story: {
        title: 'قصة البناء المخلص ولحظة المراقبة',
        body: 'عمل المسلمون في حفر الخندق حول المدينة يداً بيد مع النبي ﷺ، فأتقنوا الخندق وسهروا على حمايته بإخلاص وجدية بالغة رغم الجوع والبرد، فحمى الله المدينة وصدّ الأحزاب.',
        lesson: 'إتقان العمل مع الإخلاص بركة للفرد والمجتمع كله.'
      },
      dua: {
        text: 'رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنتَ السَّمِيعُ الْعَلِيمُ',
        source: 'البقرة: 127'
      }
    },
    {
      hadith: {
        text: '«طُوبَى لِمَنْ وَجَدَ فِي صَحِيفَتِهِ اسْتِغْفَاراً كَثِيراً»',
        source: 'رواه ابن ماجه وصححه الألباني',
        explanation: 'الاستغفار الدائم يمحو الخطايا، يفرّج الهموم، ويفتح أبواب الأرزاق والبركات.'
      },
      ayah: {
        text: '﴿فَقُلْتُ اسْتَغْفِرُوا رَبَّكُمْ إِنَّهُ كَانَ غَفَّارًا ۝ يُرْسِلِ السَّمَاءَ عَلَيْكُم مِّدْرَارًا﴾',
        surah: 'نوح: 10-11',
        surahId: 71,
        tafseer: 'الملازمة على الاستغفار تجلب المغفرة والمطر والأموال والأولاد والخيرات.'
      },
      story: {
        title: 'وصية الحسن البصري للسائلين بالاستغفار',
        body: 'جاء رجل إلى الحسن البصري يشكو الجدب فقال: استغفر الله. وجاءه ثانٍ يشكو الفقر وثالث يشكو قلة الولد، فأمرهم جميعاً بالاستغفار، ثم تلا عليهم آية سورة نوح في ثمار الاستغفار.',
        lesson: 'مفتاح الفرج والرزق في كل شدة هو كثرة الاستغفار والتوبة.'
      },
      dua: {
        text: 'أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ وَأَتُوبُ إِلَيْهِ',
        source: 'رواه أبو داود (1517) والترمذي (3577) وصححه الألباني'
      }
    },
    {
      hadith: {
        text: '«مَنْ صَلَّى عَلَيَّ وَاحِدَةً صَلَّى اللَّهُ عَلَيْهِ عَشْراً»',
        source: 'رواه مسلم',
        explanation: 'الإكثار من الصلاة والسلام على رسول الله ﷺ خاصة يوم الجمعة وليلتها سبب للرحمات وتفريج الكروب.'
      },
      ayah: {
        text: '﴿إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ ۚ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا﴾',
        surah: 'الأحزاب: 56',
        surahId: 33,
        tafseer: 'تشريف عظيم للنبي ﷺ وأمر للمؤمنين بالإكثار من الصلاة والتسليم عليه.'
      },
      story: {
        title: 'أبي بن كعب وتخصيص الدعاء بالصلاة على النبي ﷺ',
        body: 'سأل أبي بن كعب النبي ﷺ: كم أجعل لك من صلاتي (دعائي)؟ فما زال يزيد حتى قال: أجعل لك صلاتي كلها! فقال النبي ﷺ: «إذاً تُكفى همَّك ويُغفر ذنبك».',
        lesson: 'الصلاة على النبي ﷺ تكفي الهموم وتجلب المغفرة.'
      },
      dua: {
        text: 'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِينَ',
        source: 'صيغة صلاة على النبي ﷺ مأثورة'
      }
    },
    {
      hadith: {
        text: '«الْمَرْءُ مَعَ مَنْ أَحَبَّ»',
        source: 'متفق عليه (البخاري ومسلم)',
        explanation: 'بُشرى عظيمة لكل مسلم محب لله ولرسوله ﷺ وللصالحين أنه يُحشر معهم يوم القيامة وإن قصر عمله عن درجتهم.'
      },
      ayah: {
        text: '﴿وَمَن يُطِعِ اللَّهَ وَالرَّسُولَ فَأُولَٰئِكَ مَعَ الَّذِينَ أَنْعَمَ اللَّهُ عَلَيْهِم﴾',
        surah: 'النساء: 69',
        surahId: 4,
        tafseer: 'أهل الطاعة يرافقون النبيين والصديقين والشهداء والصالحين في الجنة، وحسن أولئك رفيقاً.'
      },
      story: {
        title: 'فرح الصحابة بحديث: المرء مع من أحب',
        body: 'جاء أعرابي للنبي ﷺ وسأله: متى الساعة؟ فقال ﷺ: وما أعددت لها؟ قال: ما أعددت لها كثير صلاة ولا صيام ولكني أحب الله ورسوله! فقال ﷺ: «أنت مع من أحببت». قال أنس: فما فرحنا بشيء فرحنا بهذا القول.',
        lesson: 'محبة الله ورسوله الصادقة هي أغلى زاد في القلب.'
      },
      dua: {
        text: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْجَنَّةَ وَمَا قَرَّبَ إِلَيْهَا مِنْ قَوْلٍ أَوْ عَمَلٍ',
        source: 'رواه ابن ماجه'
      }
    },
    {
      hadith: {
        text: '«انْظُرُوا إِلَى مَنْ هُوَ أَسْفَلَ مِنْكُمْ، وَلَا تَنْظُرُوا إِلَى مَنْ هُوَ فَوْقَكُمْ؛ فَهُوَ أَجْدَرُ أَنْ لَا تَزْدَرُوا نِعْمَةَ اللَّهِ عَلَيْكُمْ»',
        source: 'رواه مسلم',
        explanation: 'الرضا والقناعة منحة عظيمة؛ في الدنيا ننظر لمن هو دوننا لنشكر النعم، وفي الدين ننافس من هو فوقنا لنجتهد.'
      },
      ayah: {
        text: '﴿لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ﴾',
        surah: 'إبراهيم: 7',
        surahId: 14,
        tafseer: 'وعد رباني قاطع بأن الشكر بالقلب واللسان والجوارح يزيد النعم ويحفظها من الزوال.'
      },
      story: {
        title: 'شكر نبي الله سليمان على النعمة',
        body: 'أعطى الله سليمان عليه السلام ملكاً عظيماً وفهمَ منطق الطير والنمل، فلما سمع كلام النملة تبسم ضاحكاً من قولها وسارع لطلب شكر النعمة والعمل الصالح، قائلاً: هذا من فضل ربي ليبلوني أأشكر أم أكفر.',
        lesson: 'الاعتراف بفضل الله عند كل نعمة يحمي الإنسان من الغرور.'
      },
      dua: {
        text: 'الْحَمْدُ لِلَّهِ حَمْداً كَثِيراً طَيِّباً مُبَارَكاً فِيهِ',
        source: 'رواه البخاري'
      }
    },
    {
      hadith: {
        text: '«مَنْ أَصْبَحَ مِنْكُمْ آمِناً فِي سِرْبِهِ، مُعَافًى فِي جَسَدِهِ، عِنْدَهُ قُوتُ يَوْمِهِ، فَكَأَنَّمَا حِيزَتْ لَهُ الدُّنْيَا»',
        source: 'رواه الترمذي وحسنه الألباني',
        explanation: 'الأمن والعافية وقوت اليوم أصول النعم التي يغفل كثير من الناس عن شكرها مع أنها تساوي ملك الدنيا.'
      },
      ayah: {
        text: '﴿وَإِن تَعُدُّوا نِعْمَةَ اللَّهِ لَا تُحْصُوهَا﴾',
        surah: 'النحل: 18',
        surahId: 16,
        tafseer: 'نعم الله في النفس والسمع والبصر والهواء والرزق أكثر من أن يحيط بها إنسان عدّاً أو شكراً.'
      },
      story: {
        title: 'عبرة أبي الدرداء في نعمة العافية والإسلام',
        body: 'كان أبو الدرداء رضي الله عنه يقول: لولا ثلاث لما أحببت البقاء في الدنيا: ظمأ الهواجر (الصيام)، والسجود في جوف الليل، ومجالسة أقوام ينتقون أطايب الكلام كما يُنتقى أطايب الثمر.',
        lesson: 'سعادة المؤمن الحقيقية في أنس الطاعة وصحبة الصالحين لا في متاع الدنيا الزائل.'
      },
      dua: {
        text: 'اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ',
        source: 'أذكار الصباح الصحيحة'
      }
    },
    {
      hadith: {
        text: '«لَا تَدْخُلُونَ الْجَنَّةَ حَتَّى تُؤْمِنُوا، وَلَا تُؤْمِنُوا حَتَّى تَحَابُّوا، أَوَلَا أَدُلُّكُمْ عَلَى شَيْءٍ إِذَا فَعَلْتُمُوهُ تَحَابَبْتُمْ؟ أَفْشُوا السَّلَامَ بَيْنَكُمْ»',
        source: 'رواه مسلم',
        explanation: 'إلقاء تحية الإسلام (السلام عليكم ورحمة الله) يزيل الوحشة وينشر المودة والأمان بين القلوب.'
      },
      ayah: {
        text: '﴿وَإِذَا حُيِّيتُم بِتَحِيَّةٍ فَحَيُّوا بِأَحْسَنَ مِنْهَا أَوْ رُدُّوهَا﴾',
        surah: 'النساء: 86',
        surahId: 4,
        tafseer: 'أدب اجتماعي رفيع في رد التحية بمثلها أو بأكمل منها طلباً للبركة والألفة.'
      },
      story: {
        title: 'عبد الله بن عمر يخرج للسوق لإفشاء السلام فقط',
        body: 'كان عبد الله بن عمر رضي الله عنهما يخرج أحياناً إلى السوق ولا يريد شراءً ولا بيعاً، فلما سُئل عن ذلك قال: إنما نغدو من أجل السلام، نُسلّم على من لقيناه من المسلمين.',
        lesson: 'السبق بالسلام واللطف مع الناس عبادة عظيمة سهلة الأجر.'
      },
      dua: {
        text: 'اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ',
        source: 'رواه مسلم'
      }
    },
    {
      hadith: {
        text: '«مَا أَصَابَ مُسْلِماً مِنْ نَصَبٍ وَلَا وَصَبٍ وَلَا هَمٍّ وَلَا حَزَنٍ وَلَا أَذىً وَلَا غَمٍّ، حَتَّى الشَّوْكَةِ يُشَاكُهَا، إِلَّا كَفَّرَ اللَّهُ بِهَا مِنْ خَطَايَاهُ»',
        source: 'متفق عليه (البخاري ومسلم)',
        explanation: 'رحمة الله بالمؤمن أن كل تعب أو مرض أو قلق يصيبه فيحتسبه يكفر به سيئاته ويرفع درجاته.'
      },
      ayah: {
        text: '﴿وَبَشِّرِ الصَّابِرِينَ ۝ الَّذِينَ إِذَا أَصَابَتْهُم مُّصِيبَةٌ قَالُوا إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ﴾',
        surah: 'البقرة: 155-156',
        surahId: 2,
        tafseer: 'من استرجع وصبر عند البلاء نال صلوات الله ورحمته وهدايته وعوضه الله خيراً.'
      },
      story: {
        title: 'استرجاع أم سلمة رضي الله عنها وعوض الله العظيم',
        body: 'عند وفاة أبي سلمة تذكرت أم سلمة حديث النبي ﷺ في الاسترجاع وقالت: اللهم أجرني في مصيبتي وأخلف لي خيراً منها، وكانت تتساءل في نفسها: ومن خير من أبي سلمة؟ فأخلف الله لها رسول الله ﷺ فتزوجها وصارت أم المؤمنين.',
        lesson: 'الرضا بقضاء الله والاسترجاع الصادق يعقبهما عوض الله الجميل.'
      },
      dua: {
        text: 'إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ، اللَّهُمَّ أْجُرْنِي فِي مُصِيبَتِي وَأَخْلِفْ لِي خَيْراً مِنْهَا',
        source: 'رواه مسلم'
      }
    },
    {
      hadith: {
        text: '«قُلْ آمَنْتُ بِاللَّهِ ثُمَّ اسْتَقِمْ»',
        source: 'رواه مسلم',
        explanation: 'خلاصة الدين كله في كلمتين طلبهما سفيان بن عبد الله الثقفي: إيمان صادق بالله، واستقامة وثبات على أوامره.'
      },
      ayah: {
        text: '﴿إِنَّ الَّذِينَ قَالُوا رَبُّنَا اللَّهُ ثُمَّ اسْتَقَامُوا تَتَنَزَّلُ عَلَيْهِمُ الْمَلَائِكَةُ أَلَّا تَخَافُوا وَلَا تَحْزَنُوا﴾',
        surah: 'فصلت: 30',
        surahId: 41,
        tafseer: 'أهل الاستقامة على التوحيد والطاعة يبشرون بالطمأنينة عند الشدائد وعند الموت بالجنة.'
      },
      story: {
        title: 'موقف خبيب بن عدي والثبات على الدين',
        body: 'أُسر خبيب بن عدي رضي الله عنه بمكة قبل إعدامه فطلب أن يصلي ركعتين، وأتمهما موجزاً وقال: لولا أن تظنوا أن بي جزعاً لزدت في الصلاة، ثم أنشد أبياته الصادقة محتسباً عند الله ثباته على الاستقامة.',
        lesson: 'الاستقامة والثبات في المواقف الحاسمة علامة صدق الإيمان.'
      },
      dua: {
        text: 'رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْراً وَتَوَفَّنَا مُسْلِمِينَ',
        source: 'الأعراف: 126'
      }
    },
    {
      hadith: {
        text: '«إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى»',
        source: 'متفق عليه (البخاري ومسلم)',
        explanation: 'صلاح النية وإخلاصها لله يحوّلان العادات المباحة كالنوم والأكل والعمل إلى عبادات ثقيلة في الميزان.'
      },
      ayah: {
        text: '﴿وَمَا أُمِرُوا إِلَّا لِيَعْبُدُوا اللَّهَ مُخْلِصِينَ لَهُ الدِّينَ﴾',
        surah: 'البينة: 5',
        surahId: 98,
        tafseer: 'الإخلاص هو روح العبادة وشرط قبولها عند الله تعالى فلا يقبل الله إلا ما أُريد به وجهه.'
      },
      story: {
        title: 'نية المقاتل والمهاجر عند الإمام البخاري',
        body: 'صدّر الإمام البخاري رحمه الله صحيحه كله بحديث النية ليعلم كل طالب علم ومسلم أن بداية أي عمل وأساس قبوله هما إخلاص القصد لله وحده بعيداً عن الرياء والسمعة.',
        lesson: 'جدد نيتك لله قبل كل خطوة في يومك يتضاعف أجرك.'
      },
      dua: {
        text: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أُشْرِكَ بِكَ وَأَنَا أَعْلَمُ، وَأَسْتَغْفِرُكَ لِمَا لَا أَعْلَمُ',
        source: 'رواه أحمد والبخاري في الأدب المفرد'
      }
    },
    {
      hadith: {
        text: '«مَنِ اسْتَطَاعَ مِنْكُمْ أَنْ يَنْفَعَ أَخَاهُ فَلْيَفْعَلْ»',
        source: 'رواه مسلم',
        explanation: 'السعي في قضاء حوائج الناس وتقديم النفع والعون لهم من أحب الأعمال إلى الله.'
      },
      ayah: {
        text: '﴿وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ ۖ وَلَا تَعَاوَنُوا عَلَى الْإِثْمِ وَالْعُدْوَانِ﴾',
        surah: 'المائدة: 2',
        surahId: 5,
        tafseer: 'قاعدة قرآنية للتكافل والبناء الاجتماعي في كل خير يرضي الله.'
      },
      story: {
        title: 'أفضل الناس أنفعهم للناس في سيرة عمر بن عبد العزيز',
        body: 'كان عمر بن عبد العزيز إذا جاءه مظلوم أو محتاج لا ينام حتى يقضي حاجته، وقال: والله إني لأخرج في حوائج المسلمين فإذا قُضيت وجدت لذة في قلبي أعظم من كل ملذات الدنيا.',
        lesson: 'السعادة الحقيقية تصنعها حين تخفف عن مكروب أو تعين محتاجاً.'
      },
      dua: {
        text: 'اللَّهُمَّ اجْعَلْنِي مِفْتَاحاً لِلْخَيْرِ مِغْلَاقاً لِلشَّرِّ',
        source: 'دعاء مطلق مستحب بالخير'
      }
    },
    {
      hadith: {
        text: '«مَنْ قَرَأَ سُورَةَ الْكَهْفِ فِي يَوْمِ الْجُمُعَةِ أَضَاءَ لَهُ مِنَ النُّورِ مَا بَيْنَ الْجُمُعَتَيْنِ»',
        source: 'رواه الحاكم والبيهقي وصححه الألباني',
        explanation: 'نور يهدي القلب والبصيرة ويقي من الفتن في الأسبوع كله لقارئ سورة الكهف يوم الجمعة.'
      },
      ayah: {
        text: '﴿وَاصْبِرْ نَفْسَكَ مَعَ الَّذِينَ يَدْعُونَ رَبَّهُم بِالْغَدَاةِ وَالْعَشِيِّ يُرِيدُونَ وَجْهَهُ﴾',
        surah: 'الكهف: 28',
        surahId: 18,
        tafseer: 'وصية بملازمة الصحبة الصالحة التي تذكّر بالله وتعين على الثبات وتصون القلب من الانشغال بالدنيا.'
      },
      story: {
        title: 'ثبات أصحاب الكهف في زمن الفتنة',
        body: 'فتية آمنوا بربهم وسط قوم يعبدون الأصنام، فاعتزلوا الشرك وفروا بدينهم إلى كهف متوكلين على الله، فحفظهم الله برحمته نياماً ثلاثمئة وتسع سنين وجعل قصتهم آيةً للثابتين إلى يوم القيامة.',
        lesson: 'الصحبة الصالحة وحماية الإيمان في زمن الفتن سبب لنزول رحمة الله وحفظه.'
      },
      dua: {
        text: 'رَبَّنَا آتِنَا مِن لَّدُنكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا',
        source: 'الكهف: 10'
      }
    },
    {
      hadith: {
        text: '«إِذَا مَاتَ الإِنْسَانُ انْقَطَعَ عَمَلُهُ إِلَّا مِنْ ثَلَاثَةٍ: صَدَقَةٍ جَارِيَةٍ، أَوْ عِلْمٍ يُنْتَفَعُ بِهِ، أَوْ وَلَدٍ صَالِحٍ يَدْعُو لَهُ»',
        source: 'رواه مسلم',
        explanation: 'مشروع العمر الباقي: ما تزرعه من نفع مستمر وعلم نافع وتربية صالحة يظل أجره جارياً لك بعد رحيلك.'
      },
      ayah: {
        text: '﴿إِنَّا نَحْنُ نُحْيِي الْمَوْتَىٰ وَنَكْتُبُ مَا قَدَّمُوا وَآثَارَهُمْ﴾',
        surah: 'يس: 12',
        surahId: 36,
        tafseer: 'يكتب الله أعمال العباد المباشرة وآثارهم الصالحة التي تركوها ينتفع بها الناس من بعدهم.'
      },
      story: {
        title: 'وقف بئر رومة الذي بقي قروناً في المدينة',
        body: 'لما قدم المسلمون المدينة ولم يكن فيها ماء عذب إلا بئر رومة، اشتراها عثمان بن عفان رضي الله عنه من حر ماله وجعلها صدقةً لوجه الله للمسلمين، ولا يزال أثرها وأجرها باقياً.',
        lesson: 'أجمل ما تقدمه في حياتك أثر نافع وصدقة جارية تدوم بعدك.'
      },
      dua: {
        text: 'اللَّهُمَّ تَوَفَّنِي مُسْلِماً وَأَلْحِقْنِي بِالصَّالِحِينَ',
        source: 'يوسف: 101'
      }
    },
    {
      hadith: {
        text: '«اقْرَءُوا الْقُرْآنَ فَإِنَّهُ يَأْتِي يَوْمَ الْقِيَامَةِ شَفِيعًا لِأَصْحَابِهِ»',
        source: 'رواه مسلم (804)',
        explanation: 'تلاوة القرآن والعمل به وتدبر معانيه سبب عظيم للشفاعة والنجاة يوم القيامة.'
      },
      ayah: {
        text: '﴿أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ أَمْ عَلَىٰ قُلُوبٍ أَقْفَالُهَا﴾',
        surah: 'محمد: 24',
        surahId: 47,
        tafseer: 'دعوة للتأمل في معاني آيات الله وفتح القلوب لرسائل الوحي حتى تثمر خشيةً وعملاً.'
      },
      story: {
        title: 'تأثر الفاروق عمر رضي الله عنه بسماع سورة طه',
        body: 'خرج عمر قبل إسلامه غاضباً، فلما قرأ الصحيفة التي فيها صدر سورة طه: ﴿إِنَّنِي أَنَا اللَّهُ لَا إِلَٰهَ إِلَّا أَنَا فَاعْبُدْنِي وَأَقِمِ الصَّلَاةَ لِذِكْرِي﴾ رقّ قلبه وقال: ما أحسن هذا الكلام وأكرمه! وانطلق ليُعلن إسلامه في دار الأرقم.',
        lesson: 'كلام الله إذا وصل إلى قلب صادق الباحث عن الحق أزال ظلمته وبدّل حياته.'
      },
      dua: {
        text: 'اللَّهُمَّ اجْعَلِ الْقُرْآنَ رَبِيعَ قَلْبِي، وَنُورَ صَدْرِي، وَجَلَاءَ حُزْنِي، وَذَهَابَ هَمِّي',
        source: 'رواه أحمد وصححه الألباني'
      }
    },
    {
      hadith: {
        text: '«مَنْ حَفِظَ عَشْرَ آيَاتٍ مِنْ أَوَّلِ سُورَةِ الْكَهْفِ عُصِمَ مِنَ الدَّجَّالِ»',
        source: 'رواه مسلم',
        explanation: 'حفظ آيات من كتاب الله والعمل بها حصن من أعظم الفتن في الدنيا والآخرة.'
      },
      ayah: {
        text: '﴿لَقَدْ كَانَ لَكُمْ فِي رَسُولِ اللَّهِ أُسْوَةٌ حَسَنَةٌ﴾',
        surah: 'الأحزاب: 21',
        surahId: 33,
        tafseer: 'اتباع سيرة النبي ﷺ وأخلاقه وهديه في العبادة والمعاملة هو أقوم طريق لمرضاة الله.'
      },
      story: {
        title: 'عفة يوسف عليه السلام ومراقبة الله',
        body: 'حين أُغلقت الأبواب وعُرضت الفتنة على نبي الله يوسف وهو شاب غريب، استحضر عظمة الله وإحسان مولاه وقال: ﴿مَعَاذَ اللَّهِ﴾ وآثر السجن على المعصية، فرفعه الله وأمكن له في الأرض.',
        lesson: 'من ترك الحرام خوفاً من الله عوّضه الله رفعةً وعزةً وحلاوة إيمان.'
      },
      dua: {
        text: 'اللَّهُمَّ يَا مُصَرِّفَ الْقُلُوبِ صَرِّفْ قُلُوبَنَا عَلَى طَاعَتِكَ',
        source: 'رواه مسلم'
      }
    },
    {
      hadith: {
        text: '«الصَّلَوَاتُ الْخَمْسُ، وَالْجُمُعَةُ إِلَى الْجُمُعَةِ، كَفَّارَةٌ لِمَا بَيْنَهُنَّ مَا لَمْ تُغْشَ الْكَبَائِرُ»',
        source: 'رواه مسلم',
        explanation: 'رحمة متجددة في كل يوم وليلة: كل صلاة تغسل آثار الذنوب الصغيرة بين الصلاتين.'
      },
      ayah: {
        text: '﴿حَافِظُوا عَلَى الصَّلَوَاتِ وَالصَّلَاةِ الْوُسْطَىٰ وَقُومُوا لِلَّهِ قَانِتِينَ﴾',
        surah: 'البقرة: 238',
        surahId: 2,
        tafseer: 'أمر بالمداومة على الصلوات في أوقاتها بخشوع وخضوع تام لله، وخاصة صلاة العصر.'
      },
      story: {
        title: 'خشوع عروة بن الزبير في صلاته',
        body: 'كان عروة بن الزبير رضي الله عنهما يخشع في صلاته خشوعاً تاماً ينفصل فيه عن آلام الدنيا، ويرى في الوقوف بين يدي الله راحةَ روحه ومصدر صبره عند المصائب.',
        lesson: 'الصلاة الخاشعة هي الملاذ الحقيقي لراحة القلب من هموم الحياة.'
      },
      dua: {
        text: 'رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِن ذُرِّيَّتِي ۚ رَبَّنَا وَتَقَبَّلْ دُعَاءِ',
        source: 'إبراهيم: 40'
      }
    },
    {
      hadith: {
        text: '«الدُّنْيَا سِجْنُ الْمُؤْمِنِ وَجَنَّةُ الْكَافِرِ»',
        source: 'رواه مسلم',
        explanation: 'مهما بلغ العبد في الدنيا فإن نعيمها محدود مقارنة بنعيم الجنة الدائم، والقيود الشرعية هي التي تحفظ المؤمن وتقوده للنعيم المقيم.'
      },
      ayah: {
        text: '﴿وَلَلْآخِرَةُ خَيْرٌ لَّكَ مِنَ الْأُولَىٰ﴾',
        surah: 'الضحى: 4',
        surahId: 93,
        tafseer: 'كل ما أعده الله لعباده المؤمنين في الدار الآخرة أعظم وأبقى وأجمل من متاع الدنيا.'
      },
      story: {
        title: 'حوار ابن حجر مع السائل في معنى الحديث',
        body: 'مرّ فقير بموكب الحافظ ابن حجر قاضي القضاة فتلا الحديث متعجباً من حاله، فقال ابن حجر: أما أنا فبالنسبة لما أعده الله في الجنة فكأني في سجن، وأما الكافر فبالنسبة لما ينتظره فكأنه في جنة!',
        lesson: 'المؤمن لا يقيس سعادته بضيق الدنيا، بل بما ينتظره من رضا الله وجنته.'
      },
      dua: {
        text: 'اللَّهُمَّ لَا عَيْشَ إِلَّا عَيْشُ الْآخِرَةِ',
        source: 'متفق عليه (البخاري ومسلم)'
      }
    },
    {
      hadith: {
        text: '«إِنَّ اللَّهَ رَفِيقٌ يُحِبُّ الرِّفْقَ فِي الأَمْرِ كُلِّهِ»',
        source: 'متفق عليه (البخاري ومسلم)',
        explanation: 'اللطف والهدوء في البيت والعمل والنصيحة يحل المشكلات التي يعجز عنها الغضب والعنف.'
      },
      ayah: {
        text: '﴿ادْفَعْ بِالَّتِي هِيَ أَحْسَنُ فَإِذَا الَّذِي بَيْنَكَ وَبَيْنَهُ عَدَاوَةٌ كَأَنَّهُ وَلِيٌّ حَمِيمٌ﴾',
        surah: 'فصلت: 34',
        surahId: 41,
        tafseer: 'مقابلة الإساءة بالعفو والكلمة الطيبة تحول العداوة إلى محبة وأخوة صادقة.'
      },
      story: {
        title: 'إحسان علي بن أبي طالب لدرعه عند القضاء',
        body: 'احتكم علي بن أبي طالب وهو خليفة مع رجل يهودي في درع مفقود أمام القاضي شريح، فلما افتقر علي لبينة قضى شريح بالدرع للرجل، فقال الرجل: أمير المؤمنين يحتكم معي لقاضيه ويقضي لي عليه؟ أشهد أن هذا الحق وأشهد أن لا إله إلا الله.',
        lesson: 'العدل والخلق الرفيع أعظم دعوة صامتة للإسلام.'
      },
      dua: {
        text: 'رَبَّنَا هَبْ لَنَا حُكْماً وَأَلْحِقْنَا بِالصَّالِحِينَ',
        source: 'الشعراء: 83'
      }
    }
  ],

  // أسماء الله الحسنى الـ 99
  namesOfAllah: [
    { name: 'الله', meaning: 'الاسم الجامع لمعاني الألوهية والربوبية، المعبود بحق.' },
    { name: 'الرحمن', meaning: 'ذو الرحمة الواسعة التي شملت جميع الخلائق في الدنيا.' },
    { name: 'الرحيم', meaning: 'المتصف بالرحمة الخاصة بعباده المؤمنين في الدنيا والآخرة.' },
    { name: 'الملك', meaning: 'المالك الحقيقي لكل شيء، المتصرف في الكون كيف يشاء.' },
    { name: 'القدوس', meaning: 'المنزه عن كل نقص وعيب، الموصوف بصفات الكمال.' },
    { name: 'السلام', meaning: 'السالم من كل عيب، ومانح الأمن والسلام لعباده.' },
    { name: 'المؤمن', meaning: 'المصدق لرسله، وواهب الأمن والأمان لخلقه.' },
    { name: 'المهيمن', meaning: 'الرقيب الحافظ الشاهد على كل شيء.' },
    { name: 'العزيز', meaning: 'الغالب الذي لا يُقهر، القوي الممتنع.' },
    { name: 'الجبار', meaning: 'جابر المنكسرين، والعالي القاهر فوق عباده.' },
    { name: 'المتكبر', meaning: 'المتفرد بالكبرياء والعظمة المنزه عن صفات الخلق.' },
    { name: 'الخالق', meaning: 'الموجد للأشياء من العدم على غير مثال سابق.' },
    { name: 'البارئ', meaning: 'خالق الخلق بريئاً من التفاوت والخلل.' },
    { name: 'المصور', meaning: 'الذي أعطى كل مخلوق صورته وهيئته الخاصة.' },
    { name: 'الغفار', meaning: 'كثير المغفرة والستر لذنوب عباده.' },
    { name: 'القهار', meaning: 'الذي خضع له كل شيء وذلّ لعظمته.' },
    { name: 'الوهاب', meaning: 'كثير العطاء والجود بلا مقابل.' },
    { name: 'الرزاق', meaning: 'المتكفل بأرزاق جميع الكائنات.' },
    { name: 'الفتاح', meaning: 'الذي يفتح أبواب الرحمة والرزق والنصر لعباده.' },
    { name: 'العليم', meaning: 'المحيط علمه بالظواهر والبواطن والماضي والمستقبل.' },
    { name: 'القابض', meaning: 'الذي يقبض الأرواح والأرزاق بحكمته.' },
    { name: 'الباسط', meaning: 'الذي يبسط الرزق والرحمة لمن يشاء من عباده.' },
    { name: 'الخافض', meaning: 'الذي يخفض أعداءه وأهل الكبر والظلم.' },
    { name: 'الرافع', meaning: 'الذي يرفع أولياءه وأهل العلم والإيمان.' },
    { name: 'المعز', meaning: 'واهب العزة والرفعة لمن يشاء بطاعته.' },
    { name: 'المذل', meaning: 'الذي يذل من يشاء من الطغاة والمتكبرين.' },
    { name: 'السميع', meaning: 'الذي يسمع جميع الأصوات على اختلاف اللغات والحاجات.' },
    { name: 'البصير', meaning: 'الذي يرى كل شيء مهما دقّ وخفي.' },
    { name: 'الحكم', meaning: 'الحاكم العدل الذي لا راد لحكمه.' },
    { name: 'العدل', meaning: 'المنزه عن الظلم في أحكامه وأفعاله.' },
    { name: 'اللطيف', meaning: 'البر الرفيق بعباده، الخبير بدقائق الأمور.' },
    { name: 'الخبير', meaning: 'العالم ببواطن الأمور وخفاياها.' },
    { name: 'الحليم', meaning: 'الذي لا يعاجل العصاة بالعقوبة بل يمهلهم.' },
    { name: 'العظيم', meaning: 'الذي جاوزت عظمته كل تصور وعقل.' },
    { name: 'الغفور', meaning: 'الساتر للذنوب المتجاوز عنها.' },
    { name: 'الشكور', meaning: 'الذي يضاعف القليل من العمل ويثيب عليه كثيراً.' },
    { name: 'العلي', meaning: 'الرفيع فوق خلقه بذاته وقدره وقهره.' },
    { name: 'الكبير', meaning: 'العظيم الجليل الذي يصغر دونه كل كبير.' },
    { name: 'الحفيظ', meaning: 'الذي يحفظ الكون ويحفظ عباده وأعمالهم.' },
    { name: 'المقيت', meaning: 'المتكفل بالأقوات والحافظ لكل شيء.' },
    { name: 'الحسيب', meaning: 'الكافي لعباده والمحاسب لهم على أعمالهم.' },
    { name: 'الجليل', meaning: 'العظيم القدر المتصف بصفات الجلال.' },
    { name: 'الكريم', meaning: 'كثير الخير والعطاء الذي يعطي قبل السؤال.' },
    { name: 'الرقيب', meaning: 'المطلع على ما في الصدور، الذي لا يغفل.' },
    { name: 'المجيب', meaning: 'الذي يجيب دعاء المضطرين والسائلين.' },
    { name: 'الواسع', meaning: 'الذي وسع علمه ورحمته وفضله كل شيء.' },
    { name: 'الحكيم', meaning: 'الذي يضع كل شيء في موضعه الصحيح.' },
    { name: 'الودود', meaning: 'المحب لعباده الصالحين والمحبوب في قلوبهم.' },
    { name: 'المجيد', meaning: 'الواسع المجد والكرم والشرف.' },
    { name: 'الباعث', meaning: 'الذي يبعث الخلق يوم القيامة للحساب.' },
    { name: 'الشهيد', meaning: 'الحاضر المطلع على كل ما يجري في الكون.' },
    { name: 'الحق', meaning: 'الثابت وجوده، وقوله ووعده ولقاؤه حق.' },
    { name: 'الوكيل', meaning: 'الكفيل بأمور عباده والمتوكل عليه.' },
    { name: 'القوي', meaning: 'تام القوة والقدرة الذي لا يلحقه ضعف.' },
    { name: 'المتين', meaning: 'شديد القوة والثبات الذي لا ينقطع.' },
    { name: 'الولي', meaning: 'الناصر والمحب والمتولي لأمر المؤمنين.' },
    { name: 'الحميد', meaning: 'المستحق للحمد والثناء في كل حال.' },
    { name: 'المحصي', meaning: 'الذي أحصى كل شيء عدداً وعلماً.' },
    { name: 'المبدئ', meaning: 'الذي بدأ خلق الأشياء من غير أصل سابق.' },
    { name: 'المعيد', meaning: 'الذي يعيد الخلق بعد الموت كما بدأهم.' },
    { name: 'المحيي', meaning: 'واهب الحياة للأحياء ومحيي القلوب بالإيمان.' },
    { name: 'المميت', meaning: 'مقدر الموت والفناء على المخلوقات.' },
    { name: 'الحي', meaning: 'ذو الحياة الكاملة الأزلية الأبدية.' },
    { name: 'القيوم', meaning: 'القائم بنفسه والمقيم لجميع المخلوقات.' },
    { name: 'الواجد', meaning: 'الغني الذي لا يفتقر إلى شيء ويجد ما يريد.' },
    { name: 'الماجد', meaning: 'ذو المجد والشرف والعظمة المتناهية.' },
    { name: 'الواحد', meaning: 'المتفرد في ذاته وصفاته وأفعاله.' },
    { name: 'الصمد', meaning: 'السيد المقصود في الحوائج الذي لا جوف له.' },
    { name: 'القادر', meaning: 'المتمكن من فعل ما يشاء بلا عجز.' },
    { name: 'المقتدر', meaning: 'تام القدرة الذي لا يمتنع عليه شيء.' },
    { name: 'المقدم', meaning: 'الذي يقدم من يشاء بفضله وحكمته.' },
    { name: 'المؤخر', meaning: 'الذي يؤخر من يشاء بعدله وحكمته.' },
    { name: 'الأول', meaning: 'الذي ليس قبله شيء.' },
    { name: 'الآخر', meaning: 'الذي ليس بعده شيء.' },
    { name: 'الظاهر', meaning: 'العالي فوق كل شيء، الظاهر بآياته وبراهينه.' },
    { name: 'الباطن', meaning: 'المحتجب عن الأبصار في الدنيا، العالم بالخفايا.' },
    { name: 'الوالي', meaning: 'المالك للأشياء المتولي تصريفها.' },
    { name: 'المتعالي', meaning: 'المنزه عن صفات المخلوقين في علوه.' },
    { name: 'البر', meaning: 'العطوف المحسن إلى عباده بوجوه البر.' },
    { name: 'التواب', meaning: 'الذي يوفق عباده للتوبة ويقبلها منهم.' },
    { name: 'المنتقم', meaning: 'الذي يعاقب المصرين على الطغيان بعد إنذارهم.' },
    { name: 'العفو', meaning: 'الذي يمحو السيئات ويتجاوز عن الذنوب.' },
    { name: 'الرؤوف', meaning: 'شديد الرحمة واللطف بعباده.' },
    { name: 'مالك الملك', meaning: 'المتصرف في ملكه كيف يشاء دون شريك.' },
    { name: 'ذو الجلال والإكرام', meaning: 'صاحب العظمة والكبرياء والفضل والإحسان.' },
    { name: 'المقسط', meaning: 'العادل في حكمه المنتصف للمظلوم من الظالم.' },
    { name: 'الجامع', meaning: 'الذي يجمع الناس ليوم لا ريب فيه.' },
    { name: 'الغني', meaning: 'المستغني عن خلقه، وكل الخلق مفتقرون إليه.' },
    { name: 'المغني', meaning: 'الذي يغني من يشاء من عباده بفضله.' },
    { name: 'المانع', meaning: 'الذي يمنع البلاء أو العطاء لحكمة بالغة.' },
    { name: 'الضار', meaning: 'المقدر للابتلاء والضر بحكمته وعدله.' },
    { name: 'النافع', meaning: 'الموصل للنفع والخير لمن يشاء.' },
    { name: 'النور', meaning: 'منور السماوات والأرض وهادي القلوب.' },
    { name: 'الهادي', meaning: 'المرشد لعباده إلى طريق الحق والرشاد.' },
    { name: 'البديع', meaning: 'مبدع الخلق على غير مثال سابق.' },
    { name: 'الباقي', meaning: 'الدائم وجوده أبدياً لا يلحقه فناء.' },
    { name: 'الوارث', meaning: 'الباقي بعد فناء الخلق جميعاً.' },
    { name: 'الرشيد', meaning: 'الذي أفعاله وأقواله كلها حكمة ورشد.' },
    { name: 'الصبور', meaning: 'الحليم الذي لا يستعجل عقوبة العصاة.' }
  ],

  // الكتب الستة وكتب الحديث النبوي
  hadithBooks: [
    {
      id: 'bukhari',
      edition: 'ara-bukhari',
      name: 'صحيح البخاري',
      author: 'الإمام محمد بن إسماعيل البخاري (ت 256 هـ)',
      desc: 'الجامع المسند الصحيح المختصر — أصح كتاب بعد كتاب الله تعالى.',
      embedUrl: 'https://archive.org/embed/Bukhari_201707',
      pdfUrl: 'https://archive.org/download/Bukhari_201707/Bukhari.pdf',
      downloadName: 'صحيح_البخاري.pdf'
    },
    {
      id: 'muslim',
      edition: 'ara-muslim',
      name: 'صحيح مسلم',
      author: 'الإمام مسلم بن الحجاج النيسابوري (ت 261 هـ)',
      desc: 'المسند الصحيح المختصر بنقل العدل عن العدل إلى رسول الله ﷺ.',
      embedUrl: 'https://archive.org/embed/20191210_20191210_1203',
      pdfUrl: 'https://archive.org/download/20191210_20191210_1203/%D8%B5%D8%AD%D9%8A%D8%AD%20%D9%85%D8%B3%D9%84%D9%85%20%D8%AF%D8%A7%D8%B1%20%D8%B7%D9%8A%D8%A8%D8%A9.pdf',
      downloadName: 'صحيح_مسلم.pdf'
    },
    {
      id: 'abudawud',
      edition: 'ara-abudawud',
      name: 'سنن أبي داود',
      author: 'الإمام سليمان بن الأشعث السجستاني (ت 275 هـ)',
      desc: 'أحد دواوين الإسلام الكبرى وأشهر مصادر أحاديث الأحكام الفقهية.',
      embedUrl: 'https://archive.org/embed/20191211_20191211_0705',
      pdfUrl: 'https://archive.org/download/20191211_20191211_0705/%D8%B3%D9%86%D9%86%20%D8%A7%D8%A8%DB%8C%20%D8%AF%D8%A7%D9%88%D8%AF%20%D8%A8%DB%8C%D8%AA%20%D8%A7%D9%84%D8%A7%D9%81%DA%A9%D8%A7%D8%B1%20%D8%A7%D9%84%D8%AF%D9%88%D9%84%DB%8C%DB%83.pdf',
      downloadName: 'سنن_أبي_داود.pdf'
    },
    {
      id: 'tirmidhi',
      edition: 'ara-tirmidhi',
      name: 'جامع الترمذي',
      author: 'الإمام محمد بن عيسى الترمذي (ت 279 هـ)',
      desc: 'الجامع الكبير مع بيان درجات الأحاديث وأقوال الفقهاء.',
      embedUrl: 'https://archive.org/embed/termizi-dar-alsalam',
      pdfUrl: 'https://archive.org/download/termizi-dar-alsalam/%D8%AC%D8%A7%D9%85%D8%B9%20%D8%A7%D9%84%D8%AA%D8%B1%D9%85%D8%B0%D9%8A%20-%20%D8%B7%20%D8%AF%D8%A7%D8%B1%20%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85.pdf',
      downloadName: 'جامع_الترمذي.pdf'
    },
    {
      id: 'nasai',
      edition: 'ara-nasai',
      name: 'سنن النسائي (المجتبى)',
      author: 'الإمام أحمد بن شعيب النسائي (ت 303 هـ)',
      desc: 'السنن الصغرى للإمام النسائي، يُعد من أدق كتب السنن الأربعة.',
      embedUrl: 'https://archive.org/embed/sunan-nasai-arabic',
      pdfUrl: 'https://archive.org/download/sunan-nasai-arabic/sunan-nasai-arabic.pdf',
      downloadName: 'سنن_النسائي_المجتبى.pdf'
    },
    {
      id: 'ibnmajah',
      edition: 'ara-ibnmajah',
      name: 'سنن ابن ماجه',
      author: 'الإمام محمد بن يزيد ابن ماجه القزويني (ت 273 هـ)',
      desc: 'سادس الكتب الستة المعتمدة في الحديث النبوي الشريف.',
      embedUrl: 'https://archive.org/embed/sa71mir_gmail_20160502_1136',
      pdfUrl: 'https://archive.org/download/sa71mir_gmail_20160502_1136/%D8%B3%D9%86%D9%86%20%D8%A7%D8%A8%D9%86%20%D9%85%D8%A7%D8%AC%D8%A9%20%D8%B7%D8%A8%D8%B9%D8%A9%20%D8%A7%D9%84%D9%85%D9%83%D9%86%D8%B2.pdf',
      downloadName: 'سنن_ابن_ماجه.pdf'
    }
  ],

  // مكتبة الأحاديث الصحيحة (قسم الأحاديث النبوية)
  hadithLibrary: [
    { cat: 'النية والإخلاص', text: '«إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى»', source: 'متفق عليه', lesson: 'صلاح العمل وقبوله مرتبط بصدق النية وإخلاصها لله.' },
    { cat: 'فضل القرآن', text: '«الْمَاهِرُ بِالْقُرْآنِ مَعَ السَّفَرَةِ الْكِرَامِ الْبَرَرَةِ، وَالَّذِي يَقْرَأُ الْقُرْآنَ وَيَتَتَعْتَعُ فِيهِ وَهُوَ عَلَيْهِ شَاقٌّ لَهُ أَجْرَانِ»', source: 'رواه مسلم', lesson: 'قارئ القرآن مأجور في كل حال، سواء أجاد التلاوة أو جاهد نفسه عليها.' },
    { cat: 'الذكر والدعاء', text: '«كَلِمَتَانِ خَفِيفَتَانِ عَلَى اللِّسَانِ، ثَقِيلَتَانِ فِي الْمِيزَانِ، حَبِيبَتَانِ إِلَى الرَّحْمَنِ: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ»', source: 'متفق عليه', lesson: 'يسر الذكر وعظيم أثره في ثقل الميزان ومحبة الله.' },
    { cat: 'حسن الخلق', text: '«إِنَّ مِنْ أَحَبِّكُمْ إِلَيَّ وَأَقْرَبِكُمْ مِنِّي مَجْلِساً يَوْمَ الْقِيَامَةِ أَحَاسِنَكُمْ أَخْلاقاً»', source: 'رواه الترمذي', lesson: 'حسن الخلق من أعظم أسباب القرب من النبي ﷺ في الجنة.' },
    { cat: 'الصلاة', text: '«أَقْرَبُ مَا يَكُونُ الْعَبْدُ مِنْ رَبِّهِ وَهُوَ سَاجِدٌ فَأَكْثِرُوا الدُّعَاءَ»', source: 'رواه مسلم', lesson: 'السجود لحظة قرب وانكسار تُستجاب فيها الدعوات.' },
    { cat: 'الصدقة والرحمة', text: '«مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ، وَمَا زَادَ اللَّهُ عَبْداً بِعَفْوٍ إِلاَّ عِزّاً»', source: 'رواه مسلم', lesson: 'الإنفاق والعفو سبب للبركة والعزة لا للنقص والضعف.' },
    { cat: 'بر الوالدين', text: '«رِضَا الرَّبِّ فِي رِضَا الْوَالِدِ، وَسَخَطُ الرَّبِّ فِي سَخَطِ الْوَالِدِ»', source: 'رواه الترمذي', lesson: 'بر الوالدين والإحسان إليهما مفتاح رضا الله.' },
    { cat: 'قيام الليل', text: '«أَفْضَلُ الصِّيَامِ بَعْدَ رَمَضَانَ شَهْرُ اللَّهِ الْمُحَرَّمُ، وَأَفْضَلُ الصَّلاةِ بَعْدَ الْفَرِيضَةِ صَلاةُ اللَّيْلِ»', source: 'رواه مسلم', lesson: 'صلاة الليل والوتر شرف المؤمن وزاد الروح.' }
  ],

  // فضائل بعض السور والآيات (كما في سورة قرآن)
  surahVirtues: [
    { surahId: 1, name: 'سورة الفاتحة', virtue: 'أعظم سورة في القرآن الكريم، وهي الشافية والسبع المثاني والقرآن العظيم، ولا تصح الصلاة إلا بها.' },
    { surahId: 2, name: 'سورة البقرة', virtue: 'تطرد الشياطين من البيت الذي تُقرأ فيه، وفيها آية الكرسي أعظم آية في كتاب الله، وخواتيمها كفاية لقارئها ليلاً.' },
    { surahId: 3, name: 'سورة آل عمران', virtue: 'تأتي يوم القيامة مع سورة البقرة كغمامتين تحاجّان عن صاحبهما.' },
    { surahId: 18, name: 'سورة الكهف', virtue: 'من قرأها يوم الجمعة أضاء له من النور ما بين الجمعتين، وحفظ عشر آيات من أولها يعصم من فتنة الدجال.' },
    { surahId: 67, name: 'سورة الملك', virtue: 'سورة ثلاثون آية تشفع لصاحبها حتى يُغفر له، وتُنجي من عذاب القبر.' },
    { surahId: 112, name: 'سورة الإخلاص', virtue: 'تعدل ثلث القرآن الكريم لما تضمنته من توحيد الله وتنزيهه.' },
    { surahId: 113, name: 'المعوذتان (الفلق والناس)', virtue: 'أفضل ما يتعوذ به المتعوذون للحفظ من الشرور والحسد والسحر.' }
  ],

  // معجم الكلمات القرآنية الشامل (غريب القرآن عبر السور)
  quranGlossary: [
    // الفاتحة والبقرة
    { word: 'الْعَالَمِينَ', surah: 'الفاتحة: 2', meaning: 'كل ما سوى الله تعالى من الإنس والجن والملائكة وسائر المخلوقات.' },
    { word: 'يَوْمِ الدِّينِ', surah: 'الفاتحة: 4', meaning: 'يوم الحساب والجزاء الذي يجازي الله فيه العباد بأعمالهم.' },
    { word: 'لَا رَيْبَ فِيهِ', surah: 'البقرة: 2', meaning: 'لا شك ولا ارتياب في أنه منزل من عند الله حقاً.' },
    { word: 'الْمُفْلِحُونَ', surah: 'البقرة: 5', meaning: 'الفائزون بالمطلوب والجنة، الناجون من المرهوب والنار.' },
    { word: 'مَرَضٌ', surah: 'البقرة: 10', meaning: 'شك ونفاق في القلوب وضعف في الإيمان.' },
    { word: 'السُّفَهَاءُ', surah: 'البقرة: 13', meaning: 'خفاف العقول الذين لا يعرفون مصالحهم ولا يتدبرون الحق.' },
    { word: 'صَيِّبٍ', surah: 'البقرة: 19', meaning: 'مطر شديد نازل من السحاب.' },
    { word: 'أَندَادًا', surah: 'البقرة: 22', meaning: 'أمثالا ونظراء تُعبد من دون الله، وتعالى الله عن الشريك.' },
    { word: 'أَزْوَاجٌ مُّطَهَّرَةٌ', surah: 'البقرة: 25', meaning: 'منزهات عن كل أذى وعيب ظاهر وباطن في الجنة.' },
    { word: 'خَلِيفَةً', surah: 'البقرة: 30', meaning: 'قوماً يخلف بعضهم بعضاً في عمارة الأرض وعبادة الله وطاعته.' },
    { word: 'فَتَلَقَّىٰ', surah: 'البقرة: 37', meaning: 'استقبل وأخذ وتعلّم كلمات التوبة التي ألهمه الله إياها.' },
    { word: 'وَلَا تَلْبِسُوا', surah: 'البقرة: 42', meaning: 'لا تخلطوا الحق الذي أنزله الله بالباطل الذي تفترونه.' },
    { word: 'رَغَدًا', surah: 'البقرة: 58', meaning: 'عيشاً واسعاً هنيئاً لا عناء فيه ولا تضييق.' },
    { word: 'فُومِهَا', surah: 'البقرة: 61', meaning: 'الحبوب التي يُخبز منها كالحنطة، وقيل الثوم.' },
    { word: 'بَارِئِكُمْ', surah: 'البقرة: 54', meaning: 'خالقكم الذي أبدعكم وصوركم في أحسن تقويم.' },
    { word: 'صِبْغَةَ اللَّهِ', surah: 'البقرة: 138', meaning: 'فطرة الله ودين الإسلام الذي فطر الناس عليه.' },
    { word: 'شَطْرَ الْمَسْجِدِ الْحَرَامِ', surah: 'البقرة: 144', meaning: 'جهة ونحو المسجد الحرام في مكة.' },
    { word: 'الْخَيْطُ الْأَبْيَضُ', surah: 'البقرة: 187', meaning: 'بياض الصبح الصادق المنتشر ضياؤه في الأفق.' },
    { word: 'الرَّفَثُ', surah: 'البقرة: 197', meaning: 'الجماع وما يدعو إليه من القول أو الفعل الفاحش أثناء الإحرام.' },
    { word: 'قَانِتِينَ', surah: 'البقرة: 238', meaning: 'خاشعين مطيعين لله ساكنين في صلاتهم.' },
    { word: 'سِنَةٌ', surah: 'البقرة: 255', meaning: 'نعاس خفيف يسبق النوم، والله الحي القيوم منزه عن ذلك.' },
    { word: 'الْعُرْوَةِ الْوُثْقَىٰ', surah: 'البقرة: 256', meaning: 'الإيمان الراسخ والتمسك بالتوحيد المتين الذي لا ينقطع.' },
    // آل عمران والنساء والمائدة
    { word: 'مُحْكَمَاتٌ', surah: 'آل عمران: 7', meaning: 'آيات واضحات الدلالة لا التباس في معناها، وهن أصل الكتاب.' },
    { word: 'لَا تُزِغْ قُلُوبَنَا', surah: 'آل عمران: 8', meaning: 'لا تُمل قلوبنا عن الهدى والحق إلى الضلال.' },
    { word: 'دَأْبِ', surah: 'آل عمران: 11', meaning: 'عادة وشأن وسنة السابقين في الكفر والتكذيب.' },
    { word: 'مُرَابِطُوا', surah: 'آل عمران: 200', meaning: 'أقيموا على طاعة الله وثغور الإسلام وحراسة القلوب من الغفلة.' },
    { word: 'نِحْلَةً', surah: 'النساء: 4', meaning: 'عطية وفريضة واجبة عن طيب نفس (المهر للمرأة).' },
    { word: 'قَوَّامُونَ', surah: 'النساء: 34', meaning: 'قائمون على رعاية الأسرة وحفظها والإنفاق عليها بالمسؤولية.' },
    { word: 'نَقِيرًا', surah: 'النساء: 53', meaning: 'النقرة الصغيرة التي في ظهر نواة التمرة، أي لا يظلمون شيئاً يسيراً.' },
    { word: 'حَصِرَتْ صُدُورُهُمْ', surah: 'النساء: 90', meaning: 'ضاقت صدورهم وكرهت القتال.' },
    { word: 'يَصِفُونَ', surah: 'الأنعام والنحل', meaning: 'يختلقون من الكذب والباطل على الله.' },
    { word: 'مُهَيْمِنًا', surah: 'المائدة: 48', meaning: 'رقيباً وشاهداً وحاكماً ومصدقاً على ما سبقه من الكتب السماوية.' },
    { word: 'الْأَزْلَامُ', surah: 'المائدة: 3', meaning: 'قداح الاستقسام في الجاهلية لمعرفة الحظ، وحرمها الإسلام.' },
    // الأنعام والأعراف والأنفال والتوبة
    { word: 'فَالِقُ الْحَبِّ', surah: 'الأنعام: 95', meaning: 'شاقّ الحبة في الأرض ليخرج منها الزرع والنبات بقدرته.' },
    { word: 'الْإِفْكُ', surah: 'النور والأنعام', meaning: 'أقبح الكذب والبهتان المصروف عن الحق.' },
    { word: 'رِيشًا', surah: 'الأعراف: 26', meaning: 'لباس الزينة والجمال الذي يتجمل به الإنسان.' },
    { word: 'تَضَرُّعًا وَخُفْيَةً', surah: 'الأعراف: 55', meaning: 'تذللاً لله واستكانة في السر دون رياء أو صياح.' },
    { word: 'وَجِلَتْ قُلُوبُهُمْ', surah: 'الأنفال: 2', meaning: 'خافت ورَقّت هيبةً من الله وتعظيماً لجلاله.' },
    { word: 'ذَاتِ بَيْنِكُمْ', surah: 'الأنفال: 1', meaning: 'أحوالكم وصلات المودة والأخوة فيما بينكم.' },
    { word: 'رِبَاطِ الْخَيْلِ', surah: 'الأنفال: 60', meaning: 'حبسها وإعدادها للدفاع عن الدين والأمة.' },
    { word: 'أَوَّاهٌ', surah: 'التوبة: 114', meaning: 'كثير الدعاء والتضرع والتأوه خوفاً من الله ورجوعاً إليه.' },
    { word: 'خَبَالًا', surah: 'التوبة: 47', meaning: 'فساداً وشراً واضطراباً في الصفوف.' },
    { word: 'السَّائِحُونَ', surah: 'التوبة: 112', meaning: 'الصائمون الملازمون لطاعة الله، وقيل المسافرون في طلب العلم والجهاد.' },
    // يونس وهود ويوسف والرعد وإبراهيم
    { word: 'بِرُوحِ الْقُدُسِ', surah: 'النحل: 102', meaning: 'جبريل عليه السلام، الطاهر الأمين على الوحي.' },
    { word: 'غِيَابَتِ الْجُبِّ', surah: 'يوسف: 10', meaning: 'قعر البئر وموضعها الخفي الغائر عن الأعين.' },
    { word: 'سَيَّارَةٌ', surah: 'يوسف: 10', meaning: 'قافلة من المسافرين تسير في الأرض.' },
    { word: 'شَرَوْهُ بِثَمَنٍ بَخْسٍ', surah: 'يوسف: 20', meaning: 'باعوه بثمن قليل زهيد لا يساوي قيمته.' },
    { word: 'أَضْغَاثُ أَحْلَامٍ', surah: 'يوسف: 44', meaning: 'أحلام مختلطة مشوشة لا تأويل لها.' },
    { word: 'كَظِيمٍ', surah: 'يوسف: 84', meaning: 'ممتلئ حزناً وممسكاً له في قلبه صابراً محتسباً.' },
    { word: 'تَثْرِيبَ', surah: 'يوسف: 92', meaning: 'تأنيباً وتعييراً وعتاباً على ما مضى من الذنب.' },
    { word: 'تَطْمَئِنُّ الْقُلُوبُ', surah: 'الرعد: 28', meaning: 'تسكن وترتاح وتأنس وتزول حيرتها وقلقها بذكر الله.' },
    { word: 'صِنْوَانٌ', surah: 'الرعد: 4', meaning: 'النخلتان أو الأشجار المجتمعة في أصل وجذر واحد.' },
    { word: 'قَاصِفًا', surah: 'الإسراء: 69', meaning: 'ريحاً شديدة تكسر ما تمر به وتغرقه.' },
    // الحجر والنحل والإسراء والكهف ومريم وطه
    { word: 'لَوَاقِحَ', surah: 'الحجر: 22', meaning: 'الرياح التي تلقح السحاب بالمطر وتلقح النبات.' },
    { word: 'حَفَظَةً', surah: 'الأنعام والحجر', meaning: 'ملائكة يحفظون العبد بأمر الله ويكتبون أعماله.' },
    { word: 'غَسَقِ اللَّيْلِ', surah: 'الإسراء: 78', meaning: 'اشتداد ظلمة الليل وإقباله وقت المغرب والعشاء.' },
    { word: 'تَبْذِيرًا', surah: 'الإسراء: 26', meaning: 'إنفاق المال في غير حقه وفي معصية الله.' },
    { word: 'الرَّقِيمِ', surah: 'الكهف: 9', meaning: 'اللوح المكتوب فيه أسماء أصحاب الكهف وقصتهم.' },
    { word: 'مِرْفَقًا', surah: 'الكهف: 16', meaning: 'أمراً يرتفقون وينتفعون به من تيسير الرزق والأمان.' },
    { word: 'الْوَصِيدِ', surah: 'الكهف: 18', meaning: 'فِناء الكهف وبابه الذي بسط الكلب ذراعيه عنده.' },
    { word: 'صَعِيدًا زَلَقًا', surah: 'الكهف: 40', meaning: 'أرضاً ملساء جرداء لا يثبت فيها قدم ولا ينبت فيها زرع.' },
    { word: 'مَوْئِلًا', surah: 'الكهف: 58', meaning: 'ملجأ ومنجى يأوون إليه للنجاة من العذاب.' },
    { word: 'نَصَبًا', surah: 'الكهف: 62', meaning: 'تعباً ومشقة شديدة في السفر.' },
    { word: 'رَهَقًا', surah: 'الكهف: 73', meaning: 'مشقة وعنتاً وأذىً.' },
    { word: 'أَثَاثًا وَرِئْيًا', surah: 'مريم: 74', meaning: 'متاعاً حسناً ومنظراً جميلاً.' },
    { word: 'رِكْزًا', surah: 'مريم: 98', meaning: 'صوتاً خفياً أو حركة لطيفة.' },
    { word: 'سِيرَتَهَا الْأُولَىٰ', surah: 'طه: 21', meaning: 'حالتها وهيئتها الأولى التي كانت عليها (العصا قبل أن تصير حية).' },
    { word: 'قَاعًا صَفْصَفًا', surah: 'طه: 106', meaning: 'أرضاً مستوية تماماً لا نبات فيها ولا بناء ولا ارتفاع.' },
    { word: 'أَمْتًا', surah: 'طه: 107', meaning: 'انخفاضاً أو حفراً وأوديةً.' },
    // الأنبياء إلى ق
    { word: 'رَتْقًا', surah: 'الأنبياء: 30', meaning: 'ملتصقتين شيئاً واحداً قبل أن يفتقهما الله بقدرته.' },
    { word: 'تَخْبُو', surah: 'الإسراء والحج', meaning: 'يسكن لهبها ويهدأ أوارها.' },
    { word: 'غُثَاءً', surah: 'المؤمنون: 41', meaning: 'كالهشيم اليابس الذي يحمله السيل ولا نفع فيه.' },
    { word: 'مِشْكَاةٍ', surah: 'النور: 35', meaning: 'الكوة غير النافذة في الحائط يوضع فيها المصباح فتجمع نوره.' },
    { word: 'سَرَابٍ بِقِيعَةٍ', surah: 'النور: 39', meaning: 'ما يُرى في الصحراء المستوية كأنه ماء وقت الظهيرة وليس بشيء.' },
    { word: 'غَرَامًا', surah: 'الفرقان: 65', meaning: 'عذاباً لازماً دائماً لا يفارق أصحابه.' },
    { word: 'هَوْنًا', surah: 'الفرقان: 63', meaning: 'بسَكينة ووقار وتواضع من غير كبر ولا ضعف.' },
    { word: 'اللَّغْوِ', surah: 'الفرقان: 72', meaning: 'القول أو الفعل الباطل الذي لا خير فيه.' },
    { word: 'تَبْتِيلًا', surah: 'المزمل والفرقان', meaning: 'انقطاعاً خالصاً إلى الله بالعبادة والذكر.' },
    { word: 'لَتَنُوءُ بِالْعُصْبَةِ', surah: 'القصص: 76', meaning: 'لتثقل مفاتيحها عن حمل الجماعة القوية من الرجال.' },
    { word: 'صَعَّرَ خَدَّكَ', surah: 'لقمان: 18', meaning: 'تُمل وجهك تكبراً وإعراضاً عن الناس.' },
    { word: 'الْمَرَحُ', surah: 'لقمان: 18', meaning: 'الفخر والاختيال والتكبر في المشي.' },
    { word: 'زَبَدًا رَّابِيًا', surah: 'الرعد: 17', meaning: 'رغوة عالية تطفو فوق الماء ثم تذهب سدى.' },
    { word: 'تَسْتَعْتِبُوا', surah: 'فصلت: 24', meaning: 'لا يُقبل منكم طلب الرجوع لإزالة العتب في الآخرة.' },
    { word: 'بَاسِقَاتٍ', surah: 'ق: 10', meaning: 'نخلات طوالاً عاليات مثمرات.' },
    { word: 'نَضِيدٌ', surah: 'ق: 10', meaning: 'طلع النخل المتراكم بعضه فوق بعض بنظام بديع.' },
    { word: 'مَنِيبٌ', surah: 'ق: 33', meaning: 'راجع تائب مخلص إلى طاعة الله في كل حال.' },
    // جزء الذاريات وقد سمع وتبارك وعمّ
    { word: 'حُبُكِ', surah: 'الذاريات: 7', meaning: 'ذات الطرائق المحكمة والبنيان المتقن الجميل.' },
    { word: 'صَكَّتْ وَجْهَهَا', surah: 'الذاريات: 29', meaning: 'لطمت وجهها تعجباً ودهشة من البشارة.' },
    { word: 'الرَّهْوِ', surah: 'الدخان: 24', meaning: 'البحر الساكن المنفرج ذا الطريق اليابس.' },
    { word: 'مَسْجُورٍ', surah: 'الطور: 6', meaning: 'مملوءاً بالمياه أو مهيأً للاشتعال يوم القيامة.' },
    { word: 'سِدْرَةِ الْمُنتَهَىٰ', surah: 'النجم: 14', meaning: 'شجرة عظيمة في السماء السابعة ينتهي إليها علم الخلائق.' },
    { word: 'أَزِفَتِ الْآزِفَةُ', surah: 'النجم: 57', meaning: 'اقتربت الساعة القريبة ودنا موعدها.' },
    { word: 'مُقْمَحُونَ', surah: 'يس: 8', meaning: 'رافعو رؤوسهم ممسكون أذقانهم بالأغلال عاجزون عن الالتفات.' },
    { word: 'الْجَوَارِ الْمُنشَآتُ', surah: 'الرحمن: 24', meaning: 'السفن الجارية في البحر ذات الأشرعة المرتفعة كالأعلام.' },
    { word: 'نُحَاسٌ', surah: 'الرحمن: 35', meaning: 'دخان خالص لا لهب فيه أو نحاس مذاب يُصب على المجرمين.' },
    { word: 'عُرُبًا أَتْرَابًا', surah: 'الواقعة: 37', meaning: 'متحببات إلى أزواجهن، متقاربات في السن والجمال.' },
    { word: 'خَافِضَةٌ رَّافِعَةٌ', surah: 'الواقعة: 3', meaning: 'تخفض الكافرين في دركات النار وترفع المؤمنين في درجات الجنة.' },
    { word: 'خَشْيَةً', surah: 'الحشر: 21', meaning: 'خوفاً مقروناً بتعظيم ومعرفة بعظمة الله.' },
    { word: 'بُرُوجٍ', surah: 'البروج: 1', meaning: 'الكواكب العظام ومنازل الشمس والقمر في السماء.' },
    { word: 'الْأُخْدُودِ', surah: 'البروج: 4', meaning: 'الشق العظيم في الأرض أوقد فيه الظالمون النار للمؤمنين.' },
    { word: 'السَّمَاءِ وَالطَّارِقِ', surah: 'الطارق: 1', meaning: 'النجم الثاقب المضيء الذي يطرق ويظهر ليلاً.' },
    { word: 'غُثَاءً أَحْوَىٰ', surah: 'الأعلى: 5', meaning: 'هشيماً يابساً أسود اللون بعد خضرته ونضارته.' },
    { word: 'صُحُفِ إِبْرَاهِيمَ', surah: 'الأعلى: 19', meaning: 'الكتب المنزلة على نبي الله إبراهيم عليه السلام.' },
    { word: 'إِيَابَهُمْ', surah: 'الغاشية: 25', meaning: 'رجوعهم ومصيرهم إلى الله بعد الموت.' },
    { word: 'بِالْوَادِ', surah: 'الفجر: 9', meaning: 'وادي القرى حيث نحت قوم ثمود بيوتهم في الصخور.' },
    { word: 'كَبَدٍ', surah: 'البلد: 4', meaning: 'مكابدة ومشقة وعناء في أمور الدنيا والآخرة.' },
    { word: 'الْعَقَبَةَ', surah: 'البلد: 11', meaning: 'الطريق الشاق في الجبل، والمراد اقتحام أعمال البر الصعبة كالعتق والصدقة.' },
    { word: 'دَسَّاهَا', surah: 'الشمس: 10', meaning: 'أخفاها ودنّسها بالمعاصي والآثام.' },
    { word: 'الْعِشَارُ', surah: 'التكوير: 4', meaning: 'النوق الحوامل في شهرها العاشر، وكانت أنفس أموال العرب.' },
    { word: 'سُجِّرَتْ', surah: 'التكوير: 6', meaning: 'أوقدت البحار ناراً وفاضت ماءً بأمر الله.' },
    { word: 'الْخُنَّسِ الْجَوَارِ الْكُنَّسِ', surah: 'التكوير: 15-16', meaning: 'النجوم والكواكب التي تختفي نهاراً وتجري وتستتر في بروجها.' },
    { word: 'لَتَرْكَبُنَّ طَبَقًا عَن طَبَقٍ', surah: 'الانشقاق: 19', meaning: 'تتحولون من حال إلى حال: حياة ثم موت ثم بعث ثم حساب.' },
    { word: 'رَانَ عَلَىٰ قُلُوبِهِم', surah: 'المطففين: 14', meaning: 'غطّى قلوبهم السوادُ والصدأ بسبب تراكم الذنوب.' },
    { word: 'مَخْتُومٍ', surah: 'المطففين: 25', meaning: 'مُحكم الختم بالمسك، شراب أهل الجنة الطاهر.' },
    { word: 'مَرْقُومٌ', surah: 'المطففين: 9', meaning: 'مكتوب مفروغ منه لا يُزاد فيه ولا يُنقص.' },
    { word: 'أَثْقَالَهَا', surah: 'الزلزلة: 2', meaning: 'ما في جوف الأرض من الكنوز والأموات عند الزلزلة الكبرى.' },
    { word: 'الْعَادِيَاتِ ضَبْحًا', surah: 'العاديات: 1', meaning: 'الخيل السريعة في الجهاد يُسمع صوت أنفاسها من شدة العدو.' },
    { word: 'مُورِيَاتِ قَدْحًا', surah: 'العاديات: 2', meaning: 'الخيل التي تقدح حوافرها الصخور فتخرج منها الشرر.' },
    { word: 'بُعْثِرَ', surah: 'العاديات: 9', meaning: 'قُلب وأُخرج ما في القبور من الموتى للحساب.' },
    { word: 'الْقَارِعَةُ', surah: 'القارعة: 1', meaning: 'الساعة التي تقرع القلوب بأهوالها.' },
    { word: 'عِهْنِ الْمَنفُوشِ', surah: 'القارعة: 5', meaning: 'الصوف المصبوغ المتطاير المبعثر حين يُنفش.' },
    { word: 'أُمُّهُ هَاوِيَةٌ', surah: 'القارعة: 9', meaning: 'مأواه ومستقره جهنم يهوي فيها على رأسه.' },
    { word: 'الْمَقَابِرَ', surah: 'التكاثر: 2', meaning: 'انشغلتكم الدنيا حتى أدرككم الموت ودُفنتم في القبور.' },
    { word: 'خُسْرٍ', surah: 'العصر: 2', meaning: 'نقصان وهلاك إلا من آمن وعمل صالحاً وتواصى بالحق والصبر.' },
    { word: 'هُمَزَةٍ لُّمَزَةٍ', surah: 'الهمزة: 1', meaning: 'الذي يغتاب الناس ويعيبهم بالقول والإشارة.' },
    { word: 'أَبَابِيلَ', surah: 'الفيل: 3', meaning: 'جماعات متتابعة من الطير من كل جهة.' },
    { word: 'عَصْفٍ مَّأْكُولٍ', surah: 'الفيل: 5', meaning: 'كورق زرع يابس أكلته الدواب وبقي فتاته.' },
    { word: 'إِيلَافِ', surah: 'قريش: 1', meaning: 'تآلف قريش واعتادهم وأمنهم في رحلتي الشتاء والصيف.' },
    { word: 'الْمَاعُونَ', surah: 'الماعون: 7', meaning: 'ما يتعاطاه الناس ويتعاونون فيه من المنافع البسيطة والزكاة.' },
    { word: 'الْكَوْثَرَ', surah: 'الكوثر: 1', meaning: 'الخير الكثير، ومنه نهر الكوثر العظيم في الجنة للنبي ﷺ.' },
    { word: 'شَانِئَكَ', surah: 'الكوثر: 3', meaning: 'مبغضك وعدوك يا محمد ﷺ هو المقطوع الذكر والخير.' },
    { word: 'الصَّمَدُ', surah: 'الإخلاص: 2', meaning: 'السيد المقصود في جميع الحوائج، الكامل الذي لا يلد ولا يولد.' },
    { word: 'وَقَبَ', surah: 'الفلق: 3', meaning: 'دخل ظلامه واشتد وانتشر في كل مكان.' },
    { word: 'النَّفَّاثَاتِ فِي الْعُقَدِ', surah: 'الفلق: 4', meaning: 'الساحرات اللائي يعقدن الخيوط وينفثن فيها بالسحر والأذى.' },
    { word: 'الْوَسْوَاسِ الْخَنَّاسِ', surah: 'الناس: 4', meaning: 'الشيطان الذي يوسوس في الصدر ثم يتوارى ويخنس عند ذكر الله.' }
  ],

  // أسئلة المحاسبة اليومية الشاملة (7 محاور و28 سؤالاً)
  accountabilityQuestions: [
    {
      category: '🕌 الفرائض والسنن الرواتب',
      questions: [
        { id: 'q_fajr', text: 'هل صليت صلاة الفجر في وقتها حاضر القلب؟' },
        { id: 'q_prayers', text: 'هل أديت الصلوات الخمس في أوقاتها المكتوبة (وفي جماعة للرجال)؟' },
        { id: 'q_khushu', text: 'هل استحضرت الخشوع والسكينة والطمأنينة في صلاتك اليوم؟' },
        { id: 'q_rawatib', text: 'هل حافظت على السنن الرواتب (أو الضحى والوتر/قيام الليل)؟' }
      ]
    },
    {
      category: '📖 القرآن والذكر والدعاء',
      questions: [
        { id: 'q_wird', text: 'هل قرأت وردك القرآني اليوم بتدبر وخشوع؟' },
        { id: 'q_azkar', text: 'هل حافظت على أذكار الصباح والمساء كاملة؟' },
        { id: 'q_istighfar', text: 'هل أكثرت من الاستغفار والصلاة على النبي ﷺ (100 مرة فأكثر)؟' },
        { id: 'q_adhkar_salah', text: 'هل قلت أذكار ما بعد الصلوات المفروضة وآية الكرسي؟' }
      ]
    },
    {
      category: '🛡️ حفظ الجوارح وتزكية القلب',
      questions: [
        { id: 'q_tongue', text: 'هل حفظت لسانك من الغيبة والنميمة والسخرية وفضول الكلام؟' },
        { id: 'q_eyes', text: 'هل غضضت بصرك عما حرم الله في الواقع والشاشات؟' },
        { id: 'q_heart', text: 'هل طهرت قلبك من الحسد والكبر والغضب وسوء الظن؟' },
        { id: 'q_honesty', text: 'هل التزمت الصدق التام في حديثك ووعدك وتعاملك؟' }
      ]
    },
    {
      category: '🤝 حقوق العباد والأهل والرحم',
      questions: [
        { id: 'q_parents', text: 'هل بررت والديك وأحسنت إلى أهلك ومن تعول؟' },
        { id: 'q_charity', text: 'هل تصدقت أو فرّجت عن مسلم أو بذلت كلمة طيبة؟' },
        { id: 'q_justice', text: 'هل أديت أماناتك ولم تظلم أحداً بكلمة أو فعل؟' },
        { id: 'q_kinship', text: 'هل وصلت رحمك أو تفقدت قريباً أو جاراً مريضاً أو محتاجاً؟' }
      ]
    },
    {
      category: '⏳ العمل وطلب العلم واستثمار الوقت',
      questions: [
        { id: 'q_work', text: 'هل أتقنت عملك أو دراستك بنية صالحة وطلبِ الحلال؟' },
        { id: 'q_time', text: 'هل استثمرت وقتك ولم تضيعه في تصفح ولهو لا ينفع؟' },
        { id: 'q_ilm', text: 'هل تعلمت اليوم علماً نافعاً في دينك أو دنياك؟' },
        { id: 'q_moderation', text: 'هل اجتنبت الإسراف والتبذير في الطعام والمال؟' }
      ]
    },
    {
      category: '💎 الإخلاص ومراقبة الله',
      questions: [
        { id: 'q_ikhlas', text: 'هل راقبت نيتك وأخلصت عملك لله دون انتظار مدح الناس؟' },
        { id: 'q_halal', text: 'هل تحريت الحلال الطيب في مطعمك ومشربك وكسبك؟' },
        { id: 'q_shukr', text: 'هل استشعرت نعم الله عليك وشكرْتَه عليها بقلبك ولسانك؟' },
        { id: 'q_tawbah', text: 'هل بادرت بالتوبة والاستغفار فوراً إذا وقع منك تقصير؟' }
      ]
    },
    {
      category: '🌙 الاستعداد للآخرة وآداب النوم',
      questions: [
        { id: 'q_dua_ummah', text: 'هل دعوت بصدق لوالديك وللمسلمين والمستضعفين بظهر الغيب؟' },
        { id: 'q_forgive', text: 'هل عفوت عمن أساء إليك ونمت سليم الصدر لا تحمل غلاً لأحد؟' },
        { id: 'q_wudu_sleep', text: 'هل عزمت على النوم على طهارة وقراءة أذكار النوم وسورة الملك؟' },
        { id: 'q_muhasaba', text: 'هل تذكرت الآخرة وحاسبت نفسك على يومك كله قبل المنام؟' }
      ]
    }
  ],

  // أصوات الأذان المتاحة
  adhanOptions: [
    { id: 'makkah', name: 'أذان مكة المكرمة', url: 'https://www.islamcan.com/audio/adhan/azan1.mp3' },
    { id: 'madinah', name: 'أذان المدينة المنورة', url: 'https://www.islamcan.com/audio/adhan/azan2.mp3' }
  ],

  // تصنيفات مكتبة الأدعية
  duasCategories: [
    { id: 'quranic', name: 'أدعية قرآنية', icon: '📖' },
    { id: 'prophets', name: 'أدعية الأنبياء', icon: '🕌' },
    { id: 'distress', name: 'الكرب والهم', icon: '🤲' },
    { id: 'rizq', name: 'الرزق والعلم', icon: '🌿' },
    { id: 'healing', name: 'الشفاء والاستخارة', icon: '💚' }
  ],

  // مكتبة الأدعية المصنفة (قرآنية ونبوية صحيحة)
  duasLibrary: {
    quranic: [
      { text: '﴿رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ﴾', source: 'البقرة: 201', note: 'كان هذا أكثر دعاء النبي ﷺ' },
      { text: '﴿رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِن قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنتَ مَوْلَانَا فَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ﴾', source: 'البقرة: 286', note: 'جاء في صحيح مسلم أن الله قال عندها: قد فعلت' },
      { text: '﴿رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً ۚ إِنَّكَ أَنتَ الْوَهَّابُ﴾', source: 'آل عمران: 8', note: 'طلب الثبات على الهداية والحق' },
      { text: '﴿رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا﴾', source: 'الفرقان: 74', note: 'دعاء عباد الرحمن بصلاح الأهل والذرية' },
      { text: '﴿رَبَّنَا اغْفِرْ لَنَا وَلِإِخْوَانِنَا الَّذِينَ سَبَقُونَا بِالْإِيمَانِ وَلَا تَجْعَلْ فِي قُلُوبِنَا غِلًّا لِّلَّذِينَ آمَنُوا رَبَّنَا إِنَّكَ رَءُوفٌ رَّحِيمٌ﴾', source: 'الحشر: 10', note: 'دعاء لسلامة الصدر ومحبة المؤمنين' }
    ],
    prophets: [
      { text: '﴿رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ﴾', source: 'الأعراف: 23 (دعاء آدم وحواء عليهما السلام)', note: 'الاعتراف بالذنب وطلب المغفرة' },
      { text: '﴿رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِن ذُرِّيَّتِي ۚ رَبَّنَا وَتَقَبَّلْ دُعَاءِ ۝ رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ﴾', source: 'إبراهيم: 40-41 (دعاء إبراهيم عليه السلام)', note: 'دعاء لإقامة الصلاة وبر الوالدين' },
      { text: '﴿رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي ۝ وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي ۝ يَفْقَهُوا قَوْلِي﴾', source: 'طه: 25-28 (دعاء موسى عليه السلام)', note: 'دعاء لتيسير الأمور وفصاحة البيان' },
      { text: '﴿لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ﴾', source: 'الأنبياء: 87 (دعاء يونس عليه السلام)', note: 'قال ﷺ: لم يدع بها رجل مسلم في شيء قط إلا استجاب الله له (رواه الترمذي وصححه الألباني)' },
      { text: '﴿أَنِّي مَسَّنِيَ الضُّرُّ وَأَنتَ أَرْحَمُ الرَّاحِمِينَ﴾', source: 'الأنبياء: 83 (دعاء أيوب عليه السلام)', note: 'التضرع في الابتلاء والمرض' },
      { text: '﴿رَبِّ هَبْ لِي مِن لَّدُنكَ ذُرِّيَّةً طَيِّبَةً ۖ إِنَّكَ سَمِيعُ الدُّعَاءِ﴾', source: 'آل عمران: 38 (دعاء زكريا عليه السلام)', note: 'دعاء طلب الذرية الصالحة' },
      { text: '﴿فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ أَنتَ وَلِيِّي فِي الدُّنْيَا وَالْآخِرَةِ ۖ تَوَفَّنِي مُسْلِمًا وَأَلْحِقْنِي بِالصَّالِحِينَ﴾', source: 'يوسف: 101 (دعاء يوسف عليه السلام)', note: 'دعاء حسن الخاتمة' }
    ],
    distress: [
      { text: 'لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ.', source: 'متفق عليه (البخاري ومسلم)', note: 'دعاء الكرب الشديد' },
      { text: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْجُبْنِ وَالْبُخْلِ، وَضَلَعِ الدَّيْنِ، وَغَلَبَةِ الرِّجَالِ.', source: 'رواه البخاري', note: 'كان النبي ﷺ يكثر من هذا الدعاء' },
      { text: 'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.', source: 'رواه النسائي والحاكم وحسنه الألباني', note: 'تفويض الأمر كله إلى الله' },
      { text: 'اللَّهُمَّ رَحْمَتَكَ أَرْجُو فَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ، وَأَصْلِحْ لِي شَأْنِي كُلَّهُ، لَا إِلَهَ إِلَّا أَنْتَ.', source: 'رواه أبو داود وحسنه الألباني', note: 'دعاء المكروب' }
    ],
    rizq: [
      { text: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْماً نَافِعاً، وَرِزْقاً طَيِّباً، وَعَمَلاً مُتَقَبَّلاً.', source: 'رواه ابن ماجه وصححه الألباني', note: 'يُقال بعد السلام من صلاة الفجر' },
      { text: 'اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ.', source: 'رواه الترمذي وحسنه الألباني', note: 'دعاء قضاء الدين والغنى بالحلال' },
      { text: 'اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ.', source: 'رواه أبو داود وصححه الألباني', note: 'وصية النبي ﷺ لمعاذ بن جبل دبر كل صلاة' }
    ],
    healing: [
      { text: 'اللَّهُمَّ رَبَّ النَّاسِ، أَذْهِبِ الْبَاسَ، اشْفِهِ وَأَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَماً.', source: 'متفق عليه (البخاري ومسلم)', note: 'رقية المريض وطلب الشفاء' },
      { text: 'بِسْمِ اللَّهِ (ثلاثاً)، أَعُوذُ بِاللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ (سبع مرات).', source: 'رواه مسلم', note: 'تُقال مع وضع اليد على موضع الألم' },
      { text: 'اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ، فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ، وَتَعْلَمُ وَلَا أَعْلَمُ، وَأَنْتَ عَلَّامُ الْغُيُوبِ، اللَّهُمَّ إِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ خَيْرٌ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاقْدُرْهُ لِي وَيَسِّرْهُ لِي ثُمَّ بَارِكْ لِي فِيهِ، وَإِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ شَرٌّ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاصْرِفْهُ عَنِّي وَاصْرِفْنِي عَنْهُ وَاقْدُرْ لِيَ الْخَيْرَ حَيْثُ كَانَ ثُمَّ أَرْضِنِي بِهِ.', source: 'رواه البخاري', note: 'دعاء صلاة الاستخارة كاملاً مع تسمية الحاجة' }
    ]
  },

  // محطات السيرة النبوية الشريفة المفصلة مرتبة زمنياً مع الغزوات والمصادر
  seerahEvents: [
    {
      stage: 'قبل البعثة',
      era: 'عام الفيل (12 ربيع الأول / نحو 571 م)',
      title: 'المولد الشريف في مكة وحادثة الفيل',
      summary: 'حفظ الله بيته الحرام من جيش أبرهة بطير أبابيل، وفي العام نفسه وُلد النبي محمد بن عبد الله ﷺ يتيماً في بني هاشم؛ إذ توفي أبوه عبد الله قبل ولادته، فسمّاه جده عبد المطلب محمداً.',
      lesson: 'عناية الله بحرمه الشريف وتهيئة القلوب لرسالة النور الخاتمة.',
      source: 'السيرة النبوية لابن هشام • الرحيق المختوم'
    },
    {
      stage: 'قبل البعثة',
      era: 'السنة 1 - 6 من عمره ﷺ',
      title: 'الرضاعة في بني سعد وحادثة شق الصدر',
      summary: 'استرضعته السيدة حليمة السعدية في البادية فحلت البركة في بيتها، وهناك وقعت حادثة شق الصدر حيث شق جبريل عليه السلام صدره وغسل قلبه بماء زمزم وأخرج منه حظ الشيطان.',
      lesson: 'النشأة في الفطرة السليمة والبيئة النقية، وعصمة الله لنبيه ﷺ منذ صغره.',
      source: 'صحيح مسلم'
    },
    {
      stage: 'قبل البعثة',
      era: 'السنة 6 - 12 من عمره ﷺ',
      title: 'وفاة أمه آمنة ثم كفالة عبد المطلب وأبي طالب',
      summary: 'توفيت أمه آمنة بالأبواء وهو ابن ست سنين، فكفله جده عبد المطلب سنتين ثم توفي وأوصى به إلى عمه أبي طالب، فخرج معه في تجارة الشام وعمل برعي الغنم لأهل مكة.',
      lesson: 'الصبر على اليتم والكدح والعمل الشريف يبنيان الشخصية القيادية.',
      source: 'صحيح البخاري • ابن هشام'
    },
    {
      stage: 'قبل البعثة',
      era: 'السنة 20 - 35 من عمره ﷺ',
      title: 'حلف الفضول والزواج من السيدة خديجة رضي الله عنها',
      summary: 'شهد النبي ﷺ حلف الفضول لنصرة المظلوم وقال في الإسلام: «لو دُعيت به في الإسلام لأجبت»، وتاجر بمال خديجة رضي الله عنها فرأت من صدقه وأمانته فتزوجته وهو ابن 25 سنة.',
      lesson: 'الأمانة ونصرة المظلوم قيم أصيلة، واختيار الزوجة الصالحة أساس البيت المبارك.',
      source: 'السيرة لابن هشام • صحيح البخاري'
    },
    {
      stage: 'قبل البعثة',
      era: 'السنة 35 من عمره ﷺ',
      title: 'تحكيمه ﷺ في وضع الحجر الأسود عند بناء الكعبة',
      summary: 'لما أعادت قريش بناء الكعبة واختلفوا فيمن يضع الحجر الأسود، رضوا بحكم «الصادق الأمين»، فبسط رداءه ووضع الحجر وطلب من كل قبيلة الأخذ بطرف الثوب ثم وضعه بيده الشريفة.',
      lesson: 'الحكمة وحسن القيادة تطفئ الفتن وتجمع الكلمة.',
      source: 'مسند أحمد • ابن هشام'
    },
    {
      stage: 'العهد المكي',
      era: 'السنة 1 للبعثة (عمر 40 سنة)',
      title: 'التحنث في غار حراء ونزول الوحي',
      summary: 'كان النبي ﷺ يتعبد في غار حراء في رمضان، فجاءه جبريل عليه السلام وقال له: «اقرأ» وضمّه ثلاثاً، وأنزل عليه صدر سورة العلق ﴿اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ﴾.',
      lesson: 'العلم المقترن بالإيمان هو مفتاح الرسالة الخاتمة.',
      source: 'صحيح البخاري ومسلم'
    },
    {
      stage: 'العهد المكي',
      era: '1 - 3 للبعثة',
      title: 'الدعوة السرية ودار الأرقم بن أبي الأرقم',
      summary: 'آمنت خديجة رضي الله عنها أولاً، ثم أبو بكر الصديق وعلي وزيد، وتتابع السابقون الأولون في الإسلام، واجتمع النبي ﷺ بأصحابه سراً في دار الأرقم لتلاوة القرآن وتزكية النفوس.',
      lesson: 'التربية الإيمانية العميقة للسابقين هي قاعدة حمل الرسالة.',
      source: 'الرحيق المختوم'
    },
    {
      stage: 'العهد المكي',
      era: '3 - 5 للبعثة',
      title: 'الجهر بالدعوة على الصفا وأذى قريش وصبر الصحابة',
      summary: 'لما نزل قوله تعالى ﴿فَاصْدَعْ بِمَا تُؤْمَرُ﴾ صعد النبي ﷺ على الصفا ودعا عشيرته إلى التوحيد، فواجهت قريش الدعوة بالتكذيب والتعذيب للمستضعفين كبلال وآل ياسر فصبروا على الحق.',
      lesson: 'الثبات على المبدأ مهما اشتدت المحن والابتلاءات.',
      source: 'صحيح البخاري • ابن هشام'
    },
    {
      stage: 'العهد المكي',
      era: 'السنة 5 للبعثة',
      title: 'الهجرتان إلى الحبشة وإسلام حمزة وعمر',
      summary: 'أشار النبي ﷺ على المستضعفين بالهجرة إلى الحبشة عند النجاشي العادل، وقرأ جعفر بن أبي طالب أمامه صدر سورة مريم، كما أعز الله الإسلام بإسلام حمزة بن عبد المطلب وعمر بن الخطاب رضي الله عنهما.',
      lesson: 'طلب الأمان للدين حيث العدل، ودعاء النبي ﷺ يستجلب القوة للحق.',
      source: 'مسند أحمد • البخاري'
    },
    {
      stage: 'العهد المكي',
      era: '7 - 10 للبعثة',
      title: 'الحصار في شعب أبي طالب ثم عام الحزن',
      summary: 'حاصرت قريش بني هاشم ثلاث سنوات حتى أكلوا ورق الشجر، وبعد نقض الصحيفة توفي عمه أبو طالب ثم زوجته خديجة رضي الله عنها في عام الحزن.',
      lesson: 'الفرج قريب بعد شدة البلاء، والوفاء لأهل النصرة والمؤازرة.',
      source: 'صحيح البخاري • ابن كثير'
    },
    {
      stage: 'العهد المكي',
      era: 'شوال 10 للبعثة',
      title: 'رحلة الطائف ودعاء الاستنصار بالله',
      summary: 'خرج النبي ﷺ ماشياً إلى الطائف يدعو ثقيفاً فآذوه وأغروا به سفهاءهم حتى أدموا عقبيه، فلجأ إلى الله بالدعاء المشهور: «اللهم إليك أشكو ضعف قوتي...»، فجاءه ملك الجبال فأبى أن يهلكهم رجاء أن يخرج الله من أصلابهم من يوحده.',
      lesson: 'الرحمة بالدعوة والصبر على الأذى وعدم اليأس من هداية الناس.',
      source: 'صحيح البخاري • السيرة لابن هشام'
    },
    {
      stage: 'العهد المكي',
      era: 'قبل الهجرة بنحو سنة ونصف',
      title: 'معجزة الإسراء والمعراج وفرض الصلوات الخمس',
      summary: 'أسرى الله بنبيه ﷺ ليلاً من المسجد الحرام إلى المسجد الأقصى وصلى بالأنبياء إماماً، ثم عُرج به إلى السماوات العلا حيث فرض الله الصلوات الخمس مباشرة بغير واسطة ووهبه خواتيم البقرة.',
      lesson: 'مكانة المسجد الأقصى في العقيدة، وعظمة الصلاة صلةً يوميةً بالسماء.',
      source: 'صحيح البخاري ومسلم'
    },
    {
      stage: 'الهجرة والتأسيس',
      era: '12 - 13 للبعثة',
      title: 'بيعتا العقبة الأولى والثانية وسفارة مصعب بن عمير',
      summary: 'التقى النبي ﷺ وفود الأوس والخزرج بالعقبة، فأرسل معهم مصعب بن عمير ليعلمهم القرآن في المدينة، فانتشر الإسلام وبايعه 73 رجلاً وامرأتان في العقبة الثانية على النصرة والحماية.',
      lesson: 'الدعوة بالقرآن والخلق تفتح القلوب والديار.',
      source: 'صحيح البخاري • ابن هشام'
    },
    {
      stage: 'الهجرة والتأسيس',
      era: 'ربيع الأول 1 هـ',
      title: 'الهجرة المباركة وغار ثور وتأسيس مسجد قباء',
      summary: 'هاجر النبي ﷺ مع أبي بكر الصديق رضي الله عنه ومكثا في غار ثور ثلاث ليال، وقال ﷺ لصاحبه: «ما ظنك باثنين الله ثالثهما»، ثم وصلا قباء وأسسا أول مسجد في الإسلام ثم دخلا المدينة بالبشر والترحاب.',
      lesson: 'الأخذ الدقيق بالأسباب والتخطيط مع تمام التوكل على الله.',
      source: 'صحيح البخاري ومسلم'
    },
    {
      stage: 'الهجرة والتأسيس',
      era: 'السنة 1 هـ',
      title: 'بناء المسجد النبوي والمؤاخاة ووثيقة المدينة',
      summary: 'بنى النبي ﷺ مسجده بالمدينة ليكون مركز العبادة والشورى والتعلم، وآخى بين المهاجرين والأنصار في أروع صور الإيثار، وأقر وثيقة المدينة لتنظيم الحقوق والعدل والأمن المشترك.',
      lesson: 'بناء الإنسان والمجتمع يقوم على المسجد والأخوة والعدل.',
      source: 'صحيح البخاري • ابن هشام'
    },
    {
      stage: 'الغزوات والفتح',
      era: '17 رمضان 2 هـ',
      title: 'غزوة بدر الكبرى (يوم الفرقان)',
      summary: 'خرج المسلمون في 313 مجاهداً لملاقاة قريش في نحو ألف مقاتل، فابتهل النبي ﷺ إلى ربه، وأمدّ الله المؤمنين بألف من الملائكة ونصرهم نصراً عزيزاً أعز الله به الإسلام.',
      lesson: 'الصدق مع الله والانضباط والشورى أسباب النصر ولو قلّ العدد.',
      source: 'صحيح البخاري ومسلم'
    },
    {
      stage: 'الغزوات والفتح',
      era: 'شوال 3 هـ',
      title: 'غزوة أُحد ودرس طاعة القائد',
      summary: 'تقدم المسلمون أول المعركة، فلما نزل أكثر الرماة من الجبل ظناً انتهاء المعركة التفت قريش واستشهد سبعون من الصحابة فيهم حمزة بن عبد المطلب ومصعب بن عمير، وبقي النبي ﷺ ثابتاً يدعو لأصحابه.',
      lesson: 'مخالفة الأمر النبوي سبب البلاء، والابتلاء يمحص الصفوف.',
      source: 'صحيح البخاري ومسلم'
    },
    {
      stage: 'الغزوات والفتح',
      era: 'السنة 4 هـ',
      title: 'إجلاء بني النضير وتثبيت هيبة الدولة',
      summary: 'غدر يهود بني النضير وحاولوا اغتيال النبي ﷺ فأمهلهم للخروج من المدينة، فحاصرهم الله بالرعب حتى جلوا عنها بغير قتال، ونزلت سورة الحشر توثيقاً لهذا الفتح.',
      lesson: 'لا مكان للغدر ونقض العهود في المجتمع الآمن.',
      source: 'صحيح البخاري • سورة الحشر'
    },
    {
      stage: 'الغزوات والفتح',
      era: 'شوال 5 هـ',
      title: 'غزوة الأحزاب (الخندق) ومشاورة سلمان الفارسي',
      summary: 'تحزبت قريش وغطفان وقبائل العرب في 10 آلاف مقاتل، فأشار سلمان الفارسي بحفر الخندق، وشارك النبي ﷺ في الحفر والشدة، ثم أرسل الله ريحاً باردة وجنوداً لم يروها فانهزمت الأحزاب.',
      lesson: 'الشورى والأخذ بالتكتيكات الحديثة والصبر الجماعي عند الأزمات.',
      source: 'صحيح البخاري ومسلم'
    },
    {
      stage: 'الغزوات والفتح',
      era: 'ذو القعدة 6 هـ',
      title: 'صلح الحديبية وبيعة الرضوان',
      summary: 'خرج النبي ﷺ معتمراً في 1400 صحابي، ولما احتُبس عثمان بايع المسلمون تحت الشجرة بيعة الرضوان، ثم عُقد صلح الحديبية الذي سماه الله فتحاً مبيناً فانتشر الإسلام أضعاف ما سبق.',
      lesson: 'النظرة البعيدة والهدنة الحكيمة قد تصنع فتوحاً عظيمة.',
      source: 'صحيح البخاري • سورة الفتح'
    },
    {
      stage: 'الغزوات والفتح',
      era: 'محرم 7 هـ',
      title: 'غزوة خيبر ومراسلة ملوك العالم',
      summary: 'بعد أمن الجبهة الجنوبية فتح المسلمون حصون خيبر بقيادة علي بن أبي طالب رضي الله عنه بعد بشارة النبي ﷺ، وبدأ ﷺ إرسال الرسل والكتب إلى هرقل وكسرى والمقوقس والنجاشي يدعوهم للإسلام.',
      lesson: 'عالمية الرسالة المحمدية وانتقال الدعوة للآفاق الدولية.',
      source: 'صحيح البخاري ومسلم'
    },
    {
      stage: 'الغزوات والفتح',
      era: 'ذو القعدة 7 هـ - جمادى 8 هـ',
      title: 'عمرة القضاء وغزوة مؤتة',
      summary: 'دخل المسلمون مكة معتمرين كما اشترطوا بالحديبية فأبهروا قريشاً، وفي 8 هـ التقى 3 آلاف مسلم بجيش الروم في مؤتة واستشهد زيد وجعفر وابن رواحة ثم انحاز خالد بن الوليد بالجيش بسلام.',
      lesson: 'الوفاء بالعهود والثبات والعبقرية العسكرية في أصعب الظروف.',
      source: 'صحيح البخاري'
    },
    {
      stage: 'الغزوات والفتح',
      era: 'رمضان 8 هـ',
      title: 'فتح مكة الأعظم والعفو العام',
      summary: 'بعد نقض قريش عهد الحديبية سار النبي ﷺ بعشرة آلاف من الصحابة ودخل مكة خاشعاً مطأطئ الرأس، حطم الأصنام وقال: «جاء الحق وزهق الباطل»، وعفا عن أهل مكة قائلاً: «اذهبوا فأنتم الطلقاء».',
      lesson: 'أعظم صور التواضع والعفو عند المقدرة والفتح بلا انتقام.',
      source: 'صحيح البخاري ومسلم'
    },
    {
      stage: 'الغزوات والفتح',
      era: 'شوال 8 هـ',
      title: 'غزوة حنين وحصار الطائف وتأليف القلوب',
      summary: 'اجتمعت هوازن وثقيف بحنين فاضطرب الناس أول الأمر ثم ثبت النبي ﷺ ونادى: «أنا النبي لا كذب» فانتصر المسلمون، وقسم الغنائم لتأليف قلوب المؤلفة وأرضى الأنصار بكلمته الخالدة.',
      lesson: 'الاعتماد على الله لا الكثرة، وحكمة القائد في إدارة النفوس.',
      source: 'صحيح البخاري ومسلم'
    },
    {
      stage: 'الغزوات والفتح',
      era: 'رجب 9 هـ',
      title: 'غزوة تبوك (جيش العسرة)',
      summary: 'خرج النبي ﷺ في 30 ألفاً في حر شديد وموسم عسرة لمواجهة تهديد الروم في تبوك، وتنافس الصحابة في الإنفاق كعثمان وأبي بكر وعمر، فعاد الجيش سالماً مهيباً دون قتال.',
      lesson: 'البذل في أوقات الشدة يكشف معادن الصدق واليقين.',
      source: 'صحيح البخاري • سورة التوبة'
    },
    {
      stage: 'حجة الوداع والوفاة',
      era: 'السنة 9 - 10 هـ',
      title: 'عام الوفود ودخول الناس في دين الله أفواجاً',
      summary: 'بعد فتح مكة وتبوك توافدت وفود قبائل العرب من كل أنحاء الجزيرة إلى المدينة تعلن إسلامها وتتعلم شرائع الدين، فكان تصديقاً لسورة النصر ﴿وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا﴾.',
      lesson: 'ثمرة الصبر والجهاد الطويل تمكين الله لدينه في الأرض.',
      source: 'صحيح البخاري • ابن هشام'
    },
    {
      stage: 'حجة الوداع والوفاة',
      era: 'ذو الحجة 10 هـ',
      title: 'حجة الوداع وخطبة عرفة وكمال الدين',
      summary: 'حج النبي ﷺ بأكثر من مئة ألف صحابي، وخطب في عرفة مؤكداً حرمة الدماء والأموال والأعراض والوصية بالنساء والتمسك بكتاب الله، فنزل: ﴿الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ﴾.',
      lesson: 'ميثاق الحقوق والعدل والتمسك بالوحي أساس بقاء الأمة.',
      source: 'صحيح مسلم • البخاري'
    },
    {
      stage: 'حجة الوداع والوفاة',
      era: '12 ربيع الأول 11 هـ',
      title: 'مرضه ﷺ وإمامة أبي بكر ووفاته والتحاقه بالرفيق الأعلى',
      summary: 'لما اشتد به المرض استأذن أزواجه أن يُمرّض في بيت عائشة رضي الله عنها، وأمر أبا بكر أن يصلي بالناس، وأوصى بالصلاة وما ملكت أيمانكم، ثم اختار الرفيق الأعلى يوم الإثنين 12 ربيع الأول 11 هـ.',
      lesson: 'أعظم وصايا الوداع: المحافظة على الصلاة واتباع السنة ومحبة الصحابة.',
      source: 'صحيح البخاري ومسلم'
    }
  ],

  // موضوعات التفسير الموضوعي (لتلوين الآيات حسب الموضوع)
  thematicThemes: [
    { id: 'tawhid', name: 'التوحيد والعقيدة والربوبية', color: '#d4a24c', bg: 'rgba(212, 162, 76, 0.14)', keywords: ['الله', 'الرب', 'رب العالمين', 'الرحمن', 'إله', 'لا إله إلا', 'توحيد', 'يؤمنون', 'المؤمنين', 'القرآن', 'الكتاب', 'آيات'] },
    { id: 'worship', name: 'العبادات والأحكام والأخلاق', color: '#10b981', bg: 'rgba(16, 185, 129, 0.14)', keywords: ['الصلاة', 'الزكاة', 'الصيام', 'الحج', 'نعبد', 'نستعين', 'أنفقوا', 'اتقوا', 'أطيعوا', 'حلال', 'حرام', 'الوالدين', 'العدل'] },
    { id: 'dua', name: 'الدعاء والذكر والتضرع', color: '#38bdf8', bg: 'rgba(56, 189, 248, 0.14)', keywords: ['اهدنا', 'ربنا', 'سبح', 'استغفر', 'ادعوا', 'حمد', 'الحمد لله', 'توكل', 'اغفر', 'ارحم'] },
    { id: 'akhirah', name: 'الآخرة والجنة والنار والحساب', color: '#a855f7', bg: 'rgba(168, 85, 247, 0.14)', keywords: ['يوم الدين', 'الآخرة', 'الجنة', 'النار', 'جهنم', 'عذاب', 'الحساب', 'القيامة', 'المفلحون', 'خالدون'] },
    { id: 'stories', name: 'القصص والأمم السابقة والسنن', color: '#f97316', bg: 'rgba(249, 115, 22, 0.14)', keywords: ['موسى', 'إبراهيم', 'نوح', 'عيسى', 'فرعون', 'بني إسرائيل', 'الأنبياء', 'الرسل', 'المغضوب', 'الضالين', 'قرية'] }
  ],

  // تنبيهات أخطاء التلاوة الشائعة (اللحن الجلي والخفي)
  recitationMistakes: [
    { surah: 'الفاتحة: 2', word: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ', type: 'لحن جلي', mistake: 'ضمُّ باء «رَبِّ» أو فتحُها عند الوصل، أو إسكانُ دال «الْحَمْدُ».', correct: 'كسرُ الباء المشددة في «رَبِّ» وإظهار ضمة الدال في «الْحَمْدُ» بلا اختلاس.' },
    { surah: 'الفاتحة: 4', word: 'مَالِكِ يَوْمِ الدِّينِ', type: 'لحن جلي', mistake: 'نطق كاف «مَالِكِ» ساكنةً عند الوصل أو إبدال الدال تاءً في «الدِّينِ».', correct: 'تحقيق كسرة الكاف في «مَالِكِ» وإدغام اللام الشمسية في الدال المشددة المرققة.' },
    { surah: 'الفاتحة: 5', word: 'إِيَّاكَ نَعْبُدُ', type: 'لحن جلي', mistake: 'تخفيف الياء في «إِيَّاكَ» فتُقرأ «إياكَ»، مما يغير المعنى تغييراً خطيراً.', correct: 'تشديد الياء المفتوحة مع النبرة الواضحة: «إِيَّاكَ»، وتحقيق كسر الهمزة.' },
    { surah: 'الفاتحة: 6', word: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ', type: 'لحن جلي', mistake: 'إبدال الصاد سيناً في «الصِّرَاطَ» أو الطاء تاءً، أو تفخيم السين والتاء في «الْمُسْتَقِيمَ».', correct: 'تحقيق الصاد والطاء المفخمتين في «الصِّرَاطَ»، وترقيق السين والتاء في «الْمُسْتَقِيمَ».' },
    { surah: 'الفاتحة: 7', word: 'أَنْعَمْتَ عَلَيْهِمْ', type: 'لحن خفي / جلي', mistake: 'إخفاء النون الساكنة في «أَنْعَمْتَ» أو قلقلتها أو ضمُّ التاء «أَنْعَمْتُ».', correct: 'إظهار النون الساكنة عند العين من غير غنة زائدة ولا قلقلة، وفتح التاء للمخاطَب «أَنْعَمْتَ».' },
    { surah: 'الفاتحة: 7', word: 'وَلَا الضَّالِّينَ', type: 'لحن جلي', mistake: 'إبدال الضاد ظاءً أو دالاً، أو قصر المد اللازم الكلمي المثقل عن 6 حركات.', correct: 'إخراج الضاد من حافة اللسان مع استطالتها، ومدُّ الألف 6 حركات قبل اللام المشددة.' },
    { surah: 'الإخلاص: 1-2', word: 'قُلْ هُوَ اللَّهُ أَحَدٌ * اللَّهُ الصَّمَدُ', type: 'لحن خفي / جلي', mistake: 'قلقلة لام «قُلْ»، أو ترك القلقلة في الدال الموقوف عليها في «أَحَدٌ» و«الصَّمَدُ».', correct: 'إسكان لام «قُلْ» بلا قلقلة، وإظهار القلقلة الكبرى عند الوقف على الدال.' },
    { surah: 'البقرة: 255', word: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ', type: 'لحن جلي', mistake: 'تخفيف ياء «الْقَيُّومُ» أو إشباع الضمة لتصير واواً في غير موضعها، أو تفخيم لام «إِلَّا».', correct: 'تشديد الياء المضمومة في «الْقَيُّومُ» وإتمام الحركات بميزانها دون زيادة أو نقص.' },
    { surah: 'عموم التلاوة', word: 'النون والميم المشددتان (إِنَّ - ثُمَّ)', type: 'لحن خفي', mistake: 'الإسراع في النطق بالنون والميم المشددتين دون إعطائهما غنة أكمل ما تكون.', correct: 'إظهار غنة كاملة بمقدار حركتين عند كل نون أو ميم مشددة في القرآن الكريم.' },
    { surah: 'عموم التلاوة', word: 'حروف القلقلة (ق ط ب ج د) الساكنة', type: 'لحن خفي', mistake: 'كتم الصوت عند السكون في حروف «قطب جد» أو تحريكها بحركة تشبه الفتحة.', correct: 'اضطراب المخرج عند النطق بالحرف الساكن من غير ميل لحركة فتح أو ضم أو كسر.' }
  ]
};