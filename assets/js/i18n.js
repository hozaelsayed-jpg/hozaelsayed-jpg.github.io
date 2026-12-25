/* Anwar Al-Furqan — Multi-Language UI Engine (i18n)
 * Supports: Arabic (ar, RTL), English (en, LTR), French (fr, LTR),
 * Urdu (ur, RTL), Turkish (tr, LTR), Indonesian (id, LTR).
 * Strict Sharia Safeguard: Quran verses, Azkar, Duas & Hadith texts
 * always stay in authentic Arabic with dir="rtl" lang="ar".
 */
(function () {
    const LANGUAGES = [
        { code: 'ar', label: 'العربية', short: 'AR', dir: 'rtl', flag: '🇪🇬', defaultTrans: 'none' },
        { code: 'en', label: 'English', short: 'EN', dir: 'ltr', flag: '🇬🇧', defaultTrans: 'en.sahih' },
        { code: 'fr', label: 'Français', short: 'FR', dir: 'ltr', flag: '🇫🇷', defaultTrans: 'fr.hamidullah' },
        { code: 'ur', label: 'اردو', short: 'UR', dir: 'rtl', flag: '🇵🇰', defaultTrans: 'ur.jalandhry' },
        { code: 'tr', label: 'Türkçe', short: 'TR', dir: 'ltr', flag: '🇹🇷', defaultTrans: 'tr.diyanet' },
        { code: 'id', label: 'Indonesia', short: 'ID', dir: 'ltr', flag: '🇮🇩', defaultTrans: 'id.indonesian' }
    ];

    const DICT = {
        ar: {
            brand: 'أنوار الفرقان',
            nav_home: 'الرئيسية',
            nav_quran: 'القرآن',
            nav_azkar: 'الأذكار',
            nav_habits: 'العادات',
            nav_accountability: 'المحاسبة',
            more_btn: 'المزيد ▾',
            tafsir_btn: '📚 التفاسير ▾',
            hadith_btn: '📜 أحاديث نبوية ▾',
            profile_btn: 'حسابي',
            home_title: 'أهلاً بك في أنوار الفرقان',
            stat_streak: 'أيام متتالية',
            stat_today: 'إنجاز اليوم',
            stat_khatma: 'تقدم الختمة',
            stat_month: 'إنجاز الشهر',
            story_title: '🕌 قصة اليوم',
            social_title: 'قنوات أنوار الفرقان الرسمية',
            social_share: '📤 مشاركة الموقع',
            social_copy: '🔗 نسخ الرابط',
            quran_title: 'المصحف الشريف',
            quran_sub: 'القراءة بالرسم العثماني، التجويد الملون، الأجزاء، الصفحات، والتفاسير',
            khatma_title: '📖 متابعة الختمة',
            khatma_auto: '✅ احتساب تلقائي عند القراءة',
            khatma_add: 'أضف',
            khatma_placeholder: 'أضف صفحات قرأتها يدوياً...',
            sheikh_title: '🎧 اختر الشيخ والرواية للاستماع',
            sheikh_search_label: 'ابحث عن اسم الشيخ:',
            sheikh_select_label: 'الشيخ / القارئ:',
            riwayat_hint: 'الروايات والمصاحف المسجلة للشيخ (اضغط لاختيار الرواية):',
            tab_surahs: '📜 السور (114)',
            tab_juz: '📚 الأجزاء (30)',
            tab_pages: '📄 الصفحات (604)',
            tab_tajweed: '🎨 التجويد الملون',
            tab_mushaf_pdf: '📖 المصحف (السعودي والشمرلي)',
            tab_tafsir_pdf: '📚 التفسير (الجلالين وابن كثير والطبري)',
            surah_filter_ph: 'ابحث عن اسم السورة أو رقمها...',
            filter_all: 'الكل',
            filter_meccan: 'مكية',
            filter_medinan: 'مدنية',
            back_btn: '← عودة',
            play_riwayah: '▶ استماع بالرواية',
            ayah_by_ayah: 'آية بآية',
            view_list: '📜 عرض القائمة',
            view_page: '📄 صفحة واحدة',
            view_spread: '📖 صفحتان متقابلتان',
            thematic_btn: '🎨 التمييز الموضوعي',
            hifz_repeat_btn: '🔁 التحفيظ والتكرار',
            reader_opts_title: '⚙️ إعدادات المصحف والصوت والتفسير والترجمة',
            lbl_reciter: 'القارئ:',
            lbl_tafsir: 'التفسير:',
            lbl_translation: 'ترجمة المعاني (9 لغات):',
            lbl_show_inline_trans: 'إظهار الترجمة أسفل كل آية',
            lbl_edition: 'رسم المصحف:',
            lbl_font_tools: 'حجم الخط والأدوات:',
            lbl_audio_speed: 'سرعة التلاوة:',
            lbl_audio_trans: 'ترجمة صوتية بعد الآية:',
            lbl_offline_pack: '📦 حفظ حزمة السورة أوفلاين',
            hifz_panel_title: '🔁 أداة التحفيظ والتكرار المتقدم (مستلهمة من برنامج آيات)',
            hifz_from: 'من آية:',
            hifz_to: 'إلى آية:',
            hifz_ayah_times: 'تكرار كل آية:',
            hifz_range_times: 'تكرار المقطع:',
            hifz_pause: 'فاصل للترديد:',
            hifz_pause_auto: 'تلقائي (بقدر الآية)',
            hifz_start: '▶ بدء التحفيظ بالتكرار',
            hifz_stop: '⏹ إيقاف التكرار',
            hifz_shortcuts: 'اختصارات الكمبيوتر: Space تشغيل/إيقاف • الأسهم ←/→ للتنقل • R تكرار • B علامة مرجعية',
            tab_d_tafsir: '📖 التفسير',
            tab_d_trans: '🌍 الترجمة',
            tab_d_irab: '⚖️ الإعراب',
            btn_compare: '⚖️ مقارنة التفاسير',
            btn_listen: '🔊 استماع',
            btn_card: '🖼️ بطاقة صورة',
            btn_copy: '📋 نسخ',
            search_title: '🔍 الباحث القرآني',
            search_btn: 'بحث',
            search_ph: 'اكتب كلمة أو آية للبحث في القرآن الكريم...',
            azkar_title: '📿 الأذكار والتسابيح (حصن المسلم)',
            habits_title: 'تتبع العادات',
            habits_add: 'عادة جديدة +',
            acc_title: 'المحاسبة اليومية',
            hifz_page_title: '🧠 حفظ القرآن الكريم',
            quiz_page_title: '📝 اختبار القرآن الكريم',
            lang_title: 'لغة الواجهة',
            lang_toast: 'تم تغيير لغة الواجهة (النص القرآني محفوظ بالعربية)'
        },
        en: {
            brand: 'Anwar Al-Furqan',
            nav_home: 'Home',
            nav_quran: 'Quran',
            nav_azkar: 'Azkar',
            nav_habits: 'Habits',
            nav_accountability: 'Review',
            more_btn: 'More ▾',
            tafsir_btn: '📚 Tafsir ▾',
            hadith_btn: '📜 Hadith ▾',
            profile_btn: 'Account',
            home_title: 'Welcome to Anwar Al-Furqan',
            stat_streak: 'Day Streak',
            stat_today: 'Today',
            stat_khatma: 'Khatma',
            stat_month: 'This Month',
            story_title: '🕌 Story of the Day',
            social_title: 'Official Anwar Al-Furqan Channels',
            social_share: '📤 Share Site',
            social_copy: '🔗 Copy Link',
            quran_title: 'The Noble Quran',
            quran_sub: 'Uthmani script, color Tajweed, Juz, pages, Tafsir and translations',
            khatma_title: '📖 Khatma Tracker',
            khatma_auto: '✅ Auto track while reading',
            khatma_add: 'Add',
            khatma_placeholder: 'Add pages read manually...',
            sheikh_title: '🎧 Pick Reciter and Narration',
            sheikh_search_label: 'Search reciter name:',
            sheikh_select_label: 'Reciter:',
            riwayat_hint: 'Available narrations and editions (tap to select):',
            tab_surahs: '📜 Surahs (114)',
            tab_juz: '📚 Juz (30)',
            tab_pages: '📄 Pages (604)',
            tab_tajweed: '🎨 Color Tajweed',
            tab_mushaf_pdf: '📖 Mushaf PDF (Saudi & Shammarli)',
            tab_tafsir_pdf: '📚 Tafsir PDF (Jalalayn, Ibn Kathir, Tabari)',
            surah_filter_ph: 'Search surah name or number...',
            filter_all: 'All',
            filter_meccan: 'Meccan',
            filter_medinan: 'Medinan',
            back_btn: '← Back',
            play_riwayah: '▶ Play Narration',
            ayah_by_ayah: 'Ayah by Ayah',
            view_list: '📜 List View',
            view_page: '📄 Single Page',
            view_spread: '📖 Facing Pages',
            thematic_btn: '🎨 Themes',
            hifz_repeat_btn: '🔁 Memorize & Repeat',
            reader_opts_title: '⚙️ Reader, Audio, Tafsir & Translation Settings',
            lbl_reciter: 'Reciter:',
            lbl_tafsir: 'Tafsir:',
            lbl_translation: 'Meaning Translation (9 languages):',
            lbl_show_inline_trans: 'Show translation under each ayah',
            lbl_edition: 'Mushaf Script:',
            lbl_font_tools: 'Font Size & Tools:',
            lbl_audio_speed: 'Playback Speed:',
            lbl_audio_trans: 'Audio translation after ayah:',
            lbl_offline_pack: '📦 Save Surah Pack Offline',
            hifz_panel_title: '🔁 Memorization & Range Repeat (inspired by KSU Ayat)',
            hifz_from: 'From Ayah:',
            hifz_to: 'To Ayah:',
            hifz_ayah_times: 'Repeat each ayah:',
            hifz_range_times: 'Repeat range:',
            hifz_pause: 'Recite pause:',
            hifz_pause_auto: 'Auto (ayah length)',
            hifz_start: '▶ Start Repeat',
            hifz_stop: '⏹ Stop Repeat',
            hifz_shortcuts: 'PC shortcuts: Space play/pause • Left/Right arrows move • R repeat • B bookmark',
            tab_d_tafsir: '📖 Tafsir',
            tab_d_trans: '🌍 Translation',
            tab_d_irab: '⚖️ Grammar',
            btn_compare: '⚖️ Compare Tafsirs',
            btn_listen: '🔊 Listen',
            btn_card: '🖼️ Share Card',
            btn_copy: '📋 Copy',
            search_title: '🔍 Quran Search',
            search_btn: 'Search',
            search_ph: 'Type an Arabic word or verse to search...',
            azkar_title: '📿 Azkar & Tasbih (Hisn al-Muslim)',
            habits_title: 'Habit Tracker',
            habits_add: 'New Habit +',
            acc_title: 'Daily Self Review',
            hifz_page_title: '🧠 Quran Memorization',
            quiz_page_title: '📝 Quran Quiz',
            lang_title: 'Interface Language',
            lang_toast: 'Language switched to English (Quran text remains authentic Arabic)'
        },
        fr: {
            brand: 'Anwar Al-Furqan',
            nav_home: 'Accueil',
            nav_quran: 'Coran',
            nav_azkar: 'Adhkar',
            nav_habits: 'Habitudes',
            nav_accountability: 'Bilan',
            more_btn: 'Plus ▾',
            tafsir_btn: '📚 Tafsir ▾',
            hadith_btn: '📜 Hadith ▾',
            profile_btn: 'Compte',
            home_title: 'Bienvenue sur Anwar Al-Furqan',
            stat_streak: 'Jours suivis',
            stat_today: 'Aujourd’hui',
            stat_khatma: 'Khatma',
            stat_month: 'Ce mois',
            story_title: '🕌 Histoire du jour',
            social_title: 'Chaînes officielles Anwar Al-Furqan',
            social_share: '📤 Partager',
            social_copy: '🔗 Copier le lien',
            quran_title: 'Le Noble Coran',
            quran_sub: 'Écriture Uthmani, Tajwid couleur, Juz, pages, Tafsir et traductions',
            khatma_title: '📖 Suivi de la Khatma',
            khatma_auto: '✅ Suivi automatique',
            khatma_add: 'Ajouter',
            khatma_placeholder: 'Ajouter des pages lues...',
            sheikh_title: '🎧 Choisir un récitateur',
            sheikh_search_label: 'Rechercher un récitateur:',
            sheikh_select_label: 'Récitateur:',
            riwayat_hint: 'Lectures disponibles (appuyez pour choisir):',
            tab_surahs: '📜 Sourates (114)',
            tab_juz: '📚 Juz (30)',
            tab_pages: '📄 Pages (604)',
            tab_tajweed: '🎨 Tajwid couleur',
            tab_mushaf_pdf: '📖 Moushaf PDF',
            tab_tafsir_pdf: '📚 Tafsir PDF',
            surah_filter_ph: 'Chercher une sourate ou numéro...',
            filter_all: 'Tout',
            filter_meccan: 'Mecquoise',
            filter_medinan: 'Médinoise',
            back_btn: '← Retour',
            play_riwayah: '▶ Écouter',
            ayah_by_ayah: 'Verset par verset',
            view_list: '📜 Liste',
            view_page: '📄 Une page',
            view_spread: '📖 Double page',
            thematic_btn: '🎨 Thèmes',
            hifz_repeat_btn: '🔁 Mémoriser & Répéter',
            reader_opts_title: '⚙️ Paramètres de lecture, audio et traduction',
            lbl_reciter: 'Récitateur:',
            lbl_tafsir: 'Tafsir:',
            lbl_translation: 'Traduction (9 langues):',
            lbl_show_inline_trans: 'Afficher la traduction sous chaque verset',
            lbl_edition: 'Écriture:',
            lbl_font_tools: 'Taille et outils:',
            lbl_audio_speed: 'Vitesse:',
            lbl_audio_trans: 'Traduction audio après verset:',
            lbl_offline_pack: '📦 Pack hors ligne de la sourate',
            hifz_panel_title: '🔁 Répétition et mémorisation (inspiré d’Ayat)',
            hifz_from: 'Du verset:',
            hifz_to: 'Au verset:',
            hifz_ayah_times: 'Répéter chaque verset:',
            hifz_range_times: 'Répéter le passage:',
            hifz_pause: 'Pause de répétition:',
            hifz_pause_auto: 'Auto (durée du verset)',
            hifz_start: '▶ Démarrer',
            hifz_stop: '⏹ Arrêter',
            hifz_shortcuts: 'Raccourcis PC: Space lecture • Flèches • R répéter • B favori',
            tab_d_tafsir: '📖 Tafsir',
            tab_d_trans: '🌍 Traduction',
            tab_d_irab: '⚖️ Grammaire',
            btn_compare: '⚖️ Comparer',
            btn_listen: '🔊 Écouter',
            btn_card: '🖼️ Carte',
            btn_copy: '📋 Copier',
            search_title: '🔍 Recherche dans le Coran',
            search_btn: 'Chercher',
            search_ph: 'Tapez un mot arabe ou verset...',
            azkar_title: '📿 Adhkar et Tasbih',
            habits_title: 'Suivi des habitudes',
            habits_add: 'Nouvelle habitude +',
            acc_title: 'Bilan quotidien',
            hifz_page_title: '🧠 Mémorisation du Coran',
            quiz_page_title: '📝 Quiz Coran',
            lang_title: 'Langue de l’interface',
            lang_toast: 'Interface en français (le texte coranique reste en arabe)'
        },
        ur: {
            brand: 'انوار الفرقان',
            nav_home: 'ہوم',
            nav_quran: 'قرآن',
            nav_azkar: 'اذکار',
            nav_habits: 'عادات',
            nav_accountability: 'محاسبہ',
            more_btn: 'مزید ▾',
            tafsir_btn: '📚 تفاسیر ▾',
            hadith_btn: '📜 احادیث ▾',
            profile_btn: 'اکاؤنٹ',
            home_title: 'انوار الفرقان میں خوش آمدید',
            stat_streak: 'مسلسل دن',
            stat_today: 'آج کی پیش رفت',
            stat_khatma: 'ختم قرآن',
            stat_month: 'اس ماہ',
            story_title: '🕌 آج کا واقعہ',
            social_title: 'انوار الفرقان کے سرکاری چینلز',
            social_share: '📤 شیئر کریں',
            social_copy: '🔗 لنک کاپی کریں',
            quran_title: 'قرآن مجید',
            quran_sub: 'رسم عثمانی، تجوید، پارے، صفحات، تفسیر اور تراجم',
            khatma_title: '📖 ختم قرآن ٹریکر',
            khatma_auto: '✅ تلاوت کے ساتھ خودکار شمار',
            khatma_add: 'شامل کریں',
            khatma_placeholder: 'پڑھے ہوئے صفحات درج کریں...',
            sheikh_title: '🎧 قاری اور روایت منتخب کریں',
            sheikh_search_label: 'قاری تلاش کریں:',
            sheikh_select_label: 'قاری:',
            riwayat_hint: 'دستیاب روایات (منتخب کرنے کے لیے کلک کریں):',
            tab_surahs: '📜 سورتیں (114)',
            tab_juz: '📚 پارے (30)',
            tab_pages: '📄 صفحات (604)',
            tab_tajweed: '🎨 رنگین تجوید',
            tab_mushaf_pdf: '📖 مصحف PDF',
            tab_tafsir_pdf: '📚 تفاسیر PDF',
            surah_filter_ph: 'سورت کا نام یا نمبر تلاش کریں...',
            filter_all: 'سب',
            filter_meccan: 'مکی',
            filter_medinan: 'مدنی',
            back_btn: '← واپس',
            play_riwayah: '▶ تلاوت سنیں',
            ayah_by_ayah: 'آیت بہ آیت',
            view_list: '📜 فہرست',
            view_page: '📄 ایک صفحہ',
            view_spread: '📖 دو صفحات',
            thematic_btn: '🎨 موضوعاتی رنگ',
            hifz_repeat_btn: '🔁 حفظ اور تکرار',
            reader_opts_title: '⚙️ قاری، تفسیر اور ترجمہ کی ترتیبات',
            lbl_reciter: 'قاری:',
            lbl_tafsir: 'تفسیر:',
            lbl_translation: 'ترجمہ (9 زبانیں):',
            lbl_show_inline_trans: 'ہر آیت کے نیچے ترجمہ دکھائیں',
            lbl_edition: 'مصحف خط:',
            lbl_font_tools: 'فونٹ سائز اور اوزار:',
            lbl_audio_speed: 'رفتار:',
            lbl_audio_trans: 'آیت کے بعد صوتی ترجمہ:',
            lbl_offline_pack: '📦 سورت کو آف لائن محفوظ کریں',
            hifz_panel_title: '🔁 حفظ اور تکرار کا آلہ (آیات سے متاثر)',
            hifz_from: 'آیت سے:',
            hifz_to: 'آیت تک:',
            hifz_ayah_times: 'ہر آیت کی تکرار:',
            hifz_range_times: 'حصے کی تکرار:',
            hifz_pause: 'دہرانے کا وقفہ:',
            hifz_pause_auto: 'خودکار (آیت کے برابر)',
            hifz_start: '▶ تکرار شروع کریں',
            hifz_stop: '⏹ تکرار روکیں',
            hifz_shortcuts: 'کی بورڈ شارٹ کٹ: Space پلے/پاز • تیر • R تکرار • B بک مارک',
            tab_d_tafsir: '📖 تفسیر',
            tab_d_trans: '🌍 ترجمہ',
            tab_d_irab: '⚖️ اعراب',
            btn_compare: '⚖️ موازنہ تفاسیر',
            btn_listen: '🔊 سنیں',
            btn_card: '🖼️ تصویری کارڈ',
            btn_copy: '📋 کاپی',
            search_title: '🔍 قرآنی تلاش',
            search_btn: 'تلاش',
            search_ph: 'کوئی عربی لفظ یا آیت لکھیں...',
            azkar_title: '📿 اذکار اور تسبیح (حصن المسلم)',
            habits_title: 'عادات کا ریکارڈ',
            habits_add: 'نئی عادت +',
            acc_title: 'روزانہ محاسبہ',
            hifz_page_title: '🧠 حفظ قرآن',
            quiz_page_title: '📝 قرآنی کوئز',
            lang_title: 'زبان منتخب کریں',
            lang_toast: 'زبان اردو میں تبدیل ہو گئی (قرآنی متن عربی میں محفوظ ہے)'
        },
        tr: {
            brand: 'Anwar Al-Furqan',
            nav_home: 'Ana Sayfa',
            nav_quran: 'Kuran',
            nav_azkar: 'Zikir',
            nav_habits: 'Alışkanlık',
            nav_accountability: 'Muhasebe',
            more_btn: 'Diğer ▾',
            tafsir_btn: '📚 Tefsir ▾',
            hadith_btn: '📜 Hadis ▾',
            profile_btn: 'Hesap',
            home_title: 'Anwar Al-Furqan’a Hoş Geldiniz',
            stat_streak: 'Gün Serisi',
            stat_today: 'Bugün',
            stat_khatma: 'Hatim',
            stat_month: 'Bu Ay',
            story_title: '🕌 Günün Kıssası',
            social_title: 'Resmi Anwar Al-Furqan Kanalları',
            social_share: '📤 Paylaş',
            social_copy: '🔗 Bağlantıyı Kopyala',
            quran_title: 'Kuran-ı Kerim',
            quran_sub: 'Osmani hattı, renkli tecvid, cüzler, sayfalar, tefsir ve meal',
            khatma_title: '📖 Hatim Takibi',
            khatma_auto: '✅ Okurken otomatik takip',
            khatma_add: 'Ekle',
            khatma_placeholder: 'Okunan sayfa sayısını girin...',
            sheikh_title: '🎧 Hafız ve Rivayet Seç',
            sheikh_search_label: 'Hafız ara:',
            sheikh_select_label: 'Hafız:',
            riwayat_hint: 'Mevcut rivayetler (seçmek için dokunun):',
            tab_surahs: '📜 Sureler (114)',
            tab_juz: '📚 Cüzler (30)',
            tab_pages: '📄 Sayfalar (604)',
            tab_tajweed: '🎨 Renkli Tecvid',
            tab_mushaf_pdf: '📖 Mushaf PDF',
            tab_tafsir_pdf: '📚 Tefsir PDF',
            surah_filter_ph: 'Sure adı veya numarası ara...',
            filter_all: 'Tümü',
            filter_meccan: 'Mekki',
            filter_medinan: 'Medeni',
            back_btn: '← Geri',
            play_riwayah: '▶ Rivayetle Dinle',
            ayah_by_ayah: 'Ayet Ayet',
            view_list: '📜 Liste',
            view_page: '📄 Tek Sayfa',
            view_spread: '📖 Çift Sayfa',
            thematic_btn: '🎨 Konu Renkleri',
            hifz_repeat_btn: '🔁 Ezber & Tekrar',
            reader_opts_title: '⚙️ Okuma, Ses, Tefsir ve Meal Ayarları',
            lbl_reciter: 'Hafız:',
            lbl_tafsir: 'Tefsir:',
            lbl_translation: 'Meal (9 dil):',
            lbl_show_inline_trans: 'Her ayetin altında meali göster',
            lbl_edition: 'Mushaf Hattı:',
            lbl_font_tools: 'Yazı Boyutu ve Araçlar:',
            lbl_audio_speed: 'Okuma Hızı:',
            lbl_audio_trans: 'Ayet sonrası sesli meal:',
            lbl_offline_pack: '📦 Sureyi çevrimdışı kaydet',
            hifz_panel_title: '🔁 Ezber ve Aralık Tekrarı (Ayat esinli)',
            hifz_from: 'Başlangıç Ayet:',
            hifz_to: 'Bitiş Ayet:',
            hifz_ayah_times: 'Ayet tekrarı:',
            hifz_range_times: 'Aralık tekrarı:',
            hifz_pause: 'Tekrar boşluğu:',
            hifz_pause_auto: 'Otomatik (ayet süresi)',
            hifz_start: '▶ Başlat',
            hifz_stop: '⏹ Durdur',
            hifz_shortcuts: 'Klavye: Space oynat/durdur • Oklar • R tekrar • B yer imi',
            tab_d_tafsir: '📖 Tefsir',
            tab_d_trans: '🌍 Meal',
            tab_d_irab: '⚖️ İrab',
            btn_compare: '⚖️ Tefsir Karşılaştır',
            btn_listen: '🔊 Dinle',
            btn_card: '🖼️ Görsel Kart',
            btn_copy: '📋 Kopyala',
            search_title: '🔍 Kuran Arama',
            search_btn: 'Ara',
            search_ph: 'Arapça kelime veya ayet yazın...',
            azkar_title: '📿 Zikirler ve Tesbih',
            habits_title: 'Alışkanlık Takibi',
            habits_add: 'Yeni Alışkanlık +',
            acc_title: 'Günlük Muhasebe',
            hifz_page_title: '🧠 Kuran Ezberi',
            quiz_page_title: '📝 Kuran Testi',
            lang_title: 'Arayüz Dili',
            lang_toast: 'Dil Türkçe olarak değiştirildi (Kuran metni Arapça korunur)'
        },
        id: {
            brand: 'Anwar Al-Furqan',
            nav_home: 'Beranda',
            nav_quran: 'Al-Quran',
            nav_azkar: 'Dzikir',
            nav_habits: 'Kebiasaan',
            nav_accountability: 'Muhasabah',
            more_btn: 'Lainnya ▾',
            tafsir_btn: '📚 Tafsir ▾',
            hadith_btn: '📜 Hadis ▾',
            profile_btn: 'Akun',
            home_title: 'Selamat Datang di Anwar Al-Furqan',
            stat_streak: 'Hari Beruntun',
            stat_today: 'Hari Ini',
            stat_khatma: 'Khatam',
            stat_month: 'Bulan Ini',
            story_title: '🕌 Kisah Hari Ini',
            social_title: 'Kanal Resmi Anwar Al-Furqan',
            social_share: '📤 Bagikan',
            social_copy: '🔗 Salin Tautan',
            quran_title: 'Al-Quran Al-Karim',
            quran_sub: 'Rasm Utsmani, tajwid warna, juz, halaman, tafsir dan terjemahan',
            khatma_title: '📖 Pelacak Khatam',
            khatma_auto: '✅ Lacak otomatis saat membaca',
            khatma_add: 'Tambah',
            khatma_placeholder: 'Tambah halaman yang dibaca...',
            sheikh_title: '🎧 Pilih Qari dan Riwayat',
            sheikh_search_label: 'Cari nama qari:',
            sheikh_select_label: 'Qari:',
            riwayat_hint: 'Riwayat tersedia (ketuk untuk memilih):',
            tab_surahs: '📜 Surah (114)',
            tab_juz: '📚 Juz (30)',
            tab_pages: '📄 Halaman (604)',
            tab_tajweed: '🎨 Tajwid Warna',
            tab_mushaf_pdf: '📖 Mushaf PDF',
            tab_tafsir_pdf: '📚 Tafsir PDF',
            surah_filter_ph: 'Cari nama atau nomor surah...',
            filter_all: 'Semua',
            filter_meccan: 'Makkiyah',
            filter_medinan: 'Madaniyah',
            back_btn: '← Kembali',
            play_riwayah: '▶ Putar Riwayat',
            ayah_by_ayah: 'Ayat per Ayat',
            view_list: '📜 Daftar',
            view_page: '📄 Satu Halaman',
            view_spread: '📖 Dua Halaman',
            thematic_btn: '🎨 Tematik',
            hifz_repeat_btn: '🔁 Hafalan & Ulang',
            reader_opts_title: '⚙️ Pengaturan Bacaan, Audio, Tafsir & Terjemahan',
            lbl_reciter: 'Qari:',
            lbl_tafsir: 'Tafsir:',
            lbl_translation: 'Terjemahan (9 bahasa):',
            lbl_show_inline_trans: 'Tampilkan terjemahan di bawah setiap ayat',
            lbl_edition: 'Rasm Mushaf:',
            lbl_font_tools: 'Ukuran Font & Alat:',
            lbl_audio_speed: 'Kecepatan:',
            lbl_audio_trans: 'Terjemahan audio setelah ayat:',
            lbl_offline_pack: '📦 Simpan paket surah offline',
            hifz_panel_title: '🔁 Alat Hafalan & Pengulangan (terinspirasi Ayat)',
            hifz_from: 'Dari Ayat:',
            hifz_to: 'Sampai Ayat:',
            hifz_ayah_times: 'Ulang per ayat:',
            hifz_range_times: 'Ulang rentang:',
            hifz_pause: 'Jeda meniru:',
            hifz_pause_auto: 'Otomatis (durasi ayat)',
            hifz_start: '▶ Mulai Ulang',
            hifz_stop: '⏹ Hentikan',
            hifz_shortcuts: 'Pintasan PC: Space putar/jeda • Panah • R ulang • B markah',
            tab_d_tafsir: '📖 Tafsir',
            tab_d_trans: '🌍 Terjemahan',
            tab_d_irab: '⚖️ I’rab',
            btn_compare: '⚖️ Bandingkan Tafsir',
            btn_listen: '🔊 Dengar',
            btn_card: '🖼️ Kartu Gambar',
            btn_copy: '📋 Salin',
            search_title: '🔍 Pencarian Al-Quran',
            search_btn: 'Cari',
            search_ph: 'Ketik kata Arab atau ayat...',
            azkar_title: '📿 Dzikir & Tasbih',
            habits_title: 'Pelacak Kebiasaan',
            habits_add: 'Kebiasaan Baru +',
            acc_title: 'Muhasabah Harian',
            hifz_page_title: '🧠 Hafalan Al-Quran',
            quiz_page_title: '📝 Kuis Al-Quran',
            lang_title: 'Bahasa Antarmuka',
            lang_toast: 'Bahasa diubah ke Indonesia (teks Al-Quran tetap Arab asli)'
        }
    };

    const SELECTOR_MAP = [
        ['.logo-wrap .brand-name', 'brand'],
        ['#headerProfileName', 'profile_btn'],
        ['#tafsirTopDropdown > button', 'tafsir_btn'],
        ['#hadithTopDropdown > button', 'hadith_btn'],
        ['#moreDropdown > button', 'more_btn'],
        ['#page-home .hero-section h1', 'home_title'],
        ['#dailyStory .section-head h2', 'story_title'],
        ['#homeSocialPanel h3', 'social_title'],
        ['#page-quran .hero-section h1', 'quran_title'],
        ['#page-quran .hero-section p', 'quran_sub'],
        ['#khatmaAutoBtn', 'khatma_auto'],
        ['#quranSheikhPanel .section-head h3', 'sheikh_title'],
        ['#quranIndexTabs [data-qtab="surahs"]', 'tab_surahs'],
        ['#quranIndexTabs [data-qtab="juz"]', 'tab_juz'],
        ['#quranIndexTabs [data-qtab="pages"]', 'tab_pages'],
        ['#readerAyahModeBtn', 'ayah_by_ayah'],
        ['#readerViewModeBtns [data-vmode="list"]', 'view_list'],
        ['#readerViewModeBtns [data-vmode="page"]', 'view_page'],
        ['#readerViewModeBtns [data-vmode="spread"]', 'view_spread'],
        ['#thematicColorBtn', 'thematic_btn'],
        ['#readerHifzToggleBtn', 'hifz_repeat_btn'],
        ['#readerOptionsPanel h3', 'reader_opts_title'],
        ['#searchModal .modal-header h3', 'search_title'],
        ['#page-azkar .hero-section h1', 'azkar_title'],
        ['#page-habits .hero-section h1', 'habits_title'],
        ['#page-accountability .hero-section h1', 'acc_title'],
        ['#page-hifz .hero-section h1', 'hifz_page_title'],
        ['#page-quiz .hero-section h1', 'quiz_page_title'],
        ['#langDropdown .dropdown-title', 'lang_title']
    ];

    const PLACEHOLDER_MAP = [
        ['#khatmaInput', 'khatma_placeholder'],
        ['#surahFilterInput', 'surah_filter_ph'],
        ['#quranSearchQuery', 'search_ph']
    ];

    function getLangMeta(code) {
        return LANGUAGES.find(l => l.code === code) || LANGUAGES[0];
    }

    function getLang() {
        const stored = localStorage.getItem('anwar_lang') || 'ar';
        return getLangMeta(stored).code;
    }

    function t(key, fallback) {
        const lang = getLang();
        return (DICT[lang] && DICT[lang][key]) || (DICT.ar && DICT.ar[key]) || fallback || key;
    }

    function getTranslationForLang(code) {
        return getLangMeta(code || getLang()).defaultTrans || 'none';
    }

    function applyElementText(el, key, lang) {
        if (!el) return;
        if (!el.dataset.arOrig) el.dataset.arOrig = el.textContent;
        el.textContent = lang === 'ar' ? (DICT.ar[key] || el.dataset.arOrig) : t(key, el.dataset.arOrig);
    }

    function apply(code) {
        const meta = getLangMeta(code || getLang());
        document.documentElement.lang = meta.code;
        document.documentElement.dir = meta.dir;
        document.body.classList.toggle('lang-ltr', meta.dir === 'ltr');
        document.body.dataset.lang = meta.code;

        const badge = document.getElementById('langHeaderLabel');
        if (badge) badge.textContent = meta.short;

        SELECTOR_MAP.forEach(([sel, key]) => {
            document.querySelectorAll(sel).forEach(el => applyElementText(el, key, meta.code));
        });

        PLACEHOLDER_MAP.forEach(([sel, key]) => {
            document.querySelectorAll(sel).forEach(el => {
                if (!el.dataset.arPh) el.dataset.arPh = el.getAttribute('placeholder') || '';
                el.setAttribute('placeholder', meta.code === 'ar' ? el.dataset.arPh : t(key, el.dataset.arPh));
            });
        });

        document.querySelectorAll('[data-i18n]').forEach(el => {
            applyElementText(el, el.getAttribute('data-i18n'), meta.code);
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (!el.dataset.arPh) el.dataset.arPh = el.getAttribute('placeholder') || '';
            el.setAttribute('placeholder', meta.code === 'ar' ? el.dataset.arPh : t(key, el.dataset.arPh));
        });

        // Update primary nav labels while keeping icons & active state
        const navIds = { home: 'nav_home', quran: 'nav_quran', azkar: 'nav_azkar', habits: 'nav_habits', accountability: 'nav_accountability' };
        if (typeof PAGES !== 'undefined' && Array.isArray(PAGES)) {
            PAGES.forEach(p => {
                if (navIds[p.id]) p.label = t(navIds[p.id], p.label);
            });
            document.querySelectorAll('.nav-item[data-page]').forEach(a => {
                const pid = a.getAttribute('data-page');
                const page = PAGES.find(x => x.id === pid);
                if (page) a.innerHTML = `<span>${page.icon}</span> ${page.label}`;
            });
        }

        // Update filter options in #surahTypeFilter
        const stf = document.getElementById('surahTypeFilter');
        if (stf && stf.options.length >= 3) {
            stf.options[0].textContent = t('filter_all');
            stf.options[1].textContent = t('filter_meccan');
            stf.options[2].textContent = t('filter_medinan');
        }

        // Update lang menu active state
        document.querySelectorAll('#langDropdown [data-lang-opt]').forEach(btn => {
            btn.classList.toggle('btn-gold', btn.getAttribute('data-lang-opt') === meta.code);
        });
    }

    function setLang(code) {
        const meta = getLangMeta(code);
        localStorage.setItem('anwar_lang', meta.code);
        if (typeof State !== 'undefined') State.lang = meta.code;
        apply(meta.code);
        if (typeof closeDropdowns === 'function') closeDropdowns();

        // Auto-link Quran meaning translation when switching to a non-Arabic language
        if (typeof State !== 'undefined' && meta.defaultTrans && meta.defaultTrans !== 'none') {
            if (!State.translation || State.translation === 'none') {
                State.translation = meta.defaultTrans;
                localStorage.setItem('anwar_translation', State.translation);
                if (State.activePage === 'quran-reader' && typeof reloadCurrentReader === 'function') {
                    reloadCurrentReader();
                }
            }
        }
        if (typeof showToast === 'function') {
            showToast(t('lang_toast'), 'success');
        }
    }

    function init() {
        const code = getLang();
        if (typeof State !== 'undefined') State.lang = code;
        apply(code);
    }

    window.AnwarI18n = {
        LANGUAGES,
        DICT,
        t,
        getLang,
        getLangMeta,
        getTranslationForLang,
        apply,
        setLang,
        init
    };
})();
