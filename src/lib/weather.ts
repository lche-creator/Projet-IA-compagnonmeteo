import { WeatherData, Season, SeasonalTheme, HairColor, EyeColor, SkinTone, FashionAdvice, OutfitCombination } from '../types';

export const getSeason = (date: Date): Season => {
  const month = date.getMonth();
  const day = date.getDate();

  // Spring: March 21 - June 20
  if ((month === 2 && day >= 21) || month === 3 || month === 4 || (month === 5 && day <= 20)) {
    return 'printemps';
  }
  // Summer: June 21 - September 22
  if ((month === 5 && day >= 21) || month === 6 || month === 7 || (month === 8 && day <= 22)) {
    return 'été';
  }
  // Autumn: September 23 - December 20
  if ((month === 8 && day >= 23) || month === 9 || month === 10 || (month === 11 && day <= 20)) {
    return 'automne';
  }
  // Winter: December 21 - March 20
  return 'hiver';
};

export const getSeasonalTheme = (season: Season): SeasonalTheme => {
  const themes: Record<Season, SeasonalTheme> = {
    printemps: {
      name: 'printemps',
      colors: ['#f0fdf4', '#fdf2f8', '#fefce8'],
      gradient: 'from-slate-50 to-emerald-50/30',
      icon: 'Flower2',
      label: 'Renouveau & Douceur',
    },
    été: {
      name: 'été',
      colors: ['#fffce8', '#f0f9ff', '#fff7ed'],
      gradient: 'from-slate-50 to-amber-50/30',
      icon: 'Sun',
      label: 'Éclat & Sérénité',
    },
    automne: {
      name: 'automne',
      colors: ['#fff7ed', '#fef2f2', '#fffbeb'],
      gradient: 'from-slate-50 to-orange-50/20',
      icon: 'Leaf',
      label: 'Chaleur & Épices',
    },
    hiver: {
      name: 'hiver',
      colors: ['#f8fafc', '#f1f5f9', '#f5f3ff'],
      gradient: 'from-slate-50 to-indigo-50/30',
      icon: 'Snowflake',
      label: 'Pureté & Contraste',
    },
  };
  return themes[season];
};

export async function fetchWeather(): Promise<WeatherData> {
  const lat = 48.8566;
  const lon = 2.3522;
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code&timezone=Europe%2FParis`;

  const response = await fetch(url);
  const data = await response.json();

  if (!data.current) {
    throw new Error('Weather data unavailable');
  }

  return {
    temperature: data.current.temperature_2m,
    humidity: data.current.relative_humidity_2m,
    condition: getWeatherCondition(data.current.weather_code),
    conditionCode: data.current.weather_code,
    time: data.current.time,
  };
}

function getWeatherCondition(code: number): string {
  // WMO Weather interpretation codes
  if (code === 0) return 'Ciel dégagé';
  if (code <= 3) return 'Partiellement nuageux';
  if (code <= 48) return 'Brumeux';
  if (code <= 55) return 'Bruine';
  if (code <= 65) return 'Pluie';
  if (code <= 77) return 'Neige';
  if (code <= 82) return 'Averses de pluie';
  if (code <= 86) return 'Averses de neige';
  if (code >= 95) return 'Orageux';
  return 'Inconnu';
}

export function getHairAdvice(humidity: number, hairType: string, hairColor: string): string {
  let intro = "";
  let tip = "";
  
  // 1. Humidity context
  if (humidity > 80) {
    intro = "😱 Humidité extrême ! Vos cheveux vont vivre leur propre vie aujourd'hui.";
  } else if (humidity > 60) {
    intro = "☁️ Temps humide. Attention aux frisottis et à la perte de forme.";
  } else if (humidity > 40) {
    intro = "✨ Conditions parfaites ! Vos cheveux sont dans leur zone de confort.";
  } else {
    intro = "🌵 Air très sec. Vos cheveux ont soif d'hydratation.";
  }

  // 2. Personalization based on Type and Humidity
  if (humidity > 60) {
    switch (hairType) {
      case 'lisse':
        tip = "L'humidité alourdit vos cheveux. Utilisez un spray texturisant pour garder du volume ou optez pour une queue de cheval haute.";
        break;
      case 'ondulé':
        tip = "Les ondulations risquent de se brouiller. Un voile de laque légère ou une crème de définition scellera l'hydratation.";
        break;
      case 'bouclé':
        tip = "Alerte 'shrinkage' et frisottis ! C'est le moment d'utiliser une gelée fixante forte pour maintenir vos boucles intactes.";
        break;
      case 'crépu':
        tip = "Le volume va exploser (et on adore ça !), mais pensez à bien sceller vos boucles avec une huile lourde pour éviter les nœuds.";
        break;
    }
  } else if (humidity < 40) {
    switch (hairType) {
      case 'lisse':
        tip = "Électricité statique en vue. Évitez les brosses synthétiques et utilisez une goutte d'huile sur les pointes.";
        break;
      case 'ondulé':
      case 'bouclé':
        tip = "Vos boucles pourraient paraître sèches et 'mousses'. Un spray d'eau thermale suivi d'un lait capillaire fera des miracles.";
        break;
      case 'crépu':
        tip = "Vos cheveux sont fragiles quand l'air est sec. Un 'L.O.C method' (Liquid, Oil, Cream) est indispensable ce matin.";
        break;
    }
  } else {
    tip = "Profitez-en pour un brushing ou laissez-les au naturel. Ils seront brillants et faciles à coiffer.";
  }

  // 3. Color specific touch
  let colorNote = "";
  if (hairColor === 'blond' || hairColor === 'blanc') {
    colorNote = humidity > 60 ? " Attention, vos mèches claires peuvent paraître ternes sous ce ciel gris." : " Hydratez bien pour garder votre éclat polaire.";
  } else if (hairColor === 'roux') {
    colorNote = " Vos pigments sont sensibles à l'oxydation, protégez l'éclat de votre cuivre.";
  } else if (hairColor === 'brun' || hairColor === 'noir') {
    colorNote = humidity > 60 ? " La brillance de votre brun ressortira avec un sérum de finition." : " Un air sec peut rendre votre couleur mate, misez sur la brillance.";
  }

  return `${intro} ${tip}${colorNote}`;
}

export function getColorimetryPalette(currentSeason: Season, skin: SkinTone, eyes: EyeColor, hair: HairColor): { colors: string[], reason: string, type: string, characteristics: string[] } {
  let warmScore = 0;
  let coolScore = 0;
  let lightScore = 0;
  let darkScore = 0;
  let saturationScore = 0; // High = Clear/Vibrant, Low = Muted/Soft

  // Skin Undertone & Depth
  if (['bronzé', 'marron'].includes(skin)) { warmScore += 3; saturationScore += 1; }
  if (skin === 'pâle') { coolScore += 1; lightScore += 2; }
  if (skin === 'noir') { darkScore += 3; saturationScore += 1; }
  if (['marron', 'noir'].includes(skin)) { darkScore += 1; }

  // Eyes
  if (eyes === 'bleu') { coolScore += 1; lightScore += 1; }
  if (['vert', 'noisette'].includes(eyes)) { warmScore += 2; saturationScore += 1; }
  if (eyes === 'marron') { darkScore += 2; }

  // Hair
  if (['blond', 'blanc'].includes(hair)) { lightScore += 3; }
  if (['brun', 'noir'].includes(hair)) { darkScore += 2; saturationScore += 1; }
  if (hair === 'roux') { warmScore += 4; lightScore += 1; }

  const isWarm = warmScore > coolScore;
  const isLight = lightScore >= darkScore;

  let type: string;
  let colors: string[];
  let reason: string;
  let characteristics: string[];

  if (isWarm && isLight) {
    type = 'Femme Printemps';
    colors = ['#F97316', '#FACC15', '#65A30D', '#FB7185', '#2DD4BF']; // Orange, Jaune, Vert, Corail, Turquoise
    reason = "Inspiré par ATODE, votre profil est marqué par la chaleur et la luminosité. Votre teint a des sous-tons dorés ou pêche. Les couleurs 'vitaminées' et fraîches vous subliment.";
    characteristics = ["Teint : Ivoire, Pêche, Beige doré", "Cheveux : Blond doré, Roux flamboyant, Châtain chaud", "Yeux : Bleu lagon, Vert doré, Noisette"];
  } else if (!isWarm && isLight) {
    type = 'Femme Été';
    colors = ['#93C5FD', '#F472B6', '#C084FC', '#94A3B8', '#E2E8F0']; 
    reason = "Votre colorimétrie est froide et douce. Les tonalités poudrées, pastels et bleutées rappellent la brume estivale et harmonisent votre carnation délicate.";
    characteristics = ["Teint : Rose, Porcelaine, Beige froid", "Cheveux : Blond cendré, Châtain clair", "Yeux : Bleu gris, Vert d'eau, Gris"];
  } else if (isWarm && !isLight) {
    type = 'Femme Automne';
    colors = ['#92400E', '#B91C1C', '#166534', '#D97706', '#78350F'];
    reason = "Votre profil est chaud et flamboyant. Les couleurs de la terre, des épices et de la forêt en automne sont vos meilleures alliées pour un look sophistiqué.";
    characteristics = ["Teint : Doré, Mat, Taches de rousseur", "Cheveux : Marron chaud, Cuivré, Noir reflets chauds", "Yeux : Marron foncé, Vert olive, Ambre"];
  } else {
    type = 'Femme Hiver';
    colors = ['#1E3A8A', '#701A75', '#0F172A', '#BE185D', '#F8FAFC'];
    reason = "Votre profil est froid et intense. Les contrastes forts vous vont à ravir. Misez sur des couleurs saturées et 'bijoux' pour un impact maximal.";
    characteristics = ["Teint : Très clair (neige) ou très mat/sombre (ébène)", "Cheveux : Noir jais, Brun froid, Blanc polaire", "Yeux : Bleu intense, Noir, Marron froid"];
  }

  return {
    colors,
    reason,
    type,
    characteristics
  };
}

export function getFashionAdvice(temp: number, condition: string, season: Season): FashionAdvice {
  let summary = "";
  let combinations: OutfitCombination[] = [];

  const isRainy = condition.toLowerCase().includes('pluie') || condition.toLowerCase().includes('bruine') || condition.toLowerCase().includes('orage');
  const isCold = temp < 10;
  const isMild = temp >= 10 && temp < 20;
  const isWarm = temp >= 20;

  if (isCold) {
    summary = "Il fait froid aujourd'hui ! Privilégiez le 'layering' (superposition) pour rester au chaud tout en restant élégante.";
    combinations = [
      { style: "Chic Urbain", items: ["Manteau en laine structuré", "Pull en cachemire col roulé", "Pantalon large en flanelle", "Bottines en cuir à talons"] },
      { style: "Confort Cosy", items: ["Doudoune longue matelassée", "Ensemble en maille (hoodie + pantalon)", "Baskets épaisses", "Bonnet en laine vierge"] },
      { style: "Héritage", items: ["Veste en tweed", "Chemise en popeline", "Jean droit brut", "Mocassins à semelles crantées"] }
    ];
  } else if (isMild) {
    summary = "Une température clémente mais changeante. La veste de mi-saison est votre meilleure alliée.";
    combinations = [
      { style: "Minimaliste", items: ["Trench-coat beige", "T-shirt en coton blanc", "Pantalon de tailleur fluide", "Ballerines pointues"] },
      { style: "Bohème Moderne", items: ["Blouson en cuir (perfecto)", "Robe midi fleurie", "Bottes hautes", "Sac besace en daim"] },
      { style: "Casual Premium", items: ["Cardigan en grosse maille", "Top en soie", "Jean 'mom' délavé", "Sneakers blanches épurées"] }
    ];
  } else {
    summary = "La chaleur est là ! Optez pour des matières naturelles et respirantes comme le lin ou le coton biologique.";
    combinations = [
      { style: "Riviera", items: ["Chemise en lin oversize", "Short en toile taille haute", "Sandales en cuir doré", "Panier en osier"] },
      { style: "Solaire", items: ["Robe longue fluide", "Ceinture fine en cuir", "Espadrilles compensées", "Lunettes de soleil cat-eye"] },
      { style: "City Summer", items: ["Débardeur en maille fine", "Jupe midi satinée", "Mules plates", "Pochette colorée"] }
    ];
  }

  if (isRainy) {
    summary += " N'oubliez pas votre imperméable stylé ou un grand parapluie transparent.";
    combinations = combinations.map(c => ({ ...c, items: [...c.items.slice(0, 3), "Accessoire : Parapluie de créateur"] }));
  }

  return { summary, combinations };
}
