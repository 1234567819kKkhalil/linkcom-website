import type { Locale, Photo, Project, ProjectHighlight, ProjectSection } from '@/core/entities';

/**
 * Linkcom portfolio — real projects only.
 *
 * How to add a project:
 *   1. Put its images in public/projects/<id>/ (cover.jpg + screen-01.jpg, screen-02.jpg, …)
 *   2. Add an entry below with the Arabic and English text.
 * A project with `appStore` / `googlePlay` links shows the store buttons automatically.
 */
type LocalizedText = {
  readonly title: string;
  readonly client: string;
  readonly category: string;
  readonly summary: string;
  readonly description: string;
  readonly coverAlt: string;
  readonly screenAlts: readonly string[];
  readonly features: readonly string[];
  readonly highlights?: readonly ProjectHighlight[];
  readonly sections?: readonly ProjectSection[];
  readonly closing?: string;
};

type ProjectSource = Pick<Project, 'id' | 'type' | 'year' | 'tech' | 'links'> & {
  readonly cover: string;
  readonly screens: readonly string[];
  readonly t: Record<Locale, LocalizedText>;
};

const screens = (id: string, count: number) =>
  Array.from({ length: count }, (_, i) => `/projects/${id}/screen-${String(i + 1).padStart(2, '0')}.jpg`);

const projects: readonly ProjectSource[] = [
  {
    id: 'moneeb',
    type: 'app',
    year: 2026,
    cover: '/projects/moneeb/cover.jpg',
    screens: screens('moneeb', 6),
    tech: ['nodejs', 'reactNative', 'flutter', 'figma'],
    links: {
      appStore: 'https://apps.apple.com/app/moneeb/id6800002514',
      googlePlay: 'https://play.google.com/store/apps/details?id=com.moneeb.sa',
      website: 'https://moneeb.sa/',
    },
    t: {
      ar: {
        title: 'منيب',
        client: 'محمد الغامدي',
        category: 'الحج والعمرة',
        summary: 'تطبيق عمرة البدل من مكة المكرمة: معتمر موثّق، تتبّع مباشر، وتصوير حيّ لكل منسك حتى تصلك شهادة موثّقة.',
        description:
          'منيب.. عمرة البدل، من مكة المكرمة. لوالدٍ كبُر سنّه، أو مريضٍ أقعده المرض، أو عزيزٍ رحل: يؤدّي العمرة عنه معتمر موثّق في مكة المكرمة، وتتابعها أنت لحظة بلحظة، منسكًا منسكًا، حتى تصلك شهادة موثّقة باسمه.',
        coverAlt: 'لقطات من تطبيق منيب لعمرة البدل',
        screenAlts: [
          'الشاشة الرئيسية في تطبيق منيب مع مواقيت الصلاة والقصص',
          'طلب عمرة: اختيار المستفيد وحالته',
          'اختيار موعد العمرة بتوقيت مكة المكرمة',
          'تتبّع المعتمر مباشرة على الخريطة بين المناسك',
          'توثيق المناسك بتصوير فيديو حيّ',
          'شهادة موثّقة لأداء العمرة',
        ],
        features: [],
        highlights: [
          {
            title: 'العمرة بالنيابة',
            description:
              'نؤدّي العمرة بالنيابة عن كبار السن، وذوي الإعاقة، والمرضى، أو المتوفّين، وفق الضوابط الشرعية وبأمانة كاملة.',
          },
          {
            title: 'مُعتمِر موثوق',
            description: 'نربط بين صاحب العمرة ومُعتمِر موثوق تم التحقق منه، مع إمكانية اختيار المُعتمِر المناسب بكل شفافية.',
          },
          {
            title: 'تتبّع مباشر',
            description: 'تتبّع حالة المُعتمِر خطوة بخطوة، لتكون على اطّلاع كامل بمراحل تنفيذ العمرة منذ البداية وحتى الانتهاء.',
          },
          {
            title: 'توثيق كامل',
            description:
              'نوثّق رحلة العمرة بالفيديو والصور، من الإحرام وحتى التحلّل، ليطمئن صاحب العمرة أن النسك قد أُدّي كاملًا.',
          },
          {
            title: 'دفعٌ آمن',
            description: 'وسائل دفع آمنة وسهلة تضمن حقوق جميع الأطراف، مع حماية كاملة للبيانات والمعاملات.',
          },
          {
            title: 'تحديد نوع العمرة',
            description: 'إمكانية تحديد نوع العمرة (عن حيّ، أو متوفّى، أو مريض، أو عاجز، أو شهيد) مع توضيح النيّة بدقّة.',
          },
        ],
        sections: [
          {
            title: 'اطلب في دقائق',
            bullets: [
              'لمن تُؤدّى العمرة؟ اكتب اسم المستفيد وحالته: متوفى، أو مريض، أو عاجز.',
              'اختر اليوم والفترة التي تناسبك بتوقيت مكة المكرمة، ويمكن أن تكون في اليوم نفسه ما دام في الفترة وقت كافٍ.',
              'اختر المعتمر بنفسك.. أو نختاره لك.',
              'ادفع بأمان بمدى أو فيزا أو ماستركارد.',
            ],
          },
          {
            title: 'يصل طلبك إلى معتمر موثّق',
            bullets: [
              'قبل موعد العمرة يصل طلبك إلى المعتمرين المتاحين في مكة المكرمة، ويستلمه أول من يقبله.',
              'إن اخترت معتمرًا بعينه وصله طلبك أولًا.',
              'يصلك إشعار عند قبول الطلب ومع كل منسك.',
            ],
          },
          {
            title: 'تصوير حيّ لكل منسك',
            bullets: [
              'يصوّر المعتمر كل منسك بالفيديو من داخل التطبيق مباشرة، ولا تُقبل الصور أو المقاطع المحفوظة مسبقًا.',
              'يُتحقَّق من موقع المعتمر في الميقات والطواف والسعي، فلا يُعتمد المنسك من خارج مكانه.',
            ],
          },
          {
            title: 'المعتمر على الخريطة',
            bullets: [
              'تابع موقعه لحظة بلحظة أثناء تنقله بين المناسك، من الميقات حتى التحلل.',
              'يتوقف التتبع تلقائيًا بعد إتمام العمرة.',
            ],
          },
          {
            title: 'شهادة موثّقة لأداء العمرة',
            bullets: [
              'تصلك بعد إتمام النسك باسم المستفيد، بالعربية والإنجليزية.',
              'تحمل رمزًا للتحقق من صحتها، ويمكنك حفظها أو مشاركتها ملف PDF.',
            ],
          },
          {
            title: 'معتمرون موثّقون',
            bullets: [
              'يتحقق فريق منيب من بيانات كل معتمر، ويراجع طلبه قبل تفعيل حسابه.',
              'يلتزم المعتمر بميثاق الأمانة وبحفظ بيانات الطلب.',
            ],
          },
          {
            title: 'حالة الحرم',
            bullets: ['الازدحام في المطاف والمسعى لكل دور، مع الوقت التقديري لإتمام النسك، لتختار المكان الأنسب.'],
          },
          {
            title: 'زاد: رفيقك اليومي',
            bullets: [
              'مواقيت الصلاة والقبلة حسب موقعك.',
              'الأذكار، والأدعية من القرآن والسنة.',
              'المسبحة، والمناسبات الإسلامية القادمة.',
            ],
          },
          {
            title: 'على شاشتك الرئيسية',
            bullets: ['ويدجت تعرض مراحل العمرة، وموعد الصلاة القادمة، وأذكارك بلمحة.'],
          },
          {
            title: 'هل تؤدي العمرة عن غيرك؟',
            bullets: ['انضم معتمرًا من داخل التطبيق، ويراجع فريقنا طلبك قبل تفعيل حسابك.'],
          },
        ],
        closing: 'منيب.. من مكة المكرمة',
      },
      en: {
        title: 'Moneeb',
        client: 'Mohammed Al-Ghamdi',
        category: 'Hajj & Umrah',
        summary: 'Umrah-by-proxy from Makkah: a verified performer, live tracking and live video of every rite, ending with a verified certificate.',
        description:
          'Moneeb — Umrah by proxy, from Makkah. For an elderly parent, a loved one kept home by illness, or someone who has passed away: a verified performer in Makkah carries out the Umrah on their behalf while you follow every rite live, until a verified certificate in their name reaches you.',
        coverAlt: 'Screens from the Moneeb Umrah-by-proxy app',
        screenAlts: [
          'Moneeb home screen with prayer times and stories',
          'Umrah request: choosing the beneficiary and their condition',
          'Choosing the Umrah date in Makkah time',
          'Live map tracking of the performer between the rites',
          'Documenting the rites with live video',
          'Verified Umrah performance certificate',
        ],
        features: [],
        highlights: [
          {
            title: 'Umrah on your behalf',
            description:
              'Umrah performed on behalf of the elderly, people with disabilities, the sick or the deceased, according to Islamic guidelines and with full integrity.',
          },
          {
            title: 'Trusted performer',
            description: 'We connect you with a verified, trusted performer — and you can choose the performer yourself, transparently.',
          },
          {
            title: 'Live tracking',
            description: "Follow the performer's progress step by step, from the very start of the Umrah to its completion.",
          },
          {
            title: 'Full documentation',
            description: 'The journey is documented with video and photos, from Ihram to Tahallul, so you know every rite was completed.',
          },
          {
            title: 'Secure payment',
            description: 'Safe, simple payment methods that protect every party, with full protection of data and transactions.',
          },
          {
            title: 'Umrah type',
            description: 'Specify who the Umrah is for — living, deceased, sick, unable, or a martyr — with a clearly stated intention.',
          },
        ],
        sections: [
          {
            title: 'Order in minutes',
            bullets: [
              "Who is the Umrah for? Enter the beneficiary's name and condition: deceased, sick or unable.",
              'Pick the day and time slot that suits you in Makkah time — even the same day, as long as the slot has enough time left.',
              'Choose the performer yourself, or let us choose for you.',
              'Pay securely with mada, Visa or Mastercard.',
            ],
          },
          {
            title: 'Your request reaches a verified performer',
            bullets: [
              'Before the Umrah time, your request goes to available performers in Makkah and the first to accept takes it.',
              'If you chose a specific performer, they receive it first.',
              'You are notified when the request is accepted and with every rite.',
            ],
          },
          {
            title: 'Live video of every rite',
            bullets: [
              'The performer films each rite live from inside the app; pre-recorded photos or clips are not accepted.',
              "The performer's location is verified at the Miqat, Tawaf and Sa'i, so no rite is approved from outside its place.",
            ],
          },
          {
            title: 'The performer on the map',
            bullets: [
              'Follow their location live as they move between the rites, from the Miqat to Tahallul.',
              'Tracking stops automatically once the Umrah is complete.',
            ],
          },
          {
            title: 'A verified Umrah certificate',
            bullets: [
              "Issued after the rites in the beneficiary's name, in Arabic and English.",
              'Carries a verification code; save or share it as a PDF.',
            ],
          },
          {
            title: 'Verified performers',
            bullets: [
              "The Moneeb team verifies every performer's details and reviews their application before activating the account.",
              'Performers commit to a trust charter and to keeping request data private.',
            ],
          },
          {
            title: 'Haram status',
            bullets: ["Crowd levels in the Mataf and Mas'a for each floor, with the estimated time to complete the rite."],
          },
          {
            title: 'Zad: your daily companion',
            bullets: [
              'Prayer times and Qibla for your location.',
              'Adhkar and supplications from the Quran and Sunnah.',
              'Tasbeeh counter and upcoming Islamic occasions.',
            ],
          },
          {
            title: 'On your home screen',
            bullets: ['A widget showing the Umrah stages, the next prayer time and your adhkar at a glance.'],
          },
          {
            title: 'Perform Umrah for others?',
            bullets: ['Join as a performer from inside the app; our team reviews your application before activating your account.'],
          },
        ],
        closing: 'Moneeb — from Makkah',
      },
    },
  },
  {
    id: 'weway',
    type: 'app',
    year: 2026,
    cover: '/projects/weway/cover.jpg',
    screens: screens('weway', 6),
    tech: ['nodejs', 'reactNative', 'flutter', 'figma'],
    links: {
      appStore: 'https://apps.apple.com/us/app/weway/id6758885668',
      googlePlay: 'https://play.google.com/store/apps/details?id=com.linkcom.weway',
      website: 'https://weway.sa/',
    },
    t: {
      ar: {
        title: 'رحلتنا WeWay',
        client: 'خالد العنزي',
        category: 'الرحلات والسياحة',
        summary: 'تطبيق رحلتنا للخدمات السياحية: نظّم رحلاتك الجماعية، تتبّع أصدقاءك على الخريطة، وقسّم المصاريف بشفافية.',
        description:
          'WeWay تطبيق ذكي مصمم لمساعدتك على تنظيم الرحلات الجماعية بسهولة ووضوح، سواء مع الأصدقاء أو العائلة، من بداية التخطيط وحتى نهاية الرحلة. مع WeWay وداعًا لتشتت المجموعات أثناء السفر، وضياع الأصدقاء على الطريق، واختلاف الحسابات في نهاية الرحلة — كل تفاصيل رحلتك في مكان واحد.',
        coverAlt: 'لقطات من تطبيق رحلتنا WeWay',
        screenAlts: [
          'شاشة البداية لتطبيق WeWay رحلتنا',
          'إنشاء رحلة جديدة: الاسم والنوع والموعد ومكان التجمع',
          'تحديد وجهات الرحلة وتواريخها',
          'دعوة الأصدقاء للانضمام إلى الرحلة',
          'ميزانية الرحلة والمصروفات المسجلة',
          'تفاصيل المدينة والأماكن المقترحة للزيارة',
        ],
        features: [],
        highlights: [
          {
            title: 'التتبع المباشر على الخريطة',
            description: 'كن على اتصال دائم مع أصدقائك وتعرّف على مواقعهم لحظة بلحظة، مع رسم مسار مباشر للوصول إليهم بكل سهولة.',
          },
          {
            title: 'خطط الرحلات الذكية والمقترحة',
            description: 'حدد وجهتك ودع التطبيق يقترح عليك جدول زيارات متكامل لأبرز الأماكن، مع عرض مواقعها على الخريطة وتفاصيلها الشاملة.',
          },
          {
            title: 'دردشة جماعية خاصة بالرحلة',
            description: 'مساحة تواصل فورية تجمع أفراد الرحلة لتنسيق الخطوات، وتبادل التحديثات، ومشاركة اللحظات أولًا بأول.',
          },
          {
            title: 'المحفظة الجماعية وإدارة الصلاحيات',
            description: 'نظام مالي منظم يتيح تعيين مسؤول للمحفظة للتحكم بالميزانية ومتابعة الأمور المالية بسلاسة.',
          },
          {
            title: 'إدارة المصاريف وتسوية الحسابات',
            description: 'تسجيل دقيق لجميع المصروفات بعملة الوجهة، مع حساب آلي يوضح حصة كل فرد وما دفعه بدقة تامة.',
          },
          {
            title: 'تقرير شامل للرحلة',
            description: 'توثيق متكامل لكافة تفاصيل المحطة والرحلة في تقرير نهائي يجمع إحصائيات وأحداث مغامرتكم.',
          },
          {
            title: 'سجل الذكريات',
            description: 'مساحة مخصصة لرفع وحفظ صور ومقاطع فيديو الرحلة لتخليد أجمل اللحظات في سجل ذكريات مشترك.',
          },
          {
            title: 'استكشاف الأماكن على طول المسار',
            description: 'اقتراح ذكي لأبرز المعالم الأثرية والسياحية والتعليمية والرياضية القريبة من مسارك على الخريطة، مع توجيه مباشر للوصول إليها.',
          },
        ],
        sections: [
          {
            title: 'تتبع مباشر على الخريطة',
            bullets: ['يمكنك متابعة جميع المشاركين في الرحلة لحظة بلحظة على الخريطة، مما يساعد على بقاء الجميع معًا وتجنب الضياع أثناء التنقل.'],
          },
          {
            title: 'دردشة جماعية خاصة بالرحلة',
            bullets: [
              'يوفر WeWay شات مخصص لكل رحلة، يتيح لك التواصل بسهولة مع جميع الأعضاء، ومشاركة المواقع والصور والمعلومات المهمة دون الحاجة لاستخدام تطبيقات خارجية.',
            ],
          },
          {
            title: 'إدارة المصاريف والإيرادات',
            bullets: [
              'سجّل جميع المصاريف خلال الرحلة ووزّعها تلقائيًا بين المشاركين بكل شفافية، لتعرف في النهاية من دفع وماذا دفع بدون أي تعقيد أو خلافات.',
            ],
          },
          {
            title: 'نظام دعوات بسيط وسريع',
            bullets: [
              'أنشئ رحلتك خلال ثوانٍ وادعُ أصدقاءك بسهولة. بمجرد قبول الدعوة، ينضمون مباشرة إلى الرحلة مع إمكانية التتبع والدردشة.',
            ],
          },
          {
            title: 'لمن يناسب WeWay؟',
            bullets: [
              'مناسب لرحلات السفر، والرحلات البرية، والتخييم، والمشاوير الجماعية.',
              'يهدف WeWay إلى جعل كل رحلة أكثر تنظيمًا ومتعة.',
            ],
          },
        ],
        closing: 'ابدأ رحلتك القادمة بثقة، ودع WeWay يهتم بالتنظيم.',
      },
      en: {
        title: 'WeWay',
        client: 'Khalid Al-Anazi',
        category: 'Travel & Tourism',
        summary: 'A tourism-services app: organise group trips, track your friends on the map and split expenses transparently.',
        description:
          "WeWay is a smart app that helps you organise group trips clearly and easily — with friends or family, from the first plan to the end of the journey. Say goodbye to scattered groups, friends getting lost on the road and messy accounts at the end of the trip: every detail of your trip lives in one place.",
        coverAlt: 'Screens from the WeWay app',
        screenAlts: [
          'WeWay splash screen',
          'Creating a new trip: name, type, date and meeting point',
          'Setting the trip destinations and dates',
          'Inviting friends to join the trip',
          'Trip budget and recorded expenses',
          'City details and suggested places to visit',
        ],
        features: [],
        highlights: [
          {
            title: 'Live map tracking',
            description: "Stay connected with your friends and see where they are in real time, with a direct route to reach them easily.",
          },
          {
            title: 'Smart, suggested itineraries',
            description: 'Set your destination and let the app suggest a full visiting schedule for the top places, with their locations and details on the map.',
          },
          {
            title: 'Private trip chat',
            description: 'An instant space for the trip members to coordinate, share updates and share moments as they happen.',
          },
          {
            title: 'Shared wallet & permissions',
            description: 'An organised money system that lets you assign a wallet manager to control the budget and follow finances smoothly.',
          },
          {
            title: 'Expenses & settlement',
            description: "Record every expense in the destination's currency, with automatic calculation of each person's share and what they paid.",
          },
          {
            title: 'Full trip report',
            description: 'Complete documentation of every stop and the whole trip in a final report with your adventure stats and events.',
          },
          {
            title: 'Memories log',
            description: 'A dedicated space to upload and keep the trip photos and videos in a shared memories log.',
          },
          {
            title: 'Discover places along the route',
            description: 'Smart suggestions of nearby heritage, tourist, educational and sports landmarks along your route, with directions to reach them.',
          },
        ],
        sections: [
          {
            title: 'Live map tracking',
            bullets: ['Follow every trip member in real time on the map, so everyone stays together and nobody gets lost on the way.'],
          },
          {
            title: 'Private trip chat',
            bullets: ['Each trip gets its own chat to talk with all members and share locations, photos and key info — no external apps needed.'],
          },
          {
            title: 'Expenses & income',
            bullets: ['Record all expenses during the trip and split them automatically and transparently, so at the end everyone knows who paid what — no hassle, no disputes.'],
          },
          {
            title: 'Simple, fast invitations',
            bullets: ['Create your trip in seconds and invite friends easily. Once they accept, they join the trip with tracking and chat.'],
          },
          {
            title: 'Who is WeWay for?',
            bullets: ['Travel, road trips, camping and group outings.', 'WeWay aims to make every trip more organised and more fun.'],
          },
        ],
        closing: 'Start your next trip with confidence — let WeWay handle the organising.',
      },
    },
  },
  {
    id: 'pcse',
    type: 'app',
    year: 2026,
    cover: '/projects/pcse/cover.jpg',
    screens: screens('pcse', 3),
    tech: ['nodejs', 'reactNative', 'flutter', 'figma'],
    links: {
      appStore: 'https://apps.apple.com/us/app/%D9%85%D8%B1%D9%83%D8%B2-%D9%81%D9%84%D8%B3%D8%B7%D9%8A%D9%86/id6758886797',
      googlePlay: 'https://play.google.com/store/apps/details?id=com.linkcom.palcenter',
    },
    t: {
      ar: {
        title: 'مركز فلسطين للتربية الخاصة',
        client: 'عبد الرحمن العتيبي',
        category: 'التعليم',
        summary: 'تطبيق مركز فلسطين للتربية الخاصة: متابعة ذكية وآمنة لتطور الأطفال خطوة بخطوة.',
        description:
          'يقدّم تطبيق مركز فلسطين للتربية الخاصة (PCSE) تجربة متكاملة لأولياء الأمور لمتابعة تقدم أطفالهم في برامج التأهيل والتعليم، بطريقة سهلة، آمنة، وإنسانية. من خلال التطبيق، يمكنكم الاطلاع على التقارير الدورية، متابعة أداء الطفل، والتواصل مع فريق المركز بكل شفافية ووضوح.',
        coverAlt: 'لقطات من تطبيق مركز فلسطين للتربية الخاصة',
        screenAlts: [
          'الصفحة الرئيسية: خدمات المركز وأنشطته بالصور والفيديو',
          'تفاصيل نشاط من أنشطة المركز',
          'الخطط الفردية للطفل مع إمكانية تنزيلها وقراءتها',
        ],
        features: [],
        highlights: [
          {
            title: 'متابعة مستمرة لتقدم الطفل',
            description: 'عرض تقارير تفصيلية حول تطور الطفل في الجوانب التعليمية والسلوكية والعلاجية.',
          },
          {
            title: 'تواصل مباشر مع المركز',
            description: 'سهولة التواصل مع الفريق المختص للاستفسارات والمتابعة.',
          },
          {
            title: 'واجهة بسيطة وسهلة الاستخدام',
            description: 'مصمم خصيصاً لراحة أولياء الأمور، بدون تعقيد.',
          },
          {
            title: 'خصوصية وأمان عالي',
            description: 'نلتزم بحماية بيانات الأطفال وفق أعلى معايير الخصوصية.',
          },
        ],
        sections: [
          {
            title: 'متابعة مستمرة لتقدم الطفل',
            bullets: ['عرض تقارير تفصيلية حول تطور الطفل في الجوانب التعليمية والسلوكية والعلاجية.'],
          },
          {
            title: 'تقارير دورية دقيقة',
            bullets: ['إمكانية الوصول إلى تقييمات الأخصائيين بشكل منتظم.'],
          },
          {
            title: 'تواصل مباشر مع المركز',
            bullets: ['سهولة التواصل مع الفريق المختص للاستفسارات والمتابعة.'],
          },
          {
            title: 'واجهة بسيطة وسهلة الاستخدام',
            bullets: ['مصمم خصيصاً لراحة أولياء الأمور، بدون تعقيد.'],
          },
          {
            title: 'خصوصية وأمان عالي',
            bullets: ['نلتزم بحماية بيانات الأطفال وفق أعلى معايير الخصوصية.'],
          },
          {
            title: 'لمن هذا التطبيق؟',
            bullets: [
              'هذا التطبيق مخصص لأولياء أمور الأطفال المسجلين في مركز فلسطين للتربية الخاصة، ولا يُستخدم مباشرة من قبل الأطفال.',
            ],
          },
          {
            title: 'رسالتنا',
            bullets: [
              'نؤمن أن كل طفل لديه قدرة فريدة تستحق الاهتمام والرعاية.',
              'هذا التطبيق هو جسر تواصل بين الأسرة والمركز لدعم رحلة الطفل نحو مستقبل أفضل.',
            ],
          },
        ],
        closing: 'متابعة ذكية وآمنة لتطور أطفالكم… خطوة بخطوة ❤️',
      },
      en: {
        title: 'Palestine Center for Special Education',
        client: 'Abdulrahman Al-Otaibi',
        category: 'Education',
        summary: "The Palestine Center for Special Education app: smart, secure follow-up of every child's progress, step by step.",
        description:
          "The Palestine Center for Special Education (PCSE) app gives parents a complete way to follow their children's progress in rehabilitation and education programmes — easily, securely and with a human touch. Through the app, parents can view periodic reports, follow the child's performance and communicate with the center's team clearly and transparently.",
        coverAlt: 'Screens from the Palestine Center for Special Education app',
        screenAlts: [
          "Home screen: the center's services and photo/video activities",
          'Details of a center activity',
          "The child's individual plans, ready to download and read",
        ],
        features: [],
        highlights: [
          {
            title: "Continuous follow-up of the child's progress",
            description: "Detailed reports on the child's educational, behavioural and therapeutic development.",
          },
          {
            title: 'Direct contact with the center',
            description: 'Reach the specialist team easily for questions and follow-up.',
          },
          {
            title: 'Simple, easy interface',
            description: 'Designed specifically for parents’ comfort, with no complexity.',
          },
          {
            title: 'High privacy & security',
            description: "We protect children's data to the highest privacy standards.",
          },
        ],
        sections: [
          {
            title: "Continuous follow-up of the child's progress",
            bullets: ["Detailed reports on the child's educational, behavioural and therapeutic development."],
          },
          {
            title: 'Accurate periodic reports',
            bullets: ["Regular access to the specialists' assessments."],
          },
          {
            title: 'Direct contact with the center',
            bullets: ['Reach the specialist team easily for questions and follow-up.'],
          },
          {
            title: 'Simple, easy interface',
            bullets: ['Designed specifically for parents’ comfort, with no complexity.'],
          },
          {
            title: 'High privacy & security',
            bullets: ["We protect children's data to the highest privacy standards."],
          },
          {
            title: 'Who is this app for?',
            bullets: [
              'Parents of children enrolled at the Palestine Center for Special Education; it is not used directly by the children.',
            ],
          },
          {
            title: 'Our message',
            bullets: [
              'We believe every child has a unique ability that deserves attention and care.',
              "This app is a bridge between the family and the center, supporting the child's journey toward a better future.",
            ],
          },
        ],
        closing: "Smart, secure follow-up of your children's development… step by step ❤️",
      },
    },
  },
  {
    id: 'safekid',
    type: 'app',
    year: 2026,
    cover: '/projects/safekid/cover.jpg',
    screens: screens('safekid', 4),
    tech: ['nodejs', 'reactNative', 'flutter', 'figma'],
    links: {
      appStore: 'https://apps.apple.com/us/app/safekid/id6823093563',
      googlePlay: 'https://play.google.com/store/apps/details?id=com.safekid.sa',
      website: 'https://safekid-three.vercel.app/',
    },
    t: {
      ar: {
        title: 'سيف كيد SafeKid',
        client: 'أم ياسر',
        category: 'حماية الأطفال',
        summary: 'تطبيق سيف كيد لحماية الأطفال: راقب نشاطهم، وتوقّع المخاطر، واستقبل تنبيهات ذكية فور اكتشاف أي خطر.',
        description:
          'كن أمان طفلك! لأن سلامتهم تبدأ من هنا، SafeKid هو شريكك في حماية أطفالك في العالم الرقمي. راقب نشاطهم، وتوقع المخاطر، وكن خط الدعم الأول لهم في كل لحظة يتواجدون فيها عبر الإنترنت. يسهّل SafeKid عليك متابعة أطفالك وينبّهك فور اكتشاف أي خطر محتمل.',
        coverAlt: 'لقطات من تطبيق سيف كيد SafeKid',
        screenAlts: [
          'الصفحة الرئيسية: فيديوهات توعوية وأنواع التنبيهات وآخرها',
          'تفاصيل تنبيه «إنذار» وكيف تتصرف',
          'تفاصيل تنبيه «تهديد» وكيف تتصرف',
          'إشعار فوري من SafeKid على شاشة القفل',
        ],
        features: [],
        highlights: [
          { title: 'عدة أطفال بملفات مخصصة', description: 'إضافة عدة أطفال وإدارة ملف تعريفي مخصص لكل منهم.' },
          { title: 'سجل تنبيهات مفصل', description: 'سجل لكل طفل يتضمن الوقت والتاريخ ونوع التنبيه.' },
          { title: 'تصفية التنبيهات', description: 'تصفية التنبيهات حسب النوع للتركيز على ما يهم.' },
          { title: 'تجربة للوالدين وأخرى للأطفال', description: 'تجربة منفصلة للوالدين والأطفال.' },
          { title: 'فيديوهات توعوية', description: 'مقاطع فيديو توعوية حول أفضل الطرق لحماية طفلك على الإنترنت.' },
          { title: 'إعدادات مرنة', description: 'إعدادات مرنة للإشعارات والحساب.' },
          { title: 'تصميم نظيف وعربي بالكامل', description: 'تصميم نظيف وسهل الاستخدام مع دعم كامل للغة العربية.' },
        ],
        sections: [
          {
            title: 'تنبيهات ذكية حسب نوع الخطر',
            bullets: [
              'تحذير: إشارة تستدعي انتباهك وفحصاً أدق.',
              'تنمر: محتوى قد يتضمن تنمراً موجهاً ضد طفلك.',
              'تهديد: محتوى قد يحتوي على تهديد تجاه طفلك.',
              'ابتزاز: محاولات للضغط على طفلك لمشاركة أو نشر معلومات خاصة.',
              'استدراج: محاولات تواصل مشبوهة من أشخاص مجهولين.',
            ],
          },
          {
            title: 'طريقة العمل',
            bullets: [
              'أنشئ حساب ولي الأمر.',
              'أضف أطفالك مع بياناتهم الأساسية.',
              'استقبل التنبيهات وتابع التفاصيل لحظة بلحظة.',
            ],
          },
          {
            title: 'خصوصية عائلتك أولويتنا',
            bullets: ['بيانات أطفالك محمية وتُستخدم فقط للحفاظ على سلامتهم.'],
          },
        ],
        closing: 'حمّل SafeKid اليوم، ولنبنِ معاً عالماً رقمياً أكثر أماناً لأطفالنا.',
      },
      en: {
        title: 'SafeKid',
        client: 'Umm Yasser',
        category: 'Child Protection',
        summary: 'A child-protection app: follow their activity, anticipate risks and get smart alerts the moment a danger is detected.',
        description:
          "Be your child's safety! Because their safety starts here, SafeKid is your partner in protecting your children in the digital world. Follow their activity, anticipate risks and be their first line of support every moment they are online. SafeKid makes it easy to follow your children and alerts you as soon as any potential danger is detected.",
        coverAlt: 'Screens from the SafeKid app',
        screenAlts: [
          'Home: awareness videos, alert types and latest alerts',
          'A "Warning" alert and how to respond',
          'A "Threat" alert and how to respond',
          'An instant SafeKid notification on the lock screen',
        ],
        features: [],
        highlights: [
          { title: 'Multiple children, own profiles', description: 'Add several children and manage a dedicated profile for each.' },
          { title: 'Detailed alert log', description: 'A log for each child with the time, date and alert type.' },
          { title: 'Alert filtering', description: 'Filter alerts by type to focus on what matters.' },
          { title: 'Parent & child experiences', description: 'Separate experiences for parents and children.' },
          { title: 'Awareness videos', description: 'Videos on the best ways to protect your child online.' },
          { title: 'Flexible settings', description: 'Flexible notification and account settings.' },
          { title: 'Clean, fully Arabic design', description: 'A clean, easy design with full Arabic support.' },
        ],
        sections: [
          {
            title: 'Smart alerts by risk type',
            bullets: [
              'Warning: a signal that calls for your attention and a closer look.',
              'Bullying: content that may include bullying aimed at your child.',
              'Threat: content that may contain a threat toward your child.',
              'Blackmail: attempts to pressure your child into sharing or publishing private information.',
              'Grooming: suspicious contact attempts from unknown people.',
            ],
          },
          {
            title: 'How it works',
            bullets: ['Create a parent account.', 'Add your children with their basic details.', 'Receive alerts and follow the details in real time.'],
          },
          {
            title: "Your family's privacy comes first",
            bullets: ["Your children's data is protected and used only to keep them safe."],
          },
        ],
        closing: "Download SafeKid today, and let's build a safer digital world for our children together.",
      },
    },
  },
  {
    id: 'tamam',
    type: 'app',
    year: 2025,
    cover: '/projects/tamam/cover.jpg',
    screens: screens('tamam', 4),
    tech: ['nodejs', 'reactNative', 'flutter', 'figma'],
    links: {
      appStore: 'https://apps.apple.com/sa/app/%D8%AA%D9%85%D8%A7%D9%85-%D9%84%D9%84%D8%AE%D8%AF%D9%85%D8%A7%D8%AA/id6757296131',
      googlePlay: 'https://play.google.com/store/apps/details?id=com.tamam.app',
    },
    t: {
      ar: {
        title: 'تمام للخدمات',
        client: 'محمد الحبسي',
        category: 'الخدمات اللوجستية',
        summary: 'تطبيق تمام للخدمات: اطلب أقرب فني أو معدة، حدّد موعدك، وتابع طلبك لحظة بلحظة.',
        description:
          'سواء كنت تحتاج إلى نجار أو سباك أو كهربائي، أو معدات مثل حفار أو لودر أو ونش أو سطحة، يمكنك من خلال تطبيق تمام اختيار المهنة أو المعدة المناسبة، وتحديد الوقت الذي يناسبك، مع التأكد من توفر مقدم الخدمة في هذا الوقت.',
        coverAlt: 'لقطات من تطبيق تمام للخدمات',
        screenAlts: [
          'الرئيسية: أقسام الصيانة والآلات وخريطة بأقرب الفنيين',
          'ملف الفني وخدماته وحجز موعد',
          'متابعة الطلبات الحالية والمكتملة والملغية',
          'التقديم كمقدم خدمة وإضافة الخدمات وأسعارها',
        ],
        features: [],
        highlights: [
          { title: 'خريطة تفاعلية', description: 'توضح أقرب العمال والمعدات المتاحة حولك.' },
          { title: 'تحديد موعد الخدمة بسهولة', description: 'اختر الوقت المناسب لك مع التأكد من توفر مقدم الخدمة.' },
          { title: 'إنشاء الطلب ومتابعته', description: 'أنشئ طلبك وتابعه لحظة بلحظة.' },
          { title: 'التقديم كمقدم خدمة', description: 'إمكانية التقديم كمقدم خدمة أو صاحب معدة.' },
          { title: 'حالة الطلب والإشعارات', description: 'متابعة حالة الطلب واستقبال الإشعارات أولاً بأول.' },
          { title: 'واجهة سهلة وسريعة', description: 'واجهة سهلة وسريعة الاستخدام.' },
        ],
        sections: [
          {
            title: 'مهن وخدمات',
            bullets: ['نجار', 'سباك', 'كهربائي'],
          },
          {
            title: 'معدات وآلات',
            bullets: ['حفار', 'لودر', 'ونش', 'سطحة'],
          },
          {
            title: 'لمن التطبيق؟',
            bullets: [
              'للأفراد الباحثين عن عمالة أو معدات.',
              'لمقدمي الخدمات وأصحاب المعدات لعرض خدماتهم والوصول لعملاء جدد.',
            ],
          },
          {
            title: 'هدفنا',
            bullets: ['تسهيل عملية الطلب وربط المستخدم بأقرب وأفضل مقدم خدمة بكل شفافية وسرعة.'],
          },
        ],
        closing: 'حمّل التطبيق الآن وابدأ في طلب خدمتك بكل سهولة.',
      },
      en: {
        title: 'Tamam Services',
        client: 'Mohammed Al-Habsi',
        category: 'Logistics Services',
        summary: 'Request the nearest technician or equipment, pick your time and track your order in real time.',
        description:
          'Whether you need a carpenter, plumber or electrician — or equipment such as an excavator, loader, crane or flatbed truck — Tamam lets you choose the right trade or equipment, pick the time that suits you and make sure the provider is available then.',
        coverAlt: 'Screens from the Tamam Services app',
        screenAlts: [
          'Home: maintenance and equipment sections with a map of the nearest technicians',
          "A technician's profile, services and booking",
          'Tracking current, completed and cancelled orders',
          'Applying as a service provider and adding services and prices',
        ],
        features: [],
        highlights: [
          { title: 'Interactive map', description: 'Shows the nearest available workers and equipment around you.' },
          { title: 'Easy scheduling', description: 'Pick the time that suits you, with provider availability confirmed.' },
          { title: 'Create & track orders', description: 'Create your order and follow it in real time.' },
          { title: 'Become a provider', description: 'Apply as a service provider or equipment owner.' },
          { title: 'Order status & notifications', description: 'Follow your order status and get notified as it changes.' },
          { title: 'Fast, easy interface', description: 'A simple and fast interface.' },
        ],
        sections: [
          { title: 'Trades & services', bullets: ['Carpenter', 'Plumber', 'Electrician'] },
          { title: 'Equipment & machinery', bullets: ['Excavator', 'Loader', 'Crane', 'Flatbed truck'] },
          {
            title: 'Who is it for?',
            bullets: [
              'Individuals looking for workers or equipment.',
              'Service providers and equipment owners who want to showcase their services and reach new customers.',
            ],
          },
          {
            title: 'Our goal',
            bullets: ['Make ordering easy and connect users with the nearest, best provider — quickly and transparently.'],
          },
        ],
        closing: 'Download the app now and start requesting your service with ease.',
      },
    },
  },
  {
    id: 'marsaai',
    type: 'app',
    year: 2024,
    cover: '/projects/marsaai/cover.jpg',
    screens: screens('marsaai', 4),
    tech: ['nodejs', 'reactNative', 'flutter', 'figma'],
    links: {
      appStore: 'https://apps.apple.com/us/app/%D9%85%D8%B1%D8%B3%D8%A7%D9%8A-marsaai/id6747322346',
      googlePlay: 'https://play.google.com/store/apps/details?id=com.marsaai.app.ha',
      website: 'https://marsaai.com/',
    },
    t: {
      ar: {
        title: 'مرساي Marsaai',
        client: 'مطعم مرساي',
        category: 'المطاعم',
        summary: 'تطبيق مطعم مرساي للمأكولات البحرية: حجز الطاولات وطلب الوجبات للاستلام أو التوصيل.',
        description:
          'مرساي هو تطبيق متكامل لحجز الطاولات وطلبات المأكولات البحرية من مطعم مرساي. نوفر لك تجربة سلسة وسريعة من خلال تطبيق يركز على راحتك وخدمتك داخل وخارج المطعم.',
        coverAlt: 'لقطات من تطبيق مرساي للمأكولات البحرية',
        screenAlts: [
          'الرئيسية: حجز الطاولة وتوصيل الطعام والفروع والأطباق الأكثر رواجاً',
          'صفحة الفرع وحجز طاولة مع تحديد عدد الأشخاص',
          'اختيار مكان الحجز ومتابعة الدور',
          'قائمة الأطباق البحرية الأكثر رواجاً',
        ],
        features: [],
        highlights: [
          { title: 'طلب وجبات بحرية', description: 'طلب وجبات بحرية جاهزة للاستلام أو التوصيل.' },
          { title: 'حجز طاولة', description: 'حجز طاولة داخل المطعم مع تحديد عدد الأفراد.' },
          { title: 'نداء مقدم الطعام', description: 'نداء مقدم الطعام عند حضورك للمطعم.' },
          { title: 'متابعة الطلبات لحظياً', description: 'متابعة حالة الطلبات في الوقت الحقيقي.' },
          { title: 'الطلبات السابقة', description: 'استعراض الطلبات السابقة بسهولة.' },
        ],
        sections: [
          {
            title: 'داخل المطعم',
            bullets: ['حجز طاولة مع تحديد عدد الأفراد ومكان الجلوس.', 'نداء مقدم الطعام عند حضورك للمطعم.'],
          },
          {
            title: 'خارج المطعم',
            bullets: ['طلب وجبات بحرية جاهزة للاستلام أو التوصيل.'],
          },
          {
            title: 'متابعة طلباتك',
            bullets: ['متابعة حالة الطلبات في الوقت الحقيقي.', 'استعراض الطلبات السابقة بسهولة.'],
          },
        ],
        closing: 'مع تطبيق مرساي، راحتك هي أولويتنا.',
      },
      en: {
        title: 'Marsaai',
        client: 'Marsaai Restaurant',
        category: 'Restaurants',
        summary: "Marsaai seafood restaurant's app: book a table and order meals for pickup or delivery.",
        description:
          'Marsaai is a complete app for booking tables and ordering seafood from Marsaai Restaurant. It offers a smooth, fast experience focused on your comfort and service — inside and outside the restaurant.',
        coverAlt: 'Screens from the Marsaai seafood app',
        screenAlts: [
          'Home: table booking, food delivery, branches and trending dishes',
          'Branch page and table booking with party size',
          'Choosing a seating area and following the queue',
          'Trending seafood dishes',
        ],
        features: [],
        highlights: [
          { title: 'Order seafood meals', description: 'Order ready seafood meals for pickup or delivery.' },
          { title: 'Book a table', description: 'Reserve a table inside the restaurant and set the party size.' },
          { title: 'Call your server', description: 'Call your server when you arrive at the restaurant.' },
          { title: 'Real-time order tracking', description: 'Follow your order status in real time.' },
          { title: 'Past orders', description: 'Browse your previous orders easily.' },
        ],
        sections: [
          {
            title: 'Inside the restaurant',
            bullets: ['Book a table with party size and seating area.', 'Call your server when you arrive.'],
          },
          {
            title: 'Outside the restaurant',
            bullets: ['Order ready seafood meals for pickup or delivery.'],
          },
          {
            title: 'Your orders',
            bullets: ['Follow order status in real time.', 'Browse previous orders easily.'],
          },
        ],
        closing: 'With the Marsaai app, your comfort is our priority.',
      },
    },
  },
  {
    id: 'marsaai-web',
    type: 'web',
    year: 2025,
    cover: '/projects/marsaai-web/cover.jpg',
    screens: screens('marsaai-web', 3),
    tech: ['nextjs', 'react', 'laravel'],
    links: {
      website: 'https://marsaai.com/',
    },
    t: {
      ar: {
        title: 'موقع مرساي للمأكولات',
        client: 'مطعم مرساي',
        category: 'المطاعم',
        summary: 'موقع مطعم مرساي للمأكولات البحرية: احجز طاولتك، تصفّح القائمة، وأكّد حجزك عبر الواتساب.',
        description:
          'الموقع الرسمي لمطعم مرساي للمأكولات البحرية، ويكمّل تطبيق مرساي بتجربة سلسة وسريعة تركز على راحة العميل داخل المطعم وخارجه. من خلال الموقع يختار العميل طاولته بسهولة ويؤكد الحجز عبر الواتساب، ويتصفح قائمة الطعام الكاملة بأقسامها، ويطّلع على مزايا التطبيق ويحمّله مباشرة من App Store وGoogle Play.',
        coverAlt: 'لقطات من موقع مرساي للمأكولات البحرية',
        screenAlts: [
          'الصفحة الرئيسية: احجز طاولتك الآن مع أزرار تحميل التطبيق',
          'المأكولات البحرية الأكثر رواجاً مع أقسام القائمة',
          'قسم مزايا التطبيق: الحجز المرن ونظام الولاء والفواتير',
        ],
        features: [],
        highlights: [
          { title: 'طلب وجبات بحرية', description: 'طلب وجبات بحرية جاهزة للاستلام أو التوصيل.' },
          { title: 'حجز طاولة', description: 'حجز طاولة داخل المطعم مع تحديد عدد الأفراد.' },
          { title: 'نداء مقدم الطعام', description: 'نداء مقدم الطعام عند حضورك للمطعم.' },
          { title: 'متابعة الطلبات لحظياً', description: 'متابعة حالة الطلبات في الوقت الحقيقي.' },
          { title: 'الطلبات السابقة', description: 'استعراض الطلبات السابقة بسهولة.' },
        ],
        sections: [
          {
            title: 'الحجز',
            bullets: ['اختيار الطاولة بسهولة من الموقع.', 'تأكيد الحجز مباشرة عبر الواتساب.'],
          },
          {
            title: 'قائمة الطعام',
            bullets: [
              'أقسام متكاملة: الشوربات، المقبلات الباردة والساخنة، الأطباق الرئيسية، الأطباق الإيطالية، السوشي، المشويات، الأسماك، الحلويات والعروض.',
              'عرض الأطباق الأكثر رواجاً مع السعر والسعرات والتقييم.',
            ],
          },
          {
            title: 'مزايا التطبيق',
            bullets: [
              'تجربة حجز مرنة عبر الموقع أو التطبيق مع متابعة حالة الحجز.',
              'نظام ولاء: كل 100 ريال تمنحك 10 ريالات رصيداً.',
              'تتبّع فواتير الطلبات في الوقت الفعلي.',
            ],
          },
          {
            title: 'صفحات وخدمات إضافية',
            bullets: [
              'الأسئلة الشائعة، والوظائف المتاحة، وسياسة الخصوصية، والشروط والأحكام.',
              'روابط التواصل والسوشال ميديا وموقع المطعم على الخريطة.',
            ],
          },
        ],
        closing: 'مع مرساي، راحتك هي أولويتنا.',
      },
      en: {
        title: 'Marsaai Website',
        client: 'Marsaai Restaurant',
        category: 'Restaurants',
        summary: "Marsaai seafood restaurant's website: book your table, browse the menu and confirm via WhatsApp.",
        description:
          'The official website of Marsaai seafood restaurant, complementing the Marsaai app with a smooth, fast experience focused on guests’ comfort inside and outside the restaurant. Visitors can pick a table and confirm the booking via WhatsApp, browse the full menu by category, explore the app’s features and download it directly from the App Store and Google Play.',
        coverAlt: 'Screens from the Marsaai seafood website',
        screenAlts: [
          'Home: book your table now, with app download buttons',
          'Trending seafood dishes with menu categories',
          'App features: flexible booking, loyalty programme and bills',
        ],
        features: [],
        highlights: [
          { title: 'Order seafood meals', description: 'Order ready seafood meals for pickup or delivery.' },
          { title: 'Book a table', description: 'Reserve a table inside the restaurant and set the party size.' },
          { title: 'Call your server', description: 'Call your server when you arrive at the restaurant.' },
          { title: 'Real-time order tracking', description: 'Follow your order status in real time.' },
          { title: 'Past orders', description: 'Browse your previous orders easily.' },
        ],
        sections: [
          {
            title: 'Booking',
            bullets: ['Pick a table easily on the website.', 'Confirm the booking directly via WhatsApp.'],
          },
          {
            title: 'Menu',
            bullets: [
              'Full categories: soups, cold and hot appetisers, mains, Italian, sushi, grills, fish, desserts and offers.',
              'Trending dishes with price, calories and rating.',
            ],
          },
          {
            title: 'App features',
            bullets: [
              'Flexible booking via website or app, with booking status tracking.',
              'Loyalty programme: every SAR 100 earns SAR 10 in credit.',
              'Real-time order bills.',
            ],
          },
          {
            title: 'Extra pages & services',
            bullets: [
              'FAQ, careers, privacy policy, and terms & conditions.',
              'Contact and social media links, plus the restaurant on the map.',
            ],
          },
        ],
        closing: 'With Marsaai, your comfort is our priority.',
      },
    },
  },
  {
    id: 'almasa',
    type: 'web',
    year: 2025,
    cover: '/projects/almasa/cover.jpg',
    screens: screens('almasa', 3),
    tech: ['nodejs', 'react'],
    links: {
      website: 'https://almasaalswda.com/',
    },
    t: {
      ar: {
        title: 'الماسة السوداء',
        client: 'شركة الماسة السوداء',
        category: 'بيع الملابس',
        summary: 'متجر الماسة السوداء للعبايات: أحدث صيحات العبايات النسائية بتجربة تسوق أنيقة وسهلة.',
        description:
          'رحبي بالعالم الساحر للأناقة الشرقية في متجر الماسة السوداء. نحن وجهتك الأولى للحصول على أحدث صيحات الموضة في عالم العبايات النسائية. نقدم لك تشكيلة متنوعة من العبايات المصممة بعناية لتناسب جميع الأذواق والمناسبات، ابتداءً من العبايات الكلاسيكية ذات التصاميم الأنيقة ووصولاً إلى العبايات العصرية المزينة بالتطريزات الفاخرة والألوان الجذابة. نحرص على استخدام أجود أنواع الأقمشة لضمان راحة وجمال العباية، ونقدم مجموعة واسعة من المقاسات والألوان لتختاري منها ما يناسبك.',
        coverAlt: 'لقطات من متجر الماسة السوداء للعبايات',
        screenAlts: [
          'صفحة تصنيف عبايات الماسة السوداء مع فلاتر الفئات',
          'عرض المنتجات مع الأسعار وزر الإضافة إلى السلة وفلاتر المقاس والقماش',
          'تشكيلة العبايات الملونة مع فلاتر الفئات والعلامات التجارية',
        ],
        features: [],
        highlights: [
          { title: 'متجر إلكتروني متكامل', description: 'تسوّق كامل من تصفح المنتجات حتى إتمام الطلب، بتصميم أنيق يعكس هوية العلامة.' },
          { title: 'تصنيفات واضحة', description: 'أقسام مرتبة: عبايات كلوش، مشلح، بليزر، شتوية، عبايات رأس، نقابات وطرح، والكولكشن الجديد.' },
          { title: 'فلاتر بحث ذكية', description: 'تصفية المنتجات حسب الفئة والمقاس ونوع القماش والعلامة التجارية، مع البحث والترتيب.' },
          { title: 'سلة ومفضلة وعرض سريع', description: 'إضافة المنتجات للسلة أو المفضلة، ومعاينة سريعة لأي منتج دون مغادرة الصفحة.' },
          { title: 'عروض وخصومات', description: 'عرض السعر قبل الخصم وبعده، وشريط إعلاني متحرك لأحدث العروض والمواسم.' },
          { title: 'تواصل عبر واتساب', description: 'زر واتساب ثابت للتواصل المباشر مع خدمة العملاء في أي وقت.' },
        ],
        sections: [
          {
            title: 'تجربة التسوق',
            bullets: [
              'واجهة عربية بالكامل بتصميم هادئ وفاخر يناسب عالم العبايات.',
              'صور منتجات كبيرة وواضحة مع الاسم والسعر وزر الإضافة إلى السلة.',
              'متجاوب مع جميع الشاشات: الجوال والتابلت والكمبيوتر.',
            ],
          },
          {
            title: 'إدارة المنتجات',
            bullets: [
              'منتجات بمقاسات متعددة (52 – 60) وأنواع أقمشة مختلفة مثل السراميك والكريب الملكي والنواعم.',
              'تصنيفات وعلامات تجارية قابلة للإدارة والتحديث بسهولة.',
            ],
          },
        ],
        closing: 'زورينا اليوم واستمتعي بتجربة تسوق لا تُنسى.',
      },
      en: {
        title: 'Almasa Alswda',
        client: 'Almasa Alswda Company',
        category: 'Clothing Retail',
        summary: 'Almasa Alswda abaya store: the latest abaya trends with an elegant, easy shopping experience.',
        description:
          'Welcome to the enchanting world of Eastern elegance at Almasa Alswda (The Black Diamond). We are your first destination for the latest trends in women’s abayas, offering a varied collection carefully designed for every taste and occasion — from classic, elegant abayas to modern pieces adorned with luxurious embroidery and attractive colours. We use the finest fabrics for comfort and beauty, with a wide range of sizes and colours to choose from.',
        coverAlt: 'Screens from the Almasa Alswda abaya store',
        screenAlts: [
          'The Almasa Alswda abayas category page with category filters',
          'Product listing with prices, add-to-cart and size/fabric filters',
          'Coloured abaya collection with category and brand filters',
        ],
        features: [],
        highlights: [
          { title: 'Complete online store', description: 'Full shopping from browsing to checkout, with an elegant design that reflects the brand.' },
          { title: 'Clear categories', description: 'Cloche, mishlah, blazer, winter and head abayas, niqabs, scarves and the new collection.' },
          { title: 'Smart filters', description: 'Filter by category, size, fabric and brand, with search and sorting.' },
          { title: 'Cart, wishlist & quick view', description: 'Add to cart or wishlist and preview any product without leaving the page.' },
          { title: 'Offers & discounts', description: 'Before/after prices and an animated banner for the latest offers and seasons.' },
          { title: 'WhatsApp support', description: 'A fixed WhatsApp button for direct contact with customer service.' },
        ],
        sections: [
          {
            title: 'Shopping experience',
            bullets: [
              'A fully Arabic interface with a calm, luxurious design suited to abayas.',
              'Large, clear product photos with name, price and add-to-cart.',
              'Responsive on every screen: mobile, tablet and desktop.',
            ],
          },
          {
            title: 'Product management',
            bullets: [
              'Multiple sizes (52–60) and fabrics such as ceramic, royal crepe and nawa’em.',
              'Categories and brands that are easy to manage and update.',
            ],
          },
        ],
        closing: 'Visit us today and enjoy an unforgettable shopping experience.',
      },
    },
  },
  {
    id: 'murood',
    type: 'web',
    year: 2026,
    cover: '/projects/murood/cover.jpg',
    screens: screens('murood', 4),
    tech: ['nextjs', 'react', 'nodejs'],
    links: {
      website: 'https://murood.com/',
    },
    t: {
      ar: {
        title: 'منصة معروض',
        client: 'بو عليان القحطاني',
        category: 'الخدمات القانونية',
        summary: 'منصة معروض للخطابات: صياغة خطاباتك ومذكراتك القانونية بلغة سعودية رسمية ومنظّمة.',
        description:
          'معروض منصة لصياغة الخطابات والمذكرات القانونية بلغة سعودية رسمية ومنظّمة. اكتب طلبك أو وقائع قضيتك بلغتك، وتساعدك المنصة في تنظيمها في معروض أو خطاب أو مذكرة جوابية أو صحيفة دعوى أو مسودة عقد، ثم تحمّلها جاهزة بصيغة PDF أو Word. المستندات القانونية تتطلب مراجعة المحامي والتحقق من النظام الساري قبل التقديم.',
        coverAlt: 'لقطات من منصة معروض لصياغة الخطابات',
        screenAlts: [
          'الصفحة الرئيسية مع مساعد معروض الذكي للمحادثة',
          'كل ما تحتاجه في منصة واحدة: المعاريض والخطابات والبرقيات والشكاوى والمذكرات القضائية',
          'للمحامين والمكاتب القانونية: المذكرات واللوائح الاعتراضية وصحف الدعاوى والعقود',
          'كيف تعمل المنصة في أربع خطوات، والأسعار الشفافة',
        ],
        features: [],
        highlights: [
          { title: 'المعاريض', description: 'معاريض للديوان الملكي والإمارات والجمعيات والجهات الحكومية بصياغة احترافية.' },
          { title: 'الخطابات الرسمية', description: 'خطابات شكاوى وتظلمات ومطالبات وتجارية بلغة رسمية احترافية.' },
          { title: 'البرقيات', description: 'برقيات رسمية مختصرة ومؤثرة للجهات العليا والرسمية في المملكة.' },
          { title: 'الشكاوى', description: 'شكاوى احترافية ضد الجهات الحكومية والخاصة بصياغة سليمة.' },
          { title: 'الأعمال والتجارة', description: 'خطابات تجارية ومالية ومطالبات للتجار ورجال الأعمال.' },
          { title: 'المذكرات القضائية', description: 'إعداد مسودات مذكرات جوابية ودفاع وتعقيب على القضايا، بتنظيم الوقائع والدفوع والأدلة والطلبات للمراجعة القانونية.' },
        ],
        sections: [
          {
            title: 'كيف تعمل المنصة',
            bullets: [
              'اكتب طلبك بلغتك العادية في المحادثة.',
              'تفهم المنصة الطلب وتسأل عن التفاصيل الناقصة.',
              'راجع الملخص النهائي ووافق عليه قبل التوليد.',
              'حمّل الخطاب بصيغة PDF أو Word جاهزاً للإرسال أو الطباعة.',
            ],
          },
          {
            title: 'للمحامين والمكاتب القانونية',
            bullets: [
              'مسودات مذكرات جوابية ولوائح اعتراض وصحف دعوى وعقود.',
              'طلبات التنفيذ مثل الإمهال وتسوية المديونيات.',
            ],
          },
          {
            title: 'الدفع والاشتراكات',
            bullets: [
              'الدفع لكل خطاب أو باشتراك شهري، وباقات للمكاتب، والخطاب الأول مجاني عند التسجيل.',
              'دفع آمن ومشفّر عبر مدى وفيزا وماستركارد وApple Pay وSTC Pay.',
            ],
          },
          {
            title: 'الخصوصية والحساب',
            bullets: [
              'حفظ الخطابات في حساب المستخدم مع إمكانية التعديل قبل التصدير.',
              'البيانات لا تُشارك مع أي طرف ثالث.',
            ],
          },
        ],
        closing: 'كل ما تحتاجه في منصة واحدة: صياغة احترافية لكل مستنداتك الرسمية.',
      },
      en: {
        title: 'Murood Platform',
        client: 'Bu Elyan Al-Qahtani',
        category: 'Legal Services',
        summary: 'A platform for drafting formal letters and legal memoranda in clear, official Saudi Arabic.',
        description:
          'Murood is a platform for drafting formal letters and legal memoranda in official, well-organised Saudi Arabic. Users describe their request or the facts of their case in their own words, and the platform organises it into a petition, letter, response memorandum, statement of claim or draft contract — downloadable as PDF or Word. Legal documents should be reviewed by a lawyer and checked against current regulations before submission.',
        coverAlt: 'Screens from the Murood letter-drafting platform',
        screenAlts: [
          'Home page with the Murood AI chat assistant',
          'Everything in one platform: petitions, letters, telegrams, complaints and legal memoranda',
          'For lawyers and law firms: memoranda, appeals, statements of claim and contracts',
          'How the platform works in four steps, plus transparent pricing',
        ],
        features: [],
        highlights: [
          { title: 'Petitions', description: 'Professionally drafted petitions to the Royal Court, emirates, associations and government bodies.' },
          { title: 'Formal letters', description: 'Complaint, grievance, claim and business letters in professional formal language.' },
          { title: 'Telegrams', description: 'Short, effective official telegrams to senior authorities in the Kingdom.' },
          { title: 'Complaints', description: 'Professional complaints against government and private bodies, soundly worded.' },
          { title: 'Business & trade', description: 'Commercial and financial letters and claims for merchants and businesspeople.' },
          { title: 'Legal memoranda', description: 'Draft response, defence and rebuttal memoranda, organising facts, pleas, evidence and requests for legal review.' },
        ],
        sections: [
          {
            title: 'How it works',
            bullets: [
              'Write your request in plain language in the chat.',
              'The platform understands it and asks for any missing details.',
              'Review and approve the final summary before generation.',
              'Download the letter as PDF or Word, ready to send or print.',
            ],
          },
          {
            title: 'For lawyers & law firms',
            bullets: [
              'Drafts of response memoranda, appeals, statements of claim and contracts.',
              'Enforcement requests such as payment extensions and debt settlement.',
            ],
          },
          {
            title: 'Payment & plans',
            bullets: [
              'Pay per letter or subscribe monthly, with office plans — the first letter is free on sign-up.',
              'Secure, encrypted payment via mada, Visa, Mastercard, Apple Pay and STC Pay.',
            ],
          },
          {
            title: 'Privacy & account',
            bullets: [
              'Letters are saved to the user’s account and can be edited before export.',
              'Data is never shared with third parties.',
            ],
          },
        ],
        closing: 'Everything you need in one platform: professional drafting for all your official documents.',
      },
    },
  },
  {
    id: 'dlilstation',
    type: 'web',
    year: 2023,
    cover: '/projects/dlilstation/cover.jpg',
    screens: screens('dlilstation', 4),
    tech: ['nextjs', 'react', 'laravel'],
    links: {
      website: 'https://dlilstation.com/',
    },
    t: {
      ar: {
        title: 'دليل ستيشن',
        client: 'أبو عهد',
        category: 'تجاري',
        summary: 'دليل ستيشن للمنشآت التجارية: منصة تجمع مقدمي الخدمات والعملاء في مختلف المجالات.',
        description:
          '«دليل ستيشن» تطبيق ومنصة إلكترونية تجمع بين مقدمي الخدمات والعملاء في مختلف المجالات، وتهدف إلى تسهيل عملية البحث عن الخدمات وتقديمها وتوفير تجربة مستخدم مريحة وفعالة. تغطي المنصة مجموعة واسعة من الخدمات، بما في ذلك الصيانة، والتنظيف، والتعليم، والرعاية الصحية، والتصميم، والتسويق، وغيرها. ويمكن لمقدم الخدمة الانضمام بإنشاء حساب وتعبئة ملف تعريفي يتضمن معلومات عن خدماته وخبراته وأسعاره.',
        coverAlt: 'لقطات من موقع دليل ستيشن',
        screenAlts: [
          'الصفحة الرئيسية: دليل الشركات والمؤسسات',
          'ميزة التواصل المباشر مع مقدمي الخدمات',
          'مميزات التطبيق لطالب الخدمة: تحليل الأداء',
          'تذييل الموقع مع روابط تحميل التطبيق وبيانات التواصل',
        ],
        features: [],
        highlights: [
          { title: 'بحث سهل', description: 'الوصول لمقدم الخدمة المناسب بالبحث بالكلمة أو التصنيف.' },
          { title: 'ملفات تعريفية مفصلة', description: 'صفحة لكل منشأة تعرض خدماتها وخبراتها وأسعارها وصورها وموقعها.' },
          { title: 'التواصل المباشر', description: 'التواصل مع مقدمي الخدمات وطرح الأسئلة والاتفاق على التفاصيل قبل طلب الخدمة.' },
          { title: 'تقييمات العملاء', description: 'مقارنة مقدمي الخدمات بناءً على آراء وتقييمات العملاء.' },
          { title: 'عروض وتخفيضات', description: 'عرض أحدث العروض والتخفيضات من المنشآت المشاركة.' },
          { title: 'تحليل الأداء', description: 'أدوات تحليلية لتتبع أداء الخدمات ومعرفة نقاط القوة والضعف واتخاذ قرارات مبنية على البيانات.' },
        ],
        sections: [
          {
            title: 'لأصحاب المنشآت ومقدمي الخدمات',
            bullets: [
              'الوصول إلى عملاء جدد وقاعدة واسعة من المهتمين.',
              'أدوات تسويق وإدارة للطلبات، واستقبال طلبات الخدمة مباشرة.',
              'بناء الثقة عبر الملف التعريفي والتقييمات.',
            ],
          },
          {
            title: 'لطالب الخدمة',
            bullets: [
              'بحث سهل وخيارات متنوعة في مختلف المجالات.',
              'مقارنة مقدمي الخدمات والتواصل معهم وتقييمهم.',
            ],
          },
          {
            title: 'باقات الاشتراك',
            bullets: [
              'باقة مجانية، وباقة سنوية مدفوعة تشمل تفاصيل المنشأة والصور والفيديوهات والموقع وروابط التواصل.',
              'المشتركون يحصلون على ظهور أعلى في الدليل.',
            ],
          },
          {
            title: 'المنصة والتطبيق',
            bullets: [
              'موقع إلكتروني وتطبيق على App Store وGoogle Play.',
              'مدونة وأسئلة شائعة وصفحات المساعدة والخصوصية والأحكام.',
            ],
          },
        ],
        closing: 'دليل ستيشن.. كن شريك نجاح مثالي.',
      },
      en: {
        title: 'Dlil Station',
        client: 'Abu Ahd',
        category: 'Commercial',
        summary: 'A business directory that brings service providers and customers together across every field.',
        description:
          'Dlil Station is an app and online platform that brings service providers and customers together across many fields. It makes finding and offering services easy, with a comfortable, effective user experience. The platform covers a wide range of services — maintenance, cleaning, education, healthcare, design, marketing and more. Providers join by creating an account and filling in a profile with their services, experience and prices.',
        coverAlt: 'Screens from the Dlil Station website',
        screenAlts: [
          'Home page: the companies and establishments directory',
          'Direct contact with service providers',
          'App features for service seekers: performance analytics',
          'Footer with app download links and contact details',
        ],
        features: [],
        highlights: [
          { title: 'Easy search', description: 'Find the right provider by keyword or category.' },
          { title: 'Detailed profiles', description: 'A page for each business showing services, experience, prices, photos and location.' },
          { title: 'Direct contact', description: 'Message providers, ask questions and agree on details before requesting a service.' },
          { title: 'Customer reviews', description: 'Compare providers based on customer ratings and reviews.' },
          { title: 'Offers & discounts', description: 'Browse the latest offers from participating businesses.' },
          { title: 'Performance analytics', description: 'Track service performance, spot strengths and weaknesses, and make data-driven decisions.' },
        ],
        sections: [
          {
            title: 'For businesses & providers',
            bullets: [
              'Reach new customers and a wide audience.',
              'Marketing and order-management tools, with direct service requests.',
              'Build trust through profiles and reviews.',
            ],
          },
          {
            title: 'For service seekers',
            bullets: [
              'Easy search and varied options across many fields.',
              'Compare, contact and review providers.',
            ],
          },
          {
            title: 'Subscription plans',
            bullets: [
              'A free plan and a paid annual plan with business details, photos, videos, location and social links.',
              'Subscribers get higher visibility in the directory.',
            ],
          },
          {
            title: 'Platform & app',
            bullets: [
              'A website plus apps on the App Store and Google Play.',
              'Blog, FAQ, help, privacy and terms pages.',
            ],
          },
        ],
        closing: 'Dlil Station — be the ideal success partner.',
      },
    },
  },
];

export function getProjects(locale: Locale): Project[] {
  return projects.map(({ t, cover, screens: shots, ...rest }) => {
    const { coverAlt, screenAlts, ...text } = t[locale];
    const gallery: Photo[] = shots.map((src, i) => ({ src, alt: screenAlts[i] ?? text.title }));
    return { ...rest, ...text, cover: { src: cover, alt: coverAlt }, gallery };
  });
}
