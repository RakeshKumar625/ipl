"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrainCircuit, Play, HelpCircle, Target, TrendingUp, Trophy, RotateCcw, AlertTriangle, X } from 'lucide-react';
import { players } from '@/data/players';


export default function Home() {
  const [gameState, setGameState] = useState('LANDING'); // LANDING, PLAYING, THINKING, RESULT
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [questionCount, setQuestionCount] = useState(0);
  const [confidence, setConfidence] = useState(0);
  const [prediction, setPrediction] = useState(null);
  const [candidatesCount, setCandidatesCount] = useState(20);
  const [isExtendedMode, setIsExtendedMode] = useState(false);
  const [showHowItWorks, setShowHowItWorks] = useState(false);
  
  // Track state for the API
  const [answers, setAnswers] = useState([]);
  const [eliminatedPlayers, setEliminatedPlayers] = useState([]);

  // Background Particles Component
  const Particles = () => {
    const [mounted, setMounted] = useState(false);
    useEffect(() => {
      setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => {
          const width = Math.random() * 6 + 2 + 'px';
          const height = Math.random() * 6 + 2 + 'px';
          const top = Math.random() * 100 + '%';
          const left = Math.random() * 100 + '%';
          const duration = Math.random() * 5 + 5;
          return (
            <motion.div
              key={i}
              className="absolute bg-blue-500 rounded-full opacity-20"
              style={{
                width,
                height,
                top,
                left,
              }}
              animate={{
                y: [0, -100],
                opacity: [0, 0.5, 0],
              }}
              transition={{
                duration,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          );
        })}
      </div>
    );
  };

  const callEngineApi = async (newAnswers, newEliminated) => {
    try {
      const res = await fetch('/api/guess', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          answers: newAnswers,
          eliminatedPlayers: newEliminated
        })
      });
      return await res.json();
    } catch (e) {
      console.error(e);
      return null;
    }
  };

  const startGame = async () => {
    setGameState('THINKING');
    setAnswers([]);
    setEliminatedPlayers([]);
    
    const data = await callEngineApi([], []);
    if (data) {
      setCurrentQuestion(data.nextQuestion);
      setCandidatesCount(data.totalActive);
      setConfidence(0);
      setQuestionCount(1);
      setIsExtendedMode(false);
      setGameState('PLAYING');
    }
  };

  const handleAnswer = async (answerVal) => {
    if (!currentQuestion) return;
    setGameState('THINKING');
    
    const newAnswers = [...answers, { 
      questionId: currentQuestion.id, 
      questionText: currentQuestion.text,
      answer: answerVal 
    }];
    setAnswers(newAnswers);

    // Simulate cinematic delay while fetching
    const [data] = await Promise.all([
      callEngineApi(newAnswers, eliminatedPlayers),
      new Promise(resolve => setTimeout(resolve, 1200))
    ]);

    if (!data) return;

    setConfidence(data.confidence);
    setCandidatesCount(data.candidatesCount);

    const answeredQuestions = questionCount;
    const nextCount = questionCount + 1;
    
    if (answeredQuestions >= 12) {
      setIsExtendedMode(true);
    }
    
    const shouldPredict = 
      (answeredQuestions >= 8 && data.confidence > 80) || 
      (answeredQuestions === 12 && !isExtendedMode) || 
      (!data.nextQuestion);

    if (shouldPredict) {
      // 🚀 CALL GOOGLE GEMINI AI TO PREDICT
      try {
        const geminiRes = await fetch('/api/gemini-predict', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ answers: newAnswers })
        });
        
        const aiData = await geminiRes.json();
        
        if (aiData.fallback) {
          // Gemini failed or no API Key -> Use Math Engine
          setPrediction(data.topPrediction);
        } else {
          // Match and merge with local database to leverage rich statistics, team logos, and photos
          const localPlayer = players.find(p => p.name.toLowerCase().replace(/[^a-z]/g, '') === aiData.name.toLowerCase().replace(/[^a-z]/g, ''));
          if (localPlayer) {
            setPrediction({
              ...localPlayer,
              reasoning: aiData.reasoning,
              isAIGenerated: true
            });
          } else {
            setPrediction(aiData);
          }
        }
      } catch (err) {
        console.error("Gemini AI Prediction failed, using fallback.", err);
        setPrediction(data.topPrediction);
      }
      
      setGameState('RESULT');
    } else {
      setCurrentQuestion(data.nextQuestion);
      setQuestionCount(nextCount);
      setGameState('PLAYING');
    }
  };

  const continuePlaying = async () => {
    setGameState('THINKING');
    const newEliminated = [...eliminatedPlayers, prediction.id];
    setEliminatedPlayers(newEliminated);
    
    const data = await callEngineApi(answers, newEliminated);
    
    if (data && data.nextQuestion) {
      setCurrentQuestion(data.nextQuestion);
      setQuestionCount(prev => prev + 1);
      setGameState('PLAYING');
    } else if (data) {
      setPrediction(data.topPrediction);
      setGameState('RESULT');
    }
  };

  return (
    <div 
      className="relative min-h-screen flex items-center justify-center p-4 overflow-hidden"
      style={{
        backgroundImage: "linear-gradient(rgba(3, 7, 18, 0.65), rgba(3, 7, 18, 0.85)), url('/bg.jpeg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <div className="bg-grid"></div>
      <div className="ambient-glow"></div>
      <Particles />

      <AnimatePresence mode="wait">
        
        {/* LANDING SCREEN */}
        {gameState === 'LANDING' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-2xl text-center z-10"
          >
            <div className="mb-8 relative inline-block">
              <div className="absolute inset-0 bg-blue-500 blur-[80px] opacity-30 rounded-full"></div>
              <BrainCircuit className="w-24 h-24 text-sky-400 mx-auto animate-float" />
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 text-gradient tracking-tight drop-shadow-lg">
              IPL AI Akinator
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 mb-10 font-light px-4">
              Challenge the AI-powered Akinator across a database of <span className="text-sky-400 font-semibold">{players.length} IPL Legends</span>. Think of a player, I'll guess who!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center px-6">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(56,189,248,0.5)" }}
                whileTap={{ scale: 0.95 }}
                className="glass-panel px-8 py-4 rounded-2xl flex items-center justify-center gap-3 text-lg font-semibold bg-gradient-to-r from-blue-600/40 to-indigo-600/40 hover:from-blue-600/60 hover:to-indigo-600/60 border border-blue-400/30 transition-colors"
                onClick={startGame}
              >
                <Play className="w-5 h-5 text-white" />
                Initialize AI Engine
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="glass-panel px-8 py-4 rounded-2xl flex items-center justify-center gap-3 text-lg font-semibold hover:bg-white/10 transition-colors"
                onClick={() => setShowHowItWorks(true)}
              >
                <HelpCircle className="w-5 h-5 text-slate-300" />
                How it works
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* PLAYING SCREEN */}
        {gameState === 'PLAYING' && currentQuestion && (
          <motion.div
            key="playing"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ type: 'spring', damping: 20 }}
            className="w-full max-w-xl z-10"
          >
            <div className="glass-panel rounded-3xl p-6 md:p-10 relative overflow-hidden">
              {isExtendedMode && (
                <div className="absolute top-0 left-0 right-0 bg-rose-500/20 text-rose-300 text-xs font-bold text-center py-1 tracking-widest uppercase flex items-center justify-center gap-2">
                  <AlertTriangle className="w-3 h-3" /> Extended Intelligence Mode Active
                </div>
              )}

              {/* Header Stats */}
              <div className={`flex justify-between items-center mb-8 pb-4 border-b border-white/10 ${isExtendedMode ? 'mt-4' : ''}`}>
                <div className="flex items-center gap-2 text-slate-300">
                  <Target className="w-5 h-5 text-sky-400" />
                  <span className="font-semibold tracking-wide">Q {questionCount}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <TrendingUp className="w-5 h-5 text-purple-400" />
                  <span className="font-semibold">{confidence}% Conf</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-slate-800/50 h-2 rounded-full mb-10 overflow-hidden relative">
                <motion.div 
                  className={`absolute top-0 left-0 h-full rounded-full neon-glow ${isExtendedMode ? 'bg-gradient-to-r from-rose-400 to-purple-500' : 'bg-gradient-to-r from-sky-400 to-indigo-500'}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${confidence}%` }}
                  transition={{ duration: 1 }}
                />
              </div>

              {/* Question Text */}
              <div className="min-h-[120px] flex items-center justify-center mb-10">
                <motion.h2 
                  key={currentQuestion.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-3xl md:text-4xl text-center font-bold text-white leading-tight"
                >
                  "{currentQuestion.text}"
                </motion.h2>
              </div>

              {/* Answer Buttons */}
              <div className="grid grid-cols-2 gap-4">
                <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.95 }} onClick={() => handleAnswer('Yes')}
                  className="glass-panel py-4 rounded-xl font-bold text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20 hover:border-emerald-500 hover:shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all">
                  Yes
                </motion.button>
                <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.95 }} onClick={() => handleAnswer('No')}
                  className="glass-panel py-4 rounded-xl font-bold text-rose-400 border-rose-500/30 hover:bg-rose-500/20 hover:border-rose-500 hover:shadow-[0_0_15px_rgba(244,63,94,0.3)] transition-all">
                  No
                </motion.button>
                <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.95 }} onClick={() => handleAnswer('Maybe')}
                  className="glass-panel py-4 rounded-xl font-bold text-amber-400 border-amber-500/30 hover:bg-amber-500/20 hover:border-amber-500 hover:shadow-[0_0_15px_rgba(245,158,11,0.3)] transition-all">
                  Maybe
                </motion.button>
                <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.95 }} onClick={() => handleAnswer('Don\'t Know')}
                  className="glass-panel py-4 rounded-xl font-bold text-slate-300 border-slate-500/30 hover:bg-slate-500/20 hover:border-slate-500 hover:shadow-[0_0_15px_rgba(148,163,184,0.3)] transition-all">
                  Don't Know
                </motion.button>
              </div>

              {/* Candidates Count Footer */}
              <div className="mt-8 text-center text-sm text-slate-400 font-medium tracking-wider uppercase flex justify-center items-center gap-2">
                <BrainCircuit className="w-4 h-4" />
                Analyzing {candidatesCount} possible candidates
              </div>
            </div>
          </motion.div>
        )}

        {/* THINKING SCREEN */}
        {gameState === 'THINKING' && (
          <motion.div
            key="thinking"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            className="flex flex-col items-center justify-center z-10"
          >
            <div className="relative mb-8">
              <div className={`absolute inset-0 blur-[50px] opacity-40 rounded-full ai-core ${isExtendedMode ? 'bg-rose-500' : 'bg-indigo-500'}`}></div>
              <div className="loading-spinner relative z-10 mx-auto" style={isExtendedMode ? { borderTopColor: '#f43f5e' } : {}}></div>
            </div>
            <motion.h3 
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className={`text-2xl font-semibold text-transparent bg-clip-text tracking-widest uppercase ${isExtendedMode ? 'bg-gradient-to-r from-rose-400 to-purple-400' : 'bg-gradient-to-r from-sky-400 to-indigo-400'}`}
            >
              {isExtendedMode ? 'Deep Recalculation...' : 'Processing Neural Paths...'}
            </motion.h3>
          </motion.div>
        )}

        {/* RESULT SCREEN */}
        {gameState === 'RESULT' && prediction && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.8, filter: "blur(20px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="w-full max-w-4xl z-10"
          >
            <div className="glass-panel rounded-[2rem] p-8 relative overflow-hidden group flex flex-col md:flex-row gap-8 items-center bg-black/40 border border-white/10 shadow-[0_0_50px_rgba(56,189,248,0.2)]">
              
              {/* AI Scan Effect Overlay */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-b from-transparent via-sky-400/10 to-transparent w-full h-full pointer-events-none"
                animate={{ y: ['-100%', '200%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              />

              {/* LEFT SIDE: Image & Team Logo */}
              <div className="relative w-full md:w-1/2 flex flex-col items-center justify-center">
                <motion.div 
                  initial={{ scale: 0.5, rotateY: 90, opacity: 0 }}
                  animate={{ scale: 1, rotateY: 0, opacity: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 100, damping: 20 }}
                  className="relative group w-64 h-64 md:w-80 md:h-80"
                >
                  {/* Dynamic Team-colored Glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-600 blur-3xl opacity-50 rounded-full group-hover:opacity-80 transition-opacity duration-500 animate-pulse"></div>
                  
                  {/* Spotlight */}
                  <div className="absolute -inset-10 bg-white/5 rounded-full blur-xl pointer-events-none mix-blend-overlay"></div>

                  <img 
                    src={prediction.imageUrl || prediction.image} 
                    alt={prediction.name} 
                    className="w-full h-full object-contain drop-shadow-2xl relative z-10 filter group-hover:contrast-125 transition-all duration-500"
                  />

                  {/* Team Logo floating badge */}
                  {prediction.teamLogo && (
                    <motion.div 
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 1, type: "spring", bounce: 0.5 }}
                      className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/10 backdrop-blur-md rounded-full border-2 border-white/20 shadow-2xl flex items-center justify-center z-20 p-2"
                    >
                      <img src={prediction.teamLogo} alt="Team Logo" className="w-full h-full object-contain drop-shadow-lg" />
                    </motion.div>
                  )}
                </motion.div>
              </div>

              {/* RIGHT SIDE: Details */}
              <div className="w-full md:w-1/2 flex flex-col justify-center text-left relative z-10">
                
                <div className="flex items-center gap-4 mb-4">
                  <motion.div 
                    initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.3 }}
                    className="bg-emerald-500/20 border border-emerald-500/50 text-emerald-400 px-4 py-1.5 rounded-full text-sm font-bold flex items-center gap-2 neon-glow shadow-[0_0_15px_rgba(16,185,129,0.4)]"
                  >
                    <Target className="w-4 h-4" />
                    {confidence}% Match
                  </motion.div>
                  <motion.span 
                    initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.4 }}
                    className="text-slate-400 text-sm font-semibold tracking-widest uppercase"
                  >
                    AI Prediction
                  </motion.span>
                </div>

                <motion.h2 
                  initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }}
                  className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 mb-2 drop-shadow-sm"
                >
                  {prediction.name}
                </motion.h2>

                <motion.div 
                  initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6 }}
                  className="flex flex-wrap gap-2 mb-6"
                >
                  <span className="px-4 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-300 text-sm font-medium">{prediction.role}</span>
                  <span className="px-4 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-medium">{prediction.teams?.join(', ')}</span>
                  <span className="px-4 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm font-medium">{prediction.nationality}</span>
                </motion.div>

                {/* Historical Stats Dashboard */}
                {prediction.historicalStats && (
                  <motion.div 
                    initial={{ y: 20, opacity: 0 }} 
                    animate={{ y: 0, opacity: 1 }} 
                    transition={{ delay: 0.7 }}
                    className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-6 backdrop-blur-md shadow-inner"
                  >
                    <h3 className="text-sky-300 text-xs font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-sky-400" /> Historical Match Stats (2008-2025 Dataset)
                    </h3>
                    
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      <div className="bg-white/5 p-3 rounded-xl border border-white/5 text-center">
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">POM Awards</p>
                        <p className="text-xl font-extrabold text-amber-400 mt-1">{prediction.historicalStats.pomAwards || 0}</p>
                      </div>
                      
                      <div className="bg-white/5 p-3 rounded-xl border border-white/5 text-center">
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Top Venue</p>
                        <p className="text-xs font-bold text-sky-300 mt-2 truncate px-1" title={prediction.historicalStats.topVenue}>
                          {prediction.historicalStats.topVenue?.split(' ')[0] || 'N/A'}
                        </p>
                      </div>

                      <div className="bg-white/5 p-3 rounded-xl border border-white/5 text-center col-span-2 sm:col-span-1">
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Active Era</p>
                        <p className="text-xs font-bold text-slate-300 mt-2">{prediction.historicalStats.seasonRange || '2008 - 2025'}</p>
                      </div>
                    </div>

                    {prediction.historicalStats.totalMatchesCaptained > 0 && (
                      <div className="mt-4 pt-4 border-t border-white/5">
                        <div className="flex justify-between items-center mb-2">
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Captaincy Leadership</p>
                          <span className="text-xs font-bold text-emerald-400">{prediction.historicalStats.winRate} Win Rate</span>
                        </div>
                        <div className="grid grid-cols-2 gap-3 text-center">
                          <div className="bg-emerald-500/5 p-2 rounded-lg border border-emerald-500/10">
                            <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Matches Led</p>
                            <p className="text-sm font-extrabold text-emerald-300 mt-0.5">{prediction.historicalStats.totalMatchesCaptained}</p>
                          </div>
                          <div className="bg-sky-500/5 p-2 rounded-lg border border-sky-500/10">
                            <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Matches Won</p>
                            <p className="text-sm font-extrabold text-sky-300 mt-0.5">{prediction.historicalStats.captainWins}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* Achievements / Highlights */}
                {prediction.achievements && prediction.achievements.length > 0 && (
                  <motion.div 
                    initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.75 }}
                    className="mb-6"
                  >
                    <div className="flex flex-wrap gap-1.5">
                      {prediction.achievements.slice(0, 4).map((ach, idx) => (
                         <span key={idx} className="text-[10px] font-bold bg-white/5 text-slate-300 px-2 py-1 rounded border border-white/5 flex items-center gap-1">
                           <Trophy className="w-3 h-3 text-amber-500" /> {ach}
                         </span>
                       ))}
                    </div>
                  </motion.div>
                )}

                <motion.div 
                  initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.8 }}
                  className="space-y-4"
                >
                  <p className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-2 text-center md:text-left">Is this your player?</p>
                  <div className="flex gap-4">
                    <button onClick={() => setGameState('LANDING')}
                      className="flex-1 glass-panel py-3 rounded-xl font-bold bg-emerald-500/20 text-emerald-400 border-emerald-500/50 hover:bg-emerald-500 hover:text-white transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(16,185,129,0.2)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)]">
                      <Trophy className="w-5 h-5" /> Yes! Got it
                    </button>
                    <button onClick={continuePlaying}
                      className="flex-1 glass-panel py-3 rounded-xl font-bold bg-rose-500/10 text-rose-400 border-rose-500/30 hover:bg-rose-500/20 hover:border-rose-500 transition-all flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(244,63,94,0.4)]">
                      <RotateCcw className="w-5 h-5" /> No, recalculate
                    </button>
                  </div>
                </motion.div>
              </div>

            </div>
          </motion.div>
        )}
        {/* HOW IT WORKS MODAL */}
        {showHowItWorks && (
          <motion.div
            key="how-it-works-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-50"
            onClick={() => setShowHowItWorks(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 50, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 50, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="glass-panel w-full max-w-2xl rounded-3xl p-6 md:p-8 relative overflow-hidden bg-slate-950/80 border border-white/10 shadow-[0_0_50px_rgba(56,189,248,0.3)]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setShowHowItWorks(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 hover:scale-115 transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <h2 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-indigo-400 mb-6 flex items-center gap-3">
                <HelpCircle className="w-8 h-8 text-sky-400" /> How Cricknator Works
              </h2>

              <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-6 font-light">
                The IPL AI Akinator (Cricknator) blends advanced decision-tree mathematics, exact match dataset counts, and live Google Gemini AI to guess your favorite cricketer in record time.
              </p>

              <div className="space-y-4 md:space-y-6">
                {/* Pillar 1 */}
                <div className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 text-left">
                  <div className="flex-shrink-0 w-12 h-12 bg-sky-500/10 border border-sky-500/20 text-sky-400 rounded-xl flex items-center justify-center">
                    <Target className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">1. Entropy Splitting Engine</h3>
                    <p className="text-slate-400 text-xs md:text-sm font-light">
                      The core engine analyzes the mathematical entropy of the 27-player database and selects questions that cut down candidate pool size by up to 50% with every response.
                    </p>
                  </div>
                </div>

                {/* Pillar 2 */}
                <div className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 text-left">
                  <div className="flex-shrink-0 w-12 h-12 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-xl flex items-center justify-center">
                    <BrainCircuit className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">2. Live Google Gemini AI Guessing</h3>
                    <p className="text-slate-400 text-xs md:text-sm font-light">
                      Once candidate entropy is low enough or a confidence threshold is crossed, we invoke the Google Gemini model. It analyzes the exact sequence of answers and outputs the precise match.
                    </p>
                  </div>
                </div>

                {/* Pillar 3 */}
                <div className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 text-left">
                  <div className="flex-shrink-0 w-12 h-12 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-xl flex items-center justify-center">
                    <Trophy className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">3. Historical Stats Fusion</h3>
                    <p className="text-slate-400 text-xs md:text-sm font-light">
                      The suggested player is matched back against the complete 2008–2025 matches CSV dataset to dynamically build a premium custom profile card loaded with verified photos, win rates, and POM counts.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 text-center">
                <button
                  onClick={() => setShowHowItWorks(false)}
                  className="px-6 py-2.5 rounded-xl font-bold bg-gradient-to-r from-blue-500/20 to-indigo-500/20 text-sky-300 border border-sky-500/30 hover:from-blue-500 hover:to-indigo-500 hover:text-white transition-all shadow-[0_0_15px_rgba(56,189,248,0.15)] cursor-pointer"
                >
                  Got It, Let's Play!
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
