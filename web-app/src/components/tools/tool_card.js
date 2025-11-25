import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, TrendingUp, Sparkles, PlayCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function ToolCard({ tool, index = 0 }) {
  // ============== CURRENT CODE (SAMPLE DATA) ==============
  const categoryColors = {
    Productivity: 'bg-violet-100 text-violet-700 border-violet-200',
    Design: 'bg-pink-100 text-pink-700 border-pink-200',
    Writing: 'bg-blue-100 text-blue-700 border-blue-200',
    Coding: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    Video: 'bg-red-100 text-red-700 border-red-200',
    Audio: 'bg-orange-100 text-orange-700 border-orange-200',
    'Image Generation': 'bg-purple-100 text-purple-700 border-purple-200',
    Research: 'bg-cyan-100 text-cyan-700 border-cyan-200',
    Marketing: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    'Data Analysis': 'bg-indigo-100 text-indigo-700 border-indigo-200'
  };

  const pricingColors = {
    Free: 'bg-green-50 text-green-700 border-green-200',
    Freemium: 'bg-blue-50 text-blue-700 border-blue-200',
    Paid: 'bg-slate-50 text-slate-700 border-slate-200',
    'Free Trial': 'bg-amber-50 text-amber-700 border-amber-200'
  };
  // ============== END CURRENT CODE ==============


  // ============== NEW CODE FOR CSV DATA (COMMENTED OUT) ==============
  // Uncomment this section when you upload your CSV files
  
  /*
  // Helper function to get pricing label and color from numeric value
  const getPricingDisplay = (pricingValue) => {
    switch(pricingValue) {
      case 0:
        return { label: 'Free', className: 'bg-green-50 text-green-700 border-green-200' };
      case 1:
        return { label: 'Freemium', className: 'bg-blue-50 text-blue-700 border-blue-200' };
      case 2:
        return { label: 'Paid', className: 'bg-slate-50 text-slate-700 border-slate-200' };
      default:
        return { label: 'Unknown', className: 'bg-gray-50 text-gray-700 border-gray-200' };
    }
  };

  const pricingDisplay = getPricingDisplay(tool.pricing);
  */
  // ============== END NEW CODE ==============

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -8 }}
      className="h-full"
    >
      <Card className="group relative overflow-hidden h-full border-2 border-slate-100 hover:shadow-2xl transition-all duration-300 bg-white/80 backdrop-blur-sm" style={{ borderColor: 'rgba(0, 163, 255, 0)' }}>
        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500" style={{ background: 'linear-gradient(135deg, rgba(255, 107, 129, 0.03) 0%, rgba(0, 163, 255, 0.03) 100%)' }} />
        
        <div className="relative p-6 flex flex-col h-full">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              {/* CURRENT CODE - using logo_url */}
              {tool.logo_url ? (
                <div className="w-12 h-12 rounded-xl p-0.5 flex-shrink-0" style={{ background: 'linear-gradient(135deg, #FF6B81 0%, #00A3FF 100%)' }}>
                  <img 
                    src={tool.logo_url} 
                    alt={tool.name}
                    className="w-full h-full rounded-xl object-cover bg-white"
                  />
                </div>
              ) : (
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg, #FF6B81 0%, #00A3FF 100%)' }}>
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
              )}

              {/* NEW CODE - using image_url instead of logo_url */}
              {/* Uncomment when using CSV data:
              {tool.image_url ? (
                <div className="w-12 h-12 rounded-xl p-0.5 flex-shrink-0" style={{ background: 'linear-gradient(135deg, #FF6B81 0%, #00A3FF 100%)' }}>
                  <img 
                    src={tool.image_url} 
                    alt={tool.name}
                    className="w-full h-full rounded-xl object-cover bg-white"
                  />
                </div>
              ) : (
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg, #FF6B81 0%, #00A3FF 100%)' }}>
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
              )}
              */}

              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-lg text-slate-900 truncate transition-colors" style={{ color: tool.name ? undefined : '#FF6B81' }}>
                  {tool.name}
                </h3>
                
                {/* CURRENT CODE - showing popularity */}
                {tool.popularity_score >= 80 && (
                  <div className="flex items-center gap-1 text-xs font-medium mt-0.5" style={{ color: '#FF6B81' }}>
                    <TrendingUp className="w-3 h-3" />
                    <span>Popular</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Description */}
          <p className="text-slate-600 text-sm leading-relaxed mb-4 flex-grow line-clamp-3">
            {tool.description}
          </p>

          {/* Tags - CURRENT CODE */}
          {tool.tags && tool.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-4">
              {tool.tags.slice(0, 3).map((tag, idx) => (
                <span 
                  key={idx}
                  className="text-xs px-2 py-1 rounded-full bg-slate-100 text-slate-600 font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* NEW CODE - Tags from group (commented out) */}
          {/* Uncomment when using CSV data and pass group data as prop:
          {tool.groupTags && tool.groupTags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-4">
              {tool.groupTags.slice(0, 3).map((tag, idx) => (
                <span 
                  key={idx}
                  className="text-xs px-2 py-1 rounded-full bg-slate-100 text-slate-600 font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
          */}

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <div className="flex gap-2">
              {/* CURRENT CODE - showing category */}
              <Badge className={`${categoryColors[tool.category]} border font-medium text-xs`}>
                {tool.category}
              </Badge>

              {/* NEW CODE - showing group name instead (commented out) */}
              {/* Uncomment when using CSV data and pass group name as prop:
              <Badge className="bg-violet-100 text-violet-700 border-violet-200 border font-medium text-xs">
                {tool.groupName || 'Uncategorized'}
              </Badge>
              */}

              {/* CURRENT CODE - pricing */}
              {tool.pricing && (
                <Badge className={`${pricingColors[tool.pricing]} border font-medium text-xs`}>
                  {tool.pricing}
                </Badge>
              )}

              {/* NEW CODE - pricing from numeric value (commented out) */}
              {/* Uncomment when using CSV data:
              {tool.pricing !== undefined && (
                <Badge className={`${pricingDisplay.className} border font-medium text-xs`}>
                  {pricingDisplay.label}
                </Badge>
              )}
              */}
            </div>
            
            <div className="flex gap-2">
              {/* NEW CODE - Learning Link Button (commented out) */}
              {/* Uncomment when using CSV data:
              {tool.learning_link && (
                <a
                  href={tool.learning_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Button 
                    size="sm" 
                    variant="outline"
                    className="border-2 group-hover:scale-105 transition-transform"
                    style={{ borderColor: '#FF6B81', color: '#FF6B81' }}
                  >
                    <PlayCircle className="w-3 h-3" />
                  </Button>
                </a>
              )}
              */}

              {/* CURRENT CODE - using website_url */}
              {tool.website_url && (
                <a
                  href={tool.website_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Button 
                    size="sm" 
                    className="text-white border-0 group-hover:scale-105 transition-transform shadow-md"
                    style={{ background: 'linear-gradient(135deg, #FF6B81 0%, #00A3FF 100%)' }}
                  >
                    Visit
                    <ExternalLink className="w-3 h-3 ml-1.5" />
                  </Button>
                </a>
              )}

              {/* NEW CODE - using visit_link instead (commented out) */}
              {/* Uncomment when using CSV data:
              {tool.visit_link && (
                <a
                  href={tool.visit_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Button 
                    size="sm" 
                    className="text-white border-0 group-hover:scale-105 transition-transform shadow-md"
                    style={{ background: 'linear-gradient(135deg, #FF6B81 0%, #00A3FF 100%)' }}
                  >
                    Visit
                    <ExternalLink className="w-3 h-3 ml-1.5" />
                  </Button>
                </a>
              )}
              */}
            </div>
          </div>

          {tool.is_featured && (
            <div className="absolute top-3 right-3">
              <Badge className="text-white border-0 shadow-lg font-bold" style={{ background: 'linear-gradient(135deg, #FF6B81 0%, #00A3FF 100%)' }}>
                ⭐ Featured
              </Badge>
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  );
}