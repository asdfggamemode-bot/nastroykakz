import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform, animate, AnimatePresence } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Smartphone, Target, Sparkles, Crosshair, Hexagon, Zap } from 'lucide-react';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Utility hook for counting animation
function AnimatedNumber({ value }: { value: number }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    const animation = animate(count, value, { duration: 0.8, ease: "easeOut" });
    return animation.stop;
  }, [value, count]);

  return <motion.span>{rounded}</motion.span>;
}

// Types for settings
interface FireSettings {
  obzor: number;
  kollimator: number;
  scope2x: number;
  scope4x: number;
  sniper: number;
  freeCamera: number;
  buttonVal: number;
}

export default function App() {
  const [phone, setPhone] = useState('');
  const [settings, setSettings] = useState<FireSettings | null>(null);
  const [buttonPos, setButtonPos] = useState({ x: 75, y: 75 });
  const [buttonSize, setButtonSize] = useState(12);
  const [isGenerating, setIsGenerating] = useState(false);

  // Function to generate new random settings
  const handleGenerate = () => {
    setIsGenerating(true);
    
    // Slight delay to allow for loading animation effect
    setTimeout(() => {
      const newSettings: FireSettings = {
        obzor: Math.floor(Math.random() * 101) + 100, // 100-200
        kollimator: Math.floor(Math.random() * 101) + 100, // 100-200
        scope2x: Math.floor(Math.random() * 201), // 0-200
        scope4x: Math.floor(Math.random() * 201), // 0-200
        sniper: Math.floor(Math.random() * 201), // 0-200
        freeCamera: Math.floor(Math.random() * 201), // 0-200
        buttonVal: Math.floor(Math.random() * 61) + 20, // 20-80
      };

      // Random button size between 10% and 15%
      const newSize = Math.floor(Math.random() * 6) + 10;
      
      // Bottom-right quadrant is 50-100. 
      // We shrink it by ~20%, so active area is ~55-95%
      // Ensure button doesn't overflow: max X/Y = 95 - newSize
      const maxX = 95 - newSize;
      const minX = 55;
      const maxY = 95 - (newSize * (16/9));
      const minY = 55;
      
      const newX = Math.random() * (maxX - minX) + minX;
      const newY = Math.random() * (maxY - minY) + minY;

      setSettings(newSettings);
      setButtonSize(newSize);
      setButtonPos({ x: newX, y: newY });
      setIsGenerating(false);
    }, 400); // 400ms delay for premium feel
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans overflow-x-hidden selection:bg-amber-500/30">
      {/* Ambient background glow */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-amber-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-yellow-500/10 rounded-full blur-[150px]" />
      </div>

      <main className="max-w-md mx-auto px-5 py-10 min-h-screen flex flex-col items-center">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="w-full text-center mb-8"
        >
          <div className="inline-flex items-center justify-center p-3 bg-white/[0.03] rounded-2xl border border-white/[0.05] mb-4 shadow-[0_0_30px_rgba(245,158,11,0.05)]">
            <Target className="w-8 h-8 text-amber-400" />
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white to-white/60 mb-2">
            Free Fire Sens
          </h1>
          <p className="text-sm text-white/40">Идеальные настройки для хедшота</p>
        </motion.div>

        {/* Input Area */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="w-full relative z-10"
        >
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-amber-500/20 to-yellow-500/20 rounded-2xl blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-500" />
            <div className="relative bg-white/[0.03] border border-white/[0.08] backdrop-blur-xl rounded-2xl overflow-hidden focus-within:border-amber-500/50 transition-colors duration-300 shadow-2xl">
              <div className="flex items-center px-4 py-4">
                <Smartphone className="w-5 h-5 text-white/40 mr-3 shrink-0" />
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Введите название телефона..."
                  className="w-full bg-transparent border-none outline-none text-white/90 placeholder:text-white/30 text-[15px] font-medium"
                />
              </div>
            </div>
          </div>

          <button
            onClick={handleGenerate}
            className={cn(
              "relative w-full mt-5 py-4 rounded-2xl font-semibold text-[15px] tracking-wide",
              "bg-gradient-to-r from-amber-500 to-yellow-400 text-black shadow-[0_0_25px_rgba(245,158,11,0.25)]",
              "hover:shadow-[0_0_35px_rgba(245,158,11,0.4)] transition-all duration-300",
              "active:scale-[0.98]",
              "overflow-hidden group"
            )}
          >
            <div className="absolute inset-0 bg-white/20 translate-y-[100%] group-hover:translate-y-[0%] transition-transform duration-300" />
            <span className="relative z-10 flex items-center justify-center gap-2">
              <Sparkles className={cn("w-5 h-5", isGenerating && "animate-spin")} />
              {isGenerating ? "ГЕНЕРАЦИЯ..." : "ПОЛУЧИТЬ НАСТРОЙКУ"}
            </span>
          </button>
        </motion.div>

        {/* Results Area */}
        <AnimatePresence mode="wait">
          {settings && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="w-full mt-10 space-y-6"
            >
              <div className="flex items-center gap-4">
                <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-white/10" />
                <span className="text-xs font-semibold tracking-widest text-white/30 uppercase">Ваша настройка</span>
                <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-white/10" />
              </div>

              {/* Sensitivities Card */}
              <div className="bg-white/[0.02] border border-white/[0.05] backdrop-blur-2xl rounded-3xl p-6 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-3xl" />
                
                <div className="grid grid-cols-2 gap-x-4 gap-y-6 relative z-10">
                  <SettingItem label="Обзор" value={settings.obzor} icon={<Target size={16} />} />
                  <SettingItem label="Коллиматор" value={settings.kollimator} icon={<Crosshair size={16} />} />
                  <SettingItem label="2x Прицел" value={settings.scope2x} icon={<Hexagon size={16} />} />
                  <SettingItem label="4x Прицел" value={settings.scope4x} icon={<Zap size={16} />} />
                  <SettingItem label="Снайперский" value={settings.sniper} icon={<Target size={16} />} />
                  <SettingItem label="Кнопка Св. Камеры" value={settings.freeCamera} icon={<Crosshair size={16} />} />
                </div>

                <div className="mt-6 pt-5 border-t border-white/[0.05] flex justify-between items-center">
                  <div className="text-white/50 text-[13px] font-medium flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.8)]" />
                    Кнопка Огня
                  </div>
                  <div className="text-2xl font-bold text-amber-400 tracking-tight">
                    <AnimatedNumber value={settings.buttonVal} />
                  </div>
                </div>
              </div>

              {/* Visualization Area */}
              <div className="relative w-full aspect-video bg-black/40 rounded-3xl overflow-hidden border border-white/[0.08] shadow-2xl group">
                {/* Fallback pattern if image is missing */}
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)', backgroundSize: '16px 16px' }} />
                
                {/* Background Image */}
                <img 
                  src={`${import.meta.env.BASE_URL}resurska.jpeg.jpeg`}
                  alt="Game layout" 
                  className="absolute inset-0 w-full h-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => {
                    // Just hide broken icon but keep it in DOM
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                {/* Fire Button Overlay */}
                <motion.div
                  className="absolute z-10 drop-shadow-[0_0_15px_rgba(245,158,11,0.4)]"
                  initial={false}
                  animate={{
                    left: `${buttonPos.x}%`,
                    top: `${buttonPos.y}%`,
                    width: `${buttonSize}%`,
                    height: `${buttonSize * (16/9)}%`
                  }}
                  transition={{ type: "spring", stiffness: 100, damping: 15 }}
                >
                  <div className="w-full h-full relative rounded-full border-2 border-amber-400/50 shadow-[inset_0_0_15px_rgba(245,158,11,0.3)] bg-black/20 backdrop-blur-[2px] overflow-hidden flex items-center justify-center">
                    <img 
                      src={`${import.meta.env.BASE_URL}knopka.jpeg.jpeg`}
                      alt="Fire button" 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        // Fallback circle if image is missing
                        (e.target as HTMLImageElement).style.display = 'none';
                        (e.target as HTMLImageElement).parentElement!.classList.add('bg-gradient-to-br', 'from-amber-400/30', 'to-amber-600/30');
                      }}
                    />
                    <div className="absolute inset-0 rounded-full border border-white/20" />
                  </div>
                </motion.div>

                {/* Bottom-right active zone indicator (subtle) */}
                <div className="absolute bottom-0 right-0 w-[45%] h-[45%] border-t border-l border-white/[0.03] bg-white/[0.01] pointer-events-none rounded-tl-3xl backdrop-blur-[1px]" />
              </div>
              
              <p className="text-center text-[11px] text-white/20 pb-8">
                Разработано для максимальной точности
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

// Subcomponent for individual setting item
function SettingItem({ label, value, icon }: { label: string, value: number, icon: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5 overflow-hidden">
      <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-medium text-white/40 uppercase tracking-wider">
        <span className="text-white/20 shrink-0">{icon}</span>
        <span className="truncate">{label}</span>
      </div>
      <div className="text-2xl font-bold tracking-tight text-white/90">
        <AnimatedNumber value={value} />
      </div>
    </div>
  );
}
