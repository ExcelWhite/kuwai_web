import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { 
  Briefcase, 
  Palette, 
  PenTool, 
  Code, 
  Video, 
  Music,
  Image as ImageIcon,
  BookOpen,
  Megaphone,
  BarChart3
} from 'lucide-react';

const categories = [
  { name: 'All', icon: null },
  { name: 'Productivity', icon: Briefcase },
  { name: 'Design', icon: Palette },
  { name: 'Writing', icon: PenTool },
  { name: 'Coding', icon: Code },
  { name: 'Video', icon: Video },
  { name: 'Audio', icon: Music },
  { name: 'Image Generation', icon: ImageIcon },
  { name: 'Research', icon: BookOpen },
  { name: 'Marketing', icon: Megaphone },
  { name: 'Data Analysis', icon: BarChart3 }
];

export default function CategoryFilter({ activeCategory, onCategoryChange }) {
  return (
    <div className="flex flex-wrap gap-2 md:gap-3">
      {categories.map((category, index) => {
        const Icon = category.icon;
        const isActive = activeCategory === category.name;
        
        return (
          <motion.button
            key={category.name}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2, delay: index * 0.03 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onCategoryChange(category.name)}
            className={cn(
              "px-4 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 flex items-center gap-2 border-2",
              isActive
                ? "text-white border-transparent shadow-lg"
                : "bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50"
            )}
            style={isActive ? { background: 'linear-gradient(135deg, #FF6B81 0%, #00A3FF 100%)' } : undefined}
          >
            {Icon && <Icon className="w-4 h-4" />}
            <span>{category.name}</span>
          </motion.button>
        );
      })}
    </div>
  );
}