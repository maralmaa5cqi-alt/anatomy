import { OrganMetric } from '../types/anatomy';

export interface OrganSimpleDetailedMn {
  simpleMn: string;
  detailedMn: string;
}

export interface OrganEnglishEntry {
  nameEn: string;
  shortNameEn?: string;
  systemEn: string;
  simpleEn: string;
  detailedEn: string;
  functionsEn: string[];
  factsEn: string[];
  metricsEn: OrganMetric[];
  healthTipEn: string;
  posterTitleEn?: string;
  posterDescEn?: string;
}

export interface StaticPlateEnglish {
  titleEn: string;
  linesEn: string[];
}

export interface ExtraQuizEntry {
  id: string;
  atlasId: 'exploded' | 'lineup';
  mode: 'locate' | 'multiple-choice';
  promptMn: string;
  promptEn: string;
  targetOrganId: string;
  correctOptionId?: string;
  options?: Array<{ id: string; labelMn: string; labelEn: string }>;
  explanationMn: string;
  explanationEn: string;
}

export const SIMPLE_DETAILED_MN: Record<string, OrganSimpleDetailedMn> = {
  'exp-skull': {
    simpleMn: 'Тархи болон нүд, чих зэрэг мэдрэхүйн эрхтнийг гаднын цохилтоос хамгаалдаг хатуу ясан хайрцаг.',
    detailedMn: 'Гавлын яс нь хоорондоо хөдөлгөөнгүй заадлаар нийлсэн 22 яснаас (8 гавлын хайрцгийн яс, 14 нүүрний яс) бүтдэг. Доод эрүү бол зажлах, ярихад зориулагдсан цорын ганц хөдөлгөөнтэй яс бөгөөд суурийн их нүхээр нугас тархитай холбогдоно.',
  },
  'exp-brain': {
    simpleMn: 'Бидний бодол, ой санамж, сэтгэл хөдлөл, хөдөлгөөн бүрийг удирддаг биеийн төв компьютер.',
    detailedMn: 'Их тархи (хоёр бөмбөлөг), бага тархи (тэнцвэр ба зохицуулалт), тархины багана (амьсгал, зүрхний цохилт) гэсэн 3 үндсэн хэсгээс бүрдэнэ. ~86 тэрбум мэдрэлийн эс синапсаар дамжуулан цахилгаан-химийн дохио солилцдог.',
  },
  'exp-eyes': {
    simpleMn: 'Гэрлийг хүлээн авч, өнгө хэлбэр дүрсийг тархинд дамжуулан харах боломжийг олгодог эрхтэн.',
    detailedMn: 'Нүдний алим нь эвэрлэг бүрхүүл, солонгон бүрхүүл, болор, шилэнцэр бие болон гэрэл мэдрэгч торлог бүрхэвч гэсэн нарийн оптик давхаргуудаас тогтоно. Савханцар эс бүдэг гэрлийг, лонхонцор эс өнгийг ялгаж харааны мэдрэлээр дамжуулна.',
  },
  'exp-teeth': {
    simpleMn: 'Хоолыг тасдаж жижиглэх шүд, амталж холих хэл болон залгих үйл явцыг эхлүүлдэг амны хөндий.',
    detailedMn: 'Насанд хүрсэн хүн 32 шүдтэй (үүдэн, соёо, бага араа, их араа). Паалан нь гидроксиапатит талстаас тогтох хамгийн хатуу эд бол хэл нь 8 хос булчин, олон мянган амтлах булцуугаар хоол боловсруулалтын эхний шатыг гүйцэтгэнэ.',
  },
  'exp-lungs': {
    simpleMn: 'Амьсгалсан агаараас хүчилтөрөгчийг цусанд оруулж, нүүрсхүчлийн хийг гадагшлуулдаг хос эрхтэн.',
    detailedMn: 'Баруун уушги 3 дэлбэнтэй, зүүн уушги зүрхэнд зай гаргахын тулд 2 дэлбэнтэй. Гуурсан хоолой нь сая сая бичил цулцан болж салаалах бөгөөд цулцангийн нийт хий солилцох талбай ~70 м² орчим хүрдэг.',
  },
  'exp-liver': {
    simpleMn: 'Цусыг хоргүйжүүлж, өөх тос задлах цөс үүсгэн, энерги нөөцөлдөг хамгийн том дотоод эрхтэн.',
    detailedMn: 'Хэвлийн баруун дээд хэсэгт өрцний доор байрлах баруун, зүүн дэлбэнгээс тогтоно. Хаалган венээр хоол боловсруулах замаас ирсэн бүх цусыг шүүж, уураг нийлэгжүүлэн, глюкозыг гликоген болгон хадгалдаг.',
  },
  'exp-kidneys': {
    simpleMn: 'Цуснаас илүүдэл ус, давс болон хорт хаягдлыг шүүж шээс үүсгэдэг шош хэлбэрийн хос эрхтэн.',
    detailedMn: 'Бөөр нь гадна холтослог ба дотор тархилаг давхаргаас бүрдэх ба нефрон хэмээх 1 сая орчим шүүлтүүртэй. Хоногт ~180 литр анхдагч шингэн шүүж, хэрэгтэй эрдсийг эргүүлэн шингээж 1.5 литр шээс ялгаруулна.',
  },
  'exp-skeletal': {
    simpleMn: 'Хүний биеийг босоо тулж, зүрх уушги тархийг хамгаалан ясны чөмгөнд цус үүсгэдэг 206 ясны хүрээ.',
    detailedMn: 'Тэнхлэгийн араг яс (гавал, нуруу, цээжний хэнхэрцэг — 80 яс) болон мөчний араг яснаас (126 яс) бүрдэнэ. Яс нь коллаген утас ба кальцийн фосфатаас тогтох амьд эд бөгөөд тасралтгүй шинэчлэгддэг.',
  },
  'exp-muscular': {
    simpleMn: 'Хөдөлгөөн хийх, юм өргөх, зогсох тэнцвэрийг хадгалан биеийн дулаан үүсгэдэг 600 гаруй булчин.',
    detailedMn: 'Араг ясны хөндлөн судалт булчин, дотор эрхтний гөлгөр булчин, зүрхний булчин гэж ангилна. Булчингийн ширхэг дэх актин ба миозин уургууд гулсан агшиж ясыг шөрмөсөөр дамжуулан хөдөлгөнө.',
  },
  'exp-ear': {
    simpleMn: 'Дуу авиаг сонсож, алхах эргэлдэх үед биеийн тэнцвэрийг мэдэрдэг нарийн мэдрэхүйн эрхтэн.',
    detailedMn: 'Гадна чих (дэлбээ, суваг), дунд чих (хэнгэргэн хальс, алх, дөш, дөрөө яс), дотор чих (эмгэн хумс, гурван хагас дугуй суваг) гэсэн 3 бүсээс тогтоно. Эмгэн хумс дууг мэдрэлийн дохио болгож, хагас дугуй суваг тэнцвэрийг мэдэрнэ.',
  },
  'exp-spine': {
    simpleMn: 'Толгой, их биеийг тулж, дотор нь нугасыг аюулгүй хамгаалдаг уян хатан нурууны ясан багана.',
    detailedMn: 'Хүзүүний 7, цээжний 12, бүсэлхийн 5, ууцны 5 нийлсэн, ахар сүүлний 4 нийлсэн буюу нийт 33–34 нугаламаас бүрдэнэ. Нугалам хоорондын мөгөөрсөн жийргэвч доргилтыг шингээж нугасыг хамгаална.',
  },
  'exp-muscles': {
    simpleMn: 'Инээмсэглэх, ярих, гарыг өргөх, гүйх зэрэг бүх хөдөлгөөнийг биелүүлдэг уян хатан булчингийн багцууд.',
    detailedMn: 'Нүүрний мимикийн булчингууд арьсанд шууд бэхлэгдэж сэтгэл хөдлөл илэрхийлдэг бол мөчний хоёр толгойт, гурван толгойт булчингууд эсрэг чиглэлд хослон ажиллаж үеийг нарийн удирддаг.',
  },
  'exp-heart': {
    simpleMn: 'Бүх бие рүү цус шахаж, амьдралын турш тасралтгүй ажилладаг булчинлаг шахуурга эрхтэн.',
    detailedMn: 'Баруун зүүн тосгуур, ховдол гэсэн 4 тасалгаа ба 4 хавхлагаас бүтнэ. Хана нь эндокард, зузаан миокард, эпикард давхаргатай ба өөрийн синус зангилаанаас цахилгаан импульс үүсгэж хэмнэлтэй агшина.',
  },
  'exp-nerves': {
    simpleMn: 'Тархи ба биеийн хэсгүүдийн хооронд цахилгаан дохиог хормын зуур дамжуулагч мэдрэлийн сүлжээ.',
    detailedMn: 'Төв мэдрэлээс салаалах 12 хос гавлын ба 31 хос нугасны мэдрэл бүх биеийг хэрнэ. Миелин бүрхүүлтэй мэдрэлийн ширхгүүд секундэд 120 метр хүртэл хурдаар мэдрэхүй ба хөдөлгөөний дохиог дамжуулна.',
  },
  'exp-blood-vessels': {
    simpleMn: 'Цэвэр болон бохир цусыг зүрхнээс эд эс бүрд хүргэж буцаан зөөдөг судасны зам сүлжээ.',
    detailedMn: 'Зузаан ханатай артери цэвэр цусыг эд рүү зөөж, нимгэн ханатай хялгасан судсаар хий ба шим тэжээл солилцоно. Харин хавхлагатай венийн судас цусыг зүрх рүү буцаан авчирдаг.',
  },
  'exp-stomach': {
    simpleMn: 'Идсэн хоолыг түр хадгалж, ходоодны шүүсээр хайлуулан жижиглэдэг уян уут хэлбэрийн эрхтэн.',
    detailedMn: 'Өлөн үед агшиж, хоол ороход 1.5–2 литр хүртэл сунана. Ханын гурван давхар булчин хоолыг хутгаж, давсны хүчил ба пепсин ферментээр уургийг анхлан задалж химус болгоно.',
  },
  'exp-intestines': {
    simpleMn: 'Хоолноос шим тэжээл, аминдэм, усыг цусанд шингээж үлдэгдлийг гадагшлуулахад бэлтгэдэг хоолой.',
    detailedMn: 'Нарийн гэдэс (~6 м: дээрх гэдэс, цутгалан, өлөн гэдэс) сая сая цэлмэнгээр шим тэжээлийг шингээх бол бүдүүн гэдэс (~1.5 м) ус, эрдэс шингээж ашигтай бичил биетний тусламжтай өтгөн үүсгэнэ.',
  },
  'exp-bladder': {
    simpleMn: 'Бөөрнөөс ирсэн шээсийг гадагшлах хүртэл түр хуримтлуулж хадгалдаг булчинлаг уут.',
    detailedMn: 'Бага аарцгийн хөндийд байрлах шилжилтийн хучуур эд ба детрузор булчинтай эрхтэн. 300–500 мл шээс хуримтлагдахад суналтын рецептор тархинд дохио өгч шээс гадагшлуулах рефлекс өдөөнө.',
  },
  'exp-body-systems': {
    simpleMn: 'Хүний биеийг амьд, эрүүл байлгахын тулд хамтран ажилладаг 10 үндсэн тогтолцооны нэгдэл.',
    detailedMn: 'Тулгуур хөдөлгөөн (араг яс, булчин), удирдлага тээвэрлэлт (мэдрэл, дотоод шүүрэл, цусны эргэлт), бодисын солилцоо ба хамгаалалт (амьсгал, хоол боловсруулах, ялгаруулах, тунгалаг, бүрхүүл) бүгд харилцан хамааралтай ажиллана.',
  },
  'exp-fun-facts': {
    simpleMn: 'Хүний биеийн чадавхыг харуулах шинжлэх ухааны гайхамшигт тоон үзүүлэлтүүд.',
    detailedMn: '37 их наяд эс, 96,000 км судас, хоногт 100,000 зүрхний цохилт, 20,000 амьсгал болон 206 яс нь хүний бие хэрхэн нарийн зохион байгуулалттай ажилладгийг баталдаг.',
  },
  // 9 BODY SYSTEMS (Fixed: dedicated clear Simple & Detailed system explanations!)
  'lin-integumentary': {
    simpleMn: 'Биеийг гаднаас нь бүрхэж, халуун хүйтэн болон нян бактериас хамгаалдаг арьс, үс, хумсны тогтолцоо.',
    detailedMn: 'Эпидермис (өнгөн давхарга), дермис (жинхэнэ арьс — судас, мэдрэл, хөлс тосны булчирхай), гиподермис (арьсан доорх өөхөн эд) гэсэн 3 давхаргаас бүрдэнэ. Дулаан зохицуулж, Д аминдэм нийлэгжүүлэн хүрэлцэх мэдрэмж өгнө.',
  },
  'lin-muscular': {
    simpleMn: 'Хүний биеийг алхах, гүйх, юм өргөх, амьсгалах бүх хөдөлгөөнөөр хангадаг булчингийн тогтолцоо.',
    detailedMn: 'Шууд хөдөлгөөн гүйцэтгэх 640 орчим араг ясны булчин ба шөрмөсөөс бүрдэнэ. Булчин бүхэн цусны судсаар хүчилтөрөгч авч, мэдрэлийн импульсээр агшиж ясыг үеэр нь эргүүлэн хөдөлгөхөөс гадна биеийн дулааны 85%-ийг үүсгэнэ.',
  },
  'lin-visceral-cavity': {
    simpleMn: 'Цээж болон хэвлийн хөндийн дотор эрхтнүүдийг аюулгүй багтааж, хальсаар тусгаарладаг орон зайн бүтэц.',
    detailedMn: 'Өрц булчин цээжний хөндий (зүрх, уушги) ба хэвлийн хөндийг (элэг, ходоод, гэдэс) тусгаарлана. Эрхтнүүд гялтан ба цээжний хальсаар бүрхэгдсэн тул амьсгал болон хоол боловсруулах хөдөлгөөний үед хоорондоо үрэлдэхгүй гулсана.',
  },
  'lin-skeletal': {
    simpleMn: 'Биеийн босоо тулгуур болж, дотор чухал эрхтнүүдийг хамгаалдаг 206 ясны нэгдсэн тогтолцоо.',
    detailedMn: 'Гавал, нурууны багана, 12 хос хавирга, дээд доод мөч болон аарцгийн яснуудаас бүрдэнэ. Амьд эд болох яс нь биеийн хэлбэрийг тогтоохоос гадна чөмгөндөө цусны эс үйлдвэрлэж, кальци фосфорыг нөөцөлдөг.',
  },
  'lin-joints': {
    simpleMn: 'Яснуудыг хооронд нь холбож, уян хатан нугарч хөдлөх боломж олгодог нуруу, үе ба холбоосын тогтолцоо.',
    detailedMn: '33–34 нугалам, мөгөөрсөн жийргэвч, 360 орчим үе болон ширхэгт холбоосууд багтана. Үений гадаргуу гөлгөр мөгөөрс ба синовиал шингэнээр тослогддог тул үрэлтгүй хөдөлж, нурууны муруй доргилтыг сааруулна.',
  },
  'lin-circulatory': {
    simpleMn: 'Зүрх ба бүх биеэр тарсан артери, венийн судсаар хүчилтөрөгч, шим тэжээлийг зөөдөг тогтолцоо.',
    detailedMn: 'Зүрхний шахуургын хүчээр цус их ба бага эргэлтийн замаар ~96,000 км судасны сүлжээг 45–60 секундэд нэг тойрдог. Улаан өнгөт артери эдэд хүчилтөрөгч хүргэж, хөх өнгөт вен хаягдал хийг буцаан авчирна.',
  },
  'lin-nervous': {
    simpleMn: 'Тархи, нугас болон бүх биеэр тарсан мэдрэлийн утсаар дохио дамжуулж биеийг удирддаг тогтолцоо.',
    detailedMn: 'Төв мэдрэлийн тогтолцоо (уураг тархи, нугас) болон захын мэдрэлийн тогтолцооноос (~86 тэрбум нейрон) тогтоно. Мэдрэхүйн дохиог хүлээн авч боловсруулаад, булчин ба дотор эрхтэнд секундийн дотор хариу тушаал өгнө.',
  },
  'lin-lymphatic': {
    simpleMn: 'Биеийн илүүдэл шингэнийг цэвэрлэж, нян вирусээс хамгаалан дархлааг бүрдүүлдэг тогтолцоо.',
    detailedMn: 'Тунгалгийн судас, 500–600 тунгалгийн зангилаа, дэлүү, сэрээ булчирхай ба гүйлсэн булчирхайнаас бүтнэ. Зүрх шиг шахуургагүй тул булчин агшилтаар урагшилж, эдээс илүүдэл шингэн ба хорт бодисыг шүүж цусанд буцаана.',
  },
  'lin-viscera': {
    simpleMn: 'Амьсгал авах, хоол боловсруулах, шим тэжээл шингээх ажлыг гүйцэтгэдэг дотор эрхтнүүдийн багц.',
    detailedMn: 'Цээж ба хэвлийн доторх мөгөөрсөн хоолой, уушги, элэг, цөсний хүүдий, ходоод, нарийн бүдүүн гэдсийг хамруулна. Гаднаас орж ирэх агаар ба хоол хүнсийг хүчилтөрөгч болон эсийн энерги болгон хувиргадаг амин чухал цогцолбор.',
  },
};

export const EN_POSTER_PLATES: Record<string, StaticPlateEnglish> = {
  'poster-header': {
    titleEn: 'EXPLODED VIEW HUMAN BODY',
    linesEn: [
      'The human body is an extraordinary integration of systems',
      'working together to keep us alive, healthy, and moving.',
    ],
  },
  'poster-systems-box': {
    titleEn: 'BODY SYSTEMS',
    linesEn: [
      '• Skeletal System — Support & Protection',
      '• Muscular System — Movement & Heat',
      '• Nervous System — Control & Signals',
      '• Circulatory System — Transport',
      '• Respiratory System — Gas Exchange',
      '• Digestive System — Nutrition',
      '• Urinary System — Filtration',
      '• Lymphatic & Integumentary — Defense',
    ],
  },
  'poster-facts-box': {
    titleEn: 'FUN FACTS',
    linesEn: [
      '• Your body has ~37 trillion living cells.',
      '• Your heart beats ~100,000 times a day.',
      '• Adults have 206 bones in total.',
      '• Blood vessels stretch ~96,000 km.',
      '• Skin is your largest organ.',
      '• You breathe ~20,000 times per day.',
      '• Small intestine is ~6 meters long.',
    ],
  },
  'poster-key-box': {
    titleEn: 'LEGEND KEY',
    linesEn: ['Bone · Muscle · Artery · Vein · Nerve · Cartilage'],
  },
};

export const EN_ATLAS_ITEMS: Record<string, OrganEnglishEntry> = {
  'exp-skull': {
    nameEn: 'Skull',
    shortNameEn: 'Skull',
    systemEn: 'Skeletal System',
    simpleEn: 'A strong bony case that protects your brain and sense organs from injury.',
    detailedEn: 'Composed of 22 bones (8 cranial bones forming the braincase and 14 facial bones) fused by immovable sutures, plus the movable mandible (lower jaw) used for chewing and speech.',
    functionsEn: [
      'Shields the brain from external impacts and trauma.',
      'Forms protective sockets for the eyes, ears, nose, and mouth.',
      'Supports facial muscles and jaw movement during chewing and speaking.',
    ],
    factsEn: [
      'A newborn skull has soft spots (fontanelles) so the brain can grow rapidly.',
      'The mandible is the only movable bone in the entire skull.',
    ],
    metricsEn: [
      { label: 'Total Bones', value: '22 bones' },
      { label: 'Cranial / Facial', value: '8 / 14' },
    ],
    healthTipEn: 'Always wear a certified helmet during cycling, skating, or contact sports.',
    posterTitleEn: 'SKULL',
    posterDescEn: 'Protects the brain and shapes the head.',
  },
  'exp-brain': {
    nameEn: 'Brain',
    shortNameEn: 'Brain',
    systemEn: 'Nervous System',
    simpleEn: 'Your body’s command center controlling thoughts, memory, emotions, and movement.',
    detailedEn: 'Divided into the cerebrum (cognition and sensory processing), cerebellum (balance and coordination), and brainstem (vital heart rate and breathing). Houses ~86 billion interconnected neurons.',
    functionsEn: [
      'Processes sensory input from vision, hearing, touch, taste, and smell.',
      'Plans and coordinates voluntary movement and balance.',
      'Regulates heart rhythm, breathing, and sleep-wake cycles.',
    ],
    factsEn: [
      'Although ~2% of body weight, the brain uses ~20% of the body’s oxygen.',
      'Brain tissue itself has no pain receptors.',
    ],
    metricsEn: [
      { label: 'Neurons', value: '~86 billion' },
      { label: 'Average Mass', value: '1.3–1.4 kg' },
    ],
    healthTipEn: 'Get 7–9 hours of quality sleep and stay mentally active to strengthen neural pathways.',
    posterTitleEn: 'BRAIN',
    posterDescEn: 'Controls thoughts, memory, and movement.',
  },
  'exp-eyes': {
    nameEn: 'Eyes',
    shortNameEn: 'Eyes',
    systemEn: 'Sensory Organs',
    simpleEn: 'Light-sensing organs that capture images and send visual signals to the brain.',
    detailedEn: 'Light enters through the cornea and pupil, is focused by the lens onto the retina’s rods (low light) and cones (color), and travels via the optic nerve to the visual cortex.',
    functionsEn: [
      'Bends and focuses light onto the light-sensitive retina.',
      'Distinguishes millions of color shades and fine spatial depth.',
      'Protects the surface with blinking eyelids and antibacterial tears.',
    ],
    factsEn: [
      'The eye’s extraocular muscles are among the fastest-reacting muscles in the body.',
      'You blink roughly 15–20 times per minute to keep the cornea moist.',
    ],
    metricsEn: [
      { label: 'Color Detection', value: '~10M shades' },
      { label: 'Diameter', value: '~24 mm' },
    ],
    healthTipEn: 'Follow the 20-20-20 screen rule and wear UV sunglasses outdoors.',
    posterTitleEn: 'EYES',
    posterDescEn: 'Detect light and send vision signals to the brain.',
  },
  'exp-teeth': {
    nameEn: 'Teeth, Tongue & Mouth',
    shortNameEn: 'Teeth & Mouth',
    systemEn: 'Digestive System',
    simpleEn: 'Teeth break down food while the tongue tastes and guides it for swallowing.',
    detailedEn: 'Adults have 32 permanent teeth coated in mineral-rich enamel over dentin and living pulp. The muscular tongue houses thousands of taste buds across specialized papillae and shapes speech sounds.',
    functionsEn: [
      'Incisors cut, canines tear, and molars grind food into small particles.',
      'Saliva moistens food and begins starch digestion with amylase.',
      'The tongue detects five basic tastes and positions food for swallowing.',
    ],
    factsEn: [
      'Tooth enamel is the hardest substance in the entire human body.',
      'You produce roughly 1 to 1.5 liters of saliva every single day.',
    ],
    metricsEn: [
      { label: 'Adult Teeth', value: '32 teeth' },
      { label: 'Daily Saliva', value: '1–1.5 liters' },
    ],
    healthTipEn: 'Brush twice daily with fluoride toothpaste and floss before bedtime.',
    posterTitleEn: 'TEETH & MOUTH',
    posterDescEn: 'Chews, tastes, and prepares food for swallowing.',
  },
  'exp-lungs': {
    nameEn: 'Lungs',
    shortNameEn: 'Lungs',
    systemEn: 'Respiratory System',
    simpleEn: 'Spongy paired organs that bring oxygen into your blood and remove carbon dioxide.',
    detailedEn: 'The right lung has 3 lobes and the left has 2 lobes to make room for the heart. Air branches through bronchi into ~300–500 million alveoli, creating ~70 m² of gas-exchange surface.',
    functionsEn: [
      'Absorbs inhaled oxygen into red blood cells across thin alveolar walls.',
      'Expels carbon dioxide waste with every exhalation.',
      'Helps regulate blood acid-base balance and powers speech.',
    ],
    factsEn: [
      'You take around 20,000 breaths every day without thinking about it.',
      'If flattened out, lung alveoli would cover nearly half a tennis court.',
    ],
    metricsEn: [
      { label: 'Daily Breaths', value: '~20,000' },
      { label: 'Total Capacity', value: '5–6 liters' },
    ],
    healthTipEn: 'Regular aerobic exercise and clean, smoke-free air keep alveoli elastic and strong.',
    posterTitleEn: 'LUNGS',
    posterDescEn: 'Take in oxygen and release carbon dioxide.',
  },
  'exp-liver': {
    nameEn: 'Liver',
    shortNameEn: 'Liver',
    systemEn: 'Digestive & Metabolic System',
    simpleEn: 'Your largest internal organ that filters toxins, makes bile, and stores energy.',
    detailedEn: 'Positioned beneath the diaphragm in the upper right abdomen, the liver receives nutrient-rich blood via the portal vein, synthesizes blood proteins, detoxifies chemicals, and stores glycogen.',
    functionsEn: [
      'Neutralizes toxins, alcohol, and medication byproducts.',
      'Produces bile stored in the gallbladder to emulsify dietary fats.',
      'Stores glucose as glycogen and regulates steady blood sugar.',
    ],
    factsEn: [
      'The liver performs over 500 vital biochemical reactions.',
      'It is the only internal organ capable of regenerating lost tissue.',
    ],
    metricsEn: [
      { label: 'Average Weight', value: '1.4–1.6 kg' },
      { label: 'Vital Roles', value: '500+ functions' },
    ],
    healthTipEn: 'Limit excess sugar, fried foods, and alcohol while staying well hydrated.',
    posterTitleEn: 'LIVER',
    posterDescEn: 'Detoxifies blood, makes bile, and stores nutrients.',
  },
  'exp-kidneys': {
    nameEn: 'Kidneys',
    shortNameEn: 'Kidneys',
    systemEn: 'Urinary System',
    simpleEn: 'Bean-shaped filters that clean waste and extra water from your blood as urine.',
    detailedEn: 'Each kidney contains roughly 1 million microscopic nephrons spanning the outer cortex and inner medulla. They filter ~180 liters of fluid daily, reabsorbing vital minerals and excreting ~1.5 liters of urine.',
    functionsEn: [
      'Filters metabolic waste such as urea and excess salts from blood.',
      'Balances body hydration, electrolytes, and blood pH.',
      'Releases hormones regulating blood pressure and red blood cell production.',
    ],
    factsEn: [
      'The right kidney sits slightly lower than the left to leave space for the liver.',
      'Both kidneys together contain around 2 million nephron filters.',
    ],
    metricsEn: [
      { label: 'Daily Filtration', value: '~180 liters' },
      { label: 'Nephrons', value: '~2 million total' },
    ],
    healthTipEn: 'Drink plenty of water throughout the day and keep sodium intake moderate.',
    posterTitleEn: 'KIDNEYS',
    posterDescEn: 'Filter waste and excess water from blood.',
  },
  'exp-skeletal': {
    nameEn: 'Skeletal System',
    shortNameEn: 'Skeletal System',
    systemEn: 'Musculoskeletal System',
    simpleEn: 'The framework of 206 bones supporting your body, guarding organs, and making blood cells.',
    detailedEn: 'Organized into the axial skeleton (skull, spine, ribcage — 80 bones) and appendicular skeleton (limbs and girdles — 126 bones). Bone marrow generates blood cells while bone matrix stores calcium.',
    functionsEn: [
      'Provides rigid structural posture and leverage for muscle movement.',
      'Produces red blood cells, white blood cells, and platelets in marrow.',
      'Stores calcium and phosphorus minerals for the whole body.',
    ],
    factsEn: [
      'Babies are born with ~270–300 bones that fuse into 206 by adulthood.',
      'The femur (thigh bone) is both the longest and strongest bone.',
    ],
    metricsEn: [
      { label: 'Adult Count', value: '206 bones' },
      { label: 'Longest Bone', value: 'Femur (~45 cm)' },
    ],
    healthTipEn: 'Combine calcium- and Vitamin D-rich foods with weight-bearing movement.',
    posterTitleEn: 'SKELETAL SYSTEM',
    posterDescEn: 'Supports posture, protects organs, and aids movement.',
  },
  'exp-muscular': {
    nameEn: 'Muscular System',
    shortNameEn: 'Muscular System',
    systemEn: 'Musculoskeletal System',
    simpleEn: 'Over 600 muscles that power movement, keep you upright, and generate body warmth.',
    detailedEn: 'Includes skeletal muscles (voluntary movement), smooth muscles (organ walls), and cardiac muscle (heart). Actin and myosin protein filaments slide past each other inside muscle fibers to generate force.',
    functionsEn: [
      'Contracts and relaxes to walk, run, lift, and maintain posture.',
      'Generates roughly 85% of normal body heat through contraction.',
      'Stabilizes joints and protects abdominal internal organs.',
    ],
    factsEn: [
      'Your body contains more than 600 named skeletal muscles.',
      'Muscles pull on bones via tough tendons—they never push.',
    ],
    metricsEn: [
      { label: 'Total Muscles', value: '600+ muscles' },
      { label: 'Body Mass Share', value: '~40%' },
    ],
    healthTipEn: 'Mix strength training, stretching, and adequate protein for lifelong mobility.',
    posterTitleEn: 'MUSCULAR SYSTEM',
    posterDescEn: 'Enables movement, posture, and heat production.',
  },
  'exp-ear': {
    nameEn: 'Ear',
    shortNameEn: 'Ear',
    systemEn: 'Sensory Organs',
    simpleEn: 'Senses sound waves for hearing and detects head motion to maintain balance.',
    detailedEn: 'Divided into outer ear (pinna & canal), middle ear (eardrum & tiny ossicles: malleus, incus, stapes), and inner ear (cochlea for hearing, semicircular canals for equilibrium).',
    functionsEn: [
      'Captures and amplifies airborne sound vibrations.',
      'Converts fluid waves in the cochlea into auditory nerve signals.',
      'Monitors head tilt, rotation, and acceleration for balance.',
    ],
    factsEn: [
      'The stapes (stirrup) in the middle ear is the smallest bone in the human body.',
      'Your inner ear balance sensors keep working even while you sleep.',
    ],
    metricsEn: [
      { label: 'Smallest Bone', value: 'Stapes (~3 mm)' },
      { label: 'Hearing Range', value: '20–20,000 Hz' },
    ],
    healthTipEn: 'Keep headphone volume below 60% and rest your ears from loud noise.',
    posterTitleEn: 'EAR',
    posterDescEn: 'Controls hearing and body balance.',
  },
  'exp-spine': {
    nameEn: 'Vertebral Column (Spine)',
    shortNameEn: 'Spine',
    systemEn: 'Skeletal System',
    simpleEn: 'A flexible stack of vertebrae that holds you upright and shields the spinal cord.',
    detailedEn: 'Formed by 33–34 vertebrae across cervical (7), thoracic (12), lumbar (5), fused sacral (5), and coccygeal (4) regions, cushioned by shock-absorbing intervertebral discs.',
    functionsEn: [
      'Houses and shields the delicate spinal cord inside the vertebral canal.',
      'Supports upper body weight while letting the torso bend and twist.',
      'Absorbs vertical shock during walking, jumping, and running.',
    ],
    factsEn: [
      'Your spine is slightly taller in the morning before gravity compresses discs.',
      'Natural S-curves act like a coiled spring for shock absorption.',
    ],
    metricsEn: [
      { label: 'Vertebrae', value: '33–34 bones' },
      { label: 'Natural Curves', value: '4 regions' },
    ],
    healthTipEn: 'Maintain upright posture at desks and lift heavy objects with your legs.',
    posterTitleEn: 'SPINE',
    posterDescEn: 'Protects the spinal cord and supports the trunk.',
  },
  'exp-muscles': {
    nameEn: 'Facial & Limb Muscles',
    shortNameEn: 'Muscles',
    systemEn: 'Muscular System',
    simpleEn: 'Specialized muscle groups powering facial expressions, grip strength, and stride.',
    detailedEn: 'Facial expression muscles insert directly into skin to smile or blink, while opposing limb pairs (biceps/triceps, quadriceps/hamstrings) coordinate smooth, precise joint movement.',
    functionsEn: [
      'Produces facial expressions, blinking, and speech articulation.',
      'Delivers fine motor control in the fingers and hands.',
      'Drives powerful locomotion and force in arms and legs.',
    ],
    factsEn: [
      'Roughly 17 muscles work together just to create a smile.',
      'The masseter jaw muscle exerts tremendous bite force.',
    ],
    metricsEn: [
      { label: 'Facial Muscles', value: '40+ muscles' },
      { label: 'Power Output', value: 'Rapid & precise' },
    ],
    healthTipEn: 'Warm up before exercise and take short stretch breaks during desk work.',
    posterTitleEn: 'MUSCLES',
    posterDescEn: 'Move limbs and protect internal structures.',
  },
  'exp-heart': {
    nameEn: 'Heart',
    shortNameEn: 'Heart',
    systemEn: 'Circulatory System',
    simpleEn: 'A tireless muscular pump sending oxygen-rich blood throughout your entire body.',
    detailedEn: 'Features 4 chambers (right/left atria and ventricles), 4 one-way valves, and a three-layered wall (endocardium, thick myocardium, epicardium) paced by its own natural electrical node.',
    functionsEn: [
      'Right side pumps oxygen-poor blood to the lungs to pick up oxygen.',
      'Left side pumps oxygenated blood through the aorta to the entire body.',
      'Four precision valves prevent backflow during every heartbeat.',
    ],
    factsEn: [
      'Your heart beats roughly 100,000 times and pumps ~7,500 liters of blood daily.',
      'Over a lifetime, it contracts more than 2.5 billion times.',
    ],
    metricsEn: [
      { label: 'Resting Rate', value: '60–80 bpm' },
      { label: 'Daily Beats', value: '~100,000' },
    ],
    healthTipEn: 'Aim for at least 150 minutes of moderate cardiovascular exercise weekly.',
    posterTitleEn: 'HEART',
    posterDescEn: 'Pumps blood continuously throughout the body.',
  },
  'exp-nerves': {
    nameEn: 'Nerves',
    shortNameEn: 'Nerves',
    systemEn: 'Nervous System',
    simpleEn: 'Electrical communication cables carrying instant messages between brain and body.',
    detailedEn: 'Consists of 12 pairs of cranial nerves and 31 pairs of spinal nerves branching into peripheral tissues. Myelin-sheathed axons transmit action potentials at speeds up to 120 m/s.',
    functionsEn: [
      'Delivers sensory messages (touch, temperature, pain) to the brain.',
      'Transmits rapid motor commands to skeletal muscles.',
      'Coordinates automatic reflexes and internal organ rhythms.',
    ],
    factsEn: [
      'The sciatic nerve is the widest and longest nerve, reaching from spine to foot.',
      'Fastest myelinated signals travel over 400 km/h.',
    ],
    metricsEn: [
      { label: 'Signal Speed', value: 'Up to 120 m/s' },
      { label: 'Spinal Pairs', value: '31 pairs' },
    ],
    healthTipEn: 'B vitamins, regular movement, and stress control keep nerves healthy.',
    posterTitleEn: 'NERVES',
    posterDescEn: 'Transmit signals between the brain and body.',
  },
  'exp-blood-vessels': {
    nameEn: 'Blood Vessels',
    shortNameEn: 'Blood Vessels',
    systemEn: 'Circulatory System',
    simpleEn: 'The vast network of arteries, veins, and capillaries carrying blood everywhere.',
    detailedEn: 'Thick elastic arteries withstand high pumping pressure from the heart, microscopic capillaries exchange oxygen and nutrients directly with cells, and valved veins return blood upward.',
    functionsEn: [
      'Arteries carry oxygenated blood out to organs and tissues.',
      'Capillaries exchange gases, nutrients, and cellular waste.',
      'Veins use one-way valves to return blood back to the heart.',
    ],
    factsEn: [
      'Laid end-to-end, an adult’s blood vessels stretch ~96,000 km.',
      'Every red blood cell completes a full circuit in ~45–60 seconds.',
    ],
    metricsEn: [
      { label: 'Total Length', value: '~96,000 km' },
      { label: 'Vessel Types', value: 'Artery · Vein · Cap.' },
    ],
    healthTipEn: 'Walking regularly activates calf muscle pumps that support healthy vein flow.',
    posterTitleEn: 'BLOOD VESSELS',
    posterDescEn: 'Carry blood endlessly via arteries and veins.',
  },
  'exp-stomach': {
    nameEn: 'Stomach',
    shortNameEn: 'Stomach',
    systemEn: 'Digestive System',
    simpleEn: 'A stretchy muscular pouch that churns food and breaks it down with digestive acid.',
    detailedEn: 'Lined with protective mucus over gastric pits secreting hydrochloric acid and pepsinogen. Three smooth muscle layers (longitudinal, circular, oblique) churn food into semi-liquid chyme.',
    functionsEn: [
      'Stores ingested meals temporarily and releases them gradually.',
      'Breaks down dietary proteins using hydrochloric acid and pepsin.',
      'Eliminates most foodborne microbes through low-acid defense.',
    ],
    factsEn: [
      'An empty stomach holds ~50 ml, yet expands up to 1.5–2 liters after a meal.',
      'Stomach surface cells renew every few days to resist digestive acid.',
    ],
    metricsEn: [
      { label: 'Full Capacity', value: '1.5–2.0 liters' },
      { label: 'Muscle Layers', value: '3 layers' },
    ],
    healthTipEn: 'Chew slowly and avoid eating heavy meals right before sleep.',
    posterTitleEn: 'STOMACH',
    posterDescEn: 'Stores food and breaks it down with gastric juice.',
  },
  'exp-intestines': {
    nameEn: 'Intestines (Small & Large)',
    shortNameEn: 'Intestines',
    systemEn: 'Digestive System',
    simpleEn: 'Long coiled tubes that absorb nutrients and water before eliminating waste.',
    detailedEn: 'The ~6 m small intestine (duodenum, jejunum, ileum) uses microscopic villi for nutrient uptake, while the ~1.5 m large intestine absorbs water and hosts beneficial gut microbiota.',
    functionsEn: [
      'Absorbs digested proteins, sugars, fats, and vitamins into blood.',
      'Reclaims water and electrolytes in the colon to prevent dehydration.',
      'Supports billions of helpful gut microbes aiding immunity.',
    ],
    factsEn: [
      'Thanks to villi and microvilli folds, small intestine area equals a studio apartment.',
      'Over 70% of immune cells interact closely with the gut lining.',
    ],
    metricsEn: [
      { label: 'Small Intestine', value: '~6 meters' },
      { label: 'Large Intestine', value: '~1.5 meters' },
    ],
    healthTipEn: 'Eat plenty of dietary fiber, vegetables, and fermented foods daily.',
    posterTitleEn: 'INTESTINES',
    posterDescEn: 'Absorb nutrients and water and expel waste.',
  },
  'exp-bladder': {
    nameEn: 'Urinary Bladder',
    shortNameEn: 'Bladder',
    systemEn: 'Urinary System',
    simpleEn: 'An expandable muscular reservoir storing urine until you are ready to empty it.',
    detailedEn: 'Located in the pelvic cavity, lined with stretchable transitional epithelium and surrounded by the detrusor smooth muscle, controlled by internal and external sphincters.',
    functionsEn: [
      'Collects urine flowing continuously from both kidneys via ureters.',
      'Expands smoothly without increasing internal pressure.',
      'Coordinates controlled emptying through sphincter relaxation.',
    ],
    factsEn: [
      'Stretch receptors signal the brain around 300–500 ml volume.',
      'Healthy adults produce roughly 1.2–1.8 liters of urine per day.',
    ],
    metricsEn: [
      { label: 'Typical Capacity', value: '400–600 ml' },
      { label: 'Urge Threshold', value: '~300 ml' },
    ],
    healthTipEn: 'Do not hold urine for long periods and drink clean water steadily.',
    posterTitleEn: 'BLADDER',
    posterDescEn: 'Stores urine safely until elimination.',
  },
  'exp-body-systems': {
    nameEn: '10 Body Systems Overview',
    shortNameEn: 'Body Systems',
    systemEn: 'General Anatomy',
    simpleEn: 'Ten specialized organ systems cooperating every second to keep you alive and balanced.',
    detailedEn: 'Structural support (skeletal, muscular), control & transport (nervous, endocrine, circulatory), and exchange & protection (respiratory, digestive, urinary, lymphatic, integumentary) operate as one integrated whole.',
    functionsEn: [
      'Support & movement: skeletal and muscular systems.',
      'Control & delivery: nervous, endocrine, and circulatory systems.',
      'Exchange & defense: respiratory, digestive, urinary, lymphatic, and skin.',
    ],
    factsEn: [
      'No single system works alone—running engages bones, muscles, heart, lungs, and nerves together.',
      'Switch to the 9 Body Systems view to inspect every layer side by side.',
    ],
    metricsEn: [
      { label: 'Major Systems', value: '10 systems' },
      { label: 'Total Cells', value: '~37 trillion' },
    ],
    healthTipEn: 'Balanced nutrition, daily movement, and rest support all ten systems together.',
  },
  'exp-fun-facts': {
    nameEn: 'Human Body Fun Facts',
    shortNameEn: 'Fun Facts',
    systemEn: 'General Anatomy',
    simpleEn: 'Amazing real-world numbers showing the scale and precision of the human body.',
    detailedEn: 'From ~37 trillion living cells and 96,000 km of vessels to 100,000 daily heartbeats and 206 bones, quantitative biology reveals how tirelessly the body maintains homeostasis.',
    functionsEn: [
      'Comprises roughly 37 trillion specialized living cells.',
      'Skin spans ~2 m², acting as our largest protective organ.',
      'Heart, lungs, and blood operate in rhythmic coordination 24/7.',
    ],
    factsEn: [
      'Your heart beats ~100,000 times daily across ~96,000 km of vessels.',
      'Small intestine stretches ~6 meters; the brain uses 20% of body oxygen.',
    ],
    metricsEn: [
      { label: 'Total Cells', value: '37 trillion' },
      { label: 'Skin Share', value: '~16% body mass' },
    ],
    healthTipEn: 'Paying attention to your daily energy, breath, and posture builds lifelong health.',
  },
  // 9 LINEUP SYSTEMS
  'lin-integumentary': {
    nameEn: '1. Integumentary System (Skin)',
    shortNameEn: '1. Skin',
    systemEn: 'External Defense System',
    simpleEn: 'Your outer shield of skin, hair, and nails protecting against germs and temperature extremes.',
    detailedEn: 'Structured into epidermis (outer barrier), dermis (blood vessels, nerves, sweat/oil glands), and hypodermis (insulating fat). Synthesizes Vitamin D in sunlight and senses touch, heat, and pressure.',
    functionsEn: [
      'Blocks pathogens, UV rays, dehydration, and minor trauma.',
      'Regulates body temperature via sweating and blood vessel dilation.',
      'Produces Vitamin D and transmits fine tactile sensations.',
    ],
    factsEn: [
      'Adult skin covers ~1.8–2.0 m² and weighs 3.5–4 kg.',
      'The outer epidermis renews itself completely every 28–30 days.',
    ],
    metricsEn: [
      { label: 'Surface Area', value: '~2.0 m²' },
      { label: 'Renewal Cycle', value: '28–30 days' },
    ],
    healthTipEn: 'Use broad-spectrum sunscreen outdoors and stay hydrated for supple skin.',
  },
  'lin-muscular': {
    nameEn: '2. Muscular System',
    shortNameEn: '2. Muscular',
    systemEn: 'Movement System',
    simpleEn: 'The red layer of ~640 skeletal muscles and tendons powering every motion and posture.',
    detailedEn: 'Layered directly beneath the skin, skeletal muscles attach via strong tendons across joints. Oxygenated by dense capillaries and triggered by motor nerves, they generate movement and ~85% of body heat.',
    functionsEn: [
      'Pulls bones as levers to bend, extend, and rotate joints.',
      'Controls facial expression, breathing mechanics, and core stability.',
      'Produces warmth during activity and shivering in cold weather.',
    ],
    factsEn: [
      'Pectorals, rectus abdominis, and quadriceps are key large muscle groups.',
      'Tendons efficiently transfer muscle contraction forces directly to bone.',
    ],
    metricsEn: [
      { label: 'Muscles', value: '~640 skeletal' },
      { label: 'Body Heat', value: '85% produced' },
    ],
    healthTipEn: 'Move at least 30 minutes daily and stretch major muscle groups regularly.',
  },
  'lin-visceral-cavity': {
    nameEn: '3. Body Cavities & Membranes',
    shortNameEn: '3. Cavities',
    systemEn: 'Structural Layer',
    simpleEn: 'Protected internal spaces housing the heart, lungs, and digestive organs safely inside.',
    detailedEn: 'The muscular diaphragm separates the thoracic cavity (heart and lungs) from the abdominal cavity (liver, stomach, intestines). Serous membranes line these cavities so moving organs glide without friction.',
    functionsEn: [
      'Diaphragm contraction lowers pressure to draw air into the lungs.',
      'Organizes thoracic and abdominal organs in cushioned compartments.',
      'Serous membranes secrete lubricating fluid to prevent friction.',
    ],
    factsEn: [
      'The diaphragm contracts more than 20,000 times every single day.',
      'Abdominal organs rely on layered abdominal muscles instead of front bones.',
    ],
    metricsEn: [
      { label: 'Main Cavities', value: 'Thoracic & Abdominal' },
      { label: 'Divider', value: 'Diaphragm' },
    ],
    healthTipEn: 'Practice deep diaphragmatic breathing daily to relax tension and boost oxygen.',
  },
  'lin-skeletal': {
    nameEn: '4. Skeletal System',
    shortNameEn: '4. Skeletal',
    systemEn: 'Structural Support System',
    simpleEn: 'The 206-bone internal frame giving shape, protecting organs, and producing blood cells.',
    detailedEn: 'Includes the skull, 12 pairs of ribs forming the ribcage armor around heart and lungs, pelvis, and limb bones. Spongy marrow inside bones creates billions of fresh blood cells daily.',
    functionsEn: [
      'Ribcage shields the heart, lungs, and upper liver.',
      'Bone marrow manufactures red blood cells, white cells, and platelets.',
      'Supports upright posture and serves as mineral reserve.',
    ],
    factsEn: [
      'Hands and feet alone contain 106 of your body’s 206 bones.',
      'Honeycomb trabecular structure makes bones remarkably light yet strong.',
    ],
    metricsEn: [
      { label: 'Total Bones', value: '206 bones' },
      { label: 'Hands & Feet', value: '106 bones' },
    ],
    healthTipEn: 'Get regular sunlight, calcium-rich foods, and active weight-bearing movement.',
  },
  'lin-joints': {
    nameEn: '5. Spine, Joints & Ligaments',
    shortNameEn: '5. Spine & Joints',
    systemEn: 'Articular System',
    simpleEn: 'Your flexible spine, joint cartilage, and tough ligaments connecting bone to bone.',
    detailedEn: 'Combines 33–34 spinal vertebrae, shock-absorbing discs, ~360 joints, and fibrous ligaments. Smooth articular cartilage and synovial fluid enable nearly frictionless motion.',
    functionsEn: [
      'Ligaments stabilize joints and prevent abnormal bone displacement.',
      'Cartilage and synovial fluid allow smooth, painless bending.',
      'Spinal curves cushion impact before it reaches the brain.',
    ],
    factsEn: [
      'The knee is the largest and most complex joint in the human body.',
      'Human skeletons contain roughly 360 distinct joints.',
    ],
    metricsEn: [
      { label: 'Total Joints', value: '~360 joints' },
      { label: 'Largest Joint', value: 'Knee joint' },
    ],
    healthTipEn: 'Low-impact activities like swimming and cycling keep joint cartilage nourished.',
  },
  'lin-circulatory': {
    nameEn: '6. Circulatory System',
    shortNameEn: '6. Circulatory',
    systemEn: 'Transport System',
    simpleEn: 'The heart plus red arteries and blue veins delivering oxygen and nutrients everywhere.',
    detailedEn: 'Driven by the four-chambered heart, blood completes a full loop through ~96,000 km of arteries, capillaries, and veins in ~45–60 seconds—delivering oxygen, hormones, heat, and immune cells.',
    functionsEn: [
      'Delivers oxygen, glucose, amino acids, and hormones to every cell.',
      'Transports carbon dioxide and waste to lungs, liver, and kidneys.',
      'Distributes body heat and rapid-response white blood cells.',
    ],
    factsEn: [
      'One red blood cell makes a complete body circuit in 20–60 seconds.',
      'Microscopic capillaries reach within micrometers of almost every cell.',
    ],
    metricsEn: [
      { label: 'Full Loop', value: '~45–60 sec' },
      { label: 'Total Network', value: '~96,000 km' },
    ],
    healthTipEn: 'Leafy greens, berries, and moderate sodium help keep blood vessels elastic.',
  },
  'lin-nervous': {
    nameEn: '7. Nervous System',
    shortNameEn: '7. Nervous',
    systemEn: 'Control & Coordination System',
    simpleEn: 'Brain, spinal cord, and golden peripheral nerves sending instant electrical signals.',
    detailedEn: 'Unites the central nervous system (brain and spinal cord) with peripheral nerves branching to skin, eyes, muscles, and organs via ~86 billion neurons coordinating sensation, thought, and reflex.',
    functionsEn: [
      'Exchanges high-speed bidirectional signals across the entire body.',
      'Detects light, sound, touch, temperature, and pain instantly.',
      'Coordinates memory, emotion, speech, and automatic heartbeat.',
    ],
    factsEn: [
      'The sciatic nerve runs uninterrupted from the lower spine down to the foot.',
      'Optic nerves connect the eyes directly into the brain’s visual centers.',
    ],
    metricsEn: [
      { label: 'Neurons', value: '~86 billion' },
      { label: 'Signal Speed', value: 'Up to 400 km/h' },
    ],
    healthTipEn: 'Consistent sleep, hydration, and learning new skills keep neural networks sharp.',
  },
  'lin-lymphatic': {
    nameEn: '8. Lymphatic System',
    shortNameEn: '8. Lymphatic',
    systemEn: 'Immune & Filtration System',
    simpleEn: 'A green network of lymph vessels and nodes filtering fluids and fighting infections.',
    detailedEn: 'Comprises lymphatic capillaries, 500–600 lymph nodes (neck, armpits, groin), spleen, and thymus. Lacking a central pump like the heart, lymph relies on muscle movement and breathing to circulate and filter pathogens.',
    functionsEn: [
      'Collects excess tissue fluid and returns it safely to the bloodstream.',
      'Filters bacteria, viruses, and abnormal cells inside lymph nodes.',
      'Absorbs dietary fats from the small intestine into circulation.',
    ],
    factsEn: [
      'Swollen neck nodes mean immune cells are actively fighting an infection.',
      'Daily walking and deep breathing directly propel lymphatic flow.',
    ],
    metricsEn: [
      { label: 'Lymph Nodes', value: '500–600 nodes' },
      { label: 'Daily Fluid', value: '2–4 liters' },
    ],
    healthTipEn: 'Daily walking, stretching, and staying hydrated keep lymphatic drainage moving.',
  },
  'lin-viscera': {
    nameEn: '9. Respiratory & Digestive Viscera',
    shortNameEn: '9. Internal Organs',
    systemEn: 'Internal Organ Complex',
    simpleEn: 'The core chest and abdominal organs turning air and food into cellular energy.',
    detailedEn: 'Groups the trachea, lungs, liver, stomach, and intestines together. Both pathways interface directly with the outside world—lungs extract oxygen while the ~9 m digestive tract extracts nutrients and water.',
    functionsEn: [
      'Upper complex (trachea & lungs): oxygenates blood and removes CO₂.',
      'Middle complex (liver & stomach): digests proteins and filters toxins.',
      'Lower complex (intestines): absorbs nutrients, vitamins, and water.',
    ],
    factsEn: [
      'Lungs and digestive organs are our two primary interfaces with external matter.',
      'Combined digestive tract length totals roughly 9 meters.',
    ],
    metricsEn: [
      { label: 'Airway', value: 'Larynx → Lungs' },
      { label: 'Digestive Tract', value: '~9 meters' },
    ],
    healthTipEn: 'Clean air, whole fiber-rich foods, and water protect all vital viscera.',
  },
};

export const EXTRA_GAME_QUESTIONS: ExtraQuizEntry[] = [
  {
    id: 'q10',
    atlasId: 'exploded',
    mode: 'locate',
    promptMn: 'Зураг дээрх агаараас хүчилтөрөгч шингээж нүүрсхүчлийн хийг гадагшлуулдаг хос эрхтнийг олж дарна уу.',
    promptEn: 'Click the paired organs on the atlas that absorb oxygen and release carbon dioxide.',
    targetOrganId: 'exp-lungs',
    explanationMn: 'Уушги нь сая сая цулцангаар дамжуулан хоногт ~20,000 удаагийн амьсгалаар хийн солилцоо хийдэг.',
    explanationEn: 'The lungs exchange gases through millions of alveoli across roughly 20,000 daily breaths.',
  },
  {
    id: 'q11',
    atlasId: 'lineup',
    mode: 'locate',
    promptMn: '9 тогтолцооны эгнээнээс зүрх ба улаан хөх судасны сүлжээг харуулсан хүний дүрс дээр дарна уу.',
    promptEn: 'In the 9-system lineup, click the figure showing the heart and red-blue blood vessels.',
    targetOrganId: 'lin-circulatory',
    explanationMn: '6-р байрлал дахь Цусны эргэлтийн тогтолцоо нь артери ба венийн судсаар 45–60 секундэд биеийг нэг тойрдог.',
    explanationEn: 'Figure 6 shows the Circulatory System, completing a full body blood circuit every 45–60 seconds.',
  },
  {
    id: 'q12',
    atlasId: 'lineup',
    mode: 'locate',
    promptMn: '206 яснаас бүтэх биеийн тулгуур хүрээг 9 тогтолцооны зургаас олж дарна уу.',
    promptEn: 'Click the figure in the 9-system lineup representing the 206-bone Skeletal System.',
    targetOrganId: 'lin-skeletal',
    explanationMn: '4-р байрлал дахь Араг ясны тогтолцоо нь цээжний хэнхэрцэг, гавал болон мөчний яснуудаар биеийг тулна.',
    explanationEn: 'Figure 4 shows the Skeletal System protecting vital organs and supporting upright posture.',
  },
  {
    id: 'q13',
    atlasId: 'exploded',
    mode: 'multiple-choice',
    promptMn: 'Хүний биеийн хамгийн хатуу эрдэсжсэн давхарга хаана оршдог вэ?',
    promptEn: 'What is the hardest mineralized substance in the entire human body?',
    targetOrganId: 'exp-teeth',
    correctOptionId: 'c',
    options: [
      { id: 'a', labelMn: 'Гуяны ясны гадна давхарга', labelEn: 'Outer cortex of the thigh bone' },
      { id: 'b', labelMn: 'Гавлын ясны духны хэсэг', labelEn: 'Frontal bone of the skull' },
      { id: 'c', labelMn: 'Шүдний гадна паалан', labelEn: 'Outer tooth enamel' },
      { id: 'd', labelMn: 'Нурууны нугалам', labelEn: 'Spinal vertebrae' },
    ],
    explanationMn: 'Шүдний паалан нь 96% орчим эрдэс бодисоос бүтдэг тул хүний биеийн хамгийн хатуу эд юм.',
    explanationEn: 'Tooth enamel is ~96% mineral, making it stronger than any bone in the body.',
  },
  {
    id: 'q14',
    atlasId: 'lineup',
    mode: 'multiple-choice',
    promptMn: 'Биеийн дулааны 85 орчим хувийг аль тогтолцоо үүсгэдэг вэ?',
    promptEn: 'Which body system generates roughly 85% of your normal body heat?',
    targetOrganId: 'lin-muscular',
    correctOptionId: 'a',
    options: [
      { id: 'a', labelMn: 'Булчингийн тогтолцоо', labelEn: 'Muscular System' },
      { id: 'b', labelMn: 'Ялгаруулах тогтолцоо', labelEn: 'Urinary System' },
      { id: 'c', labelMn: 'Тунгалгийн тогтолцоо', labelEn: 'Lymphatic System' },
      { id: 'd', labelMn: 'Араг ясны тогтолцоо', labelEn: 'Skeletal System' },
    ],
    explanationMn: 'Булчингууд агшиж сулрах үед энергийн ихэнх нь дулаан болж ялгардаг тул бие дулаацдаг.',
    explanationEn: 'Muscle contractions convert chemical energy into movement and roughly 85% of body heat.',
  },
];

export const EN_ORIGINAL_QUIZ_FIELDS: Record<
  string,
  {
    promptEn: string;
    explanationEn: string;
    optionsEn?: Record<string, string>;
  }
> = {
  q1: {
    promptEn: 'Click the command-center organ that is ~2% of body weight yet uses ~20% of your oxygen.',
    explanationEn: 'The Brain (~86 billion neurons) consumes roughly 20% of the body’s total oxygen supply.',
  },
  q2: {
    promptEn: 'Click the bean-shaped organs beneath the liver that filter ~180 liters of fluid per day.',
    explanationEn: 'Kidneys filter blood through ~2 million nephrons to balance body fluids and minerals.',
  },
  q3: {
    promptEn: 'Which largest internal organ detoxifies blood and can regenerate lost tissue?',
    explanationEn: 'The Liver performs 500+ metabolic functions including detoxification, bile production, and glycogen storage.',
  },
  q4: {
    promptEn: 'If all human blood vessels were laid end-to-end, roughly how long would they stretch?',
    explanationEn: 'Arteries, veins, and capillaries together measure ~96,000 km—wrapping Earth over twice.',
    optionsEn: {
      a: 'About 1,200 km',
      b: 'About 96,000 km',
      c: 'About 12,000 km',
      d: 'About 350,000 km',
    },
  },
  q5: {
    promptEn: 'Find and click the organ that produces digestive acid and enzymes to break down food.',
    explanationEn: 'The Stomach uses hydrochloric acid and pepsin to break down proteins and kill microbes.',
  },
  q6: {
    promptEn: 'How many bones does an adult have, and where are the 3 smallest bones located?',
    explanationEn: 'Adults have 206 bones; the malleus, incus, and stapes sit inside the middle ear.',
    optionsEn: {
      a: '206 bones · Middle ear',
      b: '270 bones · Nasal cavity',
      c: '198 bones · Fingertips',
      d: '214 bones · Lower spine',
    },
  },
  q7: {
    promptEn: 'In the 9-system lineup, click the green immune & filtration network.',
    explanationEn: 'The Lymphatic System uses 500–600 nodes and vessels to filter fluids and defend immunity.',
  },
  q8: {
    promptEn: 'In the 9-system lineup, click the golden-yellow web representing the Nervous System.',
    explanationEn: 'The Nervous System transmits signals up to 120 m/s between brain, spinal cord, and body.',
  },
  q9: {
    promptEn: 'Which fluid system has no heart-like pump and flows via muscle movement and breathing?',
    explanationEn: 'Lymphatic fluid moves through one-way vessels powered by skeletal muscle contraction and breathing.',
    optionsEn: {
      a: 'Circulatory System',
      b: 'Lymphatic System',
      c: 'Nervous System',
      d: 'Respiratory System',
    },
  },
};
