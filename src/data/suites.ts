export type SuiteCategory = 'terreo' | 'piscina' | 'climatizada';

export interface SuiteRateTable {
  regularMin: number; // >= 15 dias
  regularMed: number; // 4 a 14 dias
  regularMax: number; // 0 a 3 dias
  picoMin: number;    // >= 15 dias
  picoMed: number;    // 4 a 14 dias
  picoMax: number;    // 0 a 3 dias
}

export interface Suite {
  id: string;
  number: number;
  name: string;
  subtitleEs: string;
  subtitlePt: string;
  category: SuiteCategory;
  categoryLabelEs: string;
  categoryLabelPt: string;
  capacity: number;
  bedsEs: string;
  bedsPt: string;
  climateEs: string;
  climatePt: string;
  hasAC: boolean;
  hasKitchen: boolean;
  hasGrill: boolean;
  hasBalconyOrTerrace: boolean;
  isGroundFloor: boolean;
  featuresEs: string[];
  featuresPt: string[];
  idealForEs: string;
  idealForPt: string;
  photos: string[];
  rates: SuiteRateTable;
}

export interface PartnerTour {
  id: string;
  nameEs: string;
  namePt: string;
  duration: string;
  pricePerUnit: number;
  priceRangeLabel: string;
  pricingType: 'per_person' | 'per_vehicle';
  maxGroup?: number;
  highlightsEs: string;
  highlightsPt: string;
  image: string;
}

export const SIRENA_CONTACT = {
  name: 'Sirena Ilhabela',
  address: 'R. Benedito Bento de Souza, 161 – Água Branca, Ilhabela – SP, 11630-000',
  phoneDisplay: '(12) 99147-1776',
  whatsappNumber: '5512991471776',
  email: 'hola@sirenailhabela.com',
  website: 'www.sirenailhabela.com',
  instagramHandle: '@sirenailhabela',
  instagramUrl: 'https://www.instagram.com/sirenailhabela/',
  petFee: 150,
  coordinates: { lat: -23.8165, lng: -45.3592 },
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&origin=Balsa+de+Ilhabela+Barra+Velha+SP&destination=R.+Benedito+Bento+de+Souza,+161+-+Agua+Branca,+Ilhabela+-+SP,+11630-000&travelmode=driving',
  wazeUrl:
    'https://waze.com/ul?q=R.%20Benedito%20Bento%20de%20Souza%20161%20Ilhabela%20SP&navigate=yes',
};

export const SUITES: Suite[] = [
  {
    id: 'suite-1-asturias',
    number: 1,
    name: 'Suíte Asturias',
    subtitleEs: 'Planta baja · Terraza privada y parrilla',
    subtitlePt: 'Térreo · Terraço privativo e churrasqueira',
    category: 'terreo',
    categoryLabelEs: 'Acceso Térreo (Sin Escaleras)',
    categoryLabelPt: 'Acesso Térreo (Sem Escadas)',
    capacity: 2,
    bedsEs: '1 cama matrimonial (con sábanas y almohadas)',
    bedsPt: '1 cama de casal (com lençóis e travesseiros)',
    climateEs: 'Ventilador de techo',
    climatePt: 'Ventilador de teto',
    hasAC: false,
    hasKitchen: false,
    hasGrill: true,
    hasBalconyOrTerrace: true,
    isGroundFloor: true,
    featuresEs: [
      'Acceso a nivel del jardín sin escaleras',
      'Terraza privada con parrilla (churrasqueira)',
      'Frigobar, TV, Wi-Fi gratuito y baño privado',
    ],
    featuresPt: [
      'Acesso no nível do jardim sem escadas',
      'Terraço privativo com churrasqueira',
      'Frigobar, TV, Wi-Fi gratuito e banheiro privativo',
    ],
    idealForEs: 'Parejas que buscan privacidad en el jardín y disfrutar de un asado al volver de la playa.',
    idealForPt: 'Casais que buscam praticidade sem escadas, jardim e churrasqueira privativa.',
    photos: ['/assets/sirena/pdf_photo_3.jpg', '/assets/sirena/pdf_photo_2.jpg'],
    rates: {
      regularMin: 600,
      regularMed: 800,
      regularMax: 990,
      picoMin: 1000,
      picoMed: 1380,
      picoMax: 1755,
    },
  },
  {
    id: 'suite-2-aymore',
    number: 2,
    name: 'Suíte Aymoré (Chalé)',
    subtitleEs: 'Chalé planta baja · Cocina equipada y parrilla',
    subtitlePt: 'Chalé térreo · Cozinha equipada e churrasqueira',
    category: 'terreo',
    categoryLabelEs: 'Acceso Térreo (Sin Escaleras)',
    categoryLabelPt: 'Acesso Térreo (Sem Escadas)',
    capacity: 5,
    bedsEs: '1 cama matrimonial + 1 cucheta (beliche) + 1 individual',
    bedsPt: '1 cama de casal + 1 beliche + 1 cama de solteiro',
    climateEs: 'Ventilador de techo',
    climatePt: 'Ventilador de teto',
    hasAC: false,
    hasKitchen: true,
    hasGrill: true,
    hasBalconyOrTerrace: true,
    isGroundFloor: true,
    featuresEs: [
      'Cocina privada equipada + frigobar',
      'Terraza privada con parrilla junto al jardín',
      'Acceso sin escaleras, TV, Wi-Fi y baño privado',
    ],
    featuresPt: [
      'Cozinha privativa equipada + frigobar',
      'Terraço privativo com churrasqueira no jardim',
      'Acesso térreo sem escadas, TV, Wi-Fi e banheiro privativo',
    ],
    idealForEs: 'Familias de hasta 5 personas que desean independencia para cocinar y terraza cerrada.',
    idealForPt: 'Famílias até 5 pessoas que valorizam cozinhar com praticidade e acesso térreo.',
    photos: ['/assets/sirena/pdf_photo_3.jpg', '/assets/sirena/pdf_photo_4.jpg'],
    rates: {
      regularMin: 1050,
      regularMed: 1400,
      regularMax: 1750,
      picoMin: 1750,
      picoMed: 2350,
      picoMax: 2950,
    },
  },
  {
    id: 'suite-3-terezina',
    number: 3,
    name: 'Suíte Terezina',
    subtitleEs: 'Superior · Aire acondicionado y balcón vista piscina',
    subtitlePt: 'Superior · Ar-condicionado e varanda vista piscina',
    category: 'climatizada',
    categoryLabelEs: 'Climatizada con Balcón (A/C)',
    categoryLabelPt: 'Climatizada com Varanda (Ar)',
    capacity: 5,
    bedsEs: '1 cama matrimonial + 1 cucheta (beliche) + 1 individual',
    bedsPt: '1 cama de casal + 1 beliche + 1 cama de solteiro',
    climateEs: 'Exclusivamente con Aire Acondicionado',
    climatePt: 'Exclusivamente com Ar-condicionado',
    hasAC: true,
    hasKitchen: false,
    hasGrill: false,
    hasBalconyOrTerrace: true,
    isGroundFloor: false,
    featuresEs: [
      'Climatización exclusiva con aire acondicionado',
      'Balcón luminoso con vista directa a la piscina',
      'Configuración familiar hasta 5 huéspedes, TV y frigobar',
    ],
    featuresPt: [
      'Climatização exclusiva com ar-condicionado',
      'Varanda com vista direta para a piscina',
      'Configuração familiar para até 5 hóspedes, TV e frigobar',
    ],
    idealForEs: 'Familias o amigos que priorizan máximo confort térmico con aire acondicionado y vista superior.',
    idealForPt: 'Famílias ou grupos que buscam conforto térmico com ar-condicionado e varanda.',
    photos: ['/assets/sirena/pdf_photo_5.jpg', '/assets/sirena/pdf_photo_6.jpg'],
    rates: {
      regularMin: 1150,
      regularMed: 1500,
      regularMax: 1850,
      picoMin: 1900,
      picoMed: 2525,
      picoMax: 3150,
    },
  },
  {
    id: 'suite-4-guarany',
    number: 4,
    name: 'Suíte Guarany',
    subtitleEs: 'Superior · Aire acondicionado y balcón vista piscina',
    subtitlePt: 'Superior · Ar-condicionado e varanda vista piscina',
    category: 'climatizada',
    categoryLabelEs: 'Climatizada con Balcón (A/C)',
    categoryLabelPt: 'Climatizada com Varanda (Ar)',
    capacity: 5,
    bedsEs: '1 cama matrimonial + 1 cucheta (beliche) + 1 individual',
    bedsPt: '1 cama de casal + 1 beliche + 1 cama de solteiro',
    climateEs: 'Exclusivamente con Aire Acondicionado',
    climatePt: 'Exclusivamente com Ar-condicionado',
    hasAC: true,
    hasKitchen: false,
    hasGrill: false,
    hasBalconyOrTerrace: true,
    isGroundFloor: false,
    featuresEs: [
      'Climatización exclusiva con aire acondicionado',
      'Balcón con puertas francesas y vista a la piscina',
      'Frigobar, TV, ropa de cama completa y Wi-Fi',
    ],
    featuresPt: [
      'Climatização exclusiva com ar-condicionado',
      'Varanda com vista para a piscina (acesso por escada)',
      'Frigobar, TV, roupas de cama completas e Wi-Fi',
    ],
    idealForEs: 'Quienes disfrutan de despertar con brisa en el balcón y descansar con aire acondicionado.',
    idealForPt: 'Ideal para famílias de até 5 pessoas que querem ar-condicionado e varanda.',
    photos: ['/assets/sirena/pdf_photo_6.jpg', '/assets/sirena/pdf_photo_5.jpg'],
    rates: {
      regularMin: 1150,
      regularMed: 1500,
      regularMax: 1850,
      picoMin: 1900,
      picoMed: 2525,
      picoMax: 3150,
    },
  },
  {
    id: 'suite-5-velasquez',
    number: 5,
    name: 'Suíte Velásquez',
    subtitleEs: 'Frente a la piscina · Ideal para parejas',
    subtitlePt: 'Frente para a piscina · Ideal para casais',
    category: 'piscina',
    categoryLabelEs: 'Frente a la Piscina',
    categoryLabelPt: 'Frente para a Piscina',
    capacity: 2,
    bedsEs: '1 cama matrimonial (con sábanas y almohadas)',
    bedsPt: '1 cama de casal (com lençóis e travesseiros)',
    climateEs: 'Ventilador de techo',
    climatePt: 'Ventilador de teto',
    hasAC: false,
    hasKitchen: false,
    hasGrill: false,
    hasBalconyOrTerrace: false,
    isGroundFloor: false,
    featuresEs: [
      'Ubicación privilegiada frente a la piscina y solario',
      'Acceso por escalera, baño privado',
      'Frigobar, TV, Wi-Fi gratuito y ropa de cama completa',
    ],
    featuresPt: [
      'Localização privilegiada diante da piscina e solário',
      'Acesso por escada, banheiro privativo',
      'Frigobar, TV, Wi-Fi gratuito e roupas de cama',
    ],
    idealForEs: 'Parejas que buscan la mejor relación precio-ubicación a pasos de la piscina.',
    idealForPt: 'Casais que buscam excelente custo-benefício diante da área de lazer.',
    photos: ['/assets/sirena/pdf_photo_4.jpg', '/assets/aistudio/WhatsApp_Image_2026-12-10_at_00.07.20_e2422ab2.jpeg'],
    rates: {
      regularMin: 580,
      regularMed: 765,
      regularMax: 950,
      picoMin: 980,
      picoMed: 1330,
      picoMax: 1680,
    },
  },
  {
    id: 'suite-6-campos',
    number: 6,
    name: 'Suíte Campos',
    subtitleEs: 'Frente a la piscina · Acogedora para 2',
    subtitlePt: 'Frente para a piscina · Aconchegante para 2',
    category: 'piscina',
    categoryLabelEs: 'Frente a la Piscina',
    categoryLabelPt: 'Frente para a Piscina',
    capacity: 2,
    bedsEs: '1 cama matrimonial (con sábanas y almohadas)',
    bedsPt: '1 cama de casal (com lençóis e travesseiros)',
    climateEs: 'Ventilador de techo',
    climatePt: 'Ventilador de teto',
    hasAC: false,
    hasKitchen: false,
    hasGrill: false,
    hasBalconyOrTerrace: false,
    isGroundFloor: false,
    featuresEs: [
      'Frente al área de piscina y descanso (por escalera)',
      'Baño privado, TV y frigobar propio',
      'Wi-Fi gratuito y servicio de bar y cocina 24h',
    ],
    featuresPt: [
      'Frente à área de piscina e descanso (acesso por escada)',
      'Banheiro privativo, TV e frigobar',
      'Wi-Fi gratuito e acesso ao bar e cozinha 24h',
    ],
    idealForEs: 'Escapadas románticas o de fin de semana explorando playas y senderos.',
    idealForPt: 'Escapadas de casal para explorar as praias e cachoeiras de Ilhabela.',
    photos: ['/assets/sirena/pdf_photo_4.jpg', '/assets/sirena/pdf_photo_2.jpg'],
    rates: {
      regularMin: 580,
      regularMed: 765,
      regularMax: 950,
      picoMin: 980,
      picoMed: 1330,
      picoMax: 1680,
    },
  },
  {
    id: 'suite-7-ross',
    number: 7,
    name: 'Suíte Ross (Extendida)',
    subtitleEs: 'Mayor capacidad · 2 ambientes conectados (7 personas)',
    subtitlePt: 'Maior capacidade · 2 ambientes conectados (7 pessoas)',
    category: 'piscina',
    categoryLabelEs: 'Frente a la Piscina',
    categoryLabelPt: 'Frente para a Piscina',
    capacity: 7,
    bedsEs: 'Principal: 1 casal + 1 solt. elevada + 1 beliche · Extensión: 3 camas individuales',
    bedsPt: 'Principal: 1 casal + 1 solt. elevada + 1 beliche · Extensão: 3 leitos',
    climateEs: 'Ventilador de techo',
    climatePt: 'Ventilador de teto',
    hasAC: false,
    hasKitchen: false,
    hasGrill: false,
    hasBalconyOrTerrace: false,
    isGroundFloor: false,
    featuresEs: [
      'Dos ambientes conectados por pasillo interno (7 lechos)',
      'Frente a la piscina (acceso por escalera)',
      'Baño privado, TV, frigobar y Wi-Fi gratuito',
    ],
    featuresPt: [
      'Dois ambientes conectados por corredor interno (7 leitos)',
      'Frente à piscina (acesso por escada)',
      'Banheiro privativo, TV, frigobar e Wi-Fi gratuito',
    ],
    idealForEs: 'Grupos de amigos o familias grandes (6 a 7 personas) que quieren compartir una unidad amplia desde R$ 140/persona.',
    idealForPt: 'Grupos grandes (6 a 7 pessoas) que desejam ficar juntos a partir de R$ 140/pessoa.',
    photos: ['/assets/sirena/pdf_photo_6.jpg', '/assets/sirena/pdf_photo_4.jpg'],
    rates: {
      regularMin: 980,
      regularMed: 1365,
      regularMax: 1750,
      picoMin: 1680,
      picoMed: 2240,
      picoMax: 2800,
    },
  },
  {
    id: 'suite-8-dart',
    number: 8,
    name: 'Suíte Dart (Mini Chalé)',
    subtitleEs: 'Planta baja · Cocina privada completa',
    subtitlePt: 'Térreo · Cozinha privativa completa',
    category: 'terreo',
    categoryLabelEs: 'Acceso Térreo (Sin Escaleras)',
    categoryLabelPt: 'Acesso Térreo (Sem Escadas)',
    capacity: 3,
    bedsEs: '1 cama matrimonial + 1 cama individual',
    bedsPt: '1 cama de casal + 1 cama de solteiro',
    climateEs: 'Ventilador de techo',
    climatePt: 'Ventilador de teto',
    hasAC: false,
    hasKitchen: true,
    hasGrill: false,
    hasBalconyOrTerrace: true,
    isGroundFloor: true,
    featuresEs: [
      'Acceso térreo sin escaleras directo al jardín',
      'Cocina privada completa + frigobar',
      'Baño privado, ropa de cama y Wi-Fi gratuito',
    ],
    featuresPt: [
      'Acesso térreo sem escadas direto para o jardim',
      'Cozinha privativa completa + frigobar',
      'Banheiro privativo, roupas de cama e Wi-Fi gratuito',
    ],
    idealForEs: 'Parejas con hijo o 3 amigos que desean preparar sus comidas con total libertad.',
    idealForPt: 'Casais com filho ou trios que preferem cozinha privativa no térreo.',
    photos: ['/assets/sirena/pdf_photo_3.jpg', '/assets/sirena/pdf_photo_2.jpg'],
    rates: {
      regularMin: 780,
      regularMed: 1040,
      regularMax: 1300,
      picoMin: 1300,
      picoMed: 1775,
      picoMax: 2250,
    },
  },
  {
    id: 'suite-9-sao-janeco',
    number: 9,
    name: 'Suíte Sao Janeco',
    subtitleEs: 'Planta baja · 4 camas individuales (2 cuchetas)',
    subtitlePt: 'Térreo · 4 leitos de solteiro (2 beliches)',
    category: 'terreo',
    categoryLabelEs: 'Acceso Térreo (Sin Escaleras)',
    categoryLabelPt: 'Acesso Térreo (Sem Escadas)',
    capacity: 4,
    bedsEs: '2 cuchetas (4 camas individuales con sábanas y almohadas)',
    bedsPt: '2 beliches (4 leitos de solteiro com lençóis e travesseiros)',
    climateEs: 'Ventilador de techo',
    climatePt: 'Ventilador de teto',
    hasAC: false,
    hasKitchen: false,
    hasGrill: false,
    hasBalconyOrTerrace: false,
    isGroundFloor: true,
    featuresEs: [
      'Acceso térreo sin escaleras, ideal para grupos de amigos o surfistas',
      'Frigobar en la habitación, TV y baño privado',
      'Excelente tarifa por persona (desde R$ 180/persona)',
    ],
    featuresPt: [
      'Acesso térreo sem escadas, prático para amigos e aventureiros',
      'Frigobar no quarto, TV e banheiro privativo',
      'Excelente tarifa por pessoa (a partir de R$ 180/pessoa)',
    ],
    idealForEs: 'Cuatro amigos, buceadores o amantes del trekking buscando practicidad en planta baja.',
    idealForPt: 'Amigos, mergulhadores ou trilheiros buscando praticidade no térreo.',
    photos: ['/assets/sirena/pdf_photo_4.jpg', '/assets/sirena/pdf_photo_3.jpg'],
    rates: {
      regularMin: 720,
      regularMed: 980,
      regularMax: 1240,
      picoMin: 1200,
      picoMed: 1560,
      picoMax: 1920,
    },
  },
];

export const PARTNER_TOURS: PartnerTour[] = [
  {
    id: 'tour-castelhanos-jeep',
    nameEs: 'Jipe 4x4 Baía de Castelhanos (Compartido)',
    namePt: 'Jipe 4x4 Baía de Castelhanos (Compartilhado)',
    duration: 'Día entero (09h – 17h)',
    pricePerUnit: 165,
    priceRangeLabel: 'R$ 150 – R$ 180 / persona',
    pricingType: 'per_person',
    highlightsEs: 'Cruza 17 km de Mata Atlántica por la Estrada Parque hasta la bahía en forma de corazón + parada en Cachoeira do Gato.',
    highlightsPt: 'Travessia de 17 km na Estrada Parque até a baía em formato de coração + trilha para a Cachoeira do Gato.',
    image: '/src/assets/images/ilhabela_castelhanos_aerial_1796863470068.jpg',
  },
  {
    id: 'tour-combo-terra-mar',
    nameEs: 'Combo Terra & Mar (Ida Jipe 4x4 / Vuelta Flex Boat)',
    namePt: 'Combo Terra & Mar (Ida Jipe 4x4 / Volta Flex Boat)',
    duration: 'Día entero (09h – 17h30)',
    pricePerUnit: 275,
    priceRangeLabel: 'R$ 255 – R$ 295 / persona',
    pricingType: 'per_person',
    highlightsEs: 'La experiencia #1 de Ilhabela: ida en 4x4 por la selva a Castelhanos y regreso en lancha rápida parando en Praia da Fome y Saco do Eustáquio.',
    highlightsPt: 'O passeio mais desejado: ida de 4x4 até Castelhanos e volta de Flex Boat com paradas na Praia da Fome e Saco do Eustáquio.',
    image: '/src/assets/images/ilhabela_pereque_sunset_1796863469843.jpg',
  },
  {
    id: 'tour-jeep-privativo',
    nameEs: 'Jipe 4x4 Privativo (hasta 8 personas)',
    namePt: 'Jipe 4x4 Privativo (até 8 pessoas)',
    duration: 'Día entero a tu ritmo',
    pricePerUnit: 1350,
    priceRangeLabel: 'R$ 1.200 – R$ 1.500 / vehículo',
    pricingType: 'per_vehicle',
    maxGroup: 8,
    highlightsEs: 'Salida directa desde la puerta de Sirena Ilhabela con horario flexible para familias o grupos cerrados.',
    highlightsPt: 'Saída da porta do Sirena Ilhabela no seu ritmo, ideal para famílias ou grupos fechados.',
    image: '/src/assets/images/ilhabela_castelhanos_aerial_1796863470068.jpg',
  },
  {
    id: 'tour-trilha-guiada',
    nameEs: 'Senderos con Guía Ambiental Acreditado (PEIb)',
    namePt: 'Trilhas com Guia Credenciado (PEIb)',
    duration: '3h a 6h según ruta',
    pricePerUnit: 250,
    priceRangeLabel: 'Desde R$ 250 / persona',
    pricingType: 'per_person',
    highlightsEs: 'Obligatorio para Pico do Baepi (1.048 m), Cachoeira da Friagem y recomendado para Travessia Sepituba – Bonete.',
    highlightsPt: 'Monitoria obrigatória para o Pico do Baepi (1.048 m), Cachoeira da Friagem e recomendada para a Travessia do Bonete.',
    image: '/src/assets/images/ilhabela_agua_branca_waterfall_1796863470461.jpg',
  },
];

export interface PricingResult {
  nights: number;
  daysInAdvance: number;
  tierLabelEs: string;
  tierLabelPt: string;
  nightlyBase: number;
  discountPercent: number;
  nightlyFinal: number;
  accommodationSubtotal: number;
  otaComparisonTotal: number;
  directSavings: number;
  petFeeTotal: number;
  isPeak: boolean;
}

export function calculateSuitePricing(
  suite: Suite,
  checkInStr: string,
  checkOutStr: string,
  isPeak: boolean,
  hasPet: boolean
): PricingResult {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const checkIn = new Date(checkInStr + 'T00:00:00');
  const checkOut = new Date(checkOutStr + 'T00:00:00');

  const rawNights = Math.round((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24));
  const nights = Math.max(1, isNaN(rawNights) ? 2 : rawNights);

  const rawAdvance = Math.round((checkIn.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  const daysInAdvance = Math.max(0, isNaN(rawAdvance) ? 15 : rawAdvance);

  let nightlyBase: number;
  let tierLabelEs: string;
  let tierLabelPt: string;

  if (daysInAdvance >= 15) {
    nightlyBase = isPeak ? suite.rates.picoMin : suite.rates.regularMin;
    tierLabelEs = isPeak ? 'Tarifa Pico Mínima (≥15 días)' : 'Tarifa Regular Mínima (≥15 días)';
    tierLabelPt = isPeak ? 'Tarifa Pico Mínima (≥15 dias)' : 'Tarifa Regular Mínima (≥15 dias)';
  } else if (daysInAdvance >= 4) {
    nightlyBase = isPeak ? suite.rates.picoMed : suite.rates.regularMed;
    tierLabelEs = isPeak ? 'Tarifa Pico Media (4–14 días)' : 'Tarifa Regular Media (4–14 días)';
    tierLabelPt = isPeak ? 'Tarifa Pico Média (4–14 dias)' : 'Tarifa Regular Média (4–14 dias)';
  } else {
    nightlyBase = isPeak ? suite.rates.picoMax : suite.rates.regularMax;
    tierLabelEs = isPeak ? 'Tarifa Pico Última Hora (0–3 días)' : 'Tarifa Regular Última Hora (0–3 días)';
    tierLabelPt = isPeak ? 'Tarifa Pico Última Hora (0–3 dias)' : 'Tarifa Regular Última Hora (0–3 dias)';
  }

  // Operational rule: 5% (3-4 nights), 10% (5-6 nights), 15% (7+ nights) apply ONLY on Regular Minimum Rate
  let discountPercent = 0;
  if (!isPeak && daysInAdvance >= 15) {
    if (nights >= 7) discountPercent = 15;
    else if (nights >= 5) discountPercent = 10;
    else if (nights >= 3) discountPercent = 5;
  }

  const nightlyFinal = Math.round(nightlyBase * (1 - discountPercent / 100));
  const accommodationSubtotal = nightlyFinal * nights;
  const otaComparisonTotal = Math.round(accommodationSubtotal * 1.2); // +20% OTA markup benchmark
  const directSavings = otaComparisonTotal - accommodationSubtotal;
  const petFeeTotal = hasPet ? SIRENA_CONTACT.petFee : 0;

  return {
    nights,
    daysInAdvance,
    tierLabelEs,
    tierLabelPt,
    nightlyBase,
    discountPercent,
    nightlyFinal,
    accommodationSubtotal,
    otaComparisonTotal,
    directSavings,
    petFeeTotal,
    isPeak,
  };
}
