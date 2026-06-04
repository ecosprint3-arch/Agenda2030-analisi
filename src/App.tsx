import React, { useState } from 'react';
import { 
  motion, 
  AnimatePresence 
} from 'motion/react';
import { 
  Leaf, 
  Cpu, 
  Layers, 
  RefreshCw, 
  Zap, 
  ChevronLeft, 
  ChevronRight, 
  BookOpen, 
  Heart,
  Sparkles
} from 'lucide-react';

export default function App() {
  const [activeSlide, setActiveSlide] = useState<number>(0);
  const [ecoMode, setEcoMode] = useState<boolean>(false);
  
  // Slide 1 - Data Center Interactive Widget State
  const [isGreenDc, setIsGreenDc] = useState<boolean>(false);

  // Slide 2 - E-Waste Interactive Selection
  const [selectedTopic, setSelectedTopic] = useState<'recycle' | 'software' | null>('recycle');

  const handleNextSlide = () => {
    if (activeSlide < 2) setActiveSlide(prev => prev + 1);
  };

  const handlePrevSlide = () => {
    if (activeSlide > 0) setActiveSlide(prev => prev - 1);
  };

  return (
    <div className={`min-h-screen mesh-bg transition-colors duration-500 font-sans text-slate-100 flex flex-col justify-between overflow-x-hidden ${
      ecoMode ? 'filter saturate-75 contrast-105' : ''
    }`}>
      
      {/* Absolute Ambient Mesh Accent */}
      <div className="absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-emerald-500/10 via-teal-500/5 to-transparent pointer-events-none" />

      {/* ── HEADER BAR ── */}
      <header className="glass-header sticky top-0 z-40 shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="p-2 bg-emerald-500/10 rounded-xl border border-emerald-500/20 flex items-center justify-center">
              <Leaf className="w-5 h-5 text-emerald-400 animate-pulse" />
            </span>
            <div>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-bold uppercase tracking-wide">
                Agenda 2030
              </span>
              <h1 className="text-sm font-semibold tracking-wide text-slate-100">
                IT Sostenibile: GreenTech
              </h1>
            </div>
          </div>

          <div className="text-right hidden sm:block">
            <span className="text-[11px] text-slate-400 block font-light">Autore Elaborato</span>
            <span className="text-xs font-bold text-emerald-400">Natan Ido — ITIS Archimede</span>
          </div>

          <button
            onClick={() => setEcoMode(!ecoMode)}
            id="eco-mode-switch"
            className={`px-3 py-1.5 rounded-xl text-[11px] font-mono border transition-all cursor-pointer flex items-center gap-1.5 ${
              ecoMode 
                ? 'bg-emerald-600/30 border-emerald-500/40 text-emerald-300' 
                : 'glass-button'
            }`}
          >
            <Zap className={`w-3.5 h-3.5 ${ecoMode ? 'fill-emerald-400 text-emerald-400' : 'text-slate-400'}`} />
            <span>Eco Render: {ecoMode ? 'ON' : 'OFF'}</span>
          </button>
        </div>
      </header>

      {/* ── MAIN PRESENTATION DECK ── */}
      <main className="max-w-4xl w-full mx-auto px-4 py-8 flex-grow flex items-center justify-center">
        <div className="w-full">
          <AnimatePresence mode="wait">
            {activeSlide === 0 && (
              <motion.div
                key="slide-intro"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="glass p-8 md:p-12 rounded-3xl relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

                <div className="text-center md:text-left space-y-6">
                  <div>
                    <span className="text-emerald-400 font-mono text-xs uppercase tracking-widest font-bold block mb-2">
                      Presentazione di Educazione Civica
                    </span>
                    <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
                      La Transizione Ecologica <br className="hidden md:inline" />
                      nel Settore Digitale
                    </h2>
                  </div>

                  <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-2xl font-light">
                    Oggi le tecnologie dell'informazione alimentano miliardi di processi, consumando circa il <strong>4% dell'elettricità mondiale</strong>. Questa presentazione esplora l'unione sinergica tra l'innovazione infrastrutturale (<strong className="text-indigo-400">SDG 9</strong>) e il consumo circolare e virtuoso dei dispositivi informatici (<strong className="text-amber-400">SDG 12</strong>).
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                    <div className="glass-card p-5 rounded-2xl border border-white/5 flex items-start gap-3">
                      <span className="p-2 bg-indigo-500/10 rounded-xl text-indigo-400 shrink-0 mt-0.5">
                        <Cpu className="w-4 h-4" />
                      </span>
                      <div>
                        <h4 className="text-xs font-bold font-mono text-indigo-400 uppercase tracking-wider">SDG 9 — Infrastruttura</h4>
                        <p className="text-[11px] text-slate-350 mt-1 font-light leading-relaxed">
                          Sviluppo di Green Data Center efficienti dotati di termoregolazione liquida, teleriscaldamento e fonti energetiche al 100% pulite.
                        </p>
                      </div>
                    </div>

                    <div className="glass-card p-5 rounded-2xl border border-white/5 flex items-start gap-3">
                      <span className="p-2 bg-amber-500/10 rounded-xl text-amber-400 shrink-0 mt-0.5">
                        <RefreshCw className="w-4 h-4" />
                      </span>
                      <div>
                        <h4 className="text-xs font-bold font-mono text-amber-400 uppercase tracking-wider">SDG 12 — Ciclo Responsabile</h4>
                        <p className="text-[11px] text-slate-350 mt-1 font-light leading-relaxed">
                          Prevenzione dei rifiuti informatici (e-waste) via Urban Mining, ricondizionamento scolastico e ottimizzazione del software.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/5 text-slate-400">
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-emerald-400" />
                      <span className="text-xs font-mono">Elaborazione basata sui moduli didattici ITIS Archimede</span>
                    </div>
                    <span className="text-xs text-slate-300">
                      Candidato: <strong className="text-white">Natan Ido</strong>
                    </span>
                  </div>
                </div>
              </motion.div>
            )}

            {activeSlide === 1 && (
              <motion.div
                key="slide-sdg9"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="glass p-8 rounded-3xl"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                  <div className="md:col-span-6 space-y-4">
                    <span className="text-indigo-400 font-mono text-xs uppercase tracking-wider font-semibold block">
                      Obiettivo 9: Imprese & Innovazione
                    </span>
                    <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                      L'Impatto dei Data Center
                    </h3>
                    <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-light">
                      L'efficienza di un'infrastruttura si misura con l'indice <strong>PUE (Power Usage Effectiveness)</strong>. I server tradizionali sprecano enormi quantità di energia unicamente per convogliare calore all'esterno del sistema.
                    </p>
                    
                    <div className="space-y-2 bg-slate-950/40 p-4 rounded-xl border border-white/5 text-[11px] text-slate-300 leading-relaxed">
                      <p>
                        💡 Un'infrastruttura moderna integra <strong className="text-indigo-300">Intelligenza Artificiale termica</strong> ed alimentazione stabile 24/7 (come la Geotermia Profonda) per garantire un PUE ideale inferiore a 1.1.
                      </p>
                    </div>

                    <div className="text-xs pt-1">
                      <span className="text-slate-400 block font-light">Esperimento interattivo:</span>
                      <button
                        onClick={() => setIsGreenDc(!isGreenDc)}
                        id="dc-toggle-btn"
                        className={`mt-2 px-4 py-2 w-full text-xs font-bold rounded-xl transition-all border flex items-center justify-center gap-2 ${
                          isGreenDc
                            ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-lg shadow-emerald-500/20'
                            : 'glass-button text-slate-250 hover:text-white'
                        }`}
                      >
                        {isGreenDc ? "🌱 Attiva Configurazione Standard" : "⚙️ Abilita Upgrade Green Server"}
                      </button>
                    </div>
                  </div>

                  {/* High Visual Comparison Metric Block */}
                  <div className="md:col-span-6">
                    <div className="bg-slate-950/50 border border-white/5 rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between h-80 shadow-inner">
                      <span className="text-[10px] text-slate-500 uppercase font-mono tracking-widest block text-center">
                        Metrica Prestazioni Cloud
                      </span>

                      {/* Display PUE & dynamic efficiency status */}
                      <div className="text-center space-y-2 py-4">
                        <span className="text-xs text-slate-400 block">Indice PUE Stimato</span>
                        <motion.div 
                          key={isGreenDc ? "green-pue" : "std-pue"}
                          initial={{ scale: 0.9, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className={`text-6xl font-black font-mono tracking-tight ${
                            isGreenDc ? 'text-emerald-400' : 'text-amber-500'
                          }`}
                        >
                          {isGreenDc ? "1.06" : "1.85"}
                        </motion.div>
                        <span className={`text-xs font-bold uppercase tracking-wider block ${
                          isGreenDc ? 'text-emerald-400' : 'text-amber-500'
                        }`}>
                          {isGreenDc ? "🏆 Efficienza Estrema" : "⚠️ Elevata Dissipazione Termica"}
                        </span>
                      </div>

                      {/* Horizontal progress bar showing CO2 reduced */}
                      <div className="border-t border-white/5 pt-4">
                        <div className="flex justify-between items-center text-xs mb-1 font-mono">
                          <span className="text-slate-450">Emissione di Carbonio</span>
                          <span className={isGreenDc ? 'text-emerald-400 font-bold' : 'text-amber-500 font-bold'}>
                            {isGreenDc ? "-94% Risparmio" : "Baseline Standard"}
                          </span>
                        </div>
                        <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden relative shadow-inner">
                          <motion.div 
                            className={`h-full ${isGreenDc ? 'bg-emerald-500' : 'bg-amber-500'}`}
                            initial={{ width: '100%' }}
                            animate={{ width: isGreenDc ? '6%' : '100%' }}
                            transition={{ duration: 0.4 }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeSlide === 2 && (
              <motion.div
                key="slide-sdg12"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="glass p-8 rounded-3xl"
              >
                <div className="space-y-6">
                  <div className="text-center md:text-left">
                    <span className="text-amber-400 font-mono text-xs uppercase tracking-wider font-semibold block mb-1">
                      Obiettivo 12: Produzione & Consumo Circolare
                    </span>
                    <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                      Ciclica Circolare del Silicio & Codice Pulito
                    </h3>
                    <p className="text-xs md:text-sm text-slate-300 max-w-3xl leading-relaxed font-light mt-1">
                      Prevenire la creazione di spazzatura elettronica è fondamentale. Questo obiettivo si persegue tramite il recupero attivo delle materie e l'ingegneria software.
                    </p>
                  </div>

                  {/* Selector Tabs Inside the Slide */}
                  <div className="flex gap-2 p-1 bg-slate-950/40 border border-white/5 rounded-xl max-w-sm mx-auto md:mx-0">
                    <button
                      onClick={() => setSelectedTopic('recycle')}
                      id="topic-recycle-btn"
                      className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                        selectedTopic === 'recycle'
                          ? 'bg-amber-500 text-slate-950 font-bold shadow'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      ♻️ Urban Mining
                    </button>
                    <button
                      onClick={() => setSelectedTopic('software')}
                      id="topic-software-btn"
                      className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                        selectedTopic === 'software'
                          ? 'bg-amber-500 text-slate-950 font-bold shadow'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      💻 Green Software
                    </button>
                  </div>

                  {/* Dynamic interactive result card */}
                  <AnimatePresence mode="wait">
                    {selectedTopic === 'recycle' ? (
                      <motion.div
                        key="metric-recycle"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="grid grid-cols-1 md:grid-cols-3 gap-4"
                      >
                        <div className="glass-card p-5 rounded-2xl border border-white/5 flex flex-col justify-between">
                          <div>
                            <span className="text-[10px] text-amber-400 font-mono block mb-1">IL VALORE</span>
                            <h4 className="text-sm font-semibold text-white">Ricchezza Nascosta</h4>
                            <p className="text-[11px] text-slate-350 mt-1 font-light leading-relaxed">
                              Una tonnellata di e-waste (vecchi circuiti e smartphone) contiene fino a <strong>150 volte più oro</strong> di una tonnellata di roccia ricavata da miniere tradizionali.
                            </p>
                          </div>
                        </div>

                        <div className="glass-card p-5 rounded-2xl border border-white/5 flex flex-col justify-between">
                          <div>
                            <span className="text-[10px] text-amber-400 font-mono block mb-1">L'EREDITÀ</span>
                            <h4 className="text-sm font-semibold text-white">Donazione e Riuso</h4>
                            <p className="text-[11px] text-slate-350 mt-1 font-light leading-relaxed">
                              Invece di smaltire prematuramente l'hardware aziendale sano, il ricondizionamento scolastico permette di allungarne la vita donandolo ad aule didattiche come i laboratori dell'ITIS Archimede.
                            </p>
                          </div>
                        </div>

                        <div className="glass-card p-5 rounded-3xl border border-amber-500/15 bg-amber-500/5 flex flex-col justify-between">
                          <div>
                            <span className="text-[10px] text-amber-400 font-mono block mb-1">CONFRONTO SMART</span>
                            <h4 className="text-sm font-bold text-slate-100">Urban Mining Co2</h4>
                            <p className="text-[11px] text-slate-300 mt-1 font-light leading-relaxed">
                              Estrarre metalli dall'e-waste riduce le emissioni di gas serra dell'<strong>80%</strong> rispetto all'estrazione tradizionale, proteggendo la biodiversità terrestre.
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="metric-software"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="grid grid-cols-1 md:grid-cols-3 gap-4"
                      >
                        <div className="glass-card p-5 rounded-2xl border border-white/5 flex flex-col justify-between">
                          <div>
                            <span className="text-[10px] text-teal-400 font-mono block mb-1">ALGORITMI PULITI</span>
                            <h4 className="text-sm font-semibold text-white">Minor Calcolo Fisico</h4>
                            <p className="text-[11px] text-slate-350 mt-1 font-light leading-relaxed">
                              Evitare calcoli ridondanti, cicli non necessari e stringhe di codice inefficienti riduce direttamente lo sforzo termico della CPU.
                            </p>
                          </div>
                        </div>

                        <div className="glass-card p-5 rounded-2xl border border-white/5 flex flex-col justify-between">
                          <div>
                            <span className="text-[10px] text-teal-400 font-mono block mb-1">PREVENZIONE</span>
                            <h4 className="text-sm font-semibold text-white">Prevenire l'Usura</h4>
                            <p className="text-[11px] text-slate-350 mt-1 font-light leading-relaxed">
                              I server rimangono "freschi" più a lungo. Meno sforzo computazionale ritarda la necessità di buttare e riacquistare nuovi server di calcolo.
                            </p>
                          </div>
                        </div>

                        <div className="glass-card p-5 rounded-3xl border border-teal-500/15 bg-teal-500/5 flex flex-col justify-between">
                          <div>
                            <span className="text-[10px] text-teal-400 font-mono block mb-1">IL CODICE</span>
                            <h4 className="text-sm font-bold text-slate-100">Impatto Reale</h4>
                            <p className="text-[11px] text-slate-350 mt-1 font-light leading-relaxed">
                              Progettare software con criteri di ecosostenibilità energetica può ridurre il consumo di una stessa piattaforma web fino al <strong>65%</strong>.
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}

          </AnimatePresence>

          {/* ── CENTRALIZED CONTROL DECK ── */}
          <div className="mt-8 flex items-center justify-between gap-4 max-w-4xl mx-auto px-1">
            <button
              onClick={handlePrevSlide}
              disabled={activeSlide === 0}
              id="slide-prev-btn"
              className={`p-3 rounded-2xl transition-all cursor-pointer border flex items-center gap-1.5 text-xs font-semibold select-none ${
                activeSlide === 0
                  ? 'bg-transparent border-white/[0.02] text-slate-600 cursor-not-allowed'
                  : 'glass-button text-slate-200 hover:text-white'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Indietro</span>
            </button>

            {/* Pagination Indicators (Clickable helper selectors) */}
            <div className="flex items-center gap-2.5">
              {[0, 1, 2].map((slide) => (
                <button
                  key={slide}
                  onClick={() => setActiveSlide(slide)}
                  id={`slide-dot-${slide}`}
                  className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                    activeSlide === slide
                      ? 'bg-emerald-400 scale-125'
                      : 'bg-slate-700 hover:bg-slate-550'
                  }`}
                  title={`Slide ${slide + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNextSlide}
              disabled={activeSlide === 2}
              id="slide-next-btn"
              className={`p-3 rounded-2xl transition-all cursor-pointer border flex items-center gap-1.5 text-xs font-bold select-none ${
                activeSlide === 2
                  ? 'bg-transparent border-white/[0.02] text-slate-600 cursor-not-allowed'
                  : 'bg-emerald-500 text-slate-950 border-emerald-400 hover:bg-emerald-400 shadow-md shadow-emerald-500/10'
              }`}
            >
              <span>Avanti</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Clean minimal progress bar */}
          <div className="mt-6 max-w-4xl mx-auto px-1">
            <div className="h-1.5 bg-slate-900 border border-white/5 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-emerald-400"
                initial={{ width: '0%' }}
                animate={{ width: `${((activeSlide + 1) / 3) * 100}%` }}
                transition={{ duration: 0.2 }}
              />
            </div>
            <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono mt-1.5">
              <span>PRESENTAZIONE CIVICA</span>
              <span>Slide {activeSlide + 1} di 3</span>
            </div>
          </div>

        </div>
      </main>

      {/* ── FOOTER ── */}
      <footer className="border-t border-white/[0.04] bg-slate-950/50 py-6 text-[11px] text-slate-500 text-center">
        <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 justify-center">
            <Layers className="w-3.5 h-3.5 text-slate-500" />
            <span>Agenda 2030: Sviluppo Sostenibile dell'IT</span>
          </div>
          <div className="text-slate-400">
            Realizzato per l'elaborato scolastico da <strong className="text-emerald-400">Natan Ido</strong> — ITIS Archimede
          </div>
          <div className="flex items-center gap-1 justify-center text-slate-500">
            <span>Interfaccia Minimalista Sostenibile</span>
            <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />
          </div>
        </div>
      </footer>

    </div>
  );
}
