import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Dumbbell, Clock, Activity, Flame, CheckCircle2, Circle } from 'lucide-react';
import { WEEKLY_ROUTINE } from './constants';
import { Exercise, ExerciseGroup, RoutineDay, RoutineVariant } from './types';

// --- Helper for Weekly Reset Logic ---
const getWeekId = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  // Set to nearest Monday: current date - (day of week - 1)
  // If today is Sunday (0), we subtract -6 to go back to last Monday.
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  const monday = new Date(d.setDate(diff));
  return `${monday.getFullYear()}-W${Math.ceil((monday.getDate() + 6) / 7)}-${monday.getMonth()}`;
};

// --- Animation Components ---

const AnimContainer: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="w-full h-full min-h-[160px] bg-slate-900 flex items-center justify-center relative overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-800 to-slate-950 opacity-50" />
    {children}
  </div>
);

// Helper to rotate visual for incline/angles
const Rotator: React.FC<{ deg: number; children: React.ReactNode }> = ({ deg, children }) => (
  <g transform={`rotate(${deg}, 50, 50)`}>{children}</g>
);

const ExerciseVisual: React.FC<{ exerciseId: string }> = ({ exerciseId }) => {
  const transition = {
    duration: 1.5,
    repeat: Infinity,
    repeatType: "reverse" as const,
    ease: "easeInOut" as const
  };

  // Red Theme Colors
  const neonColor = "#ef4444"; // Tailwind red-500
  const neonStyle = { stroke: neonColor, strokeWidth: 4, strokeLinecap: "round" as const, fill: "none" };
  const darkStyle = { stroke: "#334155", strokeWidth: 4, strokeLinecap: "round" as const, fill: "none" };
  const fillStyle = { fill: "#334155" };

  const renderContent = () => {
    switch (exerciseId) {
      // --- CHEST ---
      case 'p1': // Flat Press
      case 'u1':
      case 'h_tri2': // Diamond Pushups (Visual reuse)
        return (
          <>
            <motion.path d="M20,70 L80,70" style={darkStyle} /> {/* Bench */}
            <motion.path d="M25,65 L75,65" style={neonStyle} animate={{ y: [-30, 0, -30] }} transition={transition} />
            <motion.circle cx="25" cy="65" r="5" fill={neonColor} animate={{ y: [-30, 0, -30] }} transition={transition} />
            <motion.circle cx="75" cy="65" r="5" fill={neonColor} animate={{ y: [-30, 0, -30] }} transition={transition} />
          </>
        );
      case 'p2': // Incline Press
      case 'u2':
        return (
          <Rotator deg={-25}>
            <motion.path d="M20,70 L80,70" style={darkStyle} />
            <motion.path d="M25,65 L75,65" style={neonStyle} animate={{ y: [-30, 0, -30] }} transition={transition} />
            <motion.circle cx="25" cy="65" r="5" fill={neonColor} animate={{ y: [-30, 0, -30] }} transition={transition} />
            <motion.circle cx="75" cy="65" r="5" fill={neonColor} animate={{ y: [-30, 0, -30] }} transition={transition} />
          </Rotator>
        );
      case 'p3': // Flys
      case 'u3':
        return (
          <>
            <motion.path d="M50,80 Q20,80 20,40" style={neonStyle} animate={{ d: ["M50,80 Q20,80 20,40", "M50,80 Q45,80 45,20", "M50,80 Q20,80 20,40"] }} transition={transition} />
            <motion.path d="M50,80 Q80,80 80,40" style={neonStyle} animate={{ d: ["M50,80 Q80,80 80,40", "M50,80 Q55,80 55,20", "M50,80 Q80,80 80,40"] }} transition={transition} />
            <circle cx="50" cy="80" r="5" fill="#334155" />
          </>
        );
      case 'p4': // Crossover (High to Low)
      case 'u4':
        return (
          <>
             <path d="M10,10 L30,40" stroke="#334155" strokeWidth="2" />
             <path d="M90,10 L70,40" stroke="#334155" strokeWidth="2" />
             <motion.path d="M30,40 Q50,60 50,80" style={neonStyle} animate={{ d: ["M30,40 Q50,60 50,80", "M30,40 Q40,50 45,50", "M30,40 Q50,60 50,80"] }} transition={transition} />
             <motion.path d="M70,40 Q50,60 50,80" style={neonStyle} animate={{ d: ["M70,40 Q50,60 50,80", "M70,40 Q60,50 55,50", "M70,40 Q50,60 50,80"] }} transition={transition} />
          </>
        );

      // --- SHOULDERS ---
      case 'h1': // Shoulder Press
      case 'u9':
        return (
          <>
            <motion.path d="M20,50 L80,50" style={neonStyle} animate={{ y: [-30, 0, -30] }} transition={transition} />
            <motion.circle cx="20" cy="50" r="6" fill={neonColor} animate={{ y: [-30, 0, -30] }} transition={transition} />
            <motion.circle cx="80" cy="50" r="6" fill={neonColor} animate={{ y: [-30, 0, -30] }} transition={transition} />
            <path d="M50,90 L50,60 M40,60 L60,60" stroke="#334155" strokeWidth="4" />
          </>
        );
      case 'h2': // Lat Raise
      case 'u10':
      case 'd2': // Birds (similar motion)
        return (
          <>
             <path d="M50,90 L50,50" stroke="#334155" strokeWidth="4" />
             <motion.path d="M50,50 L80,60" style={neonStyle} animate={{ d: ["M50,50 L80,60", "M50,50 L85,40", "M50,50 L80,60"] }} transition={transition} />
             <motion.path d="M50,50 L20,60" style={neonStyle} animate={{ d: ["M50,50 L20,60", "M50,50 L15,40", "M50,50 L20,60"] }} transition={transition} />
          </>
        );
      case 'h3': // Cable Lateral
      case 'u11':
        return (
          <>
             <path d="M10,80 L40,80" stroke="#334155" strokeWidth="2" />
             <motion.path d="M20,80 L60,50" style={neonStyle} animate={{ d: ["M20,80 L40,80", "M20,80 L70,40", "M20,80 L40,80"] }} transition={transition} />
             <circle cx="20" cy="80" r="3" fill="#fff" />
          </>
        );
      case 'h4': // Arnold Press
      case 'u12':
        return (
          <>
             <path d="M40,90 L60,90" stroke="#334155" strokeWidth="2" />
             <motion.path d="M30,60 L70,60" style={neonStyle} animate={{ y: [-30, 0, -30], rotate: [0, 180, 0] }} transition={transition} />
             <motion.circle cx="30" cy="60" r="5" fill={neonColor} animate={{ y: [-30, 0, -30] }} transition={transition} />
             <motion.circle cx="70" cy="60" r="5" fill={neonColor} animate={{ y: [-30, 0, -30] }} transition={transition} />
          </>
        );

      // --- TRICEPS ---
      case 't1': // Pushdown
      case 't2': // Rope
      case 'pa13':
      case 'h_tri1': // Dips
        return (
          <>
            <path d="M50,10 L50,30" stroke="#334155" strokeWidth="4" />
            <motion.path d="M30,30 L70,30" style={neonStyle} animate={{ y: [0, 40, 0] }} transition={transition} />
            <motion.path d="M50,30 L50,70" style={neonStyle} animate={{ pathLength: [0.2, 1, 0.2] }} transition={transition} />
          </>
        );
      case 't3': // Overhead
      case 'pa14':
      case 'pa15':
      case 'h_tri3': // Wall extension
        return (
          <>
            <path d="M50,90 L50,60" stroke="#334155" strokeWidth="4" />
            <motion.path d="M50,60 L50,20" style={neonStyle} animate={{ y: [20, -10, 20], scaleY: [0.5, 1, 0.5] }} transition={transition} />
            <motion.circle cx="50" cy="20" r="8" fill={neonColor} animate={{ y: [20, -10, 20] }} transition={transition} />
          </>
        );
      case 't4': // Kickback
      case 'pa16':
      case 'h_tri4': // Home kickback
        return (
          <>
            <path d="M30,50 L50,50" stroke="#334155" strokeWidth="4" />
            <motion.path d="M50,50 L80,50" style={{ ...neonStyle, originX: "50px", originY: "50px" } as any} animate={{ rotate: [0, 45, 0] }} transition={transition} />
            <motion.circle cx="80" cy="50" r="5" fill={neonColor} style={{ originX: "-30px", originY: "0px" } as any} animate={{ rotate: [0, 45, 0] }} transition={transition} />
          </>
        );

      // --- BACK ---
      case 'e1': // Lat Pulldown
      case 'u5':
      case 'h_bic4': // Chins/Pullups (similar vertical pull)
        return (
          <>
            <motion.path d="M20,20 L80,20" style={neonStyle} animate={{ y: [0, 50, 0], scaleX: [1, 0.8, 1] }} transition={transition} />
            <path d="M50,0 L50,20" stroke="#334155" strokeWidth="2" />
            <path d="M40,90 L60,90 L50,60 Z" style={fillStyle} />
          </>
        );
      case 'e2': // Seated Row
      case 'u6':
        return (
          <>
             <circle cx="20" cy="50" r="5" fill="#334155" />
             <motion.path d="M80,50 L30,50" style={neonStyle} strokeDasharray="10 10" animate={{ pathOffset: [0, -20, 0] }} transition={transition} />
             <motion.rect x="75" y="45" width="10" height="10" fill={neonColor} animate={{ x: [0, -40, 0] }} transition={transition} />
          </>
        );
      case 'e3': // Dumbbell Row
      case 'u7':
        return (
          <>
             <path d="M20,60 L40,60" stroke="#334155" strokeWidth="4" /> {/* Bench */}
             <motion.line x1="40" y1="60" x2="40" y2="90" style={neonStyle} animate={{ y2: [90, 70, 90] }} transition={transition} />
             <motion.circle cx="40" cy="90" r="6" fill={neonColor} animate={{ cy: [90, 70, 90] }} transition={transition} />
          </>
        );
      case 'e4': // Pullover
      case 'u8':
        return (
          <>
             <path d="M20,60 L80,60" stroke="#334155" strokeWidth="4" /> {/* Bench */}
             <motion.path d="M30,60 Q50,20 70,60" style={neonStyle} animate={{ d: ["M30,60 Q50,10 70,60", "M30,60 Q50,60 70,60", "M30,60 Q50,10 70,60"] }} transition={transition} />
          </>
        );

      // --- BICEPS ---
      case 'b1': // Curl
      case 'b2':
      case 'pa9':
      case 'pa10':
      case 'h_bic1': // Backpack curl
        return (
          <>
            <path d="M50,80 L50,50" stroke="#334155" strokeWidth="4" />
            <motion.path d="M50,50 L80,50" style={{ ...neonStyle, originX: "50px", originY: "50px" } as any} animate={{ rotate: [0, -110, 0] }} transition={transition} />
            <motion.circle cx="80" cy="50" r="6" fill={neonColor} style={{ originX: "-30px", originY: "0px" } as any} animate={{ rotate: [0, -110, 0] }} transition={transition} />
          </>
        );
      case 'b3': // Cable Curl
      case 'pa11':
      case 'h_bic3': // Towel curl
        return (
          <>
            <path d="M10,90 L30,90" stroke="#334155" strokeWidth="2" />
            <motion.path d="M20,90 L60,50" style={neonStyle} animate={{ d: ["M20,90 L60,80", "M20,90 L60,40", "M20,90 L60,80"] }} transition={transition} />
          </>
        );
      case 'b4': // Hammer
      case 'pa12':
      case 'h_bic2': // Hammer bottles
         return (
          <>
            <path d="M50,80 L50,50" stroke="#334155" strokeWidth="4" />
            <motion.path d="M50,50 L80,50" style={{ ...neonStyle, originX: "50px", originY: "50px" } as any} animate={{ rotate: [0, -90, 0] }} transition={transition} />
            <motion.rect x="75" y="45" width="10" height="10" fill={neonColor} style={{ originX: "-25px", originY: "5px" } as any} animate={{ rotate: [0, -90, 0] }} transition={transition} />
          </>
        );

      // --- REAR DELT ---
      case 'd1': // Face Pull
        return (
          <>
             <circle cx="80" cy="50" r="5" fill="#334155" />
             <motion.path d="M80,50 L40,50" style={neonStyle} animate={{ pathLength: [0.5, 1, 0.5] }} transition={transition} />
             <motion.path d="M40,50 L30,30 M40,50 L30,70" style={neonStyle} animate={{ x: [0, 20, 0] }} transition={transition} />
          </>
        );
      case 'd3': // Reverse Fly Machine
      case 'd4': // Rear delt cable
        return (
          <>
            <circle cx="50" cy="50" r="5" fill="#334155" />
            <motion.path d="M50,50 L20,50" style={{ ...neonStyle, originX: "50px", originY: "50px" } as any} animate={{ rotate: [0, 45, 0] }} transition={transition} />
            <motion.path d="M50,50 L80,50" style={{ ...neonStyle, originX: "50px", originY: "50px" } as any} animate={{ rotate: [0, -45, 0] }} transition={transition} />
          </>
        );

      // --- LEGS (COMPOUND) ---
      case 'leg1': // Squat
      case 'pa1':
      case 'h_leg2': // Jump squat
        return (
          <>
             <path d="M20,90 L80,90" stroke="#334155" strokeWidth="2" />
             <motion.path d="M30,20 L70,20 L60,90 L40,90 Z" style={neonStyle} animate={{ d: ["M30,20 L70,20 L60,90 L40,90 Z", "M30,50 L70,50 L65,90 L35,90 Z", "M30,20 L70,20 L60,90 L40,90 Z"] }} transition={transition} />
             <motion.rect x="25" y="15" width="50" height="5" fill={neonColor} animate={{ y: [0, 30, 0] }} transition={transition} />
          </>
        );
      case 'leg2': // Leg Press
      case 'pa2':
        return (
          <Rotator deg={-45}>
             <path d="M30,90 L70,90" stroke="#334155" strokeWidth="2" />
             <motion.rect x="30" y="20" width="40" height="10" rx="2" fill="#334155" animate={{ y: [0, 40, 0] }} transition={transition} />
             <motion.path d="M30,90 L50,30 L70,90" style={neonStyle} animate={{ d: ["M30,90 L50,30 L70,90", "M30,90 L50,70 L70,90", "M30,90 L50,30 L70,90"] }} transition={transition} />
          </Rotator>
        );
      case 'leg3': // Lunge
      case 'pa3':
      case 'h_leg1': // Bulgarian
      case 'h_leg3': // Walking lunge
      case 'h_leg4': // Step up
        return (
          <>
             <path d="M10,90 L90,90" stroke="#334155" strokeWidth="2" />
             <motion.path d="M30,40 L30,90" style={neonStyle} animate={{ d: ["M30,40 L30,90", "M30,60 L30,90", "M30,40 L30,90"] }} transition={transition} />
             <motion.path d="M70,40 L70,90" style={neonStyle} animate={{ d: ["M70,40 L70,90", "M50,60 L50,90", "M70,40 L70,90"] }} transition={transition} />
          </>
        );
      case 'leg4': // RDL
      case 'pa4':
        return (
          <>
             <path d="M40,90 L60,90" stroke="#334155" strokeWidth="2" />
             <motion.path d="M50,40 L50,90" style={{ ...neonStyle, originX: "50px", originY: "90px" } as any} animate={{ d: ["M50,40 L50,90", "M50,60 L50,90", "M50,40 L50,90"], rotate: [0, 45, 0] }} transition={transition} />
             <motion.circle cx="50" cy="40" r="5" fill={neonColor} style={{ originX: "0px", originY: "50px" } as any} animate={{ rotate: [0, 45, 0] }} transition={transition} />
          </>
        );

      // --- LEGS (ISOLATION) ---
      case 'iso1': // Leg Ext
      case 'pa5':
        return (
          <>
             <path d="M40,50 L40,80" stroke="#334155" strokeWidth="4" />
             <motion.path d="M40,50 L40,90" style={{ ...neonStyle, originX: "40px", originY: "50px" } as any} animate={{ rotate: [0, -70, 0] }} transition={transition} />
             <circle cx="40" cy="50" r="3" fill="#fff" />
             <motion.rect x="35" y="85" width="10" height="5" fill={neonColor} style={{ originX: "5px", originY: "-35px" } as any} animate={{ rotate: [0, -70, 0] }} transition={transition} />
          </>
        );
      case 'iso2': // Leg Curl
      case 'iso3':
      case 'pa6':
      case 'pa7':
      case 'h_iso2': // Sliders (Curl motion)
        return (
           <>
             <path d="M40,50 L40,80" stroke="#334155" strokeWidth="4" />
             <motion.path d="M40,50 L40,90" style={{ ...neonStyle, originX: "40px", originY: "50px" } as any} animate={{ rotate: [0, 90, 0] }} transition={transition} />
             <circle cx="40" cy="50" r="3" fill="#fff" />
          </>
        );
      case 'iso4': // Glute kickback
      case 'pa8':
      case 'h_iso1': // Glute bridge (hip ext)
      case 'h_iso4': // Glute kickback
        return (
          <>
             <path d="M40,50 L40,90" stroke="#334155" strokeWidth="4" />
             <motion.path d="M40,50 L40,85" style={{ ...neonStyle, originX: "40px", originY: "50px" } as any} animate={{ rotate: [0, 45, 0] }} transition={transition} />
          </>
        );
      
      // --- CALVES ---
      case 'cal1':
      case 'cal2':
      case 'cal3':
      case 'cal4':
      case 'h_iso3': // Calves home
        return (
           <>
             <path d="M30,90 L70,90" stroke="#334155" strokeWidth="2" />
             <motion.path d="M40,80 L60,80 L60,40 L40,40 Z" style={neonStyle} animate={{ y: [0, -15, 0] }} transition={{ ...transition, duration: 0.8 }} />
           </>
        );

      default:
        // Generic Fallback
        return (
            <motion.circle cx="50" cy="50" r="20" style={neonStyle} animate={{ scale: [1, 1.2, 1] }} transition={transition} />
        );
    }
  };

  return (
    <AnimContainer>
      <svg viewBox="0 0 100 100" className="w-28 h-28 z-10 overflow-visible">
        {renderContent()}
      </svg>
    </AnimContainer>
  );
};

// --- Sub-Components ---

const ExerciseCard: React.FC<{ exercise: Exercise }> = ({ exercise }) => {
  return (
    <div 
      className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700 shadow-lg hover:border-red-500 transition-colors duration-300 group flex flex-col sm:flex-row"
    >
      <div className="w-full sm:w-48 flex-shrink-0 bg-slate-900 border-b sm:border-b-0 sm:border-r border-slate-700">
        <ExerciseVisual exerciseId={exercise.id} />
      </div>
      
      <div className="p-5 flex flex-col justify-center flex-grow">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-2">
            <h4 className="text-white font-bold text-xl leading-tight uppercase brand-font tracking-wide">{exercise.name}</h4>
            <div className="flex items-center gap-1.5 mt-1 sm:mt-0">
                <Activity size={14} className="text-red-500" />
                <span className="text-xs uppercase font-bold text-red-500 tracking-wider">Técnica</span>
            </div>
        </div>
        
        <p className="text-slate-300 text-sm leading-relaxed border-t border-slate-700/50 pt-2 mt-1">
          {exercise.description}
        </p>
      </div>
    </div>
  );
};

const GroupSection: React.FC<{ group: ExerciseGroup }> = ({ group }) => {
  return (
    <div className="mb-8 last:mb-0">
      <div className="flex items-baseline justify-between mb-4 border-b border-slate-700 pb-2">
        <h3 className="text-2xl text-white font-bold uppercase brand-font tracking-wider flex items-center gap-2">
          <Flame size={20} className="text-orange-500" />
          {group.groupName}
        </h3>
        <span className="text-xs font-bold text-red-500 bg-red-500/10 px-3 py-1 rounded-full uppercase tracking-wide border border-red-500/20">
          {group.instruction}
        </span>
      </div>
      {/* Changed to single column for larger, full-width cards */}
      <div className="grid grid-cols-1 gap-4">
        {group.exercises.map((ex) => (
          <ExerciseCard key={ex.id} exercise={ex} />
        ))}
      </div>
    </div>
  );
};

const RestDayView: React.FC<{ quote?: string }> = ({ quote }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    className="bg-slate-800/50 p-8 rounded-xl border border-slate-700 text-center flex flex-col items-center justify-center gap-6 py-16"
  >
    <div className="w-20 h-20 bg-slate-700/50 rounded-full flex items-center justify-center text-red-500 mb-2 border border-slate-600">
      <Clock size={40} />
    </div>
    <div>
        <h3 className="text-3xl text-white brand-font uppercase tracking-widest mb-2">Día de Recuperación</h3>
        <div className="h-1 w-20 bg-red-500 mx-auto rounded-full opacity-50"></div>
    </div>
    <p className="text-slate-300 italic max-w-lg text-xl font-light">"{quote}"</p>
  </motion.div>
);

const DayAccordion: React.FC<{ 
  day: RoutineDay; 
  isOpen: boolean; 
  isCompleted: boolean;
  onToggle: () => void;
  onToggleComplete: () => void;
  id?: string;
}> = ({ day, isOpen, isCompleted, onToggle, onToggleComplete, id }) => {
  // State for variant switching (Day 6)
  const [activeVariantId, setActiveVariantId] = useState<string>(day.variants ? day.variants[0].id : '');

  // Determine what to render based on variants or regular groups
  const groupsToRender = day.variants 
    ? day.variants.find(v => v.id === activeVariantId)?.groups 
    : day.groups;

  return (
    <div id={id} className={`mb-4 rounded-2xl overflow-hidden border shadow-xl scroll-mt-28 transition-colors duration-300 ${
        isCompleted ? 'bg-slate-900 border-green-500/30' : 'bg-slate-900 border-slate-800'
    }`}>
      <div 
        onClick={onToggle}
        className={`w-full flex items-center justify-between p-5 cursor-pointer transition-all duration-300 ${
          isOpen ? 'bg-slate-800' : 'hover:bg-slate-800/50'
        }`}
      >
        <div className="flex items-center gap-4">
          <button
            onClick={(e) => {
                e.stopPropagation();
                onToggleComplete();
            }}
            className={`w-14 h-14 rounded-xl flex items-center justify-center shadow-inner transition-colors border ${
                isCompleted 
                ? 'bg-green-500 border-green-400 text-slate-900' 
                : day.type === 'REST' 
                    ? 'bg-slate-700 border-slate-600 text-slate-400' 
                    : 'bg-red-500/10 border-slate-700 text-red-500 hover:bg-red-500/20'
            }`}
          >
             {isCompleted ? <CheckCircle2 size={28} /> : (day.type === 'REST' ? <Clock size={24}/> : <span className="text-2xl font-bold brand-font">{day.id}</span>)}
          </button>

          <div className="text-left">
            <h2 className={`text-2xl sm:text-3xl font-bold uppercase brand-font tracking-wide flex items-center gap-2 ${isOpen ? 'text-white' : 'text-slate-200'} ${isCompleted && !isOpen ? 'line-through decoration-green-500/50 opacity-60' : ''}`}>
              {day.title}
            </h2>
            <p className="text-sm text-slate-500 font-medium uppercase tracking-wider">{day.subtitle}</p>
          </div>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className={isOpen ? 'text-red-500' : 'text-slate-600'}
        >
          <ChevronDown size={28} />
        </motion.div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="p-6 border-t border-slate-700/50 bg-slate-800/20">
                {/* Variant Switcher for Day 6 */}
                {day.variants && (
                    <div className="flex p-1 bg-slate-900 rounded-lg mb-8 max-w-md mx-auto border border-slate-700">
                        {day.variants.map(variant => (
                            <button
                                key={variant.id}
                                onClick={() => setActiveVariantId(variant.id)}
                                className={`flex-1 py-2 text-sm font-bold uppercase tracking-wider rounded-md transition-all ${
                                    activeVariantId === variant.id 
                                    ? 'bg-red-600 text-white shadow-lg' 
                                    : 'text-slate-400 hover:text-white'
                                }`}
                            >
                                {variant.label}
                            </button>
                        ))}
                    </div>
                )}

              {day.type === 'REST' ? (
                <RestDayView quote={day.quote} />
              ) : (
                groupsToRender?.map((group, idx) => (
                  <GroupSection key={idx} group={group} />
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [expandedDayId, setExpandedDayId] = useState<number | null>(null);
  const [completedDays, setCompletedDays] = useState<number[]>([]);

  // Check for weekly reset on mount
  useEffect(() => {
    const currentWeekId = getWeekId();
    const storedWeekId = localStorage.getItem('gym_week_id');
    const storedCompleted = JSON.parse(localStorage.getItem('gym_completed_days') || '[]');

    if (currentWeekId !== storedWeekId) {
        // New week, reset
        setCompletedDays([]);
        localStorage.setItem('gym_week_id', currentWeekId);
        localStorage.setItem('gym_completed_days', JSON.stringify([]));
    } else {
        // Same week, load
        setCompletedDays(storedCompleted);
    }
  }, []);

  const toggleDay = (id: number) => {
    setExpandedDayId(expandedDayId === id ? null : id);
  };

  const toggleComplete = (id: number) => {
      setCompletedDays(prev => {
          const newState = prev.includes(id) 
            ? prev.filter(d => d !== id) 
            : [...prev, id];
          
          localStorage.setItem('gym_completed_days', JSON.stringify(newState));
          return newState;
      });
  };

  const scrollToDay = (dayId: number) => {
    setExpandedDayId(dayId);
    setTimeout(() => {
        const element = document.getElementById(`day-${dayId}`);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, 100);
  };

  return (
    <div className="min-h-screen pb-20 bg-[#0f172a] text-slate-200 selection:bg-red-500 selection:text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#0f172a]/95 backdrop-blur-md border-b border-slate-800 shadow-2xl">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-red-500 p-2 rounded-lg text-slate-900 shadow-[0_0_15px_rgba(239,68,68,0.3)]">
              <Dumbbell size={28} strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white uppercase brand-font leading-none tracking-widest">
                GARAGEGYM <span className="text-red-500">PRO</span>
              </h1>
              <p className="text-xs text-slate-500 font-bold tracking-[0.3em] uppercase ml-0.5">Rutina Semanal</p>
            </div>
          </div>
          
          {/* Progress Indicator */}
          <div className="hidden sm:flex items-center gap-2 bg-slate-800 py-1 px-3 rounded-full border border-slate-700">
             <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Progreso</span>
             <div className="flex gap-1">
                {WEEKLY_ROUTINE.map(d => (
                    <div 
                        key={d.id} 
                        className={`w-2 h-2 rounded-full ${completedDays.includes(d.id) ? 'bg-green-500' : 'bg-slate-700'}`}
                    />
                ))}
             </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 pt-10">
        <div className="mb-8 text-center">
            <h2 className="text-3xl text-white font-bold mb-2 brand-font uppercase tracking-wide">Tu Plan de Entrenamiento</h2>
            <p className="text-slate-400 text-sm max-w-xl mx-auto">
              Marca los días completados haciendo click en el número. Se reiniciará el próximo lunes.
            </p>
        </div>

        {/* Navigation Menu */}
        <nav className="grid grid-cols-4 lg:grid-cols-7 gap-1.5 mb-8 max-w-5xl mx-auto">
            {WEEKLY_ROUTINE.map((day) => {
                const isDone = completedDays.includes(day.id);
                return (
                    <button
                        key={day.id}
                        onClick={() => scrollToDay(day.id)}
                        className={`
                            py-2 px-1 rounded-md border transition-all duration-300 flex flex-col items-center justify-center gap-0.5 group relative overflow-hidden
                            ${expandedDayId === day.id
                                ? 'bg-red-500 border-red-500 text-slate-900 shadow-[0_0_10px_rgba(239,68,68,0.4)]'
                                : isDone 
                                    ? 'bg-slate-900 border-green-500/50 text-green-500'
                                    : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-red-500 hover:text-red-400 hover:bg-slate-800/80'
                            }
                        `}
                    >
                        {isDone && (
                            <div className="absolute top-1 right-1">
                                <div className="w-1.5 h-1.5 bg-green-500 rounded-full shadow-[0_0_5px_#22c55e]"></div>
                            </div>
                        )}
                        <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider">Día {day.id}</span>
                        <span className="text-[9px] sm:text-[10px] font-medium truncate w-full text-center leading-none">
                            {day.type === 'REST' ? 'Descanso' : day.title.replace(/DÍA \d+ – /, '')}
                        </span>
                    </button>
                )
            })}
         </nav>

        <div className="space-y-4">
          {WEEKLY_ROUTINE.map((day) => (
            <DayAccordion 
              key={day.id}
              id={`day-${day.id}`}
              day={day} 
              isOpen={expandedDayId === day.id} 
              isCompleted={completedDays.includes(day.id)}
              onToggle={() => toggleDay(day.id)} 
              onToggleComplete={() => toggleComplete(day.id)}
            />
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 py-10 text-center text-slate-600 text-sm border-t border-slate-800 bg-[#0b1120]">
        <p className="brand-font uppercase tracking-widest text-xl mb-2 text-slate-500">No Pain No Gain</p>
        <p>© {new Date().getFullYear()} Entrenamiento Personal</p>
      </footer>
    </div>
  );
}