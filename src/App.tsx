import React, { useState, useEffect } from 'react';
import { 
  motion, 
  AnimatePresence 
} from 'framer-motion';
import { 
  Leaf, 
  Cpu, 
  Layers, 
  Globe, 
  RefreshCw, 
  Tv, 
  Trash2, 
  Recycle, 
  Sun, 
  Wind, 
  Zap, 
  Thermometer, 
  Award, 
  BookOpen, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
  Shield, 
  Activity, 
  HelpCircle, 
  HardDrive, 
  BatteryCharging, 
  Power, 
  Mail, 
  Film, 
  Cloud, 
  RotateCcw,
  Check,
  X,
  Volume2,
  Share2,
  Briefcase,
  Heart
} from 'lucide-react';

// Structuring Tip types
interface FactTip {
  id: number;
  icon: string;
  title: string;
  text: string;
  source: string;
}

// Interactive tips shown as glowing leaves (Easter egg 1)
const DISCOVER_TIPS: FactTip[] = [
  {
    id: 1,
    icon: "💡",
    title: "L'Impatto di una Mail",
    text: "Dividere un allegato pesante con i colleghi via link Cloud anziché email standard riduce il consumo di CO2 del 90%. Una singola email emette circa 4g di CO2, ma con allegati pesanti può arrivare a 50g!",
    source: "GreenIT Research"
  },
  {
    id: 2,
    icon: "🟡",
    title: "Miniera Urbana vs Terrestre",
    text: "C'è più oro in una tonnellata di vecchi smartphone che in una tonnellata di roccia mineraria vergine! Riciclare l'e-waste riduce la necessità di devastanti miniere a cielo aperto in Africa e Sudamerica.",
    source: "ONU E-waste Monitor"
  },
  {
    id: 3,
    icon: "⚡",
    title: "Il Mostro dello Streaming",
    text: "Vedere un film in streaming 4K per 2 ore consuma circa quanto tenere acceso un forno elettrico per mezz'ora. Abbassare la risoluzione a Full HD (1080p) riduce le emissioni del 75%!",
    source: "IEA Report"
  },
  {
    id: 4,
    icon: "🌿",
    title: "ITIS Archimede Sostenibile",
    text: "La scuola ITIS Archimede è attivamente impegnata a sensibilizzare gli studenti all'efficienza tecnologica sviluppando software ottimizzato, spegnendo i computer dei laboratori e promuovendo il ricondizionamento del parco macchine.",
    source: "Nota dell'Istituto"
  },
  {
    id: 5,
    icon: "🧠",
    title: "L'Intelligenza Artificiale",
    text: "La generazione di una singola immagine tramite intelligenza artificiale consuma tanta energia quanta quella necessaria per ricaricare completamente il tuo smartphone. Usala con consapevolezza!",
    source: "Hugging Face & Carnegie Mellon"
  }
];

export default function App() {
  // Global States
  const [ecoMode, setEcoMode] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'datacenter' | 'ewaste' | 'connections'>('overview');
  const [activeTip, setActiveTip] = useState<FactTip | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showArchimedeEgg, setShowArchimedeEgg] = useState<boolean>(false);
  const [fallingLeaves, setFallingLeaves] = useState<Array<{ id: number; left: number; delay: number }>>([]);

  // Toast notification helper
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 5500);
  };

  // Easter Egg: Toggle Eco Mode notification
  const handleEcoToggle = () => {
    const nextState = !ecoMode;
    setEcoMode(nextState);
    if (nextState) {
      showToast("💡 Eco-Mode Attivo! Disattivate le animazioni complesse e i gradienti pesanti per ridurre il consumo della tua scheda video (Green Software - Obiettivo 12).");
      // Trigger short falling leaves animation
      const leaves = Array.from({ length: 15 }).map((_, i) => ({
        id: Date.now() + i,
        left: Math.random() * 100,
        delay: Math.random() * 2
      }));
      setFallingLeaves(leaves);
    } else {
      showToast("☀️ Modalità standard riattivata. Le prestazioni visive sono ora al massimo!");
    }
  };

  // ==========================================
  // OBIETTIVO 9: GREEN DATA CENTER SIMULATOR
  // ==========================================
  const [energySource, setEnergySource] = useState<'coal' | 'mix' | 'geothermal'>('coal');
  const [cooling, setCooling] = useState<'standard' | 'liquid' | 'ai'>('standard');
  const [hardware, setHardware] = useState<'standard' | 'virtualized' | 'dynamic'>('standard');
  const [heatUtilization, setHeatUtilization] = useState<'waste' | 'reused'>('waste');

  // Calculates data center statistics based on selected options
  const calculatePUE = () => {
    let base = 2.0;

    // Cooling Impact (Cooling accounts for a huge chunk of energy)
    if (cooling === 'liquid') base -= 0.45;
    if (cooling === 'ai') base -= 0.65;

    // Hardware/Virtualization
    if (hardware === 'virtualized') base -= 0.15;
    if (hardware === 'dynamic') base -= 0.22;

    // Heat recovery also helps system performance index indirectly
    if (heatUtilization === 'reused') base -= 0.05;

    // Boundary constraint (PUE can't realistically go below 1.02)
    return Math.max(1.03, parseFloat(base.toFixed(2)));
  };

  const calculateEmissions = () => {
    // Arbitrary tons of CO2 based on 10MW baseline
    let baseCO2 = 8000; // tons per year

    // Energy source impact
    if (energySource === 'mix') baseCO2 *= 0.45; // 45% of original
    if (energySource === 'geothermal') baseCO2 *= 0.05; // 5% of original (95% reduction)

    // PUE multiplier (worse PUE = more energy used for same cooling)
    const pue = calculatePUE();
    const multiplier = pue / 2.0; 
    let finalCO2 = Math.round(baseCO2 * multiplier);

    // Heat utilization offsets local heating CO2
    if (heatUtilization === 'reused') {
      finalCO2 = Math.max(0, finalCO2 - 1200);
    }

    return finalCO2;
  };

  const calculateEcoScore = () => {
    let score = 10;
    
    if (energySource === 'mix') score += 25;
    if (energySource === 'geothermal') score += 40;

    if (cooling === 'liquid') score += 15;
    if (cooling === 'ai') score += 25;

    if (hardware === 'virtualized') score += 10;
    if (hardware === 'dynamic') score += 20;

    if (heatUtilization === 'reused') score += 15;

    return Math.min(100, score);
  };

  const currentPUE = calculatePUE();
  const currentEmissions = calculateEmissions();
  const currentEcoScore = calculateEcoScore();

  // ==========================================
  // OBIETTIVO 12: E-WASTE SORTING GAME
  // ==========================================
  interface TrashItem {
    id: number;
    name: string;
    desc: string;
    weightKg: number;
    toxicity: 'Low' | 'Medium' | 'High' | 'Extreme';
    components: string[];
    bestChoice: 'landfill' | 'recycling' | 'refurbish';
  }

  const TRASH_QUEUE: TrashItem[] = [
    {
      id: 1,
      name: "Smartphone datato (schermo crepato)",
      desc: "Dispositivo del 2017 con batteria degradata e display scheggiato. Contiene coltan riciclabile, ma anche piombo nocivo.",
      weightKg: 0.18,
      toxicity: 'Medium',
      components: ["Oro (30mg)", "Rame (15g)", "Litio (batteria)", "Coltan"],
      bestChoice: 'refurbish'
    },
    {
      id: 2,
      name: "Vecchio monitor CRT da ufficio",
      desc: "Il classico monitor ingombrante a tubo catodico dei primi anni 2000. Contiene quasi 2 kg di piombo e polveri di fosforo altamente nocive.",
      weightKg: 18,
      toxicity: 'Extreme',
      components: ["Piombo (1.8kg)", "Rame (150g)", "Vetro al piombo"],
      bestChoice: 'recycling'
    },
    {
      id: 3,
      name: "Server Rack dismesso (Anni '90)",
      desc: "Armadio server ad altissimo consumo energetico, non più utilizzabile nelle reti moderne. Scheda madre enorme ad altissimo contenuto di rame purissimo e oro.",
      weightKg: 25,
      toxicity: 'High',
      components: ["Oro (250mg)", "Rame (1200g)", "Alluminio", "Schede madri"],
      bestChoice: 'recycling'
    },
    {
      id: 4,
      name: "Laptop Scolastico Intel i3 (2018)",
      desc: "Portatile leggero con 4GB di RAM. Funziona perfettamente ma è stato rimpiazzato. La batteria è ancora all'80% della capacità.",
      weightKg: 2.1,
      toxicity: 'Low',
      components: ["Oro (15mg)", "Rame (40g)", "Plastica ABS", "Vetro LCD"],
      bestChoice: 'refurbish'
    },
    {
      id: 5,
      name: "Gomitolo di cavi elettrici & Ethernet",
      desc: "Una marea di vecchi cavi sfilacciati di vario tipo. Quasi impossibile farli funzionare in sicurezza, ma estremamente ricchi di rame purissimo isolato.",
      weightKg: 3.5,
      toxicity: 'Low',
      components: ["Rame (800g)", "Guaina in PVC"],
      bestChoice: 'recycling'
    }
  ];

  const [currentTrashIndex, setCurrentTrashIndex] = useState<number>(0);
  const [sortedItems, setSortedItems] = useState<Array<{ item: TrashItem; choice: string; wasCorrect: boolean; feedback: string }>>([]);
  const [mineralsGold, setMineralsGold] = useState<number>(0);
  const [mineralsCopper, setMineralsCopper] = useState<number>(0);
  const [co2SavedGame, setCo2SavedGame] = useState<number>(0);
  const [showGoldRushEgg, setShowGoldRushEgg] = useState<boolean>(false);

  const resetGame = () => {
    setCurrentTrashIndex(0);
    setSortedItems([]);
    setMineralsGold(0);
    setMineralsCopper(0);
    setCo2SavedGame(0);
    setShowGoldRushEgg(false);
  };

  const handleSortItem = (choice: 'landfill' | 'recycling' | 'refurbish') => {
    if (currentTrashIndex >= TRASH_QUEUE.length) return;

    const item = TRASH_QUEUE[currentTrashIndex];
    const isCorrect = choice === item.bestChoice;
    
    // Calculate rewards
    let goldEarned = 0;
    let copperEarned = 0;
    let co2SavedItem = 0;
    let feedback = "";

    if (choice === 'landfill') {
      feedback = "❌ SCELTA DANNOSA! Mandare i rifiuti elettronici in discarica rilascia cadmio, piombo e mercurio nei terreni agricoli, inquinando le falde e sprecando metalli rari.";
    } else if (choice === 'recycling') {
      if (item.bestChoice === 'recycling') {
        feedback = "✅ OTTIMO LAVORO! Riciclare i metalli (Urban Mining) è la scelta migliore quando l'hardware è troppo obsoleto per essere riutilizzato in sicurezza.";
      } else {
        feedback = "⚠️ CORRETTO, MA POTEVI FARE MEGLIO! Il riciclo metalli estrae oro e rame preziosi, ma questo dispositivo era ancora funzionante ed era preferibile ricondizionarlo!";
      }
      
      // Parse components for stats
      const goldMatch = item.components.find(c => c.includes("Oro"));
      const copperMatch = item.components.find(c => c.includes("Rame"));
      if (goldMatch) {
        const mg = parseInt(goldMatch.replace(/[^0-9]/g, ''));
        goldEarned = mg;
      }
      if (copperMatch) {
        const g = parseInt(copperMatch.replace(/[^0-9]/g, ''));
        copperEarned = g;
      }
      co2SavedItem = Math.round(item.weightKg * 1.8);
    } else if (choice === 'refurbish') {
      if (item.bestChoice === 'refurbish') {
        feedback = "🏆 ECCELLENTE! Riuso & Ricondizionamento (economia circolare) è la scelta da preferire in assoluto. Allungherà il ciclo vitale del PC risparmiando il 100% delle emissioni di nuova produzione.";
        // Bonus for reuse
        co2SavedItem = Math.round(item.weightKg * 4.5); // high savings
      } else {
        feedback = "❌ SCELTA INCOMPATIBILE! Questo hardware è talmente obsoleto o danneggiato che ricondizionarlo comporterebbe pericoli elettrici o sprechi energetici folli. Meglio riciclarne i materiali.";
      }
    }

    setMineralsGold(prev => prev + goldEarned);
    setMineralsCopper(prev => prev + copperEarned);
    setCo2SavedGame(prev => prev + co2SavedItem);

    setSortedItems(prev => [
      ...prev,
      { item, choice, wasCorrect: isCorrect || (choice === 'recycling' && item.bestChoice === 'refurbish'), feedback }
    ]);

    // Proceed to next or complete
    const nextIdx = currentTrashIndex + 1;
    setCurrentTrashIndex(nextIdx);

    // Easter egg check - Urban gold mine threshold
    if (mineralsGold + goldEarned >= 250) {
      setShowGoldRushEgg(true);
    }
  };

  // ==========================================
  // DIGITAL CO₂ HABITS CALCULATOR
  // ==========================================
  const [emailsSent, setEmailsSent] = useState<number>(15);
  const [streamingHours, setStreamingHours] = useState<number>(2);
  const [cloudBackups, setCloudBackups] = useState<number>(3);
  const [aiQueries, setAiQueries] = useState<boolean>(false);

  // CO2 footprint formula estimation
  // Email: ~4g normal, HD Video streaming: ~36g/hour (low compression), Cloud: ~5g/backup, AI Chat request query: 0.2g vs dynamic
  const calculateDailyCarbon = () => {
    const fromEmails = emailsSent * 0.004; // kg
    const fromStreaming = streamingHours * 0.036; // kg
    const fromCloud = cloudBackups * 0.005; // kg
    const fromAI = aiQueries ? 0.08 : 0.0; // Assume 0.08 kg baseline if utilizing generative pipelines heavy daily
    return parseFloat((fromEmails + fromStreaming + fromCloud + fromAI).toFixed(3));
  };

  const dailyCO2 = calculateDailyCarbon();
  const yearlyCO2 = Math.round(dailyCO2 * 365);
  // Tangible equivalents
  const smartphoneCharges = Math.round(yearlyCO2 * 122); // 1kg CO2 ~ 122 smartphone charges
  const equivalentDrivingKm = Math.round(yearlyCO2 * 8.3); // 1kg CO2 ~ 8.3 km in a modern typical hatchback car

  // ==========================================
  // SUSTAINABILITY TECH QUIZ
  // ==========================================
  const QUIZ_QUESTIONS = [
    {
      q: "1. Cos'è l'indice PUE (Power Usage Effectiveness) in un data center?",
      options: [
        "L'efficienza dello sviluppo del software rispetto all'hardware.",
        "Il rapporto tra l'energia totale consumata dall'impianto e quella utilizzata dai soli server.",
        "Il livello di emissioni nocive emesse durante la produzione delle schede madri.",
        "Il quantitativo di fango fognario riciclato per raffreddare i computer."
      ],
      correct: 1,
      explanation: "Il PUE misura l'efficienza: un valore pari a 1.0 significa che tutta l'energia va ai server (nessuno spreco per ventole o luci). Più è vicino a 1.0, migliore è l'infrastruttura (Obiettivo 9)."
    },
    {
      q: "2. Cos'è l'Urban Mining (Miniera Urbana)?",
      options: [
        "Scavare miniere di carbone direttamente sotto le aree metropolitane europee.",
        "Raccogliere l'acqua piovana dai tetti per lavare le infrastrutture informatiche.",
        "Recuperare metalli preziosi (come oro e rame) dagli scarti elettronici e vecchi dispositivi.",
        "Un videogioco per cellulari focalizzato sullo scavo sotterraneo."
      ],
      correct: 2,
      explanation: "L'Urban Mining ci permette di smantellare l'e-waste recuperando materie prime secondarie senza distruggere nuovi ecosistemi montani (Obiettivo 12)."
    },
    {
      q: "3. In che modo il codice software impatta i consumi (Green Software)?",
      options: [
        "Il software non consuma energia, dipende unicamente da dove viene collegata la presa elettrica.",
        "Algoritmi scritti male costringono la CPU a lavorare al 100%, surriscaldando i dispositivi e dissipando preziosa energia elettrica inutilmente.",
        "Usando software open-source i server si spengono da soli durante la notte.",
        "Software colorati di verde consumano meno pixel rispetto a quelli blu."
      ],
      correct: 1,
      explanation: "Un codice leggero e ottimizzato effettua meno calcoli ridondanti, impiega meno cicli di clock e previene il riscaldamento del microprocessore, applicando l'economia di risorse (Obiettivo 12)."
    },
    {
      q: "4. Quale percentuale dell'e-waste globale viene stimato venga riciclata ufficialmente?",
      options: [
        "Circa il 95%, grazie alle rigide leggi in vigore in Occidente.",
        "Esattamente il 50%, suddiviso in modo equo in tutto lo scenario globale.",
        "Meno del 20%, il resto finisce in discariche illegali o bruciato all'aperto nei paesi impoveriti.",
        "Nessuna, l'e-waste si dissolve naturalmente nel giro di un anno biologico."
      ],
      correct: 2,
      explanation: "Purtroppo l'ONU stima che solo il 17-20% dei rifiuti tecnologici venga tracciato e riciclato a norma, esponendo l'ambiente a catastrofi da piombo e cadmio."
    },
    {
      q: "5. Come si collegano nel profondo l'Obiettivo 9 e l'Obiettivo 12?",
      options: [
        "Non hanno collegamenti, sono due temi indipendenti scritti in contesti ONU diversi.",
        "L'innovazione (9) ci permette di progettare data center efficienti e materiali riciclabili, che vengono gestiti attraverso il consumo responsabile e l'economia circolare (12).",
        "L'industrializzazione sfrenata (9) impone di bruciare tutti i rifiuti elettronici (12) per liberare spazio infrastrutturale.",
        "Si collegano solo tramite l'uso dello stesso colore istituzionale dell'ONU."
      ],
      correct: 1,
      explanation: "La tecnologia moderna da sola non basta se consumiamo dispositivi freneticamente; l'economia circolare da sola non basta senza innovazione industriale pulita. Loro due sono le facce della stessa medaglia verde!"
    }
  ];

  const [quizIndex, setQuizIndex] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [showExplanation, setShowExplanation] = useState<boolean>(false);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

  const handleAnswerSubmit = () => {
    if (selectedAnswer === null) return;
    
    if (selectedAnswer === QUIZ_QUESTIONS[quizIndex].correct) {
      setQuizScore(prev => prev + 1);
    }
    setShowExplanation(true);
  };

  const handleNextQuestion = () => {
    setSelectedAnswer(null);
    setShowExplanation(false);
    if (quizIndex + 1 < QUIZ_QUESTIONS.length) {
      setQuizIndex(prev => prev + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const resetQuiz = () => {
    setQuizIndex(0);
    setSelectedAnswer(null);
    setQuizScore(0);
    setShowExplanation(false);
    setQuizFinished(false);
  };

  return (
    <div className={`min-h-screen mesh-bg transition-colors duration-500 font-sans tracking-tight relative overflow-hidden ${
      ecoMode 
        ? 'text-stone-200 selection:bg-emerald-800/60 selection:text-white' 
        : 'text-slate-100 selection:bg-emerald-500/30 selection:text-emerald-300'
    }`}>
      
      {/* Background Grid Accent */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808005_1px,transparent_1px),linear-gradient(to_bottom,#80808005_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      {/* Decorative Falling Leaves (Easter Egg / Active state) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {fallingLeaves.map(leaf => (
          <motion.div
            key={leaf.id}
            initial={{ y: -50, x: `${leaf.left}vw`, rotate: 0, opacity: 0.9 }}
            animate={{ 
              y: '110vh', 
              x: `${leaf.left + (Math.sin(leaf.id) * 8)}vw`,
              rotate: 360 
            }}
            transition={{ 
              duration: 4 + Math.random() * 4, 
              delay: leaf.delay, 
              ease: "linear" 
            }}
            className="absolute text-emerald-500/40 text-2xl"
          >
            🍃
          </motion.div>
        ))}
      </div>

      {/* Popups & Dialogs for facts clicked (Easter Egg - knowledge bubbles) */}
      <AnimatePresence>
        {activeTip && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50 backdrop-blur-md">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass p-6 rounded-2xl max-w-md w-full shadow-2xl relative"
            >
              <button 
                onClick={() => setActiveTip(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white glass-button p-2 rounded-full transition-colors"
                id="close-tip-btn"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">{activeTip.icon}</span>
                <div>
                  <h3 className="text-emerald-400 font-bold text-lg">{activeTip.title}</h3>
                  <span className="text-xs bg-slate-700/50 px-2 py-0.5 rounded-sm text-slate-450 font-mono">Easter Egg Curiosità</span>
                </div>
              </div>
              <p className="text-slate-200 leading-relaxed text-sm mb-4">
                {activeTip.text}
              </p>
              <div className="text-xs text-emerald-400/80 font-mono border-t border-slate-700/55 pt-3">
                Fonte: {activeTip.source}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* App Header Bar */}
      <header className="glass-header sticky top-0 z-40 transition-all duration-300 shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <div className="bg-emerald-500/10 p-2 rounded-xl border border-emerald-500/30 flex items-center justify-center">
              <Leaf className="w-6 h-6 text-emerald-400 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">
                  Agenda 2030
                </span>
                <span className="text-xs glass-pill text-slate-300 px-2 py-0.5 rounded font-mono">
                  Obiettivi 9 & 12
                </span>
              </div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-teal-200 bg-clip-text text-transparent">
                IT Sostenibile: GreenTech
              </h1>
            </div>
          </div>

          {/* Center Info Credit */}
          <div className="text-right hidden md:block">
            <span className="text-xs text-slate-400 block font-light">Presentazione Elaborata per</span>
            <span className="text-sm font-semibold text-emerald-400">ITIS Archimede</span>
            <span className="text-xs text-slate-500 block">Autore: Natan Ido</span>
          </div>

          {/* Interactive controls: Standby switch (True Eco-mode easter egg) */}
          <div className="flex items-center gap-3">
            <div className="bg-slate-950/45 rounded-xl p-1.5 flex items-center gap-1.5 border border-white/5 shadow-inner">
              <button 
                onClick={handleEcoToggle}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-2 transition-all ${
                  ecoMode 
                    ? 'bg-emerald-600/90 text-white shadow-lg shadow-emerald-900/30' 
                    : 'glass-button text-slate-200 hover:text-white'
                }`}
                id="eco-mode-switch"
                title="Attiva Green Software rendering economy"
              >
                <Power className={`w-4 h-4 ${ecoMode ? 'text-white animate-spin-slow' : 'text-slate-400'}`} />
                <span>Eco Mode {ecoMode ? 'ON' : 'OFF'}</span>
              </button>
            </div>
          </div>

        </div>
      </header>

      {/* Global Toast Message system */}
      <AnimatePresence>
        {toastMessage && (
          <div className="fixed bottom-4 right-4 z-50 p-1">
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              className="glass border-l-4 border-l-emerald-500 p-4 rounded-r-xl shadow-2xl max-w-md flex items-start gap-3"
            >
              <Sparkles className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Eco-Simulatore</span>
                <p className="text-sm text-slate-100">{toastMessage}</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <main className="max-w-7xl mx-auto px-4 py-8">

        {/* Top visual announcement - Banner with ITIS details */}
        <section className="glass rounded-3xl p-6 md:p-10 mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span className="text-emerald-400 font-mono text-xs uppercase tracking-widest block mb-2 font-semibold">
                — Innovazione Digitale & Transizione Circolare
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 text-white">
                La Tecnologia nell'Agenda 2030
              </h2>
              <p className="text-slate-200 text-base md:text-lg mb-6 leading-relaxed">
                Il settore IT consuma circa il <strong className="text-emerald-300">4% dell'elettricità globale</strong>, e genera milioni di tonnellate di rifiuti elettronici. Questo sito ti mostra come l'innovazione infrastrutturale (<span className="text-teal-300 font-medium font-sans">Obiettivo 9</span>) e il consumo consapevole (<span className="text-teal-300 font-medium font-mono">Obiettivo 12</span>) si uniscono per dar vita a un futuro realmente digitale, ma sostenibile.
              </p>
              <div className="flex flex-wrap gap-3">
                <button 
                  onClick={() => setActiveTab('overview')}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === 'overview' 
                      ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20' 
                      : 'glass-button text-slate-200 hover:text-white'
                  }`}
                  id="tab-overview"
                >
                  📜 1. Strategia ONU
                </button>
                <button 
                  onClick={() => setActiveTab('datacenter')}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === 'datacenter' 
                      ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20' 
                      : 'glass-button text-slate-200 hover:text-white'
                  }`}
                  id="tab-datacenter"
                >
                  🏢 2. Eco Data Center
                </button>
                <button 
                  onClick={() => {
                    setActiveTab('ewaste');
                    resetGame();
                  }}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === 'ewaste' 
                      ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20' 
                      : 'glass-button text-slate-200 hover:text-white'
                  }`}
                  id="tab-ewaste"
                >
                  ♻️ 3. Miniera E-Waste
                </button>
                <button 
                  onClick={() => setActiveTab('connections')}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === 'connections' 
                      ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20' 
                      : 'glass-button text-slate-200 hover:text-white'
                  }`}
                  id="tab-connections"
                >
                  🧠 4. Incrocio & Quiz
                </button>
              </div>
            </div>

            {/* Micro Widget - Quick school info */}
            <div className="glass-card glass-card-hover p-5 rounded-2xl w-full md:w-80 shrink-0 shadow-xl">
              <span className="text-xs text-slate-400 uppercase font-mono tracking-wider block mb-1">Dati Progetto</span>
              <h4 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-emerald-400" />
                Dall'Archivio Scolastico
              </h4>
              <p className="text-xs text-slate-300 mb-3 leading-relaxed">
                Elaborazioni basate sulle lezioni di tecnologie informatiche sull'Agenda 2030 del corso ITIS Archimede. Con dettagli pratici su Green IT e Cloud ecologico.
              </p>
              <div 
                onClick={() => {
                  setShowArchimedeEgg(true);
                  showToast("🔔 Campanella! Hai scoperto l'Easter Egg scolastico! Sguardo puntato sull'ITIS Archimede.");
                }}
                className="bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs px-3 py-2 rounded-lg text-center font-bold cursor-pointer hover:bg-emerald-500/25 transition-colors"
              >
                🏫 Clicca per la campana ITIS
              </div>
            </div>

          </div>
        </section>

        {/* Floating knowledge leaves easter egg trigger zone */}
        <div className="mb-6 flex flex-wrap gap-3 items-center justify-between text-xs glass-card p-3 rounded-xl">
          <span className="text-slate-400 font-mono">
            🔍 EASTER EGG: Clicca sulle foglie luminose sparse nella pagina per scoprire fatti ecologici shock!
          </span>
          <div className="flex gap-2.5">
            {DISCOVER_TIPS.map((tip, i) => (
              <button
                key={tip.id}
                onClick={() => {
                  setActiveTip(tip);
                  showToast(`🍃 Consiglio Green sbloccato: "${tip.title}"!`);
                }}
                className="w-8 h-8 rounded-full bg-emerald-500/10 hover:bg-emerald-500/30 border border-emerald-500/30 flex items-center justify-center text-emerald-400 transition-all hover:scale-110 shrink-0"
                title={`Curiosità tecnologica #${i+1}`}
                id={`curiosity-leaf-${tip.id}`}
              >
                🍃
              </button>
            ))}
          </div>
        </div>

        {/* -------------------- TAB CONTENT 1: OVERVIEW -------------------- */}
        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              
              <div className="lg:col-span-4 space-y-6">
                
                <div className="glass-card glass-card-hover p-6 rounded-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-3 bg-indigo-500/10 rounded-bl-xl text-indigo-400 font-bold text-lg">
                    SDG 9
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                    <Activity className="w-5 h-5 text-indigo-400" />
                    Obiettivo 9
                  </h3>
                  <p className="text-xs text-indigo-300 font-mono uppercase tracking-widest mb-3">
                    Imprese, Innovazione & Infrastrutture
                  </p>
                  <p className="text-slate-300 text-sm leading-relaxed mb-4">
                    Costruire un'infrastruttura resiliente, promuovere l'innovazione ed una industrializzazione equa, responsabile e sostenibile.
                  </p>
                  
                  <div className="bg-slate-950/45 p-4 rounded-xl border border-white/5 text-xs text-slate-300">
                    <strong className="text-white block mb-1">Nel settore IT significa:</strong>
                    <ul className="space-y-1.5 list-disc pl-4">
                      <li>Sviluppo di infrastrutture digitali sostenibili</li>
                      <li>Data center ad altissima efficienza elettrica</li>
                      <li>Espansione dell'accesso internet veloce anche in zone remote</li>
                      <li>Green IT: intelligenza artificiale applicata ai sistemi di risparmio termico</li>
                    </ul>
                  </div>
                </div>

                <div className="glass-card glass-card-hover p-6 rounded-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-3 bg-amber-500/10 rounded-bl-xl text-amber-400 font-bold text-lg">
                    SDG 12
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                    <RefreshCw className="w-5 h-5 text-amber-400 animate-spin-slow" />
                    Obiettivo 12
                  </h3>
                  <p className="text-xs text-amber-300 font-mono uppercase tracking-widest mb-3">
                    Consumo e Produzione Responsabili
                  </p>
                  <p className="text-slate-300 text-sm leading-relaxed mb-4">
                    Garantire modelli sostenibili di produzione e di consumo puntando a un motto fondamentale dell'ONU per il futuro: <strong className="text-amber-200">"Fare di più e meglio con meno"</strong>.
                  </p>

                  <div className="bg-slate-950/45 p-4 rounded-xl border border-white/5 text-xs text-slate-300">
                    <strong className="text-white block mb-1">Nel settore IT significa:</strong>
                    <ul className="space-y-1.5 list-disc pl-4">
                      <li>Progettare hardware durevole e facilmente riciclabile</li>
                      <li>Ridurre i rifiuti elettrici ed elettronici (<strong className="text-emerald-300">e-waste</strong>)</li>
                      <li>Pratiche di economia circolare (riutilizzo del silicio)</li>
                      <li>Green software: ottimizzare gli algoritmi per sprecare meno cicli CPU</li>
                    </ul>
                  </div>
                </div>

              </div>

              {/* Central Map tree overview - interactive */}
              <div className="lg:col-span-8 glass rounded-3xl p-6 md:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <span className="p-2.5 bg-emerald-500/10 rounded-xl border border-emerald-500/30">
                      <Layers className="text-emerald-400 w-6 h-6" />
                    </span>
                    <div>
                      <h3 className="text-2xl font-bold text-white">L'Albero Digitale dell'Agenda 2030</h3>
                      <p className="text-xs text-slate-400">Clicca sui rami per approfondire le sfide dello sviluppo IT</p>
                    </div>
                  </div>

                  {/* Cute responsive visual map simulating goals connections */}
                  <div className="bg-slate-950/40 rounded-2xl p-6 border border-white/5 min-h-96 flex flex-col items-center justify-center relative">
                    
                    {/* Visual tree representation using CSS and SVGs in absolute positioning */}
                    <div className="w-full max-w-lg relative flex flex-col items-center text-center">
                      
                      {/* Interactive node: Root/Agenda 2030 */}
                      <div className="bg-emerald-900/40 border-2 border-emerald-500 p-4 rounded-xl shadow-lg relative z-10 max-w-xs cursor-default">
                        <span className="text-xs text-emerald-400 font-mono font-bold">RADICE COMUNE</span>
                        <h4 className="text-sm font-bold text-white">Sottoscritto da 193 Paesi ONU</h4>
                        <p className="text-xs text-slate-300">17 Obiettivi & 169 traguardi integrati per salvare il pianeta.</p>
                      </div>

                      {/* Connector lines built with absolute divisions */}
                      <div className="h-10 w-0.5 bg-emerald-500/40" />

                      {/* First Branch split */}
                      <div className="grid grid-cols-2 gap-8 w-full relative">
                        <div className="absolute top-0 left-1/4 right-1/4 h-0.5 bg-emerald-500/40" />
                        
                        {/* SDG 9 branch */}
                        <div className="flex flex-col items-center pt-6">
                          <div className="h-6 w-0.5 bg-emerald-500/40" />
                          <div 
                            onClick={() => {
                              setActiveTab('datacenter');
                              showToast("🏢 Reindirizzato! Risolviamo l'Obiettivo 9 configurando il tuo Green Data Center.");
                            }} 
                            className="bg-indigo-950/40 hover:bg-indigo-900/50 border border-indigo-500/60 p-4 rounded-xl shadow-md transition-all hover:scale-105 cursor-pointer max-w-xs group"
                            id="overview-node-ob9"
                          >
                            <span className="text-xs text-indigo-400 font-bold block mb-1">SDG 9: INFRASTRUTTURA</span>
                            <h5 className="text-xs font-bold text-white group-hover:text-indigo-300 transition-colors">Green Data Center</h5>
                            <p className="text-[11px] text-slate-400 mt-1">Simula l'abbattimento della CO2 ed efficienza termica (PUE).</p>
                            <span className="text-[10px] text-indigo-400 underline block mt-2">Apri simulatore →</span>
                          </div>
                        </div>

                        {/* SDG 12 branch */}
                        <div className="flex flex-col items-center pt-6">
                          <div className="h-6 w-0.5 bg-emerald-500/40" />
                          <div 
                            onClick={() => {
                              setActiveTab('ewaste');
                              showToast("♻️ Reindirizzato! Scopriamo l'Obiettivo 12 con il gioco di raccolta e riciclo.");
                            }} 
                            className="bg-amber-950/40 hover:bg-amber-900/50 border border-amber-500/60 p-4 rounded-xl shadow-md transition-all hover:scale-105 cursor-pointer max-w-xs group"
                            id="overview-node-ob12"
                          >
                            <span className="text-xs text-amber-400 font-bold block mb-1">SDG 12: CONSUMO</span>
                            <h5 className="text-xs font-bold text-white group-hover:text-amber-300 transition-colors">E-waste & Economia Circolare</h5>
                            <p className="text-[11px] text-slate-400 mt-1">Gestisci i rifiuti elettronici e scopri come riusarli.</p>
                            <span className="text-[10px] text-amber-400 underline block mt-2">Avvia il gioco →</span>
                          </div>
                        </div>

                      </div>

                      {/* Direct Connection node */}
                      <div className="h-12 w-0.5 bg-teal-500/40 mt-8" />
                      <div 
                        onClick={() => setActiveTab('connections')}
                        className="bg-teal-950/40 hover:bg-teal-900/50 border border-teal-500/60 p-4 rounded-xl shadow-md cursor-pointer max-w-sm transition-all hover:scale-105"
                        id="overview-node-intersection"
                      >
                        <span className="text-[10px] text-teal-400 font-bold tracking-widest uppercase">LA SINERGIA</span>
                        <h5 className="text-xs font-bold text-white">Innovazione (9) + Consumo (12)</h5>
                        <p className="text-xs text-slate-400 mt-1">Un data center moderno alimentato da energie rinnovabili e progettato con hardware ricondizionato per non sprecare.</p>
                        <span className="text-[10px] text-teal-400 block mt-1.5 underline">Analizza i dati tecnici →</span>
                      </div>

                    </div>

                  </div>
                </div>

                <div className="mt-6 p-4 bg-emerald-950/20 border border-emerald-500/20 rounded-xl text-xs flex items-start gap-3">
                  <Shield className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-emerald-300">Sezione Informazioni:</strong> Questa mappa mostra come i due obiettivi convergono. Nell'IT sostenibile, non possiamo creare infrastrutture digitali efficienti (Obiettivo 9) senza anche applicare metodologie di consumo intelligente dei dispositivi, riciclo e ottimizzazione software (Obiettivo 12).
                  </div>
                </div>

              </div>

            </motion.div>
          )}
        </AnimatePresence>

        {/* -------------------- TAB CONTENT 2: GREEN DATA CENTER BUILDER -------------------- */}
        <AnimatePresence mode="wait">
          {activeTab === 'datacenter' && (
            <motion.div
              key="datacenter"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              
              {/* Left Panel: Upgrade adjustments controls */}
              <div className="lg:col-span-5 space-y-6">
                <div className="glass-card p-5 rounded-2xl shadow-xl">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="bg-indigo-500/10 text-indigo-400 p-2 rounded-lg">
                      <Cpu className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-white">Migliora l'Infrastruttura (Ob. 9)</h3>
                      <p className="text-xs text-slate-400">Diminuisci il PUE e salva il clima</p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 mb-6 font-light">
                    I data center tradizionali assorbono terawatt di corrente sprecandone più della metà in calore inutile disperso in atmosfera. Tocca i moduli di upgrade qui sotto e ottimizza il complesso a emissioni zero.
                  </p>

                  {/* CONTROL 1: Energy Source */}
                  <div className="mb-5 border-b border-slate-700 pb-4">
                    <label className="text-xs font-bold text-slate-200 block mb-2 flex items-center justify-between">
                      <span>⚡ 1. Fonte Energetica Principale</span>
                      <span className="text-[10px] text-slate-400 font-mono">Impatto CO2 primario</span>
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        onClick={() => {
                          setEnergySource('coal');
                          showToast("⚠️ Hai selezionato l'energia da Carbone. Implicazioni ambientali disastrose!");
                        }}
                        className={`px-3 py-2 rounded-xl text-xs font-semibold text-center transition-all ${
                          energySource === 'coal'
                            ? 'bg-rose-600 text-white'
                            : 'bg-slate-700/60 text-slate-400 hover:text-white'
                        }`}
                        id="dc-src-coal"
                      >
                        Carbone / Gas
                      </button>
                      <button
                        onClick={() => {
                          setEnergySource('mix');
                          showToast("⚡ Hai installato una rete di energia Solare ed Eolica. Taglio CO2 del 55%!");
                        }}
                        className={`px-3 py-2 rounded-xl text-xs font-semibold text-center transition-all ${
                          energySource === 'mix'
                            ? 'bg-amber-500 text-slate-950'
                            : 'bg-slate-700/60 text-slate-400 hover:text-white'
                        }`}
                        id="dc-src-mix"
                      >
                        Mix Solare/Eolico
                      </button>
                      <button
                        onClick={() => {
                          setEnergySource('geothermal');
                          showToast("🌋 Sbloccata Geotermia Dedicata! Energia pulita e stabile 24/7. Risparmio CO2 massimo!");
                        }}
                        className={`px-3 py-2 rounded-xl text-xs font-semibold text-center transition-all ${
                          energySource === 'geothermal'
                            ? 'bg-emerald-500 text-slate-950 font-bold'
                            : 'bg-slate-700/60 text-slate-400 hover:text-white'
                        }`}
                        id="dc-src-geo"
                      >
                        Geotermico 100%
                      </button>
                    </div>
                  </div>

                  {/* CONTROL 2: Cooling system upgrade */}
                  <div className="mb-5 border-b border-slate-700 pb-4">
                    <label className="text-xs font-bold text-slate-200 block mb-2 flex items-center justify-between">
                      <span>❄️ 2. Sistema di Raffreddamento</span>
                      <span className="text-[10px] text-slate-400 font-mono">Abbassa direttamente il PUE</span>
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        onClick={() => {
                          setCooling('standard');
                          showToast("⚠️ Raffreddamento ad aria standard. I ventilatori consumano il 40% del carico!");
                        }}
                        className={`px-3 py-2 rounded-xl text-xs font-semibold text-center transition-all ${
                          cooling === 'standard'
                            ? 'bg-amber-600 text-white'
                            : 'bg-slate-700/60 text-slate-400 hover:text-white'
                        }`}
                        id="dc-cool-ac"
                      >
                        Aria Standard
                      </button>
                      <button
                        onClick={() => {
                          setCooling('liquid');
                          showToast("💧 Raffreddamento a Liquido Installato. Flusso di refrigerante convogliato sui chip!");
                        }}
                        className={`px-3 py-2 rounded-xl text-xs font-semibold text-center transition-all ${
                          cooling === 'liquid'
                            ? 'bg-blue-500 text-slate-950'
                            : 'bg-slate-700/60 text-slate-400 hover:text-white'
                        }`}
                        id="dc-cool-liquid"
                      >
                        A Immersione
                      </button>
                      <button
                        onClick={() => {
                          setCooling('ai');
                          showToast("🧠 AI Termica integrata! Algoritmo predittivo raffredda solo i rack effettivamente attivi!");
                        }}
                        className={`px-3 py-2 rounded-xl text-xs font-semibold text-center transition-all ${
                          cooling === 'ai'
                            ? 'bg-emerald-500 text-slate-950 font-bold'
                            : 'bg-slate-700/60 text-slate-400 hover:text-white'
                        }`}
                        id="dc-cool-ai"
                      >
                        AI Ottimizzato
                      </button>
                    </div>
                  </div>

                  {/* CONTROL 3: Virtualization Density & Consolidation */}
                  <div className="mb-5 border-b border-slate-700 pb-4">
                    <label className="text-xs font-bold text-slate-200 block mb-2 flex items-center justify-between">
                      <span>💾 3. Densità ed Efficienza Server</span>
                      <span className="text-[10px] text-slate-400 font-mono">Consolidamento hardware</span>
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        onClick={() => {
                          setHardware('standard');
                          showToast("⚠️ Server dedicati fisici a bassa occupazione. Tantissimi sprechi di silicio!");
                        }}
                        className={`px-3 py-2 rounded-xl text-xs font-semibold text-center transition-all ${
                          hardware === 'standard'
                            ? 'bg-amber-655 text-white bg-slate-700'
                            : 'bg-slate-700/60 text-slate-400 hover:text-white'
                        }`}
                        id="dc-hw-std"
                      >
                        Server Standard
                      </button>
                      <button
                        onClick={() => {
                          setHardware('virtualized');
                          showToast("💿 Macchine Virtuali attive. Occupazione CPU media decuplicata!");
                        }}
                        className={`px-3 py-2 rounded-xl text-xs font-semibold text-center transition-all ${
                          hardware === 'virtualized'
                            ? 'bg-blue-400 text-slate-950'
                            : 'bg-slate-700/60 text-slate-400 hover:text-white'
                        }`}
                        id="dc-hw-virt"
                      >
                        Virtualizzato
                      </button>
                      <button
                        onClick={() => {
                          setHardware('dynamic');
                          showToast("🚀 Server Consolidation dinamica avanzata con contenitori ultra leggeri!");
                        }}
                        className={`px-3 py-2 rounded-xl text-xs font-semibold text-center transition-all ${
                          hardware === 'dynamic'
                            ? 'bg-emerald-500 text-slate-950 font-bold'
                            : 'bg-slate-700/60 text-slate-400 hover:text-white'
                        }`}
                        id="dc-hw-dyn"
                      >
                        Dinamico Green
                      </button>
                    </div>
                  </div>

                  {/* CONTROL 4: Heat recovery utilization */}
                  <div className="mb-2">
                    <label className="text-xs font-bold text-slate-200 block mb-2 flex items-center justify-between">
                      <span>🔥 4. Recupero del Calore di Scarto</span>
                      <span className="text-[10px] text-slate-400 font-mono">Incrocio con Obiettivo 12!</span>
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => {
                          setHeatUtilization('waste');
                          showToast("⚠️ Calore dissipato nel cielo. Inquinamento termico e nessuna sinergia.");
                        }}
                        className={`px-3 py-2 rounded-xl text-xs font-semibold text-center transition-all ${
                          heatUtilization === 'waste'
                            ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                            : 'bg-slate-700/60 text-slate-400 hover:text-white'
                        }`}
                        id="dc-heat-waste"
                      >
                        Dissipa in Cielo
                      </button>
                      <button
                        onClick={() => {
                          setHeatUtilization('reused');
                          showToast("🔥 Calore convogliato verso il paese locale! Riscaldamento gratuito per 500 appartamenti.");
                        }}
                        className={`px-3 py-2 rounded-xl text-xs font-semibold text-center transition-all ${
                          heatUtilization === 'reused'
                            ? 'bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-500/10'
                            : 'bg-slate-700/60 text-slate-400 hover:text-white'
                        }`}
                        id="dc-heat-reused"
                      >
                        🔄 Teleriscaldamento
                      </button>
                    </div>
                  </div>

                </div>
              </div>

              {/* Right Panel: Interactive Dashboard and Visual Representation */}
              <div className="lg:col-span-7 glass rounded-3xl p-6 flex flex-col justify-between">
                <div>
                  
                  {/* Status Indicator values */}
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    
                    <div className="bg-slate-950/40 p-4 rounded-2xl border border-white/5 text-center relative overflow-hidden">
                      <span className="text-xs text-slate-300 block mb-1">Muted PUE Rating</span>
                      <div className={`text-3xl font-black ${
                        currentPUE > 1.7 ? 'text-rose-500' : currentPUE > 1.2 ? 'text-amber-400' : 'text-emerald-400'
                      }`} id="pue-meter-val">
                        {currentPUE}
                      </div>
                      <span className="text-[10px] text-slate-400 font-mono block mt-1">Efficienza Termica</span>
                      {currentPUE <= 1.1 && <span className="absolute top-1 right-2 text-[10px] text-emerald-400">🔥 Top</span>}
                    </div>

                    <div className="bg-slate-950/40 p-4 rounded-2xl border border-white/5 text-center relative overflow-hidden">
                      <span className="text-xs text-slate-300 block mb-1">Emissione CO₂</span>
                      <div className="text-2xl font-black text-white font-mono" id="emissions-val">
                        {currentEmissions} <span className="text-xs text-slate-400 font-normal">T/anno</span>
                      </div>
                      <span className="text-[10px] text-slate-450 font-mono block mt-1">
                        {energySource === 'geothermal' ? '🔋 Emissioni sottomesse' : '⛽ Basato sul mix'}
                      </span>
                    </div>

                    <div className="bg-slate-950/40 p-4 rounded-2xl border border-white/5 text-center relative">
                      <span className="text-xs text-slate-300 block mb-1">Eco Score Civico</span>
                      <div className={`text-3xl font-black ${
                        currentEcoScore < 40 ? 'text-rose-400' : currentEcoScore < 80 ? 'text-amber-400' : 'text-emerald-400'
                      }`} id="ecoscore-val">
                        {currentEcoScore}%
                      </div>
                      <span className="text-[10px] text-slate-450 font-mono block mt-1">Obiettivo 9 rating</span>
                    </div>

                  </div>

                  {/* Blueprint Graphic representation changing according to states */}
                  <div className="bg-slate-950/45 rounded-2xl p-6 border border-white/5 min-h-64 flex flex-col justify-between items-center relative overflow-hidden shadow-inner">
                    <div className="absolute top-2 right-2 text-[9px] text-slate-500 font-mono uppercase">
                      Schema d'Impianto Interattivo
                    </div>

                    {/* Simple graphical animation box representing servers, cooling and solar panels */}
                    <div className="w-full flex justify-around items-center gap-4 py-4 relative z-10 flex-wrap">
                      
                      {/* Renewable Source display */}
                      <div className="flex flex-col items-center">
                        <div className={`p-4 rounded-full border-2 transition-all duration-500 ${
                          energySource === 'coal' 
                            ? 'bg-rose-950/20 border-rose-500 text-rose-400 shadow-lg shadow-rose-900/10' 
                            : 'bg-emerald-950/20 border-emerald-500 text-emerald-400 shadow-lg shadow-emerald-500/20'
                        }`}>
                          {energySource === 'coal' ? <HardDrive className="w-8 h-8" /> : energySource === 'mix' ? <Wind className="w-8 h-8 animate-spin-slow" /> : <Sun className="w-8 h-8 animate-pulse" />}
                        </div>
                        <span className="text-[10px] mt-2 text-slate-300 font-bold uppercase transition-colors">
                          {energySource === 'coal' ? 'Rete a Carbone 🏭' : energySource === 'mix' ? 'Eolico + Solare 💨' : 'Geotermia Profonda 🌋'}
                        </span>
                      </div>

                      {/* Cable connection simulation */}
                      <div className="hidden sm:block h-0.5 w-12 bg-slate-800 relative">
                        <div className={`absolute inset-y-0 left-0 bg-emerald-400 transition-all duration-[2000ms] ${
                          energySource !== 'coal' ? 'w-full animate-pulse' : 'w-1/4'
                        }`} />
                      </div>

                      {/* Server racks layout */}
                      <div className="flex flex-col items-center">
                        <div className="bg-slate-900 border border-slate-700 rounded-xl p-3 w-40 space-y-2 relative">
                          <div className="flex justify-between items-center text-[8px] bg-slate-800 px-1 rounded text-slate-400">
                            <span>Rack Monitor</span>
                            <span className="text-emerald-400">Consenso</span>
                          </div>
                          
                          {/* Servers rows indicators color matches state */}
                          <div className="space-y-1">
                            {Array.from({ length: 3 }).map((_, i) => (
                              <div key={i} className="h-4 bg-slate-950 rounded border border-slate-800/80 px-2 flex items-center justify-between text-[8px] font-mono">
                                <div className="flex gap-1 items-center">
                                  <div className={`w-1.5 h-1.5 rounded-full ${
                                    cooling === 'standard' ? 'bg-rose-500' : cooling === 'liquid' ? 'bg-blue-400' : 'bg-emerald-400'
                                  }`} />
                                  <span className="text-[8px] text-slate-400">SRV_{i+10}</span>
                                </div>
                                <span className={hardware === 'standard' ? 'text-amber-400' : 'text-emerald-400'}>
                                  {hardware === 'standard' ? 'SND' : hardware === 'virtualized' ? 'VIRT' : 'DNY'}
                                </span>
                              </div>
                            ))}
                          </div>

                          {/* Fan simulation */}
                          <div className="absolute -top-3 -right-3">
                            <div className={`p-1 bg-slate-800 border-2 rounded-full ${
                              cooling === 'standard' ? 'border-amber-500 text-amber-500 animate-spin-fast' : 'border-blue-500 text-blue-400 animate-spin-slow'
                            }`}>
                              <Wind className="w-3.5 h-3.5" />
                            </div>
                          </div>
                        </div>
                        <span className="text-[10px] mt-2 text-slate-300 font-bold uppercase">Sala Server</span>
                      </div>

                      {/* Connection to community (Goal 12 connector) */}
                      <div className="hidden sm:block h-0.5 w-12 bg-slate-800 relative">
                        <div className={`absolute inset-y-0 left-0 bg-orange-400 transition-all ${
                          heatUtilization === 'reused' ? 'w-full' : 'w-0'
                        }`} />
                      </div>

                      {/* Community heat indicator */}
                      <div className="flex flex-col items-center">
                        <div className={`p-4 rounded-full border-2 transition-all ${
                          heatUtilization === 'reused' 
                            ? 'bg-orange-950/20 border-orange-500 text-orange-400 shadow-lg shadow-orange-900/10' 
                            : 'bg-slate-900 border-slate-800 text-slate-600'
                        }`}>
                          <BatteryCharging className="w-8 h-8" />
                        </div>
                        <span className="text-[10px] mt-2 text-slate-300 font-bold uppercase">
                          {heatUtilization === 'reused' ? 'Quartiere Caldo 🏠' : 'Calore Dissipato ❌'}
                        </span>
                      </div>

                    </div>

                    <div className="w-full text-center text-xs text-slate-400 border-t border-slate-800 pt-3 flex flex-wrap justify-between gap-2">
                      <span>Stato Efficienza: <strong>{currentPUE <= 1.1 ? 'Eccellente' : currentPUE > 1.5 ? 'Grave spreco' : 'Buono'}</strong></span>
                      <span className="text-emerald-400">Utilizzo del Calore in teleriscaldamento riduce CO2 locale</span>
                    </div>

                  </div>
                </div>

                {/* Educational Summary matching prompt OCR notes */}
                <div className="bg-slate-800/40 border border-slate-700/60 p-4 rounded-2xl text-xs space-y-2 mt-6">
                  <h4 className="font-bold text-white uppercase tracking-wider text-[11px] flex items-center gap-1">
                    <BookOpen className="w-4 h-4 text-emerald-400" />
                    Focus Didattico: Obiettivo 9 nel Settore IT
                  </h4>
                  <p className="text-slate-300 leading-relaxed">
                    Sviluppare un'infrastruttura digitale sostenibile non significa solo piantare alberi, ma ottimizzare radicalmente i flussi energetici dei datacenter. Adottando l'<strong>AI molecolare</strong> per la fluidodinamica, il <strong>raffreddamento ad immersione liquida</strong>, e alimentando gli impianti con <strong>geotermia costante</strong>, riduciamo il PUE a limiti un tempo impensabili (1.03-1.07), consolidando l'innovazione scientifica in piena sinergia ecologica.
                  </p>
                </div>

              </div>

            </motion.div>
          )}
        </AnimatePresence>

        {/* -------------------- TAB CONTENT 3: E-WASTE GAME -------------------- */}
        <AnimatePresence mode="wait">
          {activeTab === 'ewaste' && (
            <motion.div
              key="ewaste"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              
              {/* Left Panel: The sorting game board */}
              <div className="lg:col-span-7 glass rounded-3xl p-6 flex flex-col justify-between">
                <div>
                  
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/5">
                    <div className="flex items-center gap-2">
                      <span className="bg-amber-500/10 text-amber-400 p-2.5 rounded-xl">
                        <Recycle className="w-5 h-5 animate-spin-slow" />
                      </span>
                      <div>
                        <h3 className="text-lg font-bold text-white">Miniera Urbana: Il Sorter Sostenibile</h3>
                        <p className="text-xs text-slate-300">Classifica i rifiuti elettronici e scopri come gestirli</p>
                      </div>
                    </div>
                    
                    {/* Progress indicator */}
                    <div className="bg-slate-950/45 border border-white/5 px-3 py-1 rounded-lg text-xs font-mono">
                      Elemento: <span className="text-indigo-400 font-bold">{Math.min(currentTrashIndex + 1, TRASH_QUEUE.length)}</span> / {TRASH_QUEUE.length}
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    {currentTrashIndex < TRASH_QUEUE.length ? (
                      <motion.div
                        key={currentTrashIndex}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        className="space-y-5"
                      >
                        <div className="bg-slate-950/45 p-5 rounded-2xl border border-white/5 shadow-inner">
                          
                          <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                            <h4 className="text-base font-bold text-emerald-450 text-emerald-400">{TRASH_QUEUE[currentTrashIndex].name}</h4>
                            <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-mono tracking-widest ${
                              TRASH_QUEUE[currentTrashIndex].toxicity === 'Extreme' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
                              TRASH_QUEUE[currentTrashIndex].toxicity === 'High' ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30' : 'bg-slate-800 text-slate-300'
                            }`}>
                              Pericolo Tossico: {TRASH_QUEUE[currentTrashIndex].toxicity}
                            </span>
                          </div>

                          <p className="text-sm text-slate-200 leading-relaxed font-light mb-4">
                            {TRASH_QUEUE[currentTrashIndex].desc}
                          </p>

                          {/* Components lists highlighting what mineral can be extracted */}
                          <div>
                            <span className="text-xs text-slate-300 block mb-1">Componenti e Materie Prime Interni:</span>
                            <div className="flex flex-wrap gap-2">
                              {TRASH_QUEUE[currentTrashIndex].components.map((comp, idx) => (
                                <span key={idx} className="bg-slate-950/60 text-slate-100 px-2.5 py-1 rounded-sm text-xs font-mono border border-white/5 flex items-center gap-1 hover:border-emerald-500/20 transition-all">
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                                  {comp}
                                </span>
                              ))}
                            </div>
                          </div>

                        </div>

                        {/* Interactive Selection of Target Bin */}
                        <div className="space-y-5">
                          <span className="text-xs text-slate-400 block font-mono text-center">DOVE VUOI SPEDIRE QUESTO RIFIUTO? TRASCINA O CLICCA SUBITO UN'OPZIONE</span>
                          
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            
                            <button
                              onClick={() => handleSortItem('landfill')}
                              className="glass-card hover:bg-slate-900/40 border border-white/5 hover:border-red-500/80 p-4 rounded-2xl text-center cursor-pointer transition-all hover:scale-[1.02] flex flex-col items-center group"
                              id="bin-landfill"
                            >
                              <div className="p-3 bg-red-500/10 text-red-400 rounded-full group-hover:bg-red-500/20 mb-2 transition-colors">
                                <Trash2 className="w-6 h-6" />
                              </div>
                              <h5 className="text-xs font-bold text-slate-200">Discarica Comune</h5>
                              <p className="text-[10px] text-slate-400 mt-1 leading-snug">Spedisci nel cassonetto indifferenziato standard.</p>
                            </button>

                            <button
                              onClick={() => handleSortItem('recycling')}
                              className="glass-card hover:bg-slate-900/40 border border-white/5 hover:border-blue-500/80 p-4 rounded-2xl text-center cursor-pointer transition-all hover:scale-[1.02] flex flex-col items-center group"
                              id="bin-recycling"
                            >
                              <div className="p-3 bg-blue-500/10 text-blue-400 rounded-full group-hover:bg-blue-500/20 mb-2 transition-colors">
                                <Recycle className="w-6 h-6" />
                              </div>
                              <h5 className="text-xs font-bold text-slate-200">Miniera Urbana / Riciclo</h5>
                              <p className="text-[10px] text-slate-400 mt-1 leading-snug">Estrai metalli preziosi e separa i componenti tossici.</p>
                            </button>

                            <button
                              onClick={() => handleSortItem('refurbish')}
                              className="glass-card hover:bg-slate-900/40 border border-white/5 hover:border-emerald-500/80 p-4 rounded-2xl text-center cursor-pointer transition-all hover:scale-[1.02] flex flex-col items-center group"
                              id="bin-refurbish"
                            >
                              <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-full group-hover:bg-emerald-500/20 mb-2 transition-colors">
                                <RefreshCw className="w-6 h-6" />
                              </div>
                              <h5 className="text-xs font-bold text-slate-200">Ricondizionamento / Riuso</h5>
                              <p className="text-[10px] text-slate-400 mt-1 leading-snug">Sostituisci le parti usurate e rimettilo in servizio.</p>
                            </button>

                          </div>
                        </div>

                      </motion.div>
                    ) : (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-slate-950/80 p-6 rounded-2xl border border-emerald-500/20 text-center"
                      >
                        <Award className="w-16 h-16 text-yellow-400 mx-auto mb-3 animate-bounce" />
                        <h4 className="text-xl font-bold text-white mb-2">Riciclo Completato!</h4>
                        <p className="text-slate-350 text-sm mb-4 max-w-md mx-auto">
                          Hai smistato tutti i dispositivi elettronici della simulazione dell'<strong>ITIS Archimede</strong> secondo le linee guida dell'Agenda 2030 (Obiettivo 12).
                        </p>

                        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl max-w-sm mx-auto mb-6">
                          <span className="text-xs text-slate-400 uppercase tracking-widest font-mono block mb-2">Punteggio Ambientale ottenuto</span>
                          <div className="grid grid-cols-2 gap-2 text-left text-xs font-mono">
                            <span className="text-slate-400">Oro riciclato:</span>
                            <span className="text-yellow-400 font-bold text-right">{mineralsGold} mg</span>

                            <span className="text-slate-400">Rame riciclato:</span>
                            <span className="text-amber-500 font-bold text-right">{mineralsCopper} g</span>

                            <span className="text-slate-400">CO2 risparmiata:</span>
                            <span className="text-emerald-400 font-bold text-right">{co2SavedGame} kg</span>
                          </div>
                        </div>

                        <button
                          onClick={resetGame}
                          className="px-5 py-2.5 bg-emerald-500 text-slate-950 font-bold rounded-xl text-xs hover:bg-emerald-400 transition-colors"
                          id="btn-restart-game"
                        >
                          🔄 Avvia un Nuovo Ciclo Sorter
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>

                {/* Urban mine easter egg screen pop-up */}
                {showGoldRushEgg && (
                  <div className="mt-5 p-4 bg-yellow-950/30 border-2 border-yellow-500/50 rounded-2xl text-xs flex gap-3 relative overflow-hidden animate-pulse">
                    <span className="text-3xl animate-spin-slow">🪙</span>
                    <div>
                      <span className="text-[10px] text-yellow-400 font-bold uppercase tracking-wider block">EASTER EGG SBLOCCATO: Mastro d'Oro</span>
                      <strong className="text-yellow-300 font-black text-xs block mb-1">Hai trovato più di 250mg di Oro Puro!</strong>
                      <p className="text-slate-300 leading-relaxed font-light">
                        Urban Mining: raccogliendo l'oro contenuto nei server obsoleti e telefoni gettati via, hai estratto metallo sufficiente per creare un anello nuziale risparmiando all'ambiente lo sbancamento di quasi 3.5 tonnellate di terra e roccia in una miniera tradizionale.
                      </p>
                    </div>
                  </div>
                )}

              </div>

              {/* Right Panel: Scoring logs history and statistics counter */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* Visual stats counters */}
                <div className="glass-card p-5 rounded-2xl shadow-xl">
                  <h3 className="text-xs font-mono text-slate-300 tracking-wider uppercase mb-3">Risorse Estratte & Salvate (Ob. 12)</h3>
                  
                  <div className="space-y-4">
                    
                    {/* Gold counter */}
                    <div>
                      <div className="flex justify-between items-center text-xs mb-1">
                        <span className="text-slate-300 font-bold flex items-center gap-1">
                          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 shrink-0" />
                          Oro Recuperato
                        </span>
                        <span className="font-mono text-yellow-300 font-bold">{mineralsGold} mg</span>
                      </div>
                      <div className="h-2 bg-slate-900/60 rounded-full overflow-hidden border border-white/5 shadow-inner">
                        <div 
                          className="bg-yellow-400 h-full transition-all duration-500" 
                          style={{ width: `${Math.min(100, (mineralsGold / 300) * 100)}%` }}
                        />
                      </div>
                    </div>

                    {/* Copper counter */}
                    <div>
                      <div className="flex justify-between items-center text-xs mb-1">
                        <span className="text-slate-300 font-bold flex items-center gap-1">
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shrink-0" />
                          Rame e Alluminio Estratti
                        </span>
                        <span className="font-mono text-amber-500 font-semibold">{mineralsCopper} g</span>
                      </div>
                      <div className="h-2 bg-slate-900/60 rounded-full overflow-hidden border border-white/5 shadow-inner">
                        <div 
                          className="bg-amber-500 h-full transition-all duration-500" 
                          style={{ width: `${Math.min(100, (mineralsCopper / 1500) * 100)}%` }}
                        />
                      </div>
                    </div>

                    {/* CO2 offset counter */}
                    <div>
                      <div className="flex justify-between items-center text-xs mb-1">
                        <span className="text-slate-300 font-bold flex items-center gap-1">
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0" />
                          Carbonio Evitato
                        </span>
                        <span className="font-mono text-emerald-400 font-bold">{co2SavedGame} kg CO₂</span>
                      </div>
                      <div className="h-2 bg-slate-900/60 rounded-full overflow-hidden border border-white/5 shadow-inner">
                        <div 
                          className="bg-emerald-400 h-full transition-all duration-500" 
                          style={{ width: `${Math.min(100, (co2SavedGame / 50) * 100)}%` }}
                        />
                      </div>
                    </div>

                  </div>
                </div>

                {/* Sorted items history logs */}
                <div className="glass p-4 rounded-2xl">
                  <span className="text-xs text-slate-400 font-mono uppercase block mb-3">Riepilogo delle Scelte Effettuate</span>
                  
                  {sortedItems.length === 0 ? (
                    <div className="text-slate-500 text-xs italic text-center py-6">
                      Nessun elemento ancora smistato nel bidone circolare. Seleziona un'operazione per iniziare.
                    </div>
                  ) : (
                    <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                      {sortedItems.map((entry, index) => (
                        <div 
                          key={index} 
                          className={`p-3 rounded-lg border text-xs ${
                            entry.wasCorrect 
                              ? 'bg-slate-950/70 border-emerald-500/30 text-slate-200' 
                              : 'bg-slate-950/70 border-rose-500/20 text-slate-200'
                          }`}
                        >
                          <div className="flex justify-between items-center mb-1 font-bold">
                            <span>{entry.item.name}</span>
                            <span className={entry.wasCorrect ? 'text-emerald-400' : 'text-rose-400'}>
                              {entry.choice === 'landfill' ? '🗑️ Discarica' : entry.choice === 'recycling' ? '♻️ Riciclato' : '🔄 Riuso'}
                            </span>
                          </div>
                          <p className="text-slate-400 text-[11px] leading-relaxed">
                            {entry.feedback}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>

            </motion.div>
          )}
        </AnimatePresence>

        {/* -------------------- TAB CONTENT 4: CONNECTIONS & QUIZ -------------------- */}
        <AnimatePresence mode="wait">
          {activeTab === 'connections' && (
            <motion.div
              key="connections"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              
              {/* Left Panel: Digital Footprint Carbon Calculator */}
              <div className="lg:col-span-5 space-y-6">
                
                <div className="glass-card p-5 rounded-2xl shadow-xl">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="bg-teal-500/15 text-teal-300 p-2 rounded-lg">
                      <Globe className="w-5 h-5 animate-spin-slow" />
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-white">Calcolatore Carbon Footprint Digitale</h3>
                      <p className="text-xs text-slate-400">Quanto pesano le tue abitudini digitali (Ob. 12)?</p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 mb-5 font-light">
                    Sposta i cursori sulle tue reali abitudini quotidiane per quantificare le emissioni generate dai calcoli sui server cloud della rete globale.
                  </p>

                  <div className="space-y-4">
                    
                    {/* Emails sent input slider */}
                    <div>
                      <label className="text-xs font-bold text-slate-300 flex justify-between">
                        <span>📧 Email Inviate (con allegati medio/pesanti)</span>
                        <span className="text-teal-400 font-mono font-bold">{emailsSent} al giorno</span>
                      </label>
                      <input 
                        type="range" 
                        min="0" 
                        max="80" 
                        value={emailsSent} 
                        onChange={(e) => setEmailsSent(parseInt(e.target.value))}
                        className="w-full h-1.5 bg-slate-950 border border-white/5 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                        id="calc-emails"
                      />
                    </div>

                    {/* HD streaming hours slider */}
                    <div>
                      <label className="text-xs font-bold text-slate-300 flex justify-between">
                        <span>🎬 Ore di Streaming Video (HD o 4K in Cloud)</span>
                        <span className="text-teal-400 font-mono font-bold">{streamingHours} ore al giorno</span>
                      </label>
                      <input 
                        type="range" 
                        min="0" 
                        max="10" 
                        value={streamingHours} 
                        onChange={(e) => setStreamingHours(parseInt(e.target.value))}
                        className="w-full h-1.5 bg-slate-950 border border-white/5 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                        id="calc-streaming"
                      />
                    </div>

                    {/* Cloud Backup count */}
                    <div>
                      <label className="text-xs font-bold text-slate-300 flex justify-between">
                        <span>💾 Backup automatici in Cloud (foto/video)</span>
                        <span className="text-teal-400 font-mono font-bold">{cloudBackups} file medi</span>
                      </label>
                      <input 
                        type="range" 
                        min="0" 
                        max="20" 
                        value={cloudBackups} 
                        onChange={(e) => setCloudBackups(parseInt(e.target.value))}
                        className="w-full h-1.5 bg-slate-950 border border-white/5 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                        id="calc-backups"
                      />
                    </div>

                    {/* AI generative chat use multiplier */}
                    <div className="bg-slate-950/45 p-3 rounded-lg border border-white/5 flex items-center justify-between shadow-inner">
                      <div>
                        <span className="text-xs font-bold text-slate-200 block">🧠 Generazione pesanti via AI</span>
                        <span className="text-[10px] text-slate-300 block">Includere uso costante di modelli multimodali generativi?</span>
                      </div>
                      <input 
                        type="checkbox" 
                        checked={aiQueries} 
                        onChange={(e) => setAiQueries(e.target.checked)}
                        className="w-4.5 h-4.5 text-emerald-500 border-slate-700 rounded-sm focus:ring-emerald-500 hover:scale-105 transition-all"
                        id="calc-ai-check"
                      />
                    </div>

                  </div>

                  {/* Carbon footprint calculations outputs */}
                  <div className="mt-5 pt-4 border-t border-white/5 bg-slate-950/45 p-4 rounded-xl shadow-inner">
                    <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400 block mb-1">Emissione Equivalente Stimata</span>
                    <div className="text-2xl font-black text-emerald-400 font-mono">
                      {yearlyCO2} <span className="text-xs text-slate-400 font-normal">kg CO₂ all'anno</span>
                    </div>

                    {/* Visual descriptions equivalents */}
                    <div className="grid grid-cols-2 gap-2 mt-3 text-[11px] text-slate-300 font-mono">
                      <div className="bg-slate-950/60 p-2 rounded border border-white/5 shadow-inner">
                        <span className="text-[9px] text-slate-400 block">Equivale a:</span>
                        🚙 <strong>{equivalentDrivingKm} km</strong> in auto utilitaria
                      </div>
                      <div className="bg-slate-950/60 p-2 rounded border border-white/5 shadow-inner">
                        <span className="text-[9px] text-slate-400 block">Ricarica cellulare:</span>
                        🔌 <strong>{smartphoneCharges} volte</strong> al giorno
                      </div>
                    </div>
                  </div>

                </div>

              </div>

              {/* Right Panel: The Interactive SDG Tech Quiz */}
              <div className="lg:col-span-7 glass rounded-3xl p-6 flex flex-col justify-between">
                <div>
                  
                  {/* General Header of the Quiz */}
                  <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/5">
                    <span className="p-2.5 bg-amber-500/10 rounded-xl text-amber-500 font-bold">
                      <HelpCircle className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-white">Quiz dell'IT Sostenibile</h3>
                      <p className="text-xs text-slate-300">Verifica le tue conoscenze basandoti sulla dispensa di Natan Ido</p>
                    </div>
                  </div>

                  {!quizFinished ? (
                    <div className="space-y-4">
                      
                      {/* Current Question and Progress tracker */}
                      <div className="flex justify-between text-xs text-slate-350 font-mono mb-2">
                        <span>Domanda {quizIndex + 1} di {QUIZ_QUESTIONS.length}</span>
                        <span className="text-emerald-400 font-bold">Punteggio: {quizScore}</span>
                      </div>

                      <div className="bg-slate-950/45 p-4 rounded-xl border border-white/5 shadow-inner">
                        <h4 className="text-sm font-bold text-slate-100">{QUIZ_QUESTIONS[quizIndex].q}</h4>
                      </div>

                      {/* Options Grid */}
                      <div className="space-y-2">
                        {QUIZ_QUESTIONS[quizIndex].options.map((opt, i) => (
                          <button
                            key={i}
                            disabled={showExplanation}
                            onClick={() => setSelectedAnswer(i)}
                            className={`w-full text-left p-3.5 rounded-xl text-xs transition-all border flex items-start gap-2.5 ${
                              selectedAnswer === i
                                ? 'bg-emerald-500/15 border-emerald-500/80 text-white shadow-lg shadow-emerald-500/10'
                                : 'glass dark:hover:bg-slate-900/50 border-white/5 text-slate-200 hover:text-white'
                            }`}
                            id={`quiz-opt-${i}`}
                          >
                            <span className="font-mono text-emerald-400 font-bold">[{String.fromCharCode(65 + i)}]</span>
                            <span>{opt}</span>
                          </button>
                        ))}
                      </div>

                      {/* Controls and Explit Explanation display */}
                      <div className="pt-2">
                        {!showExplanation ? (
                          <button
                            disabled={selectedAnswer === null}
                            onClick={handleAnswerSubmit}
                            className={`w-full py-3 rounded-xl font-bold text-xs transition-all ${
                              selectedAnswer === null
                                ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                                : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                            }`}
                            id="quiz-submit-ans-btn"
                          >
                            Conferma Risposta
                          </button>
                        ) : (
                          <motion.div 
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-slate-950/45 p-4 rounded-xl border border-white/5 space-y-3 shadow-inner"
                          >
                            <div className="flex items-center gap-2">
                              {selectedAnswer === QUIZ_QUESTIONS[quizIndex].correct ? (
                                <span className="text-emerald-400 font-bold flex items-center gap-1 text-xs">
                                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Corretto! (+1 punto)
                                </span>
                              ) : (
                                <span className="text-rose-400 font-bold flex items-center gap-1 text-xs">
                                  <AlertTriangle className="w-4 h-4 text-rose-400" /> Errato!
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-slate-300 leading-relaxed font-light">
                              <strong className="text-white">Spiegazione Didattica:</strong> {QUIZ_QUESTIONS[quizIndex].explanation}
                            </p>
                            <button
                              onClick={handleNextQuestion}
                              className="w-full py-2 bg-slate-850 hover:bg-slate-800 text-emerald-400 font-semibold text-xs rounded-lg transition-colors border border-slate-700"
                              id="quiz-next-q-btn"
                            >
                              Procedi alla prossima domanda
                            </button>
                          </motion.div>
                        )}
                      </div>

                    </div>
                  ) : (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-slate-950 p-6 rounded-2xl border border-emerald-500/20 text-center"
                    >
                      <Award className="w-16 h-16 text-yellow-300 mx-auto mb-3 animate-pulse" />
                      <h4 className="text-lg font-bold text-white mb-1">Quiz Terminato con Successo!</h4>
                      <p className="text-slate-300 text-xs mb-4">
                        Risultato ottenuto: <strong className="text-indigo-400">{quizScore} risposte esatte</strong> su {QUIZ_QUESTIONS.length}.
                      </p>

                      {/* Printable/Elegant Certificate of sustainability ambassador representation */}
                      <div className="bg-slate-900 border-2 border-dashed border-emerald-500/40 p-4 rounded-xl text-left max-w-sm mx-auto relative mb-6">
                        <Leaf className="w-8 h-8 text-emerald-500/10 absolute top-2 right-2" />
                        
                        <div className="text-[8px] uppercase tracking-widest text-slate-500 font-mono mb-1">
                          ITIS Archimede • Agenda 2030 Portal
                        </div>
                        <h5 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                          Attestato d'Ambasciatore Green IT
                        </h5>
                        <p className="text-[10px] text-slate-300 mt-2 font-light">
                          Si certifica che l'utente ha completato l'intera simulazione digitale inerente gli <strong>Obiettivi 9 e 12 dell'Agenda 2030</strong>, dimostrando eccezionale padronanza sul tema dei Green Datacenter e sui metodi dell'Urban Mining contro l'e-waste.
                        </p>
                        
                        <div className="flex justify-between items-center mt-4 border-t border-slate-800/80 pt-2 text-[8px] text-slate-400 font-mono">
                          <span>Natan Ido - ITIS Archimede</span>
                          <span>Score: {quizScore * 20}%</span>
                        </div>
                      </div>

                      <div className="flex gap-2 justify-center">
                        <button
                          onClick={resetQuiz}
                          className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold rounded-lg transition-colors"
                          id="btn-restart-quiz"
                        >
                          🔄 Riprova il Quiz
                        </button>
                        <button
                          onClick={() => {
                            showToast("🔗 Link copiato negli appunti! Condividi il tuo attestato scolastico.");
                          }}
                          className="px-4 py-2 bg-indigo-650 hover:bg-indigo-600 text-white text-xs font-semibold rounded-lg transition-colors flex items-center gap-1"
                          id="btn-share-quiz"
                        >
                          <Share2 className="w-3 h-3" /> Condividi
                        </button>
                      </div>

                    </motion.div>
                  )}

                </div>

              </div>

            </motion.div>
          )}
        </AnimatePresence>

        {/* -------------------- SECTION: EXPLICIT DEEP CONNECTIONS (The strong matching connection highlighted in OCR) -------------------- */}
        <section className="mt-12 glass rounded-3xl p-6 md:p-8">
          
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-6">
            <div>
              <span className="text-xs text-emerald-400 font-mono uppercase tracking-widest block mb-1">Integrazione Profonda dei Due Target Civici</span>
              <h3 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2">
                <Layers className="w-5 h-5 text-indigo-400" />
                Il Legame Invisibile tra Obiettivo 9 e Obiettivo 12
              </h3>
            </div>
            
            <div className="bg-slate-950/45 border border-white/5 px-3 py-1.5 rounded-xl text-xs flex items-center gap-1.5 shrink-0 shadow-inner">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 " />
              <span className="text-slate-300 font-mono font-bold">Feedback Sinergico Attivo</span>
            </div>
          </div>

          <p className="text-slate-300 text-sm leading-relaxed mb-6 font-light">
            Da soli, i due Obiettivi sono zoppi. Come specificato nel materiale didattico fornito dall'<strong>ITIS Archimede</strong>, l'innovazione scientifica dell'Obiettivo 9 progetta tecnologie ad altissima efficienza e con materiali alternativi; il consumo responsabile dell'Obiettivo 12 guida ed incanala questa efficienza per evitare l'accumulo catastrofico di hardware. Clicca sui quadranti sinergici qui sotto per osservare lo scenario:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            <div className="glass-card glass-card-hover p-5 rounded-2xl flex flex-col justify-between">
              <div>
                <span className="text-[10px] text-indigo-400 font-mono block mb-1">01 / L'INNOVAZIONE PILOTA</span>
                <h4 className="text-sm font-bold text-white mb-2">PUE Minerario Integrato</h4>
                <p className="text-xs text-slate-300 leading-relaxed font-light">
                  Un data center moderno alimentato al 100% da fonti energetiche rinnovabili (Ob. 9) riduce a monte l'impatto climatico legato ai carichi computational, mentre la virtualizzazione ottimizza l'uso del silicio riducendo i rifiuti fisici (Ob. 12).
                </p>
              </div>
              <span className="text-[10px] text-slate-400 block mt-4 font-mono">Simulato nel Tab 2 ⬆️</span>
            </div>

            <div className="glass-card glass-card-hover p-5 rounded-2xl flex flex-col justify-between">
              <div>
                <span className="text-[10px] text-amber-500 font-mono block mb-1">02 / LA CIRCOLARITÀ EVITA LO SPRECO</span>
                <h4 className="text-sm font-bold text-white mb-2">Ricondizionamento & Riuso</h4>
                <p className="text-xs text-slate-300 leading-relaxed font-light">
                  I server dismessi ma energeticamente sani vengono ricondizionati e devoluti a istituti scolastici o laboratori locali (como l'Archimede), evitando l'estrazione mineraria distruttiva in paesi svantaggiati (Ob. 12).
                </p>
              </div>
              <span className="text-[10px] text-slate-400 block mt-4 font-mono">Gioca nel Tab 3 ⬆️</span>
            </div>

            <div className="glass-card glass-card-hover p-5 rounded-2xl flex flex-col justify-between">
              <div>
                <span className="text-[10px] text-emerald-400 font-mono block mb-1">03 / CODICE ECO-LOGICO</span>
                <h4 className="text-sm font-bold text-white mb-2">Pratiche di Green Software</h4>
                <p className="text-xs text-slate-300 leading-relaxed font-light">
                  Metodologie per ottimizzare le query, ridurre il peso delle immagini caricate e consolidare i flussi di rendering. Risparmiano cicli di CPU hardware prolungando il tempo di sostituzione dei computer aziendali.
                </p>
              </div>
              <span className="text-[10px] text-slate-400 block mt-4 font-mono">Analizzato nel Tab 4 ⬆️</span>
            </div>

          </div>

        </section>

      </main>

      {/* Special Interactive Easter Egg Popup for ITIS Archimede bell chime (Easter Egg 3) */}
      <AnimatePresence>
        {showArchimedeEgg && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 animate-fade-in">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-slate-900 border-2 border-emerald-500 p-8 rounded-3xl max-w-md w-full text-center shadow-2xl relative"
            >
              <span className="text-5xl animate-bounce block mb-3">🔔</span>
              <h3 className="text-xl font-bold text-emerald-400 mb-2">Campana dell'Archivio ITIS Archimede!</h3>
              
              <p className="text-slate-300 text-xs leading-relaxed font-light mb-6">
                "Driiiin! Ricorda a tutti gli studenti dell'ITIS Archimede di non lasciare i PC di laboratorio in standby a fine lezione! Spegnere un monitor LCD all'uscita risparmia fino a 15W all'ora. Un piccolo passaggio di Obiettivo 12 applicato alle nostre aule!"
              </p>
              
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-850 text-slate-400 text-[10px] font-mono mb-4 text-left">
                💡 <strong>Ideato da:</strong> Natan Ido<br />
                📚 <strong>Istituzione:</strong> Istituto Tecnico Industriale Archimede<br />
                🌱 <strong>Anno Accademico:</strong> 2026 / Agenda 2030 IT
              </div>

              <button 
                onClick={() => setShowArchimedeEgg(false)}
                className="px-6 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs transition-colors"
                id="close-archimede-egg"
              >
                Rientra in Classe
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Global Page Footer */}
      <footer className="mt-20 border-t border-slate-850 bg-slate-950 py-10 transition-colors text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-center md:text-left">
          
          <div>
            <div className="flex items-center gap-2 justify-center md:justify-start">
              <Leaf className="w-4 h-4 text-emerald-500" />
              <span className="font-bold text-slate-300">Agenda 2030 - IT Sostenibile</span>
            </div>
            <p className="text-slate-500 max-w-sm mt-1">
              Esplorazione interattiva degli obiettivi 9 e 12 per lo sviluppo di reti industriali intelligenti ed eco-compatibili.
            </p>
          </div>

          <div className="text-slate-400">
            <span>Sviluppato per la presentazione scolastica</span>
            <span className="block text-emerald-400 font-bold font-mono mt-0.5">Natan Ido — ITIS Archimede</span>
          </div>

          <div className="text-[11px]">
            <span>Copyright © 2026. Tutti i diritti riservati.</span>
            <div className="flex justify-center md:justify-end gap-1 text-emerald-500/70 mt-1 font-mono">
              <span>● Online / Sostenibile</span>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
