import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Sparkles, SlidersHorizontal, Grid3x3, Smartphone, Apple, Download } from 'lucide-react';
import ToolCard from '../components/tools/tool_card';
import CategoryFilter from '../components/tools/category_filter';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const LOGO_URL = "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6912814ab443a246570b1a09/21e0dfb56_short_logo_trans.png";

export default function Browse() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('popularity');

  // ============== CURRENT CODE (SAMPLE DATA) ==============
  const { data: tools = [], isLoading } = useQuery({
    queryKey: ['tools'],
    queryFn: () => base44.entities.AITool.list('-popularity_score'),
    initialData: []
  });

  const filteredTools = tools
    .filter(tool => {
      const matchesSearch = searchQuery
        ? tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          tool.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
        : true;
      
      const matchesCategory = activeCategory === 'All' 
        ? true 
        : tool.category === activeCategory;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'popularity') {
        return (b.popularity_score || 0) - (a.popularity_score || 0);
      } else if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      } else if (sortBy === 'newest') {
        return new Date(b.created_date) - new Date(a.created_date);
      }
      return 0;
    });

  const categoryCount = activeCategory === 'All'
    ? tools.length
    : tools.filter(t => t.category === activeCategory).length;


  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-pink-50/20 to-blue-50/30">
      {/* Header */}
      <header className="bg-white/70 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link to={createPageUrl('Home')} className="group">
              <img 
                src={LOGO_URL} 
                alt="kuwai logo"
                className="h-10 w-auto group-hover:scale-105 transition-transform"
              />
            </Link>
            
            <div className="flex items-center gap-3">
              <Link to={createPageUrl('Home')}>
                <Button variant="outline" className="border-2 border-slate-200 hover:bg-slate-50">
                  Home
                </Button>
              </Link>
              <a href="#">
                <Button className="text-white shadow-lg border-0 hidden md:flex" style={{ background: 'linear-gradient(135deg, #FF6B81 0%, #00A3FF 100%)' }}>
                  <Smartphone className="w-4 h-4 mr-2" />
                  Get App
                </Button>
              </a>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg" style={{ background: 'linear-gradient(135deg, #FF6B81 0%, #00A3FF 100%)' }}>
              <Grid3x3 className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-slate-900">
                Browse AI Tools
              </h1>
              <p className="text-lg text-slate-600 mt-1 font-medium">
                Explore {tools.length} amazing AI tools • Better in the app
              </p>
            </div>
          </div>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8 space-y-6"
        >
          {/* Search Bar */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 transition-colors" style={{ color: searchQuery ? '#00A3FF' : undefined }} />
              <Input
                type="text"
                placeholder="Search tools, categories, or tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-6 py-6 text-base rounded-xl border-2 border-slate-200 shadow-md bg-white"
                style={{ borderColor: searchQuery ? '#00A3FF' : undefined }}
              />
            </div>

            <div className="flex gap-3">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[180px] py-6 border-2 border-slate-200 rounded-xl bg-white">
                  <SlidersHorizontal className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="popularity">Most Popular</SelectItem>
                  <SelectItem value="name">Name (A-Z)</SelectItem>
                  <SelectItem value="newest">Newest First</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Category Filter */}
          <div>
            <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
              <span>Filter by Category</span>
              <span className="text-xs px-2 py-1 rounded-full font-bold text-white" style={{ background: 'linear-gradient(135deg, #FF6B81 0%, #00A3FF 100%)' }}>
                {categoryCount}
              </span>
            </h3>
            <CategoryFilter 
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />
          </div>
        </motion.div>

        {/* Results */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(9)].map((_, i) => (
                <Skeleton key={i} className="h-80 rounded-2xl" />
              ))}
            </div>
          ) : filteredTools.length > 0 ? (
            <>
              <div className="mb-6">
                <p className="text-slate-600 font-medium">
                  Showing <span className="font-bold text-slate-900">{filteredTools.length}</span> {filteredTools.length === 1 ? 'tool' : 'tools'}
                  {activeCategory !== 'All' && <span> in <span className="font-bold" style={{ color: '#FF6B81' }}>{activeCategory}</span></span>}
                  {searchQuery && <span> matching "<span className="font-bold text-slate-900">{searchQuery}</span>"</span>}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                {filteredTools.map((tool, index) => (
                  <ToolCard key={tool.id} tool={tool} index={index} />
                ))}

              
              </div>

              {/* App Download CTA */}
              <div className="relative overflow-hidden rounded-3xl p-12 text-center shadow-2xl" style={{ background: 'linear-gradient(135deg, #FF6B81 0%, #00A3FF 100%)' }}>
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-2xl" />
                  <div className="absolute bottom-10 right-10 w-40 h-40 bg-white rounded-full blur-2xl" />
                </div>
                <div className="relative z-10">
                  <Smartphone className="w-16 h-16 text-white mx-auto mb-6" />
                  <h3 className="text-3xl md:text-4xl font-black text-white mb-4">
                    Get the Full Experience
                  </h3>
                  <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto font-medium">
                    Download kuwai app for instant search, personalized recommendations, and offline access to 1000+ AI tools
                  </p>
                  <div className="flex flex-wrap gap-4 justify-center">
                    <a href="#">
                      <Button size="lg" className="bg-black hover:bg-gray-900 text-white text-base px-8 py-6 rounded-2xl shadow-xl">
                        <Apple className="w-5 h-5 mr-2" />
                        App Store
                      </Button>
                    </a>
                    <a href="#">
                      <Button size="lg" className="bg-black hover:bg-gray-900 text-white text-base px-8 py-6 rounded-2xl shadow-xl">
                        <Download className="w-5 h-5 mr-2" />
                        Google Play
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="text-center py-20">
              <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-12 h-12 text-slate-400" />
              </div>
              <h3 className="text-2xl font-bold text-slate-700 mb-3">No tools found</h3>
              <p className="text-slate-500 mb-6 max-w-md mx-auto">
                We couldn't find any tools matching your search criteria. Try adjusting your filters or search terms.
              </p>
              <Button
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('All');
                }}
                className="text-white border-0"
                style={{ background: 'linear-gradient(135deg, #FF6B81 0%, #00A3FF 100%)' }}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white/50 backdrop-blur-sm mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <img 
              src={LOGO_URL} 
              alt="kuwai logo"
              className="h-10 w-auto"
            />
            <p className="text-slate-600 text-center md:text-right">
              © 2025 kuwai. Your AI tools directory.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}