import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Cloud, 
  CloudRain, 
  CloudSnow, 
  CloudLightning, 
  Sun, 
  CloudSun, 
  Droplets, 
  Clock,
  Flower2,
  Leaf,
  Snowflake,
  Wind,
  ChevronDown,
  Shirt,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { fetchWeather, getSeason, getSeasonalTheme, getHairAdvice, getColorimetryPalette, getFashionAdvice } from './lib/weather';
import { WeatherData, SeasonalTheme, HairType, HairColor, EyeColor, SkinTone, FashionAdvice } from './types';
import { cn } from './lib/utils';

export default function App() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [time, setTime] = useState(new Date());
  const [theme, setTheme] = useState<SeasonalTheme>(getSeasonalTheme(getSeason(new Date())));
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hairType, setHairType] = useState<HairType>('lisse');
  const [hairColor, setHairColor] = useState<HairColor>('brun');
  const [eyeColor, setEyeColor] = useState<EyeColor>('marron');
  const [skinTone, setSkinTone] = useState<SkinTone>('pâle');

  const palette = getColorimetryPalette(theme.name, skinTone, eyeColor, hairColor);
  const fashion = weather ? getFashionAdvice(weather.temperature, weather.condition, theme.name) : null;

  const inspirationImages = [
    "https://images.unsplash.com/photo-1539109132314-34a959df99b3?w=400&q=80", // High fashion
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80", // Yellow outfit
    "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400&q=80", // Floral
    "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&q=80", // Style
    "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=400&q=80", // Minimalist
    "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&q=80", // Trench
    "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=400&q=80", // Warm sweater
    "https://images.unsplash.com/photo-1520006403909-838d6b921222?w=400&q=80", // Chic
    "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=400&q=80", // Street style
    "https://images.unsplash.com/photo-1475180027870-6f1561726ade?w=400&q=80", // Elegant
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
      // Re-evaluate season theme every hour
      if (new Date().getMinutes() === 0) {
        setTheme(getSeasonalTheme(getSeason(new Date())));
      }
    }, 1000);

    const loadWeather = async () => {
      try {
        const data = await fetchWeather();
        setWeather(data);
        setLoading(false);
      } catch (err) {
        setError("Impossible de charger la météo");
        setLoading(false);
      }
    };

    loadWeather();
    const weatherTimer = setInterval(loadWeather, 600000); // 10 mins

    return () => {
      clearInterval(timer);
      clearInterval(weatherTimer);
    };
  }, []);

  const getWeatherIcon = (code: number) => {
    if (code === 0) return <Sun className="w-24 h-24 text-yellow-400" />;
    if (code <= 3) return <CloudSun className="w-24 h-24 text-gray-400" />;
    if (code <= 48) return <Wind className="w-24 h-24 text-gray-300" />;
    if (code <= 55) return <Cloud className="w-24 h-24 text-blue-300" />;
    if (code <= 65) return <CloudRain className="w-24 h-24 text-blue-500" />;
    if (code <= 77) return <CloudSnow className="w-24 h-24 text-blue-200" />;
    if (code <= 82) return <CloudRain className="w-24 h-24 text-blue-400" />;
    if (code <= 86) return <CloudSnow className="w-24 h-24 text-blue-100" />;
    if (code >= 95) return <CloudLightning className="w-24 h-24 text-purple-500" />;
    return <Cloud className="w-24 h-24 text-gray-400" />;
  };

  const getSeasonIcon = () => {
    switch (theme.name) {
      case 'printemps': return <Flower2 className="w-6 h-6" />;
      case 'été': return <Sun className="w-6 h-6" />;
      case 'automne': return <Leaf className="w-6 h-6" />;
      case 'hiver': return <Snowflake className="w-6 h-6" />;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-50">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
          <Sun className="w-12 h-12 text-yellow-400" />
        </motion.div>
      </div>
    );
  }

  return (
    <div className={cn(
      "min-h-screen flex flex-col items-center justify-start py-12 px-6 transition-colors duration-1000 bg-slate-50",
      theme.gradient
    )}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-lg flex flex-col gap-12"
      >
        {error && (
          <div className="bg-red-50 text-red-600 px-6 py-4 rounded-2xl text-xs font-bold border border-red-100 animate-bounce">
            {error}
          </div>
        )}

        {/* Main Card - Minimalist Weather */}
        <section className="bg-white p-10 rounded-[3rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.08)] border border-slate-100 flex flex-col gap-10">
          <header className="flex justify-between items-center">
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-1">Paris, France</span>
              <h1 className="text-4xl font-light tracking-tight text-slate-900 font-sans">
                {format(time, "HH:mm")}
                <span className="text-xl text-slate-300 ml-1 font-light tracking-normal">:{format(time, "ss")}</span>
              </h1>
            </div>
            <div className="h-10 px-4 rounded-full bg-slate-50 border border-slate-100 flex items-center gap-2 text-[10px] font-bold text-slate-600 uppercase tracking-widest shadow-sm">
              {getSeasonIcon()}
              <span>{theme.name}</span>
            </div>
          </header>

          <div className="flex items-center gap-8 py-4">
            <div className="flex-1">
              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-7xl font-light tracking-tighter text-slate-950">{weather?.temperature}</span>
                <span className="text-2xl font-light text-slate-400">°C</span>
              </div>
              <p className="text-sm font-medium text-slate-500">{weather?.condition} • Humidité {weather?.humidity}%</p>
            </div>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              key={weather?.conditionCode}
              className="w-24 h-24 flex items-center justify-center bg-slate-50 rounded-full border border-slate-100 shadow-sm"
            >
              {getWeatherIcon(weather?.conditionCode ?? 0)}
            </motion.div>
          </div>

          <div className="grid grid-cols-2 gap-4 pb-2">
            <div className="flex flex-col gap-1">
              <span className="text-[9px] font-black uppercase tracking-[0.15em] text-slate-400">Date</span>
              <span className="text-xs font-semibold text-slate-700 capitalize">{format(time, "EEEE d MMMM", { locale: fr })}</span>
            </div>
            <div className="flex flex-col gap-1 text-right">
              <span className="text-[9px] font-black uppercase tracking-[0.15em] text-slate-400">Atmosphère</span>
              <span className="text-xs font-semibold text-slate-700 italic">"{theme.label}"</span>
            </div>
          </div>
        </section>

        {/* Studio Sections */}
        <div className="flex flex-col gap-6">
          {/* Hairdresser Section */}
          <section className="bg-white/80 backdrop-blur-sm p-8 rounded-[2.5rem] border border-slate-200/50 shadow-sm flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-white">
                <Wind className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900 tracking-tight">Studio Capillaire</h2>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <select 
                value={hairType}
                onChange={(e) => setHairType(e.target.value as HairType)}
                className="bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 text-xs font-bold text-slate-700 focus:outline-none focus:ring-1 focus:ring-slate-200 appearance-none cursor-pointer"
              >
                <option value="lisse">Lisses</option>
                <option value="ondulé">Ondulés</option>
                <option value="bouclé">Bouclés</option>
                <option value="crépu">Crépus</option>
              </select>
              <select 
                value={hairColor}
                onChange={(e) => setHairColor(e.target.value as HairColor)}
                className="bg-slate-50 border border-slate-100 rounded-xl px-4 py-2.5 text-xs font-bold text-slate-700 focus:outline-none focus:ring-1 focus:ring-slate-200 appearance-none cursor-pointer"
              >
                <option value="blond">Blond</option>
                <option value="brun">Brun</option>
                <option value="roux">Roux</option>
                <option value="noir">Noir</option>
                <option value="blanc">Blanc</option>
              </select>
            </div>

            <p className="text-xs leading-relaxed text-slate-600 border-l border-slate-200 pl-4 py-1 italic font-medium">
              {getHairAdvice(weather?.humidity ?? 50, hairType, hairColor)}
            </p>
          </section>

          {/* Style Section */}
          <section className="bg-white/80 backdrop-blur-sm p-8 rounded-[2.5rem] border border-slate-200/50 shadow-sm flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-white">
                <Sun className="w-5 h-5 rotate-45" />
              </div>
              <h2 className="text-lg font-bold text-slate-900 tracking-tight">Colorimétrie • {palette.type}</h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {['Teint', 'Yeux', 'Cheveux'].map((label, idx) => {
                const values = [skinTone, eyeColor, hairColor];
                const setters = [setSkinTone, setEyeColor, setHairColor];
                const options = [['pâle', 'bronzé', 'marron', 'noir'], ['bleu', 'vert', 'marron', 'noisette'], ['blond', 'brun', 'roux', 'noir', 'blanc']];
                
                return (
                  <div key={label} className="relative group">
                    <select 
                      value={values[idx]}
                      onChange={(e) => setters[idx](e.target.value as any)}
                      className="bg-slate-100 hover:bg-slate-200 transition-colors rounded-full px-4 py-2 text-[10px] font-black text-slate-500 uppercase tracking-widest appearance-none outline-none cursor-pointer pr-8"
                    >
                      {options[idx].map(o => (
                        <option key={o} value={o}>
                          {o.charAt(0).toUpperCase() + o.slice(1)}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-400 pointer-events-none" />
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex gap-3">
                {palette.colors.map((color, idx) => (
                  <motion.div
                    key={`${color}-${idx}`}
                    whileHover={{ y: -4 }}
                    className="flex-1 aspect-[2/3] rounded-2xl shadow-sm border border-white"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
              <p className="text-xs leading-relaxed text-slate-600 font-medium">
                {palette.reason}
              </p>
            </div>
          </section>

          {/* Fashion Advice Section */}
          {fashion && (
            <section className="bg-white/80 backdrop-blur-sm p-8 rounded-[2.5rem] border border-slate-200/50 shadow-sm flex flex-col gap-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-white">
                    <Shirt className="w-5 h-5" />
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 tracking-tight">Tenue de Saison</h2>
                </div>
                <div className="px-3 py-1 bg-slate-100 rounded-full text-[9px] font-black text-slate-500 uppercase tracking-widest">
                  Expert Mode
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <p className="text-xs font-medium text-slate-600 leading-relaxed italic border-l-2 border-slate-200 pl-4 py-1">
                  {fashion.summary}
                </p>

                <div className="grid grid-cols-1 gap-4">
                  {fashion.combinations.map((combo, idx) => (
                    <motion.div 
                      key={combo.style}
                      whileHover={{ x: 5 }}
                      className="bg-slate-50/50 rounded-[1.5rem] p-5 border border-slate-100 flex flex-col gap-3 group transition-colors hover:bg-white hover:shadow-sm"
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="text-[10px] font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                          <Sparkles className="w-3 h-3 text-amber-400" />
                          {combo.style}
                        </h3>
                        <ArrowRight className="w-3 h-3 text-slate-300 group-hover:text-slate-900 transition-colors" />
                      </div>
                      <div className="flex flex-wrap gap-2 text-[11px] font-medium text-slate-500">
                        {combo.items.map((item, i) => (
                          <span key={i} className="flex items-center">
                            {item}{i < combo.items.length - 1 && <span className="mx-2 text-slate-300">•</span>}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="flex flex-col gap-4 mt-2">
                  <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Inspirations du jour</h3>
                  <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x -mx-8 px-8">
                    {inspirationImages.map((img, i) => (
                      <motion.div
                        key={i}
                        whileHover={{ scale: 1.05 }}
                        className="flex-shrink-0 w-48 aspect-[3/4] rounded-2xl overflow-hidden shadow-sm border border-white snap-center relative group"
                      >
                        <img 
                          src={img} 
                          alt={`Inspiration ${i}`} 
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )}
        </div>
      </motion.div>

      {/* Background Decorative Particles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <AnimatePresence>
          {theme.name === 'hiver' && [...Array(20)].map((_, i) => (
            <motion.div
              key={`snow-${i}`}
              initial={{ y: -20, x: Math.random() * window.innerWidth }}
              animate={{ y: window.innerHeight + 20 }}
              transition={{ duration: Math.random() * 5 + 5, repeat: Infinity, ease: "linear" }}
              className="absolute text-white/20"
            >
              <Snowflake size={Math.random() * 10 + 10} />
            </motion.div>
          ))}
          {theme.name === 'automne' && [...Array(15)].map((_, i) => (
            <motion.div
              key={`leaf-${i}`}
              initial={{ y: -20, x: Math.random() * window.innerWidth, rotate: 0 }}
              animate={{ y: window.innerHeight + 20, rotate: 360, x: (Math.random() * 100) - 50 + (Math.random() * window.innerWidth) }}
              transition={{ duration: Math.random() * 8 + 8, repeat: Infinity, ease: "linear" }}
              className="absolute text-orange-800/10"
            >
              <Leaf size={Math.random() * 15 + 15} />
            </motion.div>
          ))}
          {theme.name === 'printemps' && [...Array(15)].map((_, i) => (
            <motion.div
              key={`flower-${i}`}
              initial={{ scale: 0, opacity: 0, x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight }}
              animate={{ scale: [0, 1, 0.8, 0], opacity: [0, 0.2, 0.1, 0] }}
              transition={{ duration: Math.random() * 10 + 10, repeat: Infinity }}
              className="absolute text-pink-400"
            >
              <Flower2 size={Math.random() * 10 + 5} />
            </motion.div>
          ))}
          {theme.name === 'été' && [...Array(10)].map((_, i) => (
            <motion.div
              key={`flare-${i}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.1, 0], scale: [1, 1.2, 1] }}
              transition={{ duration: Math.random() * 5 + 5, repeat: Infinity }}
              className="absolute bg-yellow-400/20 rounded-full blur-2xl"
              style={{ 
                width: Math.random() * 200 + 100, 
                height: Math.random() * 200 + 100,
                left: Math.random() * 100 + '%',
                top: Math.random() * 100 + '%'
              }}
            />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
