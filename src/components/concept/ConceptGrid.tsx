'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Concept } from '@/types';
import { ConceptCard } from './ConceptCard';

interface ConceptGridProps {
  concepts: Concept[];
  selectedConceptId?: string;
  onSelectConcept: (concept: Concept) => void;
  showDetails?: boolean;
  columns?: 1 | 2 | 3 | 4;
  emptyMessage?: string;
}

const columnClasses = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 300,
      damping: 24,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    transition: {
      duration: 0.2,
    },
  },
};

export function ConceptGrid({
  concepts,
  selectedConceptId,
  onSelectConcept,
  showDetails = false,
  columns = 3,
  emptyMessage = '검색 결과가 없습니다.',
}: ConceptGridProps) {
  if (concepts.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center py-16 text-gray-400"
      >
        <span className="text-5xl mb-4">🔍</span>
        <p className="text-lg">{emptyMessage}</p>
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={`grid ${columnClasses[columns]} gap-4`}
    >
      <AnimatePresence mode="popLayout">
        {concepts.map((concept) => (
          <motion.div
            key={concept.id}
            variants={itemVariants}
            layout
            exit="exit"
          >
            <ConceptCard
              concept={concept}
              isSelected={selectedConceptId === concept.id}
              onClick={() => onSelectConcept(concept)}
              showDetails={showDetails}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}

export function ConceptList({
  concepts,
  selectedConceptId,
  onSelectConcept,
}: Omit<ConceptGridProps, 'columns' | 'showDetails'>) {
  if (concepts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-gray-400">
        <span className="text-5xl mb-4">🔍</span>
        <p className="text-lg">검색 결과가 없습니다.</p>
      </div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-2"
    >
      <AnimatePresence mode="popLayout">
        {concepts.map((concept) => (
          <motion.div
            key={concept.id}
            variants={itemVariants}
            layout
            exit="exit"
          >
            <ConceptListItem
              concept={concept}
              isSelected={selectedConceptId === concept.id}
              onClick={() => onSelectConcept(concept)}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}

interface ConceptListItemProps {
  concept: Concept;
  isSelected?: boolean;
  onClick?: () => void;
}

function ConceptListItem({ concept, isSelected, onClick }: ConceptListItemProps) {
  const categoryIcons: Record<string, string> = {
    education: '📚',
    rpg: '⚔️',
    survival: '🏕️',
    'tower-defense': '🏰',
    minigame: '🎮',
    'korean-traditional': '🇰🇷',
    'future-city': '🌆',
    custom: '✨',
  };

  const difficultyColors: Record<string, string> = {
    easy: 'text-green-400',
    medium: 'text-yellow-400',
    hard: 'text-red-400',
  };

  return (
    <motion.button
      whileHover={{ x: 4 }}
      whileTap={{ scale: 0.99 }}
      onClick={onClick}
      className={`
        w-full flex items-center gap-4 p-3 rounded-lg text-left transition-all duration-200
        ${
          isSelected
            ? 'bg-emerald-600/20 border border-emerald-500'
            : 'bg-gray-800/30 border border-gray-700 hover:border-gray-600'
        }
      `}
    >
      <span className="text-2xl flex-shrink-0">
        {categoryIcons[concept.category] || '🎯'}
      </span>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h4 className="font-medium text-white truncate">{concept.name}</h4>
          {concept.curriculum && (
            <span className="text-xs text-gray-500">
              {concept.curriculum.grade}학년
            </span>
          )}
        </div>
        <p className="text-sm text-gray-400 truncate">{concept.description}</p>
      </div>

      <div className="flex items-center gap-3 flex-shrink-0 text-sm">
        {concept.playerCount && (
          <span className="text-gray-400">
            👥 {concept.playerCount.min}-{concept.playerCount.max}
          </span>
        )}
        <span className={difficultyColors[concept.difficulty]}>
          {concept.difficulty === 'easy' && '쉬움'}
          {concept.difficulty === 'medium' && '보통'}
          {concept.difficulty === 'hard' && '어려움'}
        </span>
      </div>

      {isSelected && (
        <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
          <svg
            className="w-4 h-4 text-white"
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
        </div>
      )}
    </motion.button>
  );
}

export default ConceptGrid;
