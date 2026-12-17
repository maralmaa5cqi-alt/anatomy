import { Language } from '../types/anatomy';

export const UI_STRINGS: Record<
  Language,
  {
    brandTitle: string;
    nav: {
      home: string;
      exploded: string;
      lineup: string;
      catalog: string;
      purpose: string;
      quiz: string;
      tutor: string;
      notebook: string;
    };
    themeLabel: string;
    langToggleLabel: string;
    home: {
      badge: string;
      title: string;
      subtitle: string;
      startBtn: string;
      explodedBtn: string;
      lineupBtn: string;
      gameBtn: string;
      imageAlt: string;
      modulesHeading: string;
      explodedCardTitle: string;
      explodedCardDesc: string;
      lineupCardTitle: string;
      lineupCardDesc: string;
      openCardBtn: string;
    };
    atlas: {
      tabExploded: string;
      tabLineup: string;
      bgColorLabel: string;
      customColorLabel: string;
      labelsMode: string;
      boxesMode: string;
      cleanMode: string;
      zoomOut: string;
      zoomIn: string;
      resetZoom: string;
      imageLoadError: string;
      stripTitle: string;
      stripSearchPlaceholder: string;
      stripEmpty: string;
      explodedTitle: string;
      explodedSubtitle: string;
      lineupTitle: string;
      lineupSubtitle: string;
      chooseOrganLabel: string;
    };
    detail: {
      emptyTitle: string;
      emptyBody: string;
      simpleTab: string;
      detailedTab: string;
      simpleLabel: string;
      detailedLabel: string;
      systemOverviewBadge: string;
      functionsTitle: string;
      factsTitle: string;
      healthTipTitle: string;
      connectedTitle: string;
      diagramsTitle: string;
      diagramsLineupHint: string;
      expandBtn: string;
      closeBtn: string;
      clickTagHint: string;
      selectedPartLabel: string;
      allPartsLabel: string;
      studiedBadge: string;
      markStudied: string;
      unmarkStudied: string;
      prevOrgan: string;
      nextOrgan: string;
      askTutorBtn: string;
      addNoteBtn: string;
    };
    catalog: {
      title: string;
      subtitle: string;
      searchPlaceholder: string;
      allFilter: string;
      explodedFilter: string;
      lineupFilter: string;
      backBtn: string;
      emptyTitle: string;
      emptyHint: string;
      resetFilter: string;
      viewOnAtlas: string;
    };
    purpose: {
      heading: string;
      lead: string;
      cards: Array<{ title: string; body: string }>;
      ctaAtlas: string;
      ctaGame: string;
    };
    game: {
      title: string;
      subtitle: string;
      modeHuntTitle: string;
      modeHuntDesc: string;
      modeBlitzTitle: string;
      modeBlitzDesc: string;
      startHuntBtn: string;
      startBlitzBtn: string;
      scoreLabel: string;
      livesLabel: string;
      streakLabel: string;
      multiplierLabel: string;
      timerLabel: string;
      questionCounter: string;
      locateHint: string;
      locateInstruction: string;
      locatePicked: string;
      choiceHint: string;
      correctBanner: string;
      wrongBanner: string;
      timeoutBanner: string;
      nextBtn: string;
      finishBtn: string;
      playAgainBtn: string;
      switchModeBtn: string;
      backToAtlasBtn: string;
      finishedTitle: string;
      gameOverTitle: string;
      accuracyLabel: string;
      bestScoreLabel: string;
      rankTitle: string;
      ranks: {
        novice: string;
        explorer: string;
        master: string;
      };
      masterySectionTitle: string;
      masterySectionSubtitle: string;
      overallMasteryLabel: string;
      explodedMasteryLabel: string;
      lineupMasteryLabel: string;
      bestStreakLabel: string;
      organsUnit: string;
    };
    feedback: {
      title: string;
      subtitle: string;
      toggleBtn: string;
      ratingLabel: string;
      categoryLabel: string;
      categories: {
        image: string;
        explanation: string;
        game: string;
        other: string;
      };
      placeholder: string;
      submitBtn: string;
      thanksMsg: string;
      recentTitle: string;
    };
    tutor: {
      title: string;
      subtitle: string;
      contextPrefix: string;
      welcomeMsg: string;
      inputPlaceholder: string;
      sendBtn: string;
      sendingBtn: string;
      clearBtn: string;
      closeBtn: string;
      saveToNoteBtn: string;
      savedToNoteBadge: string;
      quickPrompts: string[];
      quickPromptsWithOrgan: (organName: string) => string[];
    };
    notebook: {
      title: string;
      subtitle: string;
      closeBtn: string;
      searchPlaceholder: string;
      newNoteTitle: string;
      titlePlaceholder: string;
      bodyPlaceholder: string;
      linkedOrganLabel: string;
      noOrganOption: string;
      saveBtn: string;
      updateBtn: string;
      cancelEditBtn: string;
      editBtn: string;
      deleteBtn: string;
      exportBtn: string;
      emptyTitle: string;
      emptyBody: string;
      countLabel: string;
    };
  }
> = {
  mn: {
    brandTitle: 'Хүний Биеийн Атлас',
    nav: {
      home: 'Нүүр',
      exploded: 'Задалсан бүтэц',
      lineup: '9 тогтолцоо',
      catalog: 'Нэрсийн сан',
      purpose: 'Зорилго',
      quiz: 'Мэдлэг шалгах',
      tutor: 'Туслах багш',
      notebook: 'Дэвтэр',
    },
    themeLabel: 'Өнгө',
    langToggleLabel: 'Англи',
    home: {
      badge: 'Хүний биеийн интерактив сургалтын атлас',
      title: 'Хүний биеийн бүтэц, тогтолцоог зураг дээрээс цогцоор нь судалъя',
      subtitle:
        'Задалсан бүтэц болон 9 тогтолцооны уялдааг энгийн, дэлгэрэнгүй тайлбартайгаар үзэж, туслах багшаас асуун, өөрийн дэвтэрт тэмдэглэж аваарай.',
      startBtn: 'Эхлэх',
      explodedBtn: 'Задалсан бүтэц',
      lineupBtn: '9 тогтолцоо',
      gameBtn: 'Мэдлэг шалгах',
      imageAlt: 'Хүний биеийн давхарга ба тогтолцооны цэвэр дүрслэл',
      modulesHeading: 'Үндсэн судалгааны хэсгүүд',
      explodedCardTitle: 'Задалсан бүтэц',
      explodedCardDesc:
        'Тархи, зүрх, уушги, элэг, бөөр, нүд, чих зэрэг 20 эрхтэн ба дотоод бүтцийг томруулж судална.',
      lineupCardTitle: '9 тогтолцоо',
      lineupCardDesc:
        'Арьс, булчин, араг яс, цусны эргэлт, мэдрэл, тунгалгийн 9 давхаргын уялдааг цогцоор нь харна.',
      openCardBtn: 'Нээж үзэх →',
    },
    atlas: {
      tabExploded: '1. Задалсан бүтэц',
      tabLineup: '2. 9 тогтолцооны эгнээ',
      bgColorLabel: 'Зургийн ар:',
      customColorLabel: 'Дурын өнгө',
      labelsMode: 'Талбар + Нэр',
      boxesMode: 'Зөвхөн хүрээ',
      cleanMode: 'Цэвэр',
      zoomOut: 'Жижигрүүлэх',
      zoomIn: 'Томруулах',
      resetZoom: 'Анхны хэмжээнд оруулах',
      imageLoadError: 'Зураг ачаалахад алдаа гарлаа. Дахин ачаална уу.',
      stripTitle: 'Энэ зураг дээрх бүх талбарууд',
      stripSearchPlaceholder: 'Талбар хайх...',
      stripEmpty: 'Хайлтад тохирох талбар олдсонгүй.',
      explodedTitle: 'Задалсан анатомийн бүтэц',
      explodedSubtitle: 'Эрхтний нэр эсвэл дүрс дээр дарж энгийн болон дэлгэрэнгүй тайлбарыг үзнэ үү',
      lineupTitle: 'Хүний биеийн 9 давхарга ба тогтолцоо',
      lineupSubtitle: 'Зураг дээрх хүн бүрийн тогтолцоо дээр дарж энгийн болон дэлгэрэнгүй тайлбарыг уншина уу',
      chooseOrganLabel: 'Эрхтэн сонгох',
    },
    detail: {
      emptyTitle: 'Зураг дээрх нэр эсвэл эрхтэн дээр дарна уу',
      emptyBody:
        'Дурын эрхтэн болон 9 тогтолцооны дүрс дээр дарахад энгийн ба дэлгэрэнгүй тайлбар, үүрэг, баримт болон нарийвчилсан зураг энд нээгдэнэ.',
      simpleTab: 'Энгийн тайлбар',
      detailedTab: 'Дэлгэрэнгүй тайлбар',
      simpleLabel: 'Ойлгомжтой хураангуй',
      detailedLabel: 'Анатомийн нарийвчилсан тайлбар',
      systemOverviewBadge: 'Биеийн тогтолцооны тайлбар',
      functionsTitle: 'Үндсэн үүрэг ба үйл ажиллагаа',
      factsTitle: 'Сонирхолтой баримт',
      healthTipTitle: 'Эрүүл мэндийн зөвлөмж',
      connectedTitle: 'Холбоотой эрхтэн ба тогтолцоо',
      diagramsTitle: 'Эрхтний нарийвчилсан зураг',
      diagramsLineupHint: 'Энэ тогтолцоонд хамаарах эрхтнүүдийн нарийвчилсан зураг',
      expandBtn: 'Томруулах',
      closeBtn: 'Хаах',
      clickTagHint: 'Зургийн шошго дээр дарж тайлбар харна уу',
      selectedPartLabel: 'Сонгосон хэсгийн тайлбар',
      allPartsLabel: 'Бүх бүрдэл хэсгүүд',
      studiedBadge: 'Судалсан',
      markStudied: 'Судалсан гэж тэмдэглэх',
      unmarkStudied: 'Судалсан гэж тэмдэглэсэн (Буцаах)',
      prevOrgan: 'Өмнөх',
      nextOrgan: 'Дараагийнх',
      askTutorBtn: 'Багшаас асуух',
      addNoteBtn: 'Дэвтэрт тэмдэглэх',
    },
    catalog: {
      title: 'Анатомийн нэрсийн сан',
      subtitle: 'Дурын эрхтэн болон тогтолцоон дээр дарж шууд зураг дээр нь нээнэ үү',
      searchPlaceholder: 'Монгол нэр болон тогтолцоогоор хайх...',
      allFilter: 'Бүгд',
      explodedFilter: 'Задалсан бүтэц',
      lineupFilter: '9 тогтолцоо',
      backBtn: 'Зураг руу буцах',
      emptyTitle: 'Хайлтад тохирох зүйл олдсонгүй',
      emptyHint: 'Өөр түлхүүр үгээр хайх эсвэл шүүлтүүрийг цэвэрлэнэ үү.',
      resetFilter: 'Бүх нэрсийг харуулах',
      viewOnAtlas: 'Зураг дээр харах →',
    },
    purpose: {
      heading: 'Энэхүү аппын зорилго',
      lead:
        'Хүний биеийн нарийн төвөгтэй бүтцийг гадаад нэр томьёоны саадгүйгээр эх хэлээрээ, мөн англи хэл дээр харьцуулан нүдээр харж ойлгоход зориулсан сургалтын интерактив орчин юм.',
      cards: [
        {
          title: 'Харааны ой санамжийг дэмжих',
          body: 'Задалсан эрхтэн болон 9 тогтолцооны давхарласан зураг дээр шууд дарж судалснаар эрхтний байрлал, хэмжээ, харилцан уялдааг бодитоор тогтооно.',
        },
        {
          title: 'Хоёр түвшний ойлгомжтой тайлбар',
          body: 'Анхан шатны уншигчдад зориулсан энгийн тайлбар болон гүнзгийрүүлэн судлагчдад зориулсан дэлгэрэнгүй анатомийн тайлбарыг хамтад нь багтаасан.',
        },
        {
          title: 'Тоглоомын аргаар мэдлэг бататгах',
          body: 'Оноо цуглуулах, дараалсан зөв хариултын үржүүлэгч болон хугацаатай эрхтэн олох сорил нь суралцах үйл явцыг уйтгаргүй, сонирхолтой болгоно.',
        },
        {
          title: 'Туслах багш ба тэмдэглэлийн дэвтэр',
          body: 'Ухаалаг туслах багшаас ойлгоогүй зүйлээ асууж, чухал санаа болон багшийн тайлбарыг өөрийн дэвтэрт хадгалан давтах боломжтой.',
        },
      ],
      ctaAtlas: 'Атлас үзэж эхлэх',
      ctaGame: 'Мэдлэг шалгах руу орох',
    },
    game: {
      title: 'Анатомийн мэдлэг шалгах тоглоом',
      subtitle: 'Зүрх алдалгүйгээр дарааллаа өсгөж, хамгийн өндөр оноогоо аваарай!',
      modeHuntTitle: 'Эрхтэн олох анчин',
      modeHuntDesc: 'Өгөгдсөн сэжүүрийн дагуу зураг дээрээс зөв эрхтэн ба тогтолцоог олж дарна.',
      modeBlitzTitle: 'Танин мэдэхүйн блиц',
      modeBlitzDesc: 'Хугацаатай асуултад хурдан зөв хариулж дарааллын үржүүлэгч цуглуулна.',
      startHuntBtn: 'Анчин тоглоом эхлэх',
      startBlitzBtn: 'Блиц сорил эхлэх',
      scoreLabel: 'Оноо',
      livesLabel: 'Амь',
      streakLabel: 'Дараалал',
      multiplierLabel: 'Үржүүлэгч',
      timerLabel: 'Хугацаа',
      questionCounter: 'Үе',
      locateHint: 'Зүүн талын зураг дээрх зөв эрхтэн дээр дарна уу',
      locateInstruction: 'Зураг дээрээс хариултад тохирох эрхтэн эсвэл тогтолцоог олж дарна уу.',
      locatePicked: 'Таны сонголтыг зураг дээр тэмдэглэлээ.',
      choiceHint: 'Хамгийн зөв хариултыг сонгоно уу',
      correctBanner: 'Гайхалтай! Зөв хариуллаа',
      wrongBanner: 'Алдаа гарлаа — зөв тайлбарыг уншина уу',
      timeoutBanner: 'Хугацаа дууслаа!',
      nextBtn: 'Дараагийн үе',
      finishBtn: 'Үр дүнг харах',
      playAgainBtn: 'Дахин тоглох',
      switchModeBtn: 'Өөр горим сонгох',
      backToAtlasBtn: 'Атлас руу буцах',
      finishedTitle: 'Мэдлэг шалгах тоглоом дууслаа!',
      gameOverTitle: 'Амь дууслаа — дахин оролдоорой!',
      accuracyLabel: 'Оновчтой хариулт',
      bestScoreLabel: 'Дээд оноо',
      rankTitle: 'Таны цол',
      ranks: {
        novice: 'Анатомийн эхлэн судлаач',
        explorer: 'Биеийн бүтцийн шинжээч',
        master: 'Анатомийн их мастер',
      },
      masterySectionTitle: 'Нийт эзэмшил ба ахиц',
      masterySectionSubtitle: 'Таны судалж тэмдэглэсэн эрхтэн, тогтолцооны ерөнхий үзүүлэлт',
      overallMasteryLabel: 'Нийт эзэмшил',
      explodedMasteryLabel: 'Задалсан бүтэц',
      lineupMasteryLabel: '9 тогтолцоо',
      bestStreakLabel: 'Хамгийн урт дараалал',
      organsUnit: 'эрхтэн',
    },
    feedback: {
      title: 'Сорилын дараах санал хүсэлт',
      subtitle: 'Мэдлэг шалгах сорил хэр санагдсан бэ? Сэтгэгдлээ үлдээгээрэй',
      toggleBtn: 'Санал илгээх',
      ratingLabel: 'Үнэлгээ',
      categoryLabel: 'Сэдэв',
      categories: {
        image: 'Зураг',
        explanation: 'Тайлбар',
        game: 'Тоглоом',
        other: 'Бусад',
      },
      placeholder: 'Таны санал, сэтгэгдэл...',
      submitBtn: 'Илгээх',
      thanksMsg: 'Баярлалаа! Таны санал хүсэлтийг амжилттай бүртгэлээ.',
      recentTitle: 'Илгээсэн саналууд',
    },
    tutor: {
      title: 'Ухаалаг туслах багш',
      subtitle: 'Анатомийн асуултад тань шууд тайлбар өгнө',
      contextPrefix: 'Одоо үзэж буй сэдэв:',
      welcomeMsg:
        'Сайн байна уу! Би таны хүний биеийн анатомийн туслах багш байна. Аль ч эрхтэн, тогтолцооны тухай асуугаарай.',
      inputPlaceholder: 'Асуултаа бичнэ үү (жишээ нь: Зүрх яагаад тасралтгүй ажилладаг вэ?)...',
      sendBtn: 'Илгээх',
      sendingBtn: 'Бодож байна...',
      clearBtn: 'Цэвэрлэх',
      closeBtn: 'Хаах',
      saveToNoteBtn: 'Дэвтэрт хадгалах',
      savedToNoteBadge: 'Дэвтэрт хадгаллаа',
      quickPrompts: [
        'Хүний биеийн гол тогтолцоонуудыг энгийнээр тайлбарлаач',
        'Зүрх ба уушги хоёр хэрхэн хамтран ажилладаг вэ?',
        'Ой санамжаа сайжруулах эрүүл дадал юу вэ?',
      ],
      quickPromptsWithOrgan: (organName: string) => [
        `${organName}-ийг маш энгийн жишээгээр тайлбарлаач`,
        `${organName}-ийг эрүүл байлгах гол зөвлөгөө юу вэ?`,
        `${organName}-ийн тухай сонирхолтой баримт ба асуулт зохиож өгөөч`,
      ],
    },
    notebook: {
      title: 'Миний тэмдэглэлийн дэвтэр',
      subtitle: 'Хэрэгтэй мэдээлэл, багшийн зөвлөгөөгөө энд хадгалаарай',
      closeBtn: 'Хаах',
      searchPlaceholder: 'Тэмдэглэл хайх...',
      newNoteTitle: 'Шинэ тэмдэглэл бичих',
      titlePlaceholder: 'Гарчиг (жишээ нь: Зүрхний гол үүрэг)...',
      bodyPlaceholder: 'Өөрийн ойлгосон гол санаа, сануулгаа бичнэ үү...',
      linkedOrganLabel: 'Холбогдох эрхтэн (заавал биш)',
      noOrganOption: 'Ерөнхий тэмдэглэл',
      saveBtn: 'Тэмдэглэл хадгалах',
      updateBtn: 'Шинэчлэх',
      cancelEditBtn: 'Болих',
      editBtn: 'Засах',
      deleteBtn: 'Устгах',
      exportBtn: 'Файл татах',
      emptyTitle: 'Дэвтэрт одоогоор тэмдэглэл алга байна',
      emptyBody: 'Дээрх маягтаар тэмдэглэл бичих эсвэл туслах багшийн хариултыг шууд хадгалаарай.',
      countLabel: 'тэмдэглэл',
    },
  },
  en: {
    brandTitle: 'Human Anatomy Atlas',
    nav: {
      home: 'Home',
      exploded: 'Exploded View',
      lineup: '9 Body Systems',
      catalog: 'Catalog',
      purpose: 'Purpose',
      quiz: 'Knowledge Game',
      tutor: 'AI Tutor',
      notebook: 'Notebook',
    },
    themeLabel: 'Theme',
    langToggleLabel: 'Монгол',
    home: {
      badge: 'Interactive Human Anatomy Learning Atlas',
      title: 'Explore the Human Body Layer by Layer',
      subtitle:
        'Explore the Exploded View and 9 Body Systems with Simple and Detailed explanations, ask the AI Anatomy Tutor anything, and save your key takeaways in your Study Notebook.',
      startBtn: 'Start',
      explodedBtn: 'Exploded View',
      lineupBtn: '9 Body Systems',
      gameBtn: 'Knowledge Game',
      imageAlt: 'Full human body anatomical systems illustration',
      modulesHeading: 'Core Interactive Views',
      explodedCardTitle: 'Exploded View',
      explodedCardDesc:
        'Inspect 20 separated organs and close-up anatomical diagrams including brain, heart, lungs, liver, kidneys, eye, and ear.',
      lineupCardTitle: '9 Body Systems',
      lineupCardDesc:
        'See how skin, muscles, skeleton, nerves, circulation, and lymphatics layer together from outside in.',
      openCardBtn: 'Open view →',
    },
    atlas: {
      tabExploded: '1. Exploded Anatomy',
      tabLineup: '2. 9 Body Systems',
      bgColorLabel: 'Canvas:',
      customColorLabel: 'Custom',
      labelsMode: 'Fields + Labels',
      boxesMode: 'Boxes Only',
      cleanMode: 'Clean View',
      zoomOut: 'Zoom out',
      zoomIn: 'Zoom in',
      resetZoom: 'Reset zoom',
      imageLoadError: 'Could not load image. Please reload.',
      stripTitle: 'All items in this view',
      stripSearchPlaceholder: 'Filter items...',
      stripEmpty: 'No matching items found.',
      explodedTitle: 'Exploded Human Anatomy',
      explodedSubtitle: 'Click any organ or label plate for Simple and Detailed explanations plus diagrams',
      lineupTitle: '9 Human Body System Layers',
      lineupSubtitle: 'Click any human layer figure to explore Simple and Detailed system explanations',
      chooseOrganLabel: 'Select organ',
    },
    detail: {
      emptyTitle: 'Click any organ or system on the image',
      emptyBody:
        'Select any organ or one of the 9 body system figures to view Simple and Detailed explanations, functions, facts, and interactive diagrams.',
      simpleTab: 'Simple Explanation',
      detailedTab: 'Detailed Explanation',
      simpleLabel: 'Easy-to-Read Summary',
      detailedLabel: 'In-Depth Anatomical Breakdown',
      systemOverviewBadge: 'Body System Overview',
      functionsTitle: 'Key Functions',
      factsTitle: 'Did You Know?',
      healthTipTitle: 'Health Tip',
      connectedTitle: 'Connected Organs & Systems',
      diagramsTitle: 'Close-up Organ Diagram',
      diagramsLineupHint: 'Related organ diagrams within this system',
      expandBtn: 'Expand',
      closeBtn: 'Close',
      clickTagHint: 'Click any label on the diagram to inspect',
      selectedPartLabel: 'Selected Part',
      allPartsLabel: 'All Components',
      studiedBadge: 'Studied',
      markStudied: 'Mark as Studied',
      unmarkStudied: 'Marked Studied (Undo)',
      prevOrgan: 'Previous',
      nextOrgan: 'Next',
      askTutorBtn: 'Ask AI Tutor',
      addNoteBtn: 'Add to Notebook',
    },
    catalog: {
      title: 'Anatomy Directory',
      subtitle: 'Click any entry to jump directly to it on the interactive atlas',
      searchPlaceholder: 'Search by name or system...',
      allFilter: 'All',
      explodedFilter: 'Exploded View',
      lineupFilter: '9 Systems',
      backBtn: 'Back to Atlas',
      emptyTitle: 'No matching anatomy entries found',
      emptyHint: 'Try another search term or clear the filter.',
      resetFilter: 'Show All Entries',
      viewOnAtlas: 'View on atlas →',
    },
    purpose: {
      heading: 'Purpose of This Atlas',
      lead:
        'Designed to make human anatomy approachable and engaging through layered visual diagrams, clear Simple and Detailed explanations, an AI Anatomy Tutor, and personal study notes.',
      cards: [
        {
          title: 'Visual Spatial Understanding',
          body: 'Interactive exploded views and the 9-layer body system lineup help learners see exactly where organs sit and how systems overlap.',
        },
        {
          title: 'Simple & Detailed Learning Tiers',
          body: 'Every organ and system offers a plain-language Simple overview alongside a Detailed anatomical breakdown for deeper study.',
        },
        {
          title: 'Gamified Knowledge Retention',
          body: 'Timed hunts, combo multipliers, and blitz questions transform memorization into an active, rewarding game.',
        },
        {
          title: 'AI Anatomy Tutor & Study Notebook',
          body: 'Ask the AI Tutor follow-up questions anytime and save key answers or personal study reminders directly into your Study Notebook.',
        },
      ],
      ctaAtlas: 'Start Exploring',
      ctaGame: 'Play Knowledge Game',
    },
    game: {
      title: 'Anatomy Challenge Game',
      subtitle: 'Build combo streaks, protect your 3 lives, and climb to Anatomy Master!',
      modeHuntTitle: 'Visual Organ Hunt',
      modeHuntDesc: 'Read the clue and click the matching organ or system directly on the interactive atlas.',
      modeBlitzTitle: 'Anatomy Speed Blitz',
      modeBlitzDesc: 'Answer rapid-fire anatomy questions before the timer runs out to earn combo multipliers.',
      startHuntBtn: 'Start Visual Hunt',
      startBlitzBtn: 'Start Speed Blitz',
      scoreLabel: 'Score',
      livesLabel: 'Lives',
      streakLabel: 'Streak',
      multiplierLabel: 'Combo',
      timerLabel: 'Time',
      questionCounter: 'Round',
      locateHint: 'Click the target organ on the left atlas',
      locateInstruction: 'Find and click the matching organ or body system directly on the illustration.',
      locatePicked: 'Your selection has been highlighted on the atlas.',
      choiceHint: 'Pick the correct answer',
      correctBanner: 'Awesome! Correct answer',
      wrongBanner: 'Not quite — read the explanation below',
      timeoutBanner: 'Time is up!',
      nextBtn: 'Next Round',
      finishBtn: 'See Results',
      playAgainBtn: 'Play Again',
      switchModeBtn: 'Change Game Mode',
      backToAtlasBtn: 'Back to Atlas',
      finishedTitle: 'Challenge Complete!',
      gameOverTitle: 'Out of Lives — Try Again!',
      accuracyLabel: 'Accuracy',
      bestScoreLabel: 'Best Score',
      rankTitle: 'Your Rank',
      ranks: {
        novice: 'Anatomy Apprentice',
        explorer: 'Body Systems Explorer',
        master: 'Grand Anatomy Master',
      },
      masterySectionTitle: 'Overall Mastery & Progress',
      masterySectionSubtitle: 'Summary of organs and body systems you have marked as studied',
      overallMasteryLabel: 'Overall Mastery',
      explodedMasteryLabel: 'Exploded View',
      lineupMasteryLabel: '9 Body Systems',
      bestStreakLabel: 'Best Streak',
      organsUnit: 'items',
    },
    feedback: {
      title: 'Post-Challenge Feedback',
      subtitle: 'How did the quiz feel? Share your thoughts after completing the challenge',
      toggleBtn: 'Send Feedback',
      ratingLabel: 'Rating',
      categoryLabel: 'Topic',
      categories: {
        image: 'Images',
        explanation: 'Explanations',
        game: 'Game',
        other: 'Other',
      },
      placeholder: 'Write your feedback or suggestion...',
      submitBtn: 'Submit',
      thanksMsg: 'Thank you! Your feedback has been saved.',
      recentTitle: 'Submitted Feedback',
    },
    tutor: {
      title: 'AI Anatomy Tutor',
      subtitle: 'Ask any question about organs, systems, or health',
      contextPrefix: 'Current topic:',
      welcomeMsg:
        'Hello! I am your Anatomy Tutor. Ask me anything about an organ, body system, or how they work together.',
      inputPlaceholder: 'Ask a question (e.g., Why does the heart beat nonstop?)...',
      sendBtn: 'Ask',
      sendingBtn: 'Thinking...',
      clearBtn: 'Clear',
      closeBtn: 'Close',
      saveToNoteBtn: 'Save to Notebook',
      savedToNoteBadge: 'Saved to Notebook',
      quickPrompts: [
        'Explain the major human body systems simply',
        'How do the heart and lungs work together?',
        'What daily habits keep the brain sharp?',
      ],
      quickPromptsWithOrgan: (organName: string) => [
        `Explain ${organName} with a simple everyday analogy`,
        `What are the best habits to keep ${organName} healthy?`,
        `Give me one surprising fact and a quick quiz about ${organName}`,
      ],
    },
    notebook: {
      title: 'Study Notebook',
      subtitle: 'Save personal notes, reminders, and AI Tutor explanations',
      closeBtn: 'Close',
      searchPlaceholder: 'Search notes...',
      newNoteTitle: 'Write a New Note',
      titlePlaceholder: 'Title (e.g., Heart Chambers)...',
      bodyPlaceholder: 'Write key takeaways, mnemonics, or questions...',
      linkedOrganLabel: 'Linked Organ (optional)',
      noOrganOption: 'General Note',
      saveBtn: 'Save Note',
      updateBtn: 'Update Note',
      cancelEditBtn: 'Cancel',
      editBtn: 'Edit',
      deleteBtn: 'Delete',
      exportBtn: 'Download .txt',
      emptyTitle: 'Your notebook is empty',
      emptyBody: 'Write a note above or click "Save to Notebook" on any AI Tutor answer.',
      countLabel: 'notes',
    },
  },
};
