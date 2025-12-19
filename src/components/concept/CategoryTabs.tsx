'use client';

import { motion } from 'framer-motion';
import { ConceptCategory } from '@/types';
import { cn } from '@/lib/utils/cn';

interface Category {
  id: ConceptCategory | 'all';
  name: string;
  icon: string;
  conceptCount: number;
}

interface CategoryTabsProps {
  categories: Category[];
  selectedCategory: ConceptCategory | 'all';
  onSelectCategory: (category: ConceptCategory | 'all') => void;
}

export function CategoryTabs({
  categories,
  selectedCategory,
  onSelectCategory,
}: CategoryTabsProps) {
  const allCategory: Category = {
    id: 'all',
    name: '전체',
    icon: '🌟',
    conceptCount: categories.reduce((sum, cat) => sum + cat.conceptCount, 0),
  };

  const allCategories = [allCategory, ...categories];

  return (
    <div className="w-full overflow-x-auto scrollbar-hide">
      <div className="flex gap-2 p-1 min-w-max">
        {allCategories.map((category) => {
          const isSelected = selectedCategory === category.id;
          return (
            <motion.button
              key={category.id}
              onClick={() => onSelectCategory(category.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={cn(
                'relative flex items-center gap-2 px-4 py-2.5 rounded-lg transition-all duration-200',
                'text-sm font-medium whitespace-nowrap',
                isSelected
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/30'
                  : 'bg-gray-800/50 text-gray-400 hover:bg-gray-700/50 hover:text-gray-300'
              )}
            >
              <span className="text-lg">{category.icon}</span>
              <span>{category.name}</span>
              <span
                className={cn(
                  'px-1.5 py-0.5 rounded-full text-xs',
                  isSelected
                    ? 'bg-emerald-500/30 text-emerald-100'
                    : 'bg-gray-700 text-gray-400'
                )}
              >
                {category.conceptCount}
              </span>

              {isSelected && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-emerald-600 rounded-lg -z-10"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

export function CategoryGrid({
  categories,
  selectedCategory,
  onSelectCategory,
}: CategoryTabsProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
      {categories.map((category) => {
        const isSelected = selectedCategory === category.id;
        return (
          <motion.button
            key={category.id}
            onClick={() => onSelectCategory(category.id)}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
              'relative flex flex-col items-center gap-2 p-4 rounded-xl transition-all duration-200',
              'border-2',
              isSelected
                ? 'bg-emerald-600/20 border-emerald-500 text-white'
                : 'bg-gray-800/30 border-gray-700 text-gray-400 hover:border-gray-600 hover:text-gray-300'
            )}
          >
            <span className="text-3xl">{category.icon}</span>
            <span className="font-medium text-sm">{category.name}</span>
            <span
              className={cn(
                'px-2 py-0.5 rounded-full text-xs',
                isSelected
                  ? 'bg-emerald-500/30 text-emerald-100'
                  : 'bg-gray-700/50 text-gray-500'
              )}
            >
              {category.conceptCount}개
            </span>

            {isSelected && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-2 right-2 w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center"
              >
                <svg
                  className="w-3 h-3 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </motion.div>
            )}
          </motion.button>
        );
      })}
    </div>
  );
}

export default CategoryTabs;
