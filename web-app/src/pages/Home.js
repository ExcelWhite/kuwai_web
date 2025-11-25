
import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { Sparkles, ArrowRight, Smartphone, Apple, Download, Star, CheckCircle, Users, Bell, Share2, Briefcase, Search, Zap, ChevronRight, X, Loader2, Heart } from 'lucide-react';
import ToolCard from '../components/tools/tool_card';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';

const LOGO_URL = "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6912814ab443a246570b1a09/21e0dfb56_short_logo_trans.png";

export default function Home() {
  const [selectedProfessions, setSelectedProfessions] = useState([]);
  const [curatedTools, setCuratedTools] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  // Fetch data
  const { data: professions = [], isLoading: professionsLoading } = useQuery({
    queryKey: ['professions'],
    queryFn: () => base44.entities.Profession.list(),
    initialData: []
  });

  const { data: tools = [], isLoading: toolsLoading } = useQuery({
    queryKey: ['tools'],
    queryFn: () => base44.entities.AITool.list(),
    initialData: []
  });

  const { data: groups = [], isLoading: groupsLoading } = useQuery({
    queryKey: ['groups'],
    queryFn: () => base44.entities.Group.list(),
    initialData: []
  });

  const { data: groupProfessionMap = [], isLoading: mapLoading } = useQuery({
    queryKey: ['groupProfessionMap'],
    queryFn: () => base44.entities.GroupProfessionMap.list(),
    initialData: []
  });

  const isLoading = professionsLoading || toolsLoading || groupsLoading || mapLoading;

  const toggleProfession = (profession) => {
    if (selectedProfessions.find(p => p.id === profession.id)) {
      setSelectedProfessions(selectedProfessions.filter(p => p.id !== profession.id));
    } else {
      if (selectedProfessions.length < 3) {
        setSelectedProfessions([...selectedProfessions, profession]);
      }
    }
  };

  const generateDiary = () => {
    if (selectedProfessions.length === 0) return;

    setIsGenerating(true);
    
    setTimeout(() => {
      const professionIds = selectedProfessions.map(p => p.id);
      const relevantGroupIds = groupProfessionMap
        .filter(map => professionIds.includes(map.profession_id))
        .map(map => map.group_id);

      const uniqueGroupIds = [...new Set(relevantGroupIds)];
      const relevantTools = tools.filter(tool => 
        uniqueGroupIds.includes(tool.group_id)
      );

      const toolsByGroup = {};
      relevantTools.forEach(tool => {
        if (!toolsByGroup[tool.group_id]) {
          toolsByGroup[tool.group_id] = [];
        }
        toolsByGroup[tool.group_id].push(tool);
      });

      const toolCap = selectedProfessions.length === 1 ? 3 : selectedProfessions.length === 2 ? 6 : 9;
      const curated = [];
      const groupEntries = Object.entries(toolsByGroup);

      if (groupEntries.length <= toolCap) {
        groupEntries.forEach(([groupId, groupTools]) => {
          if (groupTools.length > 0) {
            curated.push(groupTools[0]);
          }
        });

        let remaining = toolCap - curated.length;
        let groupIndex = 0;
        while (remaining > 0 && groupEntries.length > 0) {
          const [groupId, groupTools] = groupEntries[groupIndex % groupEntries.length];
          const alreadyPicked = curated.map(t => t.id);
          const nextTool = groupTools.find(t => !alreadyPicked.includes(t.id));
          
          if (nextTool) {
            curated.push(nextTool);
            remaining--;
          }
          
          groupIndex++;
          if (groupIndex >= groupEntries.length * groupTools.length) break;
        }
      } else {
        const shuffled = [...groupEntries].sort(() => Math.random() - 0.5);
        for (let i = 0; i < toolCap && i < shuffled.length; i++) {
          const [groupId, groupTools] = shuffled[i];
          if (groupTools.length > 0) {
            curated.push(groupTools[0]);
          }
        }
      }

      setCuratedTools(curated);
      setShowResults(true);
      setIsGenerating(false);
    }, 1500);
  };

  const reset = () => {
    setSelectedProfessions([]);
    setCuratedTools([]);
    setShowResults(false);
  };

  const getToolCount = () => {
    return selectedProfessions.length === 1 ? 3 : selectedProfessions.length === 2 ? 6 : 9;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Floating Nav Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-4 pt-6">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-2xl px-6 py-4 border border-white/10 backdrop-blur-xl bg-white/5 flex items-center justify-between"
            style={{ boxShadow: '0 0 50px rgba(255, 107, 129, 0.1), inset 0 1px 1px rgba(255, 255, 255, 0.1)' }}>
            <img 
              src={LOGO_URL} 
              alt="kuwai logo"
              className="h-8 w-auto"
              style={{ filter: 'drop-shadow(0 0 20px rgba(255, 107, 129, 0.5))' }}
            />
            <div className="hidden md:flex items-center gap-6">
              <a href="#about" className="text-slate-300 hover:text-white transition-colors font-medium">
                About Us
              </a>
              <a href="#contact" className="text-slate-300 hover:text-white transition-colors font-medium">
                Contact Us
              </a>
              <a href="#donate" className="text-slate-300 hover:text-white transition-colors font-medium flex items-center gap-2">
                <Heart className="w-4 h-4" />
                Donate
              </a>
              <a href="#">
                <Button className="text-white font-bold border-0" 
                  style={{ 
                    background: 'linear-gradient(135deg, #FF6B81 0%, #00A3FF 100%)',
                    boxShadow: '0 0 20px rgba(255, 107, 129, 0.5)'
                  }}>
                  <Smartphone className="w-4 h-4 mr-2" />
                  Get the App
                </Button>
              </a>
            </div>
            <div className="md:hidden">
              <a href="#">
                <Button size="sm" className="text-white font-bold border-0" 
                  style={{ 
                    background: 'linear-gradient(135deg, #FF6B81 0%, #00A3FF 100%)',
                    boxShadow: '0 0 20px rgba(255, 107, 129, 0.5)'
                  }}>
                  <Smartphone className="w-4 h-4" />
                </Button>
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Animated glow effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full blur-3xl animate-pulse opacity-20" style={{ background: 'radial-gradient(circle, #FF6B81 0%, transparent 70%)' }} />
        <div className="absolute top-60 -left-40 w-96 h-96 rounded-full blur-3xl animate-pulse opacity-20" style={{ background: 'radial-gradient(circle, #00A3FF 0%, transparent 70%)', animationDelay: '700ms' }} />
        <div className="absolute bottom-20 right-1/3 w-72 h-72 rounded-full blur-3xl animate-pulse opacity-15" style={{ background: 'radial-gradient(circle, #FF6B81 0%, transparent 70%)', animationDelay: '1400ms' }} />
      </div>

      {/* Hero Section */}
      <section className="relative pt-32">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 md:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center"
          >
            {/* Removed the logo from here */}

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-4 leading-tight"
            >
              Your Personal
              <br />
              <span className="bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(135deg, #FF6B81 0%, #00A3FF 100%)', filter: 'drop-shadow(0 0 30px rgba(255, 107, 129, 0.5))' }}>
                AI Tool Diary
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-xl md:text-2xl text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed font-medium"
            >
              Get AI tools curated just for you based on your profession.
              <br />
              <span className="font-bold" style={{ color: '#FF6B81', textShadow: '0 0 20px rgba(255, 107, 129, 0.5)' }}>Try it now</span> and see the magic ✨
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mb-10"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold text-white" 
                style={{ 
                  background: 'linear-gradient(135deg, #FF6B81 0%, #00A3FF 100%)',
                  boxShadow: '0 0 30px rgba(255, 107, 129, 0.5), 0 0 60px rgba(0, 163, 255, 0.3)'
                }}>
                <Star className="w-4 h-4 fill-current" />
                <span>500K+ downloads • Rated 4.8 ⭐</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Interactive Profession Selector */}
      <section className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <AnimatePresence mode="wait">
          {!showResults ? (
            <motion.div
              key="selector"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <div className="rounded-3xl p-8 md:p-12 border border-white/10 backdrop-blur-xl bg-white/5" 
                style={{ boxShadow: '0 0 50px rgba(255, 107, 129, 0.1), inset 0 1px 1px rgba(255, 255, 255, 0.1)' }}>
                <div className="text-center mb-10">
                  <div className="inline-flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center" 
                      style={{ 
                        background: 'linear-gradient(135deg, #FF6B81 0%, #00A3FF 100%)',
                        boxShadow: '0 0 30px rgba(255, 107, 129, 0.6)'
                      }}>
                      <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-black text-white">
                      Choose Your Professions
                    </h2>
                  </div>
                  <p className="text-lg text-slate-300 max-w-2xl mx-auto">
                    Select up to 3 professions to see your personalized AI tool recommendations
                  </p>
                  
                  {selectedProfessions.length > 0 && (
                    <div className="mt-4 flex items-center justify-center gap-2">
                      <span className="text-sm font-medium text-slate-300">Selected:</span>
                      <Badge className="text-white border-0 text-sm px-3 py-1" 
                        style={{ 
                          background: 'linear-gradient(135deg, #FF6B81 0%, #00A3FF 100%)',
                          boxShadow: '0 0 20px rgba(255, 107, 129, 0.5)'
                        }}>
                        {selectedProfessions.length}/3
                      </Badge>
                    </div>
                  )}
                </div>

                {isLoading ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mb-8">
                    {[...Array(12)].map((_, i) => (
                      <Skeleton key={i} className="h-20 rounded-xl bg-white/5" />
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mb-8">
                    {professions.map((profession, index) => {
                      const isSelected = selectedProfessions.find(p => p.id === profession.id);
                      const isDisabled = selectedProfessions.length >= 3 && !isSelected;

                      return (
                        <motion.button
                          key={profession.id}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.2, delay: index * 0.02 }}
                          whileHover={{ scale: isDisabled ? 1 : 1.05 }}
                          whileTap={{ scale: isDisabled ? 1 : 0.95 }}
                          onClick={() => toggleProfession(profession)}
                          disabled={isDisabled}
                          className={`relative p-4 rounded-xl font-semibold text-sm transition-all border ${
                            isSelected
                              ? 'text-white border-transparent'
                              : isDisabled
                              ? 'bg-white/5 text-slate-500 border-white/5 cursor-not-allowed'
                              : 'backdrop-blur-xl bg-white/5 text-slate-200 border-white/10 hover:border-white/20 hover:bg-white/10'
                          }`}
                          style={isSelected ? { 
                            background: 'linear-gradient(135deg, #FF6B81 0%, #00A3FF 100%)',
                            boxShadow: '0 0 30px rgba(255, 107, 129, 0.5), 0 0 60px rgba(0, 163, 255, 0.3)'
                          } : undefined}
                        >
                          {profession.name}
                          {isSelected && (
                            <CheckCircle className="absolute top-2 right-2 w-4 h-4" />
                          )}
                        </motion.button>
                      );
                    })}
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <Button
                    size="lg"
                    onClick={generateDiary}
                    disabled={selectedProfessions.length === 0 || isGenerating}
                    className="w-full sm:w-auto text-lg px-10 py-7 rounded-2xl border-0 transition-all hover:scale-105 text-white font-bold"
                    style={{ 
                      background: selectedProfessions.length > 0 
                        ? 'linear-gradient(135deg, #FF6B81 0%, #00A3FF 100%)' 
                        : 'rgba(255, 255, 255, 0.1)',
                      boxShadow: selectedProfessions.length > 0 
                        ? '0 0 40px rgba(255, 107, 129, 0.6), 0 0 80px rgba(0, 163, 255, 0.4)'
                        : 'none',
                      color: selectedProfessions.length > 0 ? 'white' : '#64748b',
                      cursor: selectedProfessions.length === 0 ? 'not-allowed' : 'pointer',
                      opacity: isGenerating ? 0.7 : 1
                    }}
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Generating Your Diary...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5 mr-2" />
                        Generate My AI Diary
                      </>
                    )}
                  </Button>
                  
                  {selectedProfessions.length > 0 && !isGenerating && (
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={reset}
                      className="w-full sm:w-auto text-slate-300 border-2 backdrop-blur-xl bg-white/5 border-white/20 hover:bg-white/10"
                    >
                      Clear Selection
                    </Button>
                  )}
                </div>
                
                {selectedProfessions.length === 0 && (
                  <p className="text-center text-sm text-slate-400 mt-4">
                    👆 Select at least one profession to continue
                  </p>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              {/* Results Header */}
              <div className="rounded-3xl p-8 mb-8 border border-white/10 backdrop-blur-xl bg-white/5" 
                style={{ boxShadow: '0 0 50px rgba(255, 107, 129, 0.1), inset 0 1px 1px rgba(255, 255, 255, 0.1)' }}>
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="text-center md:text-left">
                    <div className="flex items-center gap-3 mb-3 justify-center md:justify-start">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center" 
                        style={{ 
                          background: 'linear-gradient(135deg, #FF6B81 0%, #00A3FF 100%)',
                          boxShadow: '0 0 30px rgba(255, 107, 129, 0.6)'
                        }}>
                        <Sparkles className="w-6 h-6 text-white" />
                      </div>
                      <h2 className="text-3xl font-black text-white">
                        Your AI Diary Preview
                      </h2>
                    </div>
                    <p className="text-slate-300 mb-3">
                      Based on: {selectedProfessions.map(p => p.name).join(', ')}
                    </p>
                    <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                      {selectedProfessions.map(prof => (
                        <Badge key={prof.id} className="backdrop-blur-xl bg-white/10 text-slate-200 border border-white/20">
                          {prof.name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    onClick={reset}
                    className="border-2 backdrop-blur-xl bg-white/5 border-white/20 hover:bg-white/10 text-slate-200"
                  >
                    <X className="w-4 h-4 mr-2" />
                    Try Different Professions
                  </Button>
                </div>
              </div>

              {/* Blurred Tool Logos Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-12">
                {[...Array(getToolCount())].map((_, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="relative rounded-3xl p-8 border border-white/10 backdrop-blur-xl bg-white/5 aspect-square flex items-center justify-center"
                    style={{ boxShadow: '0 0 50px rgba(255, 107, 129, 0.1), inset 0 1px 1px rgba(255, 255, 255, 0.1)' }}
                  >
                    {/* Blurred Logo Effect */}
                    <div className="relative w-full h-full flex items-center justify-center">
                      <div className="w-24 h-24 rounded-2xl" 
                        style={{ 
                          background: 'linear-gradient(135deg, #FF6B81 0%, #00A3FF 100%)',
                          filter: 'blur(20px)',
                          opacity: 0.6
                        }} 
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Sparkles className="w-12 h-12 text-white opacity-40" />
                      </div>
                    </div>
                    
                    {/* Lock Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 rounded-3xl backdrop-blur-sm">
                      <div className="text-center">
                        <div className="w-16 h-16 mx-auto mb-3 rounded-full flex items-center justify-center" 
                          style={{ 
                            background: 'linear-gradient(135deg, #FF6B81 0%, #00A3FF 100%)',
                            boxShadow: '0 0 30px rgba(255, 107, 129, 0.6)'
                          }}>
                          <Smartphone className="w-8 h-8 text-white" />
                        </div>
                        <p className="text-white font-bold text-sm">Unlock in App</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Download CTA */}
              <div className="relative overflow-hidden rounded-3xl p-12 text-center border border-white/20 backdrop-blur-xl bg-white/5" 
                style={{ boxShadow: '0 0 80px rgba(255, 107, 129, 0.3), 0 0 120px rgba(0, 163, 255, 0.2), inset 0 1px 1px rgba(255, 255, 255, 0.1)' }}>
                <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
                  <div className="absolute top-10 left-10 w-32 h-32 rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, #FF6B81 0%, transparent 70%)' }} />
                  <div className="absolute bottom-10 right-10 w-40 h-40 rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, #00A3FF 0%, transparent 70%)' }} />
                </div>
                <div className="relative z-10">
                  <Smartphone className="w-16 h-16 text-white mx-auto mb-6" style={{ filter: 'drop-shadow(0 0 20px rgba(255, 107, 129, 0.5))' }} />
                  <h3 className="text-3xl md:text-4xl font-black text-white mb-4">
                    Get Access to These Tools for Free on the App
                  </h3>
                  <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto font-medium">
                    Download kuwai to unlock your full personalized AI Diary with detailed tool information, learning resources, and exclusive features.
                  </p>
                  <div className="flex flex-wrap gap-4 justify-center">
                    <a href="#">
                      <Button size="lg" className="bg-black hover:bg-gray-900 text-white text-base px-8 py-6 rounded-2xl border-0" 
                        style={{ boxShadow: '0 0 30px rgba(0, 0, 0, 0.5)' }}>
                        <Apple className="w-5 h-5 mr-2" />
                        App Store
                      </Button>
                    </a>
                    <a href="#">
                      <Button size="lg" className="bg-black hover:bg-gray-900 text-white text-base px-8 py-6 rounded-2xl border-0" 
                        style={{ boxShadow: '0 0 30px rgba(0, 0, 0, 0.5)' }}>
                        <Download className="w-5 h-5 mr-2" />
                        Google Play
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* App Features Section */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Why Download kuwai?
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Your personalized AI companion in your pocket
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              icon: Sparkles,
              title: "Personalized AI Diary",
              description: "Get AI tools curated specifically for your profession and workflow. Your personal toolkit evolves with you.",
              color: "#FF6B81"
            },
            {
              icon: Search,
              title: "Lightning-Fast Search",
              description: "Find any AI tool in seconds with our intelligent search engine. Type once, discover instantly.",
              color: "#00A3FF"
            },
            {
              icon: Users,
              title: "Community Journal",
              description: "Share experiences and learn from other users. See real reviews and use cases from the community.",
              color: "#FF6B81"
            },
            {
              icon: Bell,
              title: "Keep Up with AI Updates",
              description: "Stay informed about the latest AI tools and updates. Never miss new releases or features.",
              color: "#00A3FF"
            },
            {
              icon: Share2,
              title: "Tools and Prompt Share",
              description: "Share and discover the best AI prompts and tools with the community. Build your toolkit faster.",
              color: "#FF6B81"
            },
            {
              icon: Briefcase,
              title: "AI Freelancing",
              description: "Connect with clients and find AI-related freelance opportunities. Monetize your AI expertise.",
              color: "#00A3FF"
            }
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="rounded-3xl p-8 border border-white/10 backdrop-blur-xl bg-white/5 hover:-translate-y-2 transition-all"
              style={{ boxShadow: '0 0 50px rgba(255, 107, 129, 0.05), inset 0 1px 1px rgba(255, 255, 255, 0.1)' }}
            >
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6" 
                style={{ 
                  background: `${feature.color}15`,
                  boxShadow: `0 0 30px ${feature.color}40`
                }}>
                <feature.icon className="w-8 h-8" style={{ color: feature.color, filter: `drop-shadow(0 0 10px ${feature.color})` }} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-slate-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="rounded-3xl p-12 border border-white/10 backdrop-blur-xl bg-white/5" 
            style={{ boxShadow: '0 0 50px rgba(255, 107, 129, 0.1), inset 0 1px 1px rgba(255, 255, 255, 0.1)' }}>
            <h3 className="text-3xl md:text-4xl font-black text-white mb-6">
              Ready to Get Your AI Diary?
            </h3>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              Join 500,000+ users who trust kuwai for their AI tool discovery
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a href="#">
                <div className="flex items-center gap-3 px-8 py-4 bg-black hover:bg-gray-900 rounded-2xl transition-all hover:scale-105" 
                  style={{ boxShadow: '0 0 30px rgba(0, 0, 0, 0.5)' }}>
                  <Apple className="w-8 h-8 text-white" />
                  <div className="text-left">
                    <div className="text-xs text-gray-300 font-medium">Download on the</div>
                    <div className="text-lg font-bold text-white">App Store</div>
                  </div>
                </div>
              </a>
              
              <a href="#">
                <div className="flex items-center gap-3 px-8 py-4 bg-black hover:bg-gray-900 rounded-2xl transition-all hover:scale-105" 
                  style={{ boxShadow: '0 0 30px rgba(0, 0, 0, 0.5)' }}>
                  <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                  </svg>
                  <div className="text-left">
                    <div className="text-xs text-gray-300 font-medium">GET IT ON</div>
                    <div className="text-lg font-bold text-white">Google Play</div>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 backdrop-blur-xl bg-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <img 
              src={LOGO_URL} 
              alt="kuwai logo"
              className="h-10 w-auto"
              style={{ filter: 'drop-shadow(0 0 20px rgba(255, 107, 129, 0.5))' }}
            />
            <p className="text-slate-400 text-center md:text-right">
              © 2025 kuwai. Your personalized AI tool companion.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
