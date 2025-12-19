'use client';

import { motion } from 'framer-motion';
import { Concept } from '@/types';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils/cn';

interface ConceptCardProps {
  concept: Concept;
  isSelected?: boolean;
  onClick?: () => void;
  showDetails?: boolean;
}

const difficultyColors: Record<string, string> = {
  easy: 'bg-green-500/20 text-green-400 border-green-500/30',
  medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  hard: 'bg-red-500/20 text-red-400 border-red-500/30',
};

const difficultyLabels: Record<string, string> = {
  easy: '쉬움',
  medium: '보통',
  hard: '어려움',
};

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

export function ConceptCard({
  concept,
  isSelected = false,
  onClick,
  showDetails = false,
}: ConceptCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
    >
      <Card
        variant={isSelected ? 'minecraft' : 'glass'}
        className={cn(
          'cursor-pointer transition-all duration-300',
          isSelected && 'ring-2 ring-emerald-500 shadow-emerald-500/20 shadow-lg',
          !isSelected && 'hover:border-gray-600'
        )}
        onClick={onClick}
      >
        <CardContent className="p-4">
          {/* 헤더 */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-2xl" role="img" aria-label={concept.category}>
                {categoryIcons[concept.category] || '🎯'}
              </span>
              <div>
                <h3 className="font-bold text-white text-lg leading-tight">
                  {concept.name}
                </h3>
                {concept.curriculum && (
                  <span className="text-xs text-gray-400">
                    {concept.curriculum.grade}학년 {concept.curriculum.subject}
                  </span>
                )}
              </div>
            </div>
            <Badge className={difficultyColors[concept.difficulty]}>
              {difficultyLabels[concept.difficulty]}
            </Badge>
          </div>

          {/* 설명 */}
          <p className="text-gray-400 text-sm mb-3 line-clamp-2">
            {concept.description}
          </p>

          {/* 태그 */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {concept.tags.slice(0, 4).map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="text-xs bg-gray-700/50 text-gray-300"
              >
                {tag}
              </Badge>
            ))}
            {concept.tags.length > 4 && (
              <Badge variant="secondary" className="text-xs bg-gray-700/50 text-gray-300">
                +{concept.tags.length - 4}
              </Badge>
            )}
          </div>

          {/* 상세 정보 */}
          {showDetails && (
            <div className="pt-3 border-t border-gray-700/50">
              <div className="grid grid-cols-2 gap-2 text-xs text-gray-400">
                {concept.playerCount && (
                  <div className="flex items-center gap-1.5">
                    <span>👥</span>
                    <span>
                      {concept.playerCount.min === concept.playerCount.max
                        ? `${concept.playerCount.min}명`
                        : `${concept.playerCount.min}~${concept.playerCount.max}명`}
                    </span>
                  </div>
                )}
                {concept.estimatedBuildTime && (
                  <div className="flex items-center gap-1.5">
                    <span>⏱️</span>
                    <span>약 {concept.estimatedBuildTime}분</span>
                  </div>
                )}
                {concept.minecraftVersion && (
                  <div className="flex items-center gap-1.5">
                    <span>🎮</span>
                    <span>MC {concept.minecraftVersion}</span>
                  </div>
                )}
                <div className="flex items-center gap-1.5">
                  <span>✨</span>
                  <span>{concept.features.length}개 기능</span>
                </div>
              </div>
            </div>
          )}

          {/* 기능 목록 (상세 보기) */}
          {showDetails && concept.features.length > 0 && (
            <div className="mt-3 pt-3 border-t border-gray-700/50">
              <h4 className="text-xs font-semibold text-gray-300 mb-2">주요 기능</h4>
              <ul className="grid grid-cols-2 gap-1">
                {concept.features.slice(0, 6).map((feature, index) => (
                  <li
                    key={index}
                    className="text-xs text-gray-400 flex items-center gap-1"
                  >
                    <span className="text-emerald-400">•</span>
                    <span className="truncate">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* 선택 표시 */}
          {isSelected && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute top-2 right-2 w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center"
            >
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
            </motion.div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default ConceptCard;
