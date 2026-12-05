import {
  AssociationEvent,
  FlagshipInitiative,
  IndustryCluster,
  MembershipTierKey,
  ResidentCompany,
  SectorKey,
  SiteLanguage,
  StrategicPillar,
} from '../types';

export interface SiteCopy {
  brandName: string;
  nav: {
    about: string;
    sectors: string;
    directory: string;
    initiatives: string;
    events: string;
    joinShort: string;
    joinFull: string;
    openMenu: string;
    closeMenu: string;
    navAria: string;
    mobileNavAria: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
    imageFallback: string;
    imageCaptionMeta: string;
    imageCaptionTitle: string;
    metrics: { value: string; label: string; note: string }[];
  };
  mission: {
    eyebrow: string;
    title: string;
    outcomeLabel: string;
    imageAlt: string;
    imageFallback: string;
    imageCaptionPrefix: string;
    quote: string;
    quoteAuthor: string;
    quoteRole: string;
    pillars: StrategicPillar[];
  };
  clusters: {
    eyebrow: string;
    title: string;
    hint: string;
    enterprisesSuffix: string;
    openAllAction: string;
    openTextCardAction: string;
    items: IndustryCluster[];
  };
  directory: {
    eyebrow: string;
    title: string;
    shownPrefix: string;
    shownMiddle: string;
    shownSuffix: string;
    filterAria: string;
    searchPlaceholder: string;
    searchAria: string;
    emptyTitle: string;
    emptyHint: string;
    resetFilters: string;
    memberSince: string;
    marketsLabel: string;
    cardAction: string;
    sectorLabels: Record<'all' | SectorKey, string>;
    residents: ResidentCompany[];
  };
  residentModal: {
    closeAria: string;
    memberSince: string;
    directorLabel: string;
    staffLabel: string;
    staffUnit: string;
    marketsLabel: string;
    sentTitle: string;
    sentBodyPrefix: string;
    sentBodySuffix: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    msgLabel: string;
    msgPlaceholder: string;
    validationError: string;
    cancel: string;
    submit: string;
  };
  initiatives: {
    eyebrow: string;
    title: string;
    subtitle: string;
    statusPrefix: string;
    items: FlagshipInitiative[];
  };
  events: {
    eyebrow: string;
    title: string;
    seatsPrefix: string;
    seatsMiddle: string;
    registered: string;
    registerBtn: string;
    modalTitlePrefix: string;
    closeAria: string;
    nameLabel: string;
    namePlaceholder: string;
    orgLabel: string;
    orgPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    validationError: string;
    cancel: string;
    confirmBtn: string;
    items: AssociationEvent[];
  };
  membership: {
    eyebrow: string;
    title: string;
    subtitle: string;
    officeTitle: string;
    officeAddress: string;
    receptionLabel: string;
    hoursLabel: string;
    hoursValue: string;
    modalEyebrow: string;
    modalTitle: string;
    closeAria: string;
    form: {
      tierHeading: string;
      tiers: { key: MembershipTierKey; label: string; fee: string }[];
      companyLabel: string;
      companyPlaceholder: string;
      sectorLabel: string;
      sectors: string[];
      directorLabel: string;
      directorPlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      errCompanyOrName: string;
      errPhone: string;
      errEmail: string;
      reviewNote: string;
      submitBtn: string;
      refPrefix: string;
      thanksPrefix: string;
      receivedPrefix: string;
      receivedMiddle: string;
      receivedSuffix: string;
      submitAnother: string;
      closeModal: string;
    };
  };
  location: {
    eyebrow: string;
    title: string;
    modeAria: string;
    tabInteractive: string;
    tabSchematic: string;
    exactAddressLabel: string;
    streetAddress: string;
    regionAddress: string;
    copyBtn: string;
    copiedBtn: string;
    coordsLabel: string;
    landmarkLabel: string;
    landmarkText: string;
    hoursLabel: string;
    hoursText: string;
    routesHeading: string;
    zoomLabels: { street: string; center: string; valley: string };
    iframeTitle: string;
    schematicTitle: string;
    schematicScale: string;
    schematicHighway: string;
    schematicStreet: string;
    schematicHouse: string;
    schematicParking: string;
    googleMapsQuery: string;
  };
  footer: {
    description: string;
    sectionsTitle: string;
    contactsTitle: string;
    address: string;
    regionLine: string;
    copyright: string;
    languageLabel: string;
  };
}

export const SITE_TRANSLATIONS: Record<SiteLanguage, SiteCopy> = {
  ky: {
    brandName: 'Кочкор Бизнес Ассоциациясы',
    nav: {
      about: 'Биз жөнүндө',
      sectors: 'Кластерлер',
      directory: 'Резиденттер',
      initiatives: 'Долбоорлор',
      events: 'Окуялар',
      joinShort: 'Мүчө болуу',
      joinFull: 'Ассоциацияга мүчө болуу',
      openMenu: 'Менюну ачуу',
      closeMenu: 'Менюну жабуу',
      navAria: 'Негизги навигация',
      mobileNavAria: 'Мобилдик меню',
    },
    hero: {
      kicker: 'Нарын облусу · Кочкор району · 2019-жылы негизделген',
      headline: 'Кочкор өрөөнүнүн туруктуу өсүшү жана экспорту үчүн ишкерлер биримдиги',
      subtitle:
        'Райондун агрокайра иштетүү, кол өнөрчүлүк артелдери, экотуризм комплекстери жана логистикалык компанияларын бириктиребиз. Бизнестин укугун коргойбуз, каржылоого жол ачабыз жана жергиликтүү өндүрүмдү эл аралык рынокко чыгарабыз.',
      primaryCta: 'Мүчөлүккө арыз берүү',
      secondaryCta: 'Резиденттер реестрин көрүү',
      imageAlt: 'Тянь-Шань тоолорунун фонундагы Кочкор өрөөнү жана заманбап бизнес павильону',
      imageFallback: 'Кочкор өрөөнү · Ишкердик борбору',
      imageCaptionMeta: 'Бийиктиги 1 800 м · Бишкек–Нарын–Торугарт трассасынын стратегиялык түйүнү',
      imageCaptionTitle: 'Борбордук Тянь-Шандын инвестициялык жана экспорттук хабы',
      metrics: [
        {
          value: '148',
          label: 'Реестрдеги активдүү ишканалар',
          note: 'Кочкор району жана айыл аймактары',
        },
        {
          value: '2,4 млрд сом',
          label: 'Резиденттердин жылдык жүгүртүүсү',
          note: '2025-жылдын каржылык жыйынтыгы боюнча',
        },
        {
          value: '18',
          label: 'Экспорттук багыттар',
          note: 'ЕАЭБ, Борбор Азия, Европа жана Жапония',
        },
        {
          value: '1 240+',
          label: 'Түзүлгөн жумуш орундары',
          note: 'Өрөөндөгү туруктуу иш менен камсыздоо',
        },
      ],
    },
    mission: {
      eyebrow: 'Миссия жана негизги багыттар',
      title: 'Ар бир айыл аймактагы ишкерлер үчүн системалуу таяныч',
      outcomeLabel: 'Өлчөнүүчү жыйынтык',
      imageAlt: 'Кочкор Бизнес Ассоциациясынын башкармалыгынын жана экономикалык кеңешинин жыйыны',
      imageFallback: 'Кочкор экономикалык кеңеши',
      imageCaptionPrefix: '2026–2027-жылдарга экспорттук стандарттарды макулдашуу сессиясы · Тандалган багыт:',
      quote:
        '«Фермер, кол өнөрчү жана логистикалык компания жалгыздан эмес, бирдиктүү тармактык кластер катары аракеттенсе, Кочкор өрөөнү экспорттук рыноктордо өз шарттарын сунуштай баштайт».',
      quoteAuthor: 'Азамат Токтосунов',
      quoteRole: 'Кочкор Бизнес Ассоциациясынын Башкармалык төрагасы, «Тоо-Сүт» негиздөөчүсү',
      pillars: [
        {
          index: '01.',
          title: 'Укуктук коргоо жана GR-диалог',
          summary:
            'Райондук жана облустук бийлик органдарында ишкерлердин кызыкчылыгын коргойбуз, салык жана жер маселелери боюнча туруктуу коомдук талкууларды өткөрөбүз.',
          outcome: 'Уруксат берүүчү документтерди макулдашуу мөөнөтүн орточо 35% кыскартуу',
          deliverables: [
            'КР жер жана салык мыйзамдары боюнча юридикалык кеңештер',
            'Аймактык экономикалык кеңешке өкүлдөрдүн түз катышуусу',
            'Жергиликтүү кеңештин жана акимиаттын ченемдик актыларын экспертизалоо',
          ],
        },
        {
          index: '02.',
          title: 'Капиталга жана гранттарга жеткиликтүүлүк',
          summary:
            'Резиденттерге РКӨФ, коммерциялык банктар жана эл аралык өнүктүрүү программалары үчүн жеңилдетилген насыя бизнес-пландарын даярдоого көмөктөшөбүз.',
          outcome: '2024–2025-жж. катышуучулардын долбоорлоруна 310 млн сомдон ашык инвестиция тартылды',
          deliverables: [
            'Инвестициялык арыздарды каржылык моделдөө жана аудит',
            'Жеңилдетилген агронасыялоо арыздарын коштоо (жылдык 6%)',
            'Өнүктүрүү фонддоруна жана жеке инвесторлорго түз питчинг',
          ],
        },
        {
          index: '03.',
          title: 'Экспорт жана соода логистикасы',
          summary:
            'Топтук сертификацияны (Халал, Органик, ЕАЭБ) уюштурабыз, товар партияларын бириктирип, Бишкекке жана ЕАЭБ чек араларына жеткирүү чыгымдарын азайтабыз.',
          outcome: 'Кооперация аркылуу чакан өндүрүүчүлөрдүн логистикалык чыгымдарын 22% азайтуу',
          deliverables: [
            'Продукцияны сертификациялоо жана «Кочкордо жасалган» белгиси',
            'Алматы, Ташкент, Москва эл аралык көргөзмөлөрүндө бирдиктүү стенддер',
            'Бишкек–Нарын–Торугарт трассасындагы муздаткыч кампаларга жеткиликтүүлүк',
          ],
        },
        {
          index: '04.',
          title: 'Кадрдык резерв жана акселерация',
          summary:
            'Тармактык эксперттер менен биргеликте бухгалтерия, санарип маркетинг, HoReCa стандарттары жана чийки затты кайра иштетүү боюнча практикалык окутууларды өткөрөбүз.',
          outcome: 'Жылына 420дан ашык жетекчи жана адис кесиптик окуудан өттү',
          deliverables: [
            'Аудиторлор жана технологдор менен ай сайын практикалык талдоолор',
            'Өрөөндүн жаш ишкерлери үчүн насаатчылык программасы',
            'Текшерилген адистердин базасы жана резидент-ишканаларда такшалма',
          ],
        },
      ],
    },
    clusters: {
      eyebrow: 'Тармактык адистешүү',
      title: 'Кочкор районунун төрт экономикалык кластери',
      hint: 'Резиденттер реестриндеги тармактык ишканаларды көрүү үчүн кластерди тандаңыз.',
      enterprisesSuffix: 'ишкана',
      openAllAction: 'Реестрдеги ишканаларды ачуу',
      openTextCardAction: 'Кластердин катышуучуларын көрсөтүү',
      items: [
        {
          id: 'agro',
          sector: 'agro',
          title: 'Агроөнөр жай жана тоо мал чарбасы',
          description:
            'Бийик тоолуу сүттү кайра иштетүү, сыр өндүрүү, эт азыктары, эспарцет балын жыйноо жана тоют өсүмдүктөрүнүн үрөнчүлүгү.',
          enterprisesCount: 54,
          exportShare: 'Экспорттун 42% үлүшү',
          imageSrc: '/src/assets/images/sector_agro_processing_1796448211860.jpg',
          imageAlt: 'Кочкор районундагы тоо сүтүн жана балын кайра иштетүүчү заманбап цех',
        },
        {
          id: 'craft',
          sector: 'craft',
          title: 'Кийиз, шырдак жана текстиль чеберчилиги',
          description:
            'Кочкор — кыргыз кийиз өнөрүнүн таанылган борбору. Европа менен Жапониянын бутиктерине шырдак жеткирген уздар артелдерин бириктиребиз.',
          enterprisesCount: 38,
          exportShare: '19 өлкөгө сатуу',
          imageSrc: '/src/assets/images/sector_craft_wool_1796448212725.jpg',
          imageAlt: 'Табигый жүндөн кыргыз шырдактарын жасоочу устакана',
        },
        {
          id: 'tourism',
          sector: 'tourism',
          title: 'Экотуризм жана тоо меймандостугу',
          description:
            'Бутик-боз үй лагерлери, конок үйлөр, Кызарт ашуусу аркылуу Соң-Көлгө ат маршруту жана өрөөн боюнча гастрономиялык турлар.',
          enterprisesCount: 31,
          exportShare: 'Жылына 28 000+ конок',
          imageSrc: '/src/assets/images/sector_eco_tourism_1796448212353.jpg',
          imageAlt: 'Тянь-Шань тоолорунун этегиндеги бийик тоолуу эко-лодж жана боз үй комплекси',
        },
        {
          id: 'logistics',
          sector: 'logistics',
          title: 'Транзит, соода жана жол боюндагы сервис',
          description:
            'Соң-Көлгө, Ысык-Көлгө жана Торугарт чек арасына кеткен жол түйүнүндөгү стратегиялык жайгашуу кампа логистикасын жана дүң сооданы өнүктүрөт.',
          enterprisesCount: 25,
          exportShare: 'Жыл бою иштеген хаб',
        },
      ],
    },
    directory: {
      eyebrow: 'Ачык B2B-реестр',
      title: 'Ассоциациянын резиденттери жана алдыңкы компаниялары',
      shownPrefix: 'Негизги өкүлдөрдүн',
      shownMiddle: 'ичинен',
      shownSuffix: 'көрсөтүлдү',
      filterAria: 'Тармактар боюнча чыпкалоо',
      searchPlaceholder: 'Аталышы, товары же айылы боюнча издөө...',
      searchAria: 'Резиденттер реестринен издөө',
      emptyTitle: 'Сурооңуз боюнча резиденттер табылган жок',
      emptyHint: 'Ачкыч сөздү өзгөртүп же тармактык чыпканы баштапкы абалга келтириңиз.',
      resetFilters: 'Чыпкаларды тазалоо',
      memberSince: 'ж. бери мүчө',
      marketsLabel: 'Жеткирүү географиясы',
      cardAction: 'Карточка жана B2B-сурам',
      sectorLabels: {
        all: 'Бардык тармактар',
        agro: 'Агробизнес',
        craft: 'Кол өнөрчүлүк',
        tourism: 'Туризм',
        logistics: 'Логистика',
      },
      residents: [
        {
          id: 'too-sut',
          name: '«Тоо-Сүт Кочкор» ЖЧК',
          sector: 'agro',
          location: 'Кочкор а.',
          joinedYear: 2019,
          employees: 38,
          specialty: 'Сыр жасоо жана пастерленген сүт азыктары',
          description:
            'Жергиликтүү 42 фермердик чарбадан күн сайын 12 тоннага чейин бийик тоо сүтүн кайра иштетет. Бышкан сыр, курут жана сары май өндүрөт.',
          markets: 'Кыргызстан, Казакстан (Алматы)',
          director: 'Бакытбек Касымов',
        },
        {
          id: 'altyn-shyrdak',
          name: '«Алтын Шырдак» кооперативи',
          sector: 'craft',
          location: 'Кочкор а.',
          joinedYear: 2020,
          employees: 64,
          specialty: 'Автордук кийиз килемдер жана интерьердик текстиль',
          description:
            'Кочкордун муундан-муунга өткөн уздарын бириктирет. Табигый боёкторду жана бийик тоо жайыттарынын сертификатталган кой жүнүн колдонот.',
          markets: 'Кыргызстан, Германия, Франция, Жапония',
          director: 'Гүлнара Садыкова',
        },
        {
          id: 'sonkol-ordo',
          name: '«Соң-Көл Ордо» эко-комплекси',
          sector: 'tourism',
          location: 'Кызарт а.',
          joinedYear: 2021,
          employees: 24,
          specialty: 'Жыл бою иштеген эко-лодж жана ат экспедициялары',
          description:
            'Кочкор — Кызарт ашуусу — Соң-Көл багытында эл аралык туристтик топторду кабыл алат. Өзүнүн ат сарайы жана этно-ашканасы бар.',
          markets: 'Эл аралык туризм',
          director: 'Эрмек Жумабаев',
        },
        {
          id: 'kyzart-transit',
          name: '«Кызарт Транзит» СЛБ',
          sector: 'logistics',
          location: 'Кара-Суу а.',
          joinedYear: 2020,
          employees: 29,
          specialty: 'Кампа сактоо, муздак тизмек жана жүк ташуу',
          description:
            '800 тоннага чейин айыл чарба азыктарын температуралык режимде сактоону жана Нарын — Кочкор — Бишкек багытында туруктуу рефрижератордук каттамдарды камсыздайт.',
          markets: 'Ички жана ЕАЭБ логистикасы',
          director: 'Нурлан Асанов',
        },
        {
          id: 'sary-bulak-bal',
          name: '«Сары-Булак Бал» аары чарбасы',
          sector: 'agro',
          location: 'Сары-Булак а.',
          joinedYear: 2022,
          employees: 14,
          specialty: 'Бийик тоолуу эспарцет жана тоо гүлдөрүнүн балы',
          description:
            '2 100 метр бийиктиктеги көчмө аары чарбасы. Продукция лабораториялык текшерүүдөн өткөн жана айнек идиштерде экспорттолот.',
          markets: 'Кыргызстан, БАЭ, Түштүк Корея',
          director: 'Талантбек Осмонов',
        },
        {
          id: 'ala-kiyiz-studio',
          name: '«Ала-Кийиз» кийиз студиясы',
          sector: 'craft',
          location: 'Чолпон а.',
          joinedYear: 2021,
          employees: 32,
          specialty: 'Кийиз буюмдардын жана белектердин заманбап дизайны',
          description:
            'Салттуу кийиз басуу ыкмасын мейманканалар жана корпоративдик белектер үчүн минимализм дизайны менен айкалыштырат.',
          markets: 'Кыргызстан, Швейцария, АКШ',
          director: 'Айзада Бекова',
        },
        {
          id: 'kochkor-saray',
          name: '«Кочкор-Сарай» конок үйү жана резиденциясы',
          sector: 'tourism',
          location: 'Кочкор а.',
          joinedYear: 2019,
          employees: 19,
          specialty: '28 бөлмөлүү ишкердик жана маданий мейманкана',
          description:
            'Кочкордун борборунда ишкер делегацияларды кабыл алуу, стратегиялык сессияларды жана конференцияларды өткөрүү аянтчасы.',
          markets: 'Ишкердик жана жеке туризм',
          director: 'Жылдыз Мамбетова',
        },
        {
          id: 'naryn-et-pro',
          name: '«Нарын-Эт Про» эт комбинаты',
          sector: 'agro',
          location: 'Кум-Дөбө а.',
          joinedYear: 2023,
          employees: 41,
          specialty: 'Муздатылган кой, топоз эти жана Халал деликатестер',
          description:
            'ХАССП жана Халал стандарттары боюнча союу жана таңгактоо цехи. Кочкор жана Жумгал райондорунун фермерлерине туруктуу сатуу кепилдигин берет.',
          markets: 'Кыргызстан, Өзбекстан, БАЭ',
          director: 'Максат Исаков',
        },
        {
          id: 'bereke-kochkor',
          name: '«Береке-Кочкор» соода үйү',
          sector: 'logistics',
          location: 'Кочкор а.',
          joinedYear: 2022,
          employees: 22,
          specialty: 'Курулуш материалдарын жана агротехниканы дүң жеткирүү',
          description:
            'Курулуш материалдарынын, тамчылатып сугаруу тутумдарынын жана айыл чарба техникасынын тетиктеринин аймактагы ири дистрибьютору.',
          markets: 'Нарын облусу',
          director: 'Уланбек Токтогулов',
        },
      ],
    },
    residentModal: {
      closeAria: 'Компаниянын карточкасын жабуу',
      memberSince: 'ж. бери катышуучу',
      directorLabel: 'Жетекчиси',
      staffLabel: 'Кызматкерлер',
      staffUnit: 'адам',
      marketsLabel: 'Сатуу рыноктору',
      sentTitle: 'Сурам ассоциациянын дирекциясына жөнөтүлдү',
      sentBodyPrefix: 'Биз сизди',
      sentBodySuffix: 'ишканасынын өкүлү менен 1 жумуш күнү ичинде байланыштырабыз.',
      formTitle: 'Өнөктөштүк же жеткирүү боюнча B2B-сурам жөнөтүү',
      nameLabel: 'Аты-жөнүңүз жана компанияңыз',
      namePlaceholder: 'Айбек Нурланов, «Ала-Тоо» ЖЧК',
      emailLabel: 'Жооп үчүн E-mail',
      emailPlaceholder: 'partner@company.kg',
      msgLabel: 'Сурамдын мазмуну',
      msgPlaceholder: 'Дүң жеткирүүлөр же биргелешкен долбоор кызыктырат...',
      validationError: 'Сураныч, аты-жөнүңүздү, туура e-mail жана сунушуңузду жазыңыз.',
      cancel: 'Жокко чыгаруу',
      submit: 'Сурам жөнөтүү',
    },
    initiatives: {
      eyebrow: 'Ишке ашырылган жана учурдагы программалар',
      title: 'Өрөөндүн экономикасын өзгөрткөн негизги долбоорлор',
      subtitle: 'Резиденттердин биргелешкен инфраструктуралык жана экспорттук демилгелеринин өлчөнгөн натыйжалары.',
      statusPrefix: 'Абалы:',
      items: [
        {
          index: 'Долбоор 01',
          title: '«Кочкор-Транзит» логистикалык жана даярдоо хабы',
          sector: 'Логистика жана агрокооперация',
          metric: '+34%',
          metricLabel: 'фермердик продукцияны Бишкекке жана экспортко жөнөтүү ылдамдыгы',
          summary:
            'Бишкек–Нарын–Торугарт магистралына чыгуучу эт, сүт жана картөшкөнү кабыл алуу, сорттоо жана муздатуу боюнча бирдиктүү түйүн.',
          status: 'Ишке киргизилген, 2-кезеги кеңейүүдө',
        },
        {
          index: 'Долбоор 02',
          title: 'Өрөөндүн кол өнөрчүлөрүнүн бирдиктүү бренди жана экспорт үйү',
          sector: 'Текстиль жана кол өнөрчүлүк',
          metric: '14 артель',
          metricLabel: 'Европа жана Жапониянын шоурумдары менен түз келишим түзүштү',
          summary:
            'Жүн сапатын стандартташтыруу, боёкторду экологиялык сертификациялоо жана ортомчусуз эл аралык жеткирүү.',
          status: 'Иштеп жаткан программа',
        },
        {
          index: 'Долбоор 03',
          title: '«Кочкор — Кызарт — Соң-Көл» туристтик маршруту',
          sector: 'Экотуризм жана сервис',
          metric: '+58%',
          metricLabel: 'коноктордун райондо орточо болуу узактыгынын өсүшү',
          summary:
            'Бирдиктүү навигация, 26 конок үйүн меймандостук стандарттарына окутуу жана Кочкор айылында жыл бою иштеген визит-борбор ачуу.',
          status: '2026-жылдын сезону ачык',
        },
      ],
    },
    events: {
      eyebrow: 'Ишкердик календарь',
      title: 'Жакынкы форумдар, практикумдар жана жумушчу сессиялар',
      seatsPrefix: 'Бош орундар:',
      seatsMiddle: '/',
      registered: 'Сиз катталдыңыз',
      registerBtn: 'Окуяга жазылуу',
      modalTitlePrefix: 'Каттоо:',
      closeAria: 'Каттоо терезесин жабуу',
      nameLabel: 'Катышуучунун толук аты-жөнү *',
      namePlaceholder: 'Тимур Алымбеков',
      orgLabel: 'Компания же чарба',
      orgPlaceholder: '«Кочкор-Агро» ДЧ',
      phoneLabel: 'Тастыктоо үчүн телефон *',
      phonePlaceholder: '+996 700 123 456',
      validationError: 'Катышуучунун аты-жөнүн жана байланыш телефонун көрсөтүңүз.',
      cancel: 'Жокко чыгаруу',
      confirmBtn: 'Катышууну тастыктоо',
      items: [
        {
          id: 'forum-2026',
          date: '18-декабрь, 2026',
          time: '10:00 – 17:00',
          title: 'Жылдык Кочкор инвестициялык форуму',
          location: 'Ишкерлер үйү, Кочкор а., Б. Исакеев көч., 25',
          format: 'Оффлайн катышуу · Пленардык сессия жана B2B-жолугушуулар',
          seatsTotal: 120,
          seatsLeft: 24,
          description:
            'Нарын облусунун 2027-жылга инвестициялык лотторунун бет ачары, РКӨФ жетекчилиги менен талкуу жана экспорттук меморандумдарга кол коюу.',
        },
        {
          id: 'halal-organic-workshop',
          date: '25-декабрь, 2026',
          time: '14:00 – 16:30',
          title: '«Халал» жана «Органик» сертификациясы боюнча практикум',
          location: '«Кочкор-Сарай» конференц-залы, Кочкор а.',
          format: 'Агроөндүрүүчүлөр үчүн практикалык семинар',
          seatsTotal: 45,
          seatsLeft: 11,
          description:
            'ЕАЭБ жана Перс булуңу өлкөлөрүнүн техникалык регламенттерин кадам сайын талдоо, таңгактоо жана маркировка аудити.',
        },
        {
          id: 'tourism-prep-2027',
          date: '14-январь, 2027',
          time: '11:00 – 15:00',
          title: '2027-жылдын сезонуна туристтик кластердин стратегиялык сессиясы',
          location: 'Өрөөндүн визит-борбору, Кочкор а.',
          format: 'Резиденттердин жана туроператорлордун жумушчу жыйыны',
          seatsTotal: 60,
          seatsLeft: 19,
          description:
            'Этнофестивалдардын бирдиктүү календарын, боз үй лагерлеринин баа саясатын жана бишкектик туроператорлор менен түз келишимдерди макулдашуу.',
        },
      ],
    },
    membership: {
      eyebrow: 'Ассоциацияга мүчөлүк',
      title: 'Кочкордун ишкердик коомчулугуна кошулуңуз',
      subtitle:
        'Ассоциациянын резиденттери юридикалык экспертизага, жеңилдетилген каржылоо программаларына, жамааттык экспортко жана инвесторлор менен туруктуу жолугушууларга түз мүмкүнчүлүк алышат.',
      officeTitle: 'Аткаруу дирекциясы',
      officeAddress: 'Нарын облусу, Кочкор а., Б. Исакеев көч., 25, Ишкерлер үйү',
      receptionLabel: 'Кабылдама',
      hoursLabel: 'Иш убактысы',
      hoursValue: 'Дш–Жм, 09:00–18:00',
      modalEyebrow: 'Резиденттин арызы',
      modalTitle: 'Кочкор Бизнес Ассоциациясына мүчө болуу',
      closeAria: 'Мүчөлүк формасын жабуу',
      form: {
        tierHeading: 'Мүчөлүк форматы жана жылдык төлөм',
        tiers: [
          { key: 'small', label: 'Чакан бизнес', fee: '3 000 сом / жыл' },
          { key: 'medium', label: 'Орто бизнес', fee: '8 000 сом / жыл' },
          { key: 'corporate', label: 'Корпоративдик өнөктөш', fee: '20 000 сом / жыл' },
        ],
        companyLabel: 'Ишкананын / ДЧ / ЖИ аталышы *',
        companyPlaceholder: '«Кочкор-Органик» ЖЧК',
        sectorLabel: 'Негизги тармак',
        sectors: [
          'Агроөнөр жай жана кайра иштетүү',
          'Кийиз, шырдак жана кол өнөрчүлүк',
          'Экотуризм жана меймандостук',
          'Логистика, соода жана сервис',
          'Каржы, консалтинг жана IT',
        ],
        directorLabel: 'Жетекчинин толук аты-жөнү *',
        directorPlaceholder: 'Данияр Жумабеков',
        phoneLabel: 'Телефон *',
        phonePlaceholder: '+996 555 240 180',
        emailLabel: 'E-mail *',
        emailPlaceholder: 'director@company.kg',
        errCompanyOrName: 'Сураныч, ишкананын аталышын жана жетекчинин аты-жөнүн жазыңыз.',
        errPhone: '+996... форматындагы туура байланыш номерин жазыңыз.',
        errEmail: 'Туура электрондук почта дарегин көрсөтүңүз.',
        reviewNote: 'Арыз башкармалык тарабынан 3 жумуш күнү ичинде каралат.',
        submitBtn: 'Арыз жөнөтүү',
        refPrefix: 'КБА-2026-',
        thanksPrefix: 'Кайрылууңуз үчүн рахмат,',
        receivedPrefix: '«',
        receivedMiddle: '» ишканасынын арызы («',
        receivedSuffix: '» категориясы) Кочкор айылындагы дирекцияга өткөрүлдү. Катчы сиз менен 1 жумуш күнү ичинде байланышат.',
        submitAnother: 'Дагы арыз берүү',
        closeModal: 'Терезени жабуу',
      },
    },
    location: {
      eyebrow: 'Картада жайгашуусу',
      title: 'Кочкор айылынын борборундагы ассоциация кеңсеси',
      modeAria: 'Картаны көрсөтүү режими',
      tabInteractive: 'Интерактивдүү карта',
      tabSchematic: 'Өтүү схемасы',
      exactAddressLabel: 'Так дарек',
      streetAddress: 'Кочкор а., Б. Исакеев көчөсү, 25',
      regionAddress: 'Ишкерлер үйү · Нарын облусу, Кыргыз Республикасы, 722600',
      copyBtn: 'Даректи көчүрүү',
      copiedBtn: 'Дарек көчүрүлдү',
      coordsLabel: 'Координаттар',
      landmarkLabel: 'Багыт жана жол',
      landmarkText:
        'Кочкордун борбордук кварталы, Бишкек–Нарын–Торугарт трассасынын кесилишинен 350 метр аралыкта (Бишкектен 180 км).',
      hoursLabel: 'Конокторду кабыл алуу',
      hoursText: 'Дш–Жм, 09:00–18:00 · +996 (3535) 5-12-40',
      routesHeading: 'Сырткы кызматтарда маршрут куруу',
      zoomLabels: { street: 'Көчө', center: 'Борбор', valley: 'Өрөөн' },
      iframeTitle: 'Кочкор Бизнес Ассоциациясынын картасы — Кочкор а., Б. Исакеев көч., 25',
      schematicTitle: 'Квартал схемасы · Кочкор а., Б. Исакеев көч., 25',
      schematicScale: 'Масштаб: борбордук квартал',
      schematicHighway: '← Бишкек (180 км) · A365 трассасы · Орозбаков көч. · Нарын (120 км) →',
      schematicStreet: 'Б. Исакеев көч.',
      schematicHouse: 'Ишкерлер үйү',
      schematicParking:
        'Резиденттер жана коноктор үчүн унаа токтотуучу жай Б. Исакеев көчөсү тарабынан жайгашкан.',
      googleMapsQuery: 'Кочкор Б. Исакеев 25 Кыргызстан',
    },
    footer: {
      description:
        'Кыргыз Республикасынын Нарын облусунун Кочкор районундагы ишкерлердин коммерциялык эмес бирикмеси.',
      sectionsTitle: 'Сайт бөлүмдөрү',
      contactsTitle: 'Дирекция байланыштары',
      address: '722600, Кочкор а., Б. Исакеев көч., 25',
      regionLine: 'Кочкор району, Нарын облусу, Кыргыз Республикасы',
      copyright: '© 2019–2026 Кочкор Бизнес Ассоциациясы. Бардык укуктар корголгон.',
      languageLabel: 'Тил / Язык / Language',
    },
  },

  ru: {
    brandName: 'Кочкор Бизнес Ассоциация',
    nav: {
      about: 'О нас',
      sectors: 'Кластеры',
      directory: 'Резиденты',
      initiatives: 'Проекты',
      events: 'События',
      joinShort: 'Вступить',
      joinFull: 'Вступить в ассоциацию',
      openMenu: 'Открыть меню',
      closeMenu: 'Закрыть меню',
      navAria: 'Основная навигация',
      mobileNavAria: 'Мобильное меню',
    },
    hero: {
      kicker: 'Нарынская область · Кочкорский район · Основана в 2019 году',
      headline: 'Деловое объединение Кочкорской долины для роста и экспорта',
      subtitle:
        'Консолидируем агропереработку, ремесленные артели, туристические комплексы и логистические компании района. Защищаем интересы бизнеса, открываем доступ к финансированию и выводим местную продукцию на международные рынки.',
      primaryCta: 'Подать заявку на вступление',
      secondaryCta: 'Смотреть реестр участников',
      imageAlt: 'Панорама Кочкорской долины и современный деловой павильон на фоне гор Тянь-Шаня',
      imageFallback: 'Кочкорская долина · Деловой центр',
      imageCaptionMeta: 'Высота 1 800 м · Стратегический узел трассы Бишкек–Нарын–Торугарт',
      imageCaptionTitle: 'Инвестиционный и экспортный хаб Центрального Тянь-Шаня',
      metrics: [
        {
          value: '148',
          label: 'Действующих предприятий в реестре',
          note: 'Кочкорский район и смежные айылные аймаки',
        },
        {
          value: '2,4 млрд сом',
          label: 'Совокупный оборот резидентов',
          note: 'По итогам финансового 2025 года',
        },
        {
          value: '18',
          label: 'Экспортных направлений',
          note: 'ЕАЭС, Центральная Азия, Европа и Япония',
        },
        {
          value: '1 240+',
          label: 'Созданных рабочих мест',
          note: 'Постоянная занятость в долине',
        },
      ],
    },
    mission: {
      eyebrow: 'Миссия и ключевые компетенции',
      title: 'Системная опора для предпринимателей в каждом айылном аймаке',
      outcomeLabel: 'Измеримый результат',
      imageAlt: 'Заседание правления и экономического совета Кочкор Бизнес Ассоциации',
      imageFallback: 'Экономический совет Кочкора',
      imageCaptionPrefix: 'Рабочая сессия правления ассоциации по согласованию экспортных стандартов на 2026–2027 годы · Активный фокус:',
      quote:
        '«Когда фермер, ремесленник и логистическая компания действуют не поодиночке, а как единый отраслевой кластер, Кочкорская долина начинает диктовать собственные условия на экспортных рынках».',
      quoteAuthor: 'Азамат Токтосунов',
      quoteRole: 'Председатель правления Кочкор Бизнес Ассоциации, основатель «Тоо-Сүт»',
      pillars: [
        {
          index: '01.',
          title: 'Правовая защита и GR-диалог',
          summary:
            'Представляем интересы предпринимателей в районных и областных органах власти, проводим регулярные общественные слушания по налоговым и земельным вопросам.',
          outcome: 'Сокращение сроков согласования разрешительной документации в среднем на 35%',
          deliverables: [
            'Юридические консультации по земельному и налоговому праву КР',
            'Прямое участие представителей в региональном экономическом совете',
            'Экспертиза нормативных актов местного кенеша и акимиата',
          ],
        },
        {
          index: '02.',
          title: 'Доступ к капиталу и грантам',
          summary:
            'Помогаем резидентам структурировать бизнес-планы для льготных кредитных линий РКФР, коммерческих банков и международных программ развития.',
          outcome: 'Привлечено более 310 млн сомов инвестиций в проекты участников за 2024–2025 гг.',
          deliverables: [
            'Финансовое моделирование и аудит инвестиционных заявок',
            'Сопровождение заявок на льготное агрокредитование (6% годовых)',
            'Прямой питчинг перед фондами развития и частными инвесторами',
          ],
        },
        {
          index: '03.',
          title: 'Экспорт и торговая логистика',
          summary:
            'Организуем коллективную сертификацию (Халяль, Органик, ЕАЭС), консолидируем партии товара и снижаем транспортные издержки до Бишкека и границ ЕАЭС.',
          outcome: 'Снижение логистических затрат малых производителей на 22% за счёт кооперации',
          deliverables: [
            'Сертификация продукции и маркировка «Сделано в Кочкоре»',
            'Коллективные стенды на международных выставках в Алматы, Ташкенте и Москве',
            'Доступ к холодильным мощностям и перевалочной базе на трассе Бишкек–Нарын–Торугарт',
          ],
        },
        {
          index: '04.',
          title: 'Кадровый резерв и акселерация',
          summary:
            'Проводим прикладные интенсивы по бухгалтерии, цифровому маркетингу, стандартам HoReCa и переработке сырья совместно с отраслевыми экспертами.',
          outcome: 'Более 420 руководителей и специалистов прошли профильное обучение за год',
          deliverables: [
            'Ежемесячные практические разборы с приглашёнными аудиторами и технологами',
            'Программа наставничества для молодых предпринимателей долины',
            'База проверенных кадров и стажировок на предприятиях-резидентах',
          ],
        },
      ],
    },
    clusters: {
      eyebrow: 'Отраслевая специализация',
      title: 'Четыре экономических кластера Кочкорского района',
      hint: 'Выберите интересующий кластер, чтобы перейти к профильным предприятиям в реестре участников.',
      enterprisesSuffix: 'предприятий',
      openAllAction: 'Открыть предприятия в реестре',
      openTextCardAction: 'Показать участников кластера',
      items: [
        {
          id: 'agro',
          sector: 'agro',
          title: 'Агропромышленность и горное животноводство',
          description:
            'Переработка высокогорного молока, производство сыров, мясная продукция, сбор эспарцетового мёда и семеноводство кормовых культур.',
          enterprisesCount: 54,
          exportShare: '42% объёма экспорта',
          imageSrc: '/src/assets/images/sector_agro_processing_1796448211860.jpg',
          imageAlt: 'Современный цех по переработке горного молока и мёда в Кочкорском районе',
        },
        {
          id: 'craft',
          sector: 'craft',
          title: 'Войлок, шырдак и текстильное мастерство',
          description:
            'Кочкор — признанная столица кыргызского войлочного искусства. Объединяем артели мастериц и дизайн-студии, поставляющие шырдаки в бутики Европы и Японии.',
          enterprisesCount: 38,
          exportShare: '19 стран сбыта',
          imageSrc: '/src/assets/images/sector_craft_wool_1796448212725.jpg',
          imageAlt: 'Мастерская по изготовлению традиционных кыргызских ковров шырдак из натуральной шерсти',
        },
        {
          id: 'tourism',
          sector: 'tourism',
          title: 'Экотуризм и горное гостеприимство',
          description:
            'Бутик-юрточные лагеря, гостевые дома, конные маршруты через перевал Кызарт к озеру Сон-Куль и гастрономические туры по долине.',
          enterprisesCount: 31,
          exportShare: '28 000+ гостей в год',
          imageSrc: '/src/assets/images/sector_eco_tourism_1796448212353.jpg',
          imageAlt: 'Высокогорный эко-лодж и юрточный комплекс у подножия Тянь-Шаня',
        },
        {
          id: 'logistics',
          sector: 'logistics',
          title: 'Транзит, торговля и придорожный сервис',
          description:
            'Стратегическое положение на узле дорог к Сон-Кулю, Иссык-Кулю и границе Торугарт формирует устойчивый сектор складской логистики, АЗС и оптовой торговли.',
          enterprisesCount: 25,
          exportShare: 'Круглогодичный хаб',
        },
      ],
    },
    directory: {
      eyebrow: 'Открытый B2B-реестр',
      title: 'Резиденты и ведущие компании ассоциации',
      shownPrefix: 'Показано',
      shownMiddle: 'из',
      shownSuffix: 'ключевых представителей',
      filterAria: 'Фильтр по отраслям',
      searchPlaceholder: 'Поиск по названию, товару или селу...',
      searchAria: 'Поиск по реестру резидентов',
      emptyTitle: 'По вашему запросу резиденты не найдены',
      emptyHint: 'Попробуйте изменить ключевое слово или сбросить отраслевой фильтр.',
      resetFilters: 'Сбросить фильтры',
      memberSince: 'в ассоциации с',
      marketsLabel: 'География поставок',
      cardAction: 'Карточка и B2B-запрос',
      sectorLabels: {
        all: 'Все отрасли',
        agro: 'Агробизнес',
        craft: 'Ремесло',
        tourism: 'Туризм',
        logistics: 'Логистика',
      },
      residents: [
        {
          id: 'too-sut',
          name: 'ОсОО «Тоо-Сүт Кочкор»',
          sector: 'agro',
          location: 'с. Кочкор',
          joinedYear: 2019,
          employees: 38,
          specialty: 'Сыроварение и пастеризованная молочная продукция',
          description:
            'Перерабатывает до 12 тонн высокогорного молока ежедневно от 42 локальных фермерских хозяйств. Выпускает выдержанные сыры, курут и топлёное масло.',
          markets: 'Кыргызстан, Казахстан (Алматы)',
          director: 'Бакытбек Касымов',
        },
        {
          id: 'altyn-shyrdak',
          name: 'Кооператив «Алтын Шырдак»',
          sector: 'craft',
          location: 'с. Кочкор',
          joinedYear: 2020,
          employees: 64,
          specialty: 'Авторские войлочные ковры и интерьерный текстиль',
          description:
            'Объединяет потомственных мастериц Кочкора. Использует исключительно натуральные красители и сертифицированную овечью шерсть высокогорных пастбищ.',
          markets: 'Кыргызстан, Германия, Франция, Япония',
          director: 'Гулнара Садыкова',
        },
        {
          id: 'sonkol-ordo',
          name: 'Эко-комплекс «Сон-Көл Ордо»',
          sector: 'tourism',
          location: 'с. Кызарт',
          joinedYear: 2021,
          employees: 24,
          specialty: 'Круглогодичный эко-лодж и конные экспедиции',
          description:
            'Принимает международные группы путешественников на маршруте Кочкор — перевал Кызарт — озеро Сон-Куль. Собственная конюшня и этно-кухня.',
          markets: 'Международный въездной туризм',
          director: 'Эрмек Джумабаев',
        },
        {
          id: 'kyzart-transit',
          name: 'ТЛЦ «Кызарт Транзит»',
          sector: 'logistics',
          location: 'с. Кара-Суу',
          joinedYear: 2020,
          employees: 29,
          specialty: 'Складское хранение, холодовая цепь и грузоперевозки',
          description:
            'Обеспечивает температурное хранение сельхозпродукции до 800 тонн и регулярные рефрижераторные рейсы по маршруту Нарын — Кочкор — Бишкек.',
          markets: 'Внутренняя и приграничная логистика ЕАЭС',
          director: 'Нурлан Асанов',
        },
        {
          id: 'sary-bulak-bal',
          name: 'Пасека «Сары-Булак Бал»',
          sector: 'agro',
          location: 'с. Сары-Булак',
          joinedYear: 2022,
          employees: 14,
          specialty: 'Высокогорный эспарцетовый и разнотравный мёд',
          description:
            'Кочевая пасека на высоте 2 100 метров. Продукция прошла лабораторную проверку на отсутствие антибиотиков и экспортируется в подарочной стеклянной таре.',
          markets: 'Кыргызстан, ОАЭ, Южная Корея',
          director: 'Талантбек Осмонов',
        },
        {
          id: 'ala-kiyiz-studio',
          name: 'Студия войлока «Ала-Кийиз»',
          sector: 'craft',
          location: 'с. Чолпон',
          joinedYear: 2021,
          employees: 32,
          specialty: 'Современный дизайн войлочных изделий и сувениров',
          description:
            'Соединяет традиционную технику валяния с минималистичным скандинавским и азиатским предметным дизайном для отелей и корпоративных подарков.',
          markets: 'Кыргызстан, Швейцария, США',
          director: 'Айзада Бекова',
        },
        {
          id: 'kochkor-saray',
          name: 'Гостевой дом и резиденция «Кочкор-Сарай»',
          sector: 'tourism',
          location: 'с. Кочкор',
          joinedYear: 2019,
          employees: 19,
          specialty: 'Деловой и культурный отель на 28 номеров',
          description:
            'Площадка для приёма бизнес-делегаций, проведения стратегических сессий и камерных конференций в центре Кочкора с рестораном национальной кухни.',
          markets: 'Деловой и индивидуальный туризм',
          director: 'Жылдыз Мамбетова',
        },
        {
          id: 'naryn-et-pro',
          name: 'Мясопереработка «Нарын-Эт Про»',
          sector: 'agro',
          location: 'с. Кум-Дөбө',
          joinedYear: 2023,
          employees: 41,
          specialty: 'Охлаждённая баранина, якчатина и деликатесы Халяль',
          description:
            'Убойный и фасовочный цех по стандарту ХАССП и Халяль. Обеспечивает гарантированный сбыт скота фермерам Кочкорского и Жумгальского районов.',
          markets: 'Кыргызстан, Узбекистан, ОАЭ',
          director: 'Максат Исаков',
        },
        {
          id: 'bereke-kochkor',
          name: 'Торговый дом «Береке-Кочкор»',
          sector: 'logistics',
          location: 'с. Кочкор',
          joinedYear: 2022,
          employees: 22,
          specialty: 'Оптовые поставки стройматериалов и агротехники',
          description:
            'Крупнейший региональный дистрибьютор строительных материалов, систем капельного орошения и запасных частей для сельхозтехники.',
          markets: 'Нарынская область',
          director: 'Уланбек Токтогулов',
        },
      ],
    },
    residentModal: {
      closeAria: 'Закрыть карточку компании',
      memberSince: 'участник с',
      directorLabel: 'Руководитель',
      staffLabel: 'Штат сотрудников',
      staffUnit: 'чел.',
      marketsLabel: 'Рынки сбыта',
      sentTitle: 'Запрос передан в дирекцию ассоциации',
      sentBodyPrefix: 'Мы свяжем вас с представителем',
      sentBodySuffix: 'в течение 1 рабочего дня.',
      formTitle: 'Направить B2B-запрос о партнёрстве или поставках',
      nameLabel: 'Ваше имя и компания',
      namePlaceholder: 'Айбек Нурланов, ОсОО «Ала-Тоо»',
      emailLabel: 'E-mail для ответа',
      emailPlaceholder: 'partner@company.kg',
      msgLabel: 'Суть обращения',
      msgPlaceholder: 'Интересуют оптовые поставки или совместный проект...',
      validationError: 'Пожалуйста, укажите имя, корректный e-mail и суть делового предложения.',
      cancel: 'Отмена',
      submit: 'Отправить запрос',
    },
    initiatives: {
      eyebrow: 'Реализованные и текущие программы',
      title: 'Ключевые проекты, меняющие экономику долины',
      subtitle: 'Измеримые результаты совместных инфраструктурных и экспортных инициатив резидентов.',
      statusPrefix: 'Статус:',
      items: [
        {
          index: 'Проект 01',
          title: 'Логистический и заготовительный хаб «Кочкор-Транзит»',
          sector: 'Логистика и агрокооперация',
          metric: '+34%',
          metricLabel: 'скорость отгрузки фермерской продукции в Бишкек и на экспорт',
          summary:
            'Единая точка приёмки, калибровки и охлаждения мяса, молока и картофеля с выходом на ключевую магистраль Бишкек–Нарын–Торугарт.',
          status: 'Запущен, 2-я очередь расширения',
        },
        {
          index: 'Проект 02',
          title: 'Единый бренд и экспортный дом ремесленников долины',
          sector: 'Текстиль и ремесло',
          metric: '14 артелей',
          metricLabel: 'вышли на прямые контракты с шоурумами Европы и Японии',
          summary:
            'Стандартизация качества шерсти, экологическая сертификация красителей и централизованная международная доставка без посредников.',
          status: 'Действующая программа',
        },
        {
          index: 'Проект 03',
          title: 'Туристический маршрут «Кочкор — Кызарт — Сон-Куль»',
          sector: 'Экотуризм и сервис',
          metric: '+58%',
          metricLabel: 'рост средней продолжительности пребывания гостей в районе',
          summary:
            'Единая навигация, обучение стандартам гостеприимства для 26 гостевых домов и создание круглогодичного визит-центра в с. Кочкор.',
          status: 'Сезон 2026 открыт',
        },
      ],
    },
    events: {
      eyebrow: 'Деловой календарь',
      title: 'Ближайшие форумы, практикумы и рабочие сессии',
      seatsPrefix: 'Свободных мест:',
      seatsMiddle: 'из',
      registered: 'Вы зарегистрированы',
      registerBtn: 'Записаться на событие',
      modalTitlePrefix: 'Регистрация:',
      closeAria: 'Закрыть окно регистрации',
      nameLabel: 'ФИО участника *',
      namePlaceholder: 'Тимур Алымбеков',
      orgLabel: 'Компания или хозяйство',
      orgPlaceholder: 'КФХ «Кочкор-Агро»',
      phoneLabel: 'Телефон для подтверждения *',
      phonePlaceholder: '+996 700 123 456',
      validationError: 'Укажите ФИО участника и контактный номер телефона.',
      cancel: 'Отмена',
      confirmBtn: 'Подтвердить участие',
      items: [
        {
          id: 'forum-2026',
          date: '18 декабря 2026',
          time: '10:00 – 17:00',
          title: 'Ежегодный Кочкорский инвестиционный форум',
          location: 'Дом предпринимателей, с. Кочкор, ул. Б. Исакеева, 25',
          format: 'Очное участие · Пленарная сессия и B2B-встречи',
          seatsTotal: 120,
          seatsLeft: 24,
          description:
            'Презентация инвестиционных лотов Нарынской области на 2027 год, панельная дискуссия с руководством РКФР и подписание экспортных меморандумов.',
        },
        {
          id: 'halal-organic-workshop',
          date: '25 декабря 2026',
          time: '14:00 – 16:30',
          title: 'Практикум по сертификации продукции «Халяль» и «Органик»',
          location: 'Конференц-зал «Кочкор-Сарай», с. Кочкор',
          format: 'Очный семинар для агропроизводителей',
          seatsTotal: 45,
          seatsLeft: 11,
          description:
            'Пошаговый разбор требований технических регламентов ЕАЭС и стран Персидского залива, аудит упаковки и маркировки.',
        },
        {
          id: 'tourism-prep-2027',
          date: '14 января 2027',
          time: '11:00 – 15:00',
          title: 'Стратегическая сессия туристического кластера к сезону 2027',
          location: 'Визит-центр долины, с. Кочкор',
          format: 'Рабочая встреча резидентов и туроператоров',
          seatsTotal: 60,
          seatsLeft: 19,
          description:
            'Согласование единого календаря этнофестивалей, ценовой политики юрточных городков и прямых контрактов с бишкекскими туроператорами.',
        },
      ],
    },
    membership: {
      eyebrow: 'Членство в ассоциации',
      title: 'Присоединяйтесь к деловому сообществу Кочкора',
      subtitle:
        'Резиденты ассоциации получают прямой доступ к юридической экспертизе, программам льготного финансирования, коллективному экспорту и регулярным встречам с инвесторами.',
      officeTitle: 'Исполнительная дирекция',
      officeAddress: 'Нарынская область, с. Кочкор, ул. Б. Исакеева, 25, Дом предпринимателей',
      receptionLabel: 'Приёмная',
      hoursLabel: 'Часы работы',
      hoursValue: 'Пн–Пт, 09:00–18:00',
      modalEyebrow: 'Заявление резидента',
      modalTitle: 'Вступление в Кочкор Бизнес Ассоциацию',
      closeAria: 'Закрыть форму вступления',
      form: {
        tierHeading: 'Формат членства и ежегодный взнос',
        tiers: [
          { key: 'small', label: 'Малый бизнес', fee: '3 000 сом / год' },
          { key: 'medium', label: 'Средний бизнес', fee: '8 000 сом / год' },
          { key: 'corporate', label: 'Корпоративный партнёр', fee: '20 000 сом / год' },
        ],
        companyLabel: 'Наименование компании / КФХ / ИП *',
        companyPlaceholder: 'ОсОО «Кочкор-Органик»',
        sectorLabel: 'Основная отрасль',
        sectors: [
          'Агропромышленность и переработка',
          'Войлок, шырдак и ремесло',
          'Экотуризм и гостеприимство',
          'Логистика, торговля и сервис',
          'Финансы, консалтинг и IT',
        ],
        directorLabel: 'ФИО руководителя *',
        directorPlaceholder: 'Данияр Жумабеков',
        phoneLabel: 'Телефон *',
        phonePlaceholder: '+996 555 240 180',
        emailLabel: 'E-mail *',
        emailPlaceholder: 'director@company.kg',
        errCompanyOrName: 'Пожалуйста, укажите наименование предприятия и ФИО руководителя.',
        errPhone: 'Укажите корректный контактный телефон в формате +996...',
        errEmail: 'Укажите корректный адрес электронной почты.',
        reviewNote: 'Рассмотрение заявления правлением ассоциации занимает до 3 рабочих дней.',
        submitBtn: 'Отправить заявление',
        refPrefix: 'КБА-2026-',
        thanksPrefix: 'Благодарим за обращение,',
        receivedPrefix: 'Заявление от предприятия «',
        receivedMiddle: '» (категория «',
        receivedSuffix:
          '») передано в исполнительную дирекцию в с. Кочкор. Секретарь свяжется с вами в течение одного рабочего дня.',
        submitAnother: 'Подать ещё одну заявку',
        closeModal: 'Закрыть окно',
      },
    },
    location: {
      eyebrow: 'Расположение на карте',
      title: 'Офис ассоциации в центре села Кочкор',
      modeAria: 'Режим отображения карты',
      tabInteractive: 'Интерактивная карта',
      tabSchematic: 'Схема проезда',
      exactAddressLabel: 'Точный адрес',
      streetAddress: 'с. Кочкор, улица Б. Исакеева, 25',
      regionAddress: 'Дом предпринимателей · Нарынская область, Кыргызская Республика, 722600',
      copyBtn: 'Скопировать адрес',
      copiedBtn: 'Адрес скопирован',
      coordsLabel: 'Координаты',
      landmarkLabel: 'Ориентир и проезд',
      landmarkText:
        'Центральный квартал Кочкора, в 350 метрах от перекрёстка с трассой Бишкек–Нарын–Торугарт (180 км от Бишкека).',
      hoursLabel: 'Приём посетителей',
      hoursText: 'Пн–Пт, 09:00–18:00 · +996 (3535) 5-12-40',
      routesHeading: 'Построить маршрут во внешнем сервисе',
      zoomLabels: { street: 'Улица', center: 'Центр', valley: 'Долина' },
      iframeTitle: 'Карта расположения Кочкор Бизнес Ассоциации — с. Кочкор, ул. Б. Исакеева, 25',
      schematicTitle: 'Схема квартала · с. Кочкор, ул. Б. Исакеева, 25',
      schematicScale: 'Масштаб: центральный квартал',
      schematicHighway: '← Бишкек (180 км) · Трасса A365 · ул. Орозбакова · Нарын (120 км) →',
      schematicStreet: 'ул. Б. Исакеева',
      schematicHouse: 'Дом предпринимателей',
      schematicParking:
        'Парковка для резидентов и гостей ассоциации расположена вдоль фасада по ул. Б. Исакеева.',
      googleMapsQuery: 'с. Кочкор, улица Б. Исакеева, 25, Кыргызстан',
    },
    footer: {
      description:
        'Некоммерческое объединение предпринимателей Кочкорского района Нарынской области Кыргызской Республики.',
      sectionsTitle: 'Разделы сайта',
      contactsTitle: 'Контакты дирекции',
      address: '722600, с. Кочкор, ул. Б. Исакеева, 25',
      regionLine: 'Кочкорский район, Нарынская область, Кыргызская Республика',
      copyright: '© 2019–2026 Кочкор Бизнес Ассоциация. Все права защищены.',
      languageLabel: 'Язык / Тил / Language',
    },
  },

  en: {
    brandName: 'Kochkor Business Association',
    nav: {
      about: 'About',
      sectors: 'Clusters',
      directory: 'Members',
      initiatives: 'Projects',
      events: 'Events',
      joinShort: 'Join',
      joinFull: 'Join Association',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      navAria: 'Primary navigation',
      mobileNavAria: 'Mobile menu',
    },
    hero: {
      kicker: 'Naryn Region · Kochkor District · Founded 2019',
      headline: 'Uniting Kochkor Valley enterprises for sustainable growth and export',
      subtitle:
        'We bring together agricultural processors, artisan wool cooperatives, eco-tourism lodges, and regional logistics operators. We advocate for business rights, unlock financing, and connect local producers to international markets.',
      primaryCta: 'Apply for Membership',
      secondaryCta: 'Browse Member Directory',
      imageAlt: 'Panorama of the Kochkor Valley and modern timber-glass business pavilion with Tien Shan peaks',
      imageFallback: 'Kochkor Valley · Business Hub',
      imageCaptionMeta: 'Elevation 1,800 m · Strategic junction on the Bishkek–Naryn–Torugart highway',
      imageCaptionTitle: 'Investment and Export Hub of the Central Tien Shan',
      metrics: [
        {
          value: '148',
          label: 'Active member enterprises',
          note: 'Across Kochkor district and neighboring ayil aimaks',
        },
        {
          value: '2.4B KGS',
          label: 'Combined annual member revenue',
          note: 'Audited 2025 fiscal year results',
        },
        {
          value: '18',
          label: 'Export destinations',
          note: 'EAEU, Central Asia, Europe, and Japan',
        },
        {
          value: '1,240+',
          label: 'Local jobs sustained',
          note: 'Year-round employment across the valley',
        },
      ],
    },
    mission: {
      eyebrow: 'Mission & Core Capabilities',
      title: 'Institutional backing for entrepreneurs in every rural municipality',
      outcomeLabel: 'Measurable outcome',
      imageAlt: 'Board session and economic council meeting of Kochkor Business Association',
      imageFallback: 'Kochkor Economic Council',
      imageCaptionPrefix: 'Executive Board working session aligning 2026–2027 export standards · Active pillar:',
      quote:
        '“When farmers, artisans, and logistics providers act not in isolation, but as a coordinated industry cluster, the Kochkor Valley sets its own terms in international export markets.”',
      quoteAuthor: 'Azamat Toktosunov',
      quoteRole: 'Chairman of the Board, Kochkor Business Association · Founder of Too-Sut',
      pillars: [
        {
          index: '01.',
          title: 'Legal Advocacy & GR Dialogue',
          summary:
            'We represent entrepreneurs before district and regional authorities, holding regular public hearings on taxation, land allocation, and regulatory policy.',
          outcome: 'Average 35% reduction in permitting and regulatory approval timelines',
          deliverables: [
            'Legal counsel on Kyrgyz land, tax, and enterprise legislation',
            'Direct representation on the regional economic development council',
            'Policy review of local council and administration directives',
          ],
        },
        {
          index: '02.',
          title: 'Access to Capital & Grants',
          summary:
            'We help members structure bankable business plans for preferential RKDF credit lines, commercial banks, and international development grants.',
          outcome: 'Over 310M KGS in capital mobilized for member projects in 2024–2025',
          deliverables: [
            'Financial modeling and investment readiness audits',
            'Guided applications for preferential agro-financing (6% annual rate)',
            'Direct investor pitching before development funds and private partners',
          ],
        },
        {
          index: '03.',
          title: 'Export & Trade Logistics',
          summary:
            'We organize collective Halal, Organic, and EAEU certification, consolidate freight shipments, and cut transport costs to Bishkek and EAEU borders.',
          outcome: '22% reduction in logistics costs for small producers through freight pooling',
          deliverables: [
            'Product certification and unified “Made in Kochkor” origin labeling',
            'Joint exhibition pavilions in Almaty, Tashkent, and Moscow',
            'Access to cold-storage and cross-dock facilities along Bishkek–Naryn–Torugart',
          ],
        },
        {
          index: '04.',
          title: 'Talent Pipeline & Acceleration',
          summary:
            'We run hands-on workshops in accounting, digital marketing, HoReCa hospitality standards, and food processing led by industry specialists.',
          outcome: 'Over 420 executives and specialists trained annually',
          deliverables: [
            'Monthly practical clinics with invited auditors and food technologists',
            'Mentorship track for young entrepreneurs across the valley',
            'Verified specialist roster and internships across member enterprises',
          ],
        },
      ],
    },
    clusters: {
      eyebrow: 'Sector Specialization',
      title: 'Four core economic clusters of Kochkor District',
      hint: 'Select an industry cluster below to filter matching companies in the member directory.',
      enterprisesSuffix: 'enterprises',
      openAllAction: 'View members in directory',
      openTextCardAction: 'Show cluster members',
      items: [
        {
          id: 'agro',
          sector: 'agro',
          title: 'Agribusiness & Highland Livestock',
          description:
            'High-altitude dairy processing, aged cheese production, halal meat packing, mountain sainfoin honey harvesting, and forage seed cultivation.',
          enterprisesCount: 54,
          exportShare: '42% of regional exports',
          imageSrc: '/src/assets/images/sector_agro_processing_1796448211860.jpg',
          imageAlt: 'Modern highland dairy and honey processing facility in Kochkor district',
        },
        {
          id: 'craft',
          sector: 'craft',
          title: 'Felt, Shyrdak & Textile Craftsmanship',
          description:
            'Kochkor is the recognized capital of Kyrgyz felt artistry. We unite artisan cooperatives and design studios supplying European and Japanese boutiques.',
          enterprisesCount: 38,
          exportShare: '19 export countries',
          imageSrc: '/src/assets/images/sector_craft_wool_1796448212725.jpg',
          imageAlt: 'Contemporary Kyrgyz shyrdak felt carpet workshop using natural wool pigments',
        },
        {
          id: 'tourism',
          sector: 'tourism',
          title: 'Eco-Tourism & Mountain Hospitality',
          description:
            'Boutique yurt camps, guesthouses, equestrian expeditions over Kyzart Pass to Son-Kul Lake, and culinary heritage tours across the valley.',
          enterprisesCount: 31,
          exportShare: '28,000+ visitors/year',
          imageSrc: '/src/assets/images/sector_eco_tourism_1796448212353.jpg',
          imageAlt: 'High-altitude eco-lodge and traditional felt yurt camp overlooking Tien Shan peaks',
        },
        {
          id: 'logistics',
          sector: 'logistics',
          title: 'Transit, Trade & Roadside Services',
          description:
            'Positioned at the highway crossroads toward Son-Kul, Issyk-Kul, and the Torugart border, powering cold-chain warehousing and wholesale distribution.',
          enterprisesCount: 25,
          exportShare: 'Year-round hub',
        },
      ],
    },
    directory: {
      eyebrow: 'Open B2B Directory',
      title: 'Member enterprises and leading local companies',
      shownPrefix: 'Showing',
      shownMiddle: 'of',
      shownSuffix: 'featured members',
      filterAria: 'Filter by industry sector',
      searchPlaceholder: 'Search by company, product, or village...',
      searchAria: 'Search member directory',
      emptyTitle: 'No matching members found',
      emptyHint: 'Try adjusting your search keyword or resetting the industry filter.',
      resetFilters: 'Reset filters',
      memberSince: 'member since',
      marketsLabel: 'Distribution & Export',
      cardAction: 'Profile & B2B Inquiry',
      sectorLabels: {
        all: 'All Sectors',
        agro: 'Agribusiness',
        craft: 'Crafts & Wool',
        tourism: 'Tourism',
        logistics: 'Logistics',
      },
      residents: [
        {
          id: 'too-sut',
          name: 'Too-Sut Kochkor LLC',
          sector: 'agro',
          location: 'Kochkor village',
          joinedYear: 2019,
          employees: 38,
          specialty: 'Artisanal cheesemaking and pasteurized alpine dairy',
          description:
            'Processes up to 12 tons of highland milk daily sourced from 42 local family farms. Produces aged cheeses, kurut, and clarified butter.',
          markets: 'Kyrgyzstan, Kazakhstan (Almaty)',
          director: 'Bakytbek Kasymov',
        },
        {
          id: 'altyn-shyrdak',
          name: 'Altyn Shyrdak Cooperative',
          sector: 'craft',
          location: 'Kochkor village',
          joinedYear: 2020,
          employees: 64,
          specialty: 'Handcrafted felt carpets and architectural textiles',
          description:
            'Unites hereditary master artisans of Kochkor using strictly natural plant dyes and certified high-pasture sheep wool.',
          markets: 'Kyrgyzstan, Germany, France, Japan',
          director: 'Gulnara Sadykova',
        },
        {
          id: 'sonkol-ordo',
          name: 'Son-Kul Ordo Eco-Lodge',
          sector: 'tourism',
          location: 'Kyzart village',
          joinedYear: 2021,
          employees: 24,
          specialty: 'Year-round mountain lodge and horse expeditions',
          description:
            'Hosts international trekking and riding groups along the Kochkor – Kyzart Pass – Son-Kul Lake corridor with private stables and ethno-cuisine.',
          markets: 'International inbound tourism',
          director: 'Ermek Dzhumabaev',
        },
        {
          id: 'kyzart-transit',
          name: 'Kyzart Transit TLC',
          sector: 'logistics',
          location: 'Kara-Suu village',
          joinedYear: 2020,
          employees: 29,
          specialty: 'Cold-chain warehousing and refrigerated freight',
          description:
            'Provides 800 tons of temperature-controlled agricultural storage and scheduled reefer transport along the Naryn – Kochkor – Bishkek corridor.',
          markets: 'Domestic & EAEU cross-border logistics',
          director: 'Nurlan Asanov',
        },
        {
          id: 'sary-bulak-bal',
          name: 'Sary-Bulak Bal Apiary',
          sector: 'agro',
          location: 'Sary-Bulak village',
          joinedYear: 2022,
          employees: 14,
          specialty: 'High-altitude sainfoin and wildflower honey',
          description:
            'Mobile mountain apiary operating at 2,100 meters elevation. Lab-certified antibiotic-free honey exported in gift glass packaging.',
          markets: 'Kyrgyzstan, UAE, South Korea',
          director: 'Talantbek Osmonov',
        },
        {
          id: 'ala-kiyiz-studio',
          name: 'Ala-Kiyiz Felt Studio',
          sector: 'craft',
          location: 'Cholpon village',
          joinedYear: 2021,
          employees: 32,
          specialty: 'Contemporary felt homeware and hospitality decor',
          description:
            'Blends traditional Kyrgyz felting techniques with minimalist design for boutique hotels and corporate gifting.',
          markets: 'Kyrgyzstan, Switzerland, USA',
          director: 'Aizada Bekova',
        },
        {
          id: 'kochkor-saray',
          name: 'Kochkor-Saray Residence & Hotel',
          sector: 'tourism',
          location: 'Kochkor village',
          joinedYear: 2019,
          employees: 19,
          specialty: '28-room business hotel and cultural venue',
          description:
            'Premier venue in central Kochkor for hosting business delegations, executive retreats, and conferences with a national cuisine restaurant.',
          markets: 'Business & leisure travel',
          director: 'Zhyldyz Mambetova',
        },
        {
          id: 'naryn-et-pro',
          name: 'Naryn-Et Pro Meat Processing',
          sector: 'agro',
          location: 'Kum-Dobo village',
          joinedYear: 2023,
          employees: 41,
          specialty: 'HACCP & Halal chilled lamb and highland yak meat',
          description:
            'Certified slaughter and vacuum-packing facility guaranteeing reliable livestock offtake for farmers across Kochkor and Jumgal districts.',
          markets: 'Kyrgyzstan, Uzbekistan, UAE',
          director: 'Maksat Isakov',
        },
        {
          id: 'bereke-kochkor',
          name: 'Bereke-Kochkor Trading House',
          sector: 'logistics',
          location: 'Kochkor village',
          joinedYear: 2022,
          employees: 22,
          specialty: 'Wholesale building supplies and agricultural equipment',
          description:
            'Leading regional distributor of construction materials, drip-irrigation kits, and machinery spare parts.',
          markets: 'Naryn Region',
          director: 'Ulanbek Toktogulov',
        },
      ],
    },
    residentModal: {
      closeAria: 'Close company profile',
      memberSince: 'member since',
      directorLabel: 'Managing Director',
      staffLabel: 'Workforce',
      staffUnit: 'staff',
      marketsLabel: 'Target Markets',
      sentTitle: 'Inquiry forwarded to the Association office',
      sentBodyPrefix: 'We will connect you directly with a representative of',
      sentBodySuffix: 'within 1 business day.',
      formTitle: 'Send a B2B partnership or supply inquiry',
      nameLabel: 'Your name & company',
      namePlaceholder: 'Aibek Nurlanov, Ala-Too LLC',
      emailLabel: 'Reply email',
      emailPlaceholder: 'partner@company.kg',
      msgLabel: 'Inquiry details',
      msgPlaceholder: 'Interested in wholesale supply or joint venture...',
      validationError: 'Please provide your name, a valid email address, and inquiry details.',
      cancel: 'Cancel',
      submit: 'Send Inquiry',
    },
    initiatives: {
      eyebrow: 'Active & Completed Programs',
      title: 'Flagship initiatives transforming the valley economy',
      subtitle: 'Quantified impact from joint infrastructure and export programs led by members.',
      statusPrefix: 'Status:',
      items: [
        {
          index: 'Project 01',
          title: 'Kochkor-Transit Logistics & Procurement Hub',
          sector: 'Logistics & Agro-Cooperation',
          metric: '+34%',
          metricLabel: 'faster dispatch of farm produce to Bishkek and export corridors',
          summary:
            'Centralized intake, grading, and cold-storage hub for meat, dairy, and potatoes directly connected to the Bishkek–Naryn–Torugart highway.',
          status: 'Operational, Phase 2 expanding',
        },
        {
          index: 'Project 02',
          title: 'Valley Artisan Export House & Origin Brand',
          sector: 'Textiles & Crafts',
          metric: '14 guilds',
          metricLabel: 'secured direct wholesale contracts with European & Japanese showrooms',
          summary:
            'Standardized wool grading, eco-certified natural dyes, and consolidated international air/freight fulfillment without intermediaries.',
          status: 'Active program',
        },
        {
          index: 'Project 03',
          title: 'Kochkor – Kyzart – Son-Kul Tourism Corridor',
          sector: 'Eco-Tourism & Hospitality',
          metric: '+58%',
          metricLabel: 'increase in average visitor length of stay across the district',
          summary:
            'Unified trail signage, hospitality service training for 26 guesthouses, and a year-round visitor center in Kochkor.',
          status: '2026 season open',
        },
      ],
    },
    events: {
      eyebrow: 'Business Calendar',
      title: 'Upcoming forums, workshops, and working sessions',
      seatsPrefix: 'Available seats:',
      seatsMiddle: 'of',
      registered: 'Registered',
      registerBtn: 'Register for Event',
      modalTitlePrefix: 'Registration:',
      closeAria: 'Close registration dialog',
      nameLabel: 'Participant full name *',
      namePlaceholder: 'Timur Alymbekov',
      orgLabel: 'Company or farm',
      orgPlaceholder: 'Kochkor-Agro Farm',
      phoneLabel: 'Confirmation phone *',
      phonePlaceholder: '+996 700 123 456',
      validationError: 'Please enter participant full name and contact phone number.',
      cancel: 'Cancel',
      confirmBtn: 'Confirm Registration',
      items: [
        {
          id: 'forum-2026',
          date: 'Dec 18, 2026',
          time: '10:00 – 17:00',
          title: 'Annual Kochkor Investment Forum',
          location: 'House of Entrepreneurs, Kochkor, B. Isakeev St. 25',
          format: 'In-person · Plenary & B2B Matchmaking',
          seatsTotal: 120,
          seatsLeft: 24,
          description:
            'Presentation of 2027 Naryn Region investment lots, panel discussion with RKDF leadership, and export memorandum signings.',
        },
        {
          id: 'halal-organic-workshop',
          date: 'Dec 25, 2026',
          time: '14:00 – 16:30',
          title: 'Halal & Organic Product Certification Workshop',
          location: 'Kochkor-Saray Conference Hall, Kochkor',
          format: 'Hands-on seminar for agro-producers',
          seatsTotal: 45,
          seatsLeft: 11,
          description:
            'Step-by-step walkthrough of EAEU and Gulf technical standards, packaging compliance, and export labeling audits.',
        },
        {
          id: 'tourism-prep-2027',
          date: 'Jan 14, 2027',
          time: '11:00 – 15:00',
          title: '2027 Tourism Cluster Strategy Session',
          location: 'Valley Visit Center, Kochkor',
          format: 'Working meeting for members & tour operators',
          seatsTotal: 60,
          seatsLeft: 19,
          description:
            'Aligning the annual ethno-festival calendar, yurt camp service pricing, and direct contracting with Bishkek tour agencies.',
        },
      ],
    },
    membership: {
      eyebrow: 'Association Membership',
      title: 'Join the Kochkor business community',
      subtitle:
        'Members gain direct access to legal counsel, preferential credit structuring, pooled export logistics, and regular meetings with institutional investors.',
      officeTitle: 'Executive Directorate',
      officeAddress: 'Naryn Region, Kochkor village, B. Isakeev St. 25, House of Entrepreneurs',
      receptionLabel: 'Reception',
      hoursLabel: 'Office Hours',
      hoursValue: 'Mon–Fri, 09:00–18:00',
      modalEyebrow: 'Member Application',
      modalTitle: 'Join Kochkor Business Association',
      closeAria: 'Close membership application',
      form: {
        tierHeading: 'Membership tier & annual fee',
        tiers: [
          { key: 'small', label: 'Small Business', fee: '3,000 KGS / yr' },
          { key: 'medium', label: 'Medium Business', fee: '8,000 KGS / yr' },
          { key: 'corporate', label: 'Corporate Partner', fee: '20,000 KGS / yr' },
        ],
        companyLabel: 'Company / Farm / Sole Proprietor Name *',
        companyPlaceholder: 'Kochkor-Organic LLC',
        sectorLabel: 'Primary Sector',
        sectors: [
          'Agribusiness & Processing',
          'Felt, Shyrdak & Crafts',
          'Eco-Tourism & Hospitality',
          'Logistics, Trade & Services',
          'Finance, Consulting & IT',
        ],
        directorLabel: 'Director Full Name *',
        directorPlaceholder: 'Daniyar Zhumabekov',
        phoneLabel: 'Phone *',
        phonePlaceholder: '+996 555 240 180',
        emailLabel: 'Email *',
        emailPlaceholder: 'director@company.kg',
        errCompanyOrName: 'Please enter your enterprise name and director full name.',
        errPhone: 'Please provide a valid phone number (e.g. +996...).',
        errEmail: 'Please provide a valid email address.',
        reviewNote: 'Board review of new applications takes up to 3 business days.',
        submitBtn: 'Submit Application',
        refPrefix: 'KBA-2026-',
        thanksPrefix: 'Thank you for applying,',
        receivedPrefix: 'Your application for “',
        receivedMiddle: '” (tier: “',
        receivedSuffix:
          '”) has been received by our Kochkor directorate. Our secretary will contact you within 1 business day.',
        submitAnother: 'Submit another application',
        closeModal: 'Close window',
      },
    },
    location: {
      eyebrow: 'Location & Directions',
      title: 'Executive office in central Kochkor',
      modeAria: 'Map view mode',
      tabInteractive: 'Interactive Map',
      tabSchematic: 'Area Schematic',
      exactAddressLabel: 'Street Address',
      streetAddress: 'Kochkor village, B. Isakeev St., 25',
      regionAddress: 'House of Entrepreneurs · Naryn Region, Kyrgyz Republic, 722600',
      copyBtn: 'Copy address',
      copiedBtn: 'Address copied',
      coordsLabel: 'Coordinates',
      landmarkLabel: 'Landmarks & Access',
      landmarkText:
        'Central quarter of Kochkor, 350 meters from the Bishkek–Naryn–Torugart highway junction (180 km from Bishkek).',
      hoursLabel: 'Visitor Hours',
      hoursText: 'Mon–Fri, 09:00–18:00 · +996 (3535) 5-12-40',
      routesHeading: 'Open directions in external map',
      zoomLabels: { street: 'Street', center: 'Center', valley: 'Valley' },
      iframeTitle: 'Map of Kochkor Business Association — Kochkor, B. Isakeev St. 25',
      schematicTitle: 'District schematic · Kochkor, B. Isakeev St. 25',
      schematicScale: 'Scale: central quarter',
      schematicHighway: '← Bishkek (180 km) · A365 Highway · Orozbakov St. · Naryn (120 km) →',
      schematicStreet: 'B. Isakeev St.',
      schematicHouse: 'House of Entrepreneurs',
      schematicParking:
        'Visitor and member parking is available along the B. Isakeev St. frontage.',
      googleMapsQuery: 'Kochkor B. Isakeev 25 Kyrgyzstan',
    },
    footer: {
      description:
        'Non-profit association uniting entrepreneurs of Kochkor District, Naryn Region, Kyrgyz Republic.',
      sectionsTitle: 'Site Sections',
      contactsTitle: 'Directorate Contacts',
      address: '722600, Kochkor, B. Isakeev St. 25',
      regionLine: 'Kochkor District, Naryn Region, Kyrgyz Republic',
      copyright: '© 2019–2026 Kochkor Business Association. All rights reserved.',
      languageLabel: 'Language / Тил / Язык',
    },
  },
};
