'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils/cn';

interface FilterOptions {
  difficulty?: 'easy' | 'normal' | 'hard' | 'all';
  playerCount?: number;
  maxBuildTime?: number;
  tags?: string[];
}

interface SearchFilterProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
  availableTags?: string[];
  showAdvanced?: boolean;
}

const difficultyOptions = [
  { value: 'all', label: '전체', color: 'bg-gray-600' },
  { value: 'easy', label: '쉬움', color: 'bg-green-600' },
  { value: 'normal', label: '보통', color: 'bg-yellow-600' },
  { value: 'hard', label: '어려움', color: 'bg-red-600' },
];

const playerCountOptions = [
  { value: 0, label: '전체' },
  { value: 1, label: '1인' },
  { value: 4, label: '4인 이하' },
  { value: 8, label: '8인 이하' },
  { value: 16, label: '16인 이하' },
];

const buildTimeOptions = [
  { value: 0, label: '전체' },
  { value: 30, label: '30분 이하' },
  { value: 60, label: '1시간 이하' },
  { value: 120, label: '2시간 이하' },
  { value: 180, label: '3시간 이하' },
];

export function SearchFilter({
  searchQuery,
  onSearchChange,
  filters,
  onFiltersChange,
  availableTags = [],
  showAdvanced = false,
}: SearchFilterProps) {
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(showAdvanced);

  const handleDifficultyChange = (difficulty: string) => {
    onFiltersChange({
      ...filters,
      difficulty: difficulty as FilterOptions['difficulty'],
    });
  };

  const handlePlayerCountChange = (count: number) => {
    onFiltersChange({
      ...filters,
      playerCount: count === 0 ? undefined : count,
    });
  };

  const handleBuildTimeChange = (time: number) => {
    onFiltersChange({
      ...filters,
      maxBuildTime: time === 0 ? undefined : time,
    });
  };

  const handleTagToggle = (tag: string) => {
    const currentTags = filters.tags || [];
    const newTags = currentTags.includes(tag)
      ? currentTags.filter((t) => t !== tag)
      : [...currentTags, tag];
    onFiltersChange({
      ...filters,
      tags: newTags.length > 0 ? newTags : undefined,
    });
  };

  const clearFilters = () => {
    onFiltersChange({});
    onSearchChange('');
  };

  const hasActiveFilters =
    filters.difficulty ||
    filters.playerCount ||
    filters.maxBuildTime ||
    (filters.tags && filters.tags.length > 0) ||
    searchQuery;

  return (
    <div className="space-y-4">
      {/* 검색 바 */}
      <div className="flex gap-3">
        <div className="flex-1 relative">
          <Input
            type="text"
            placeholder="컨셉 검색... (이름, 설명, 태그)"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10"
          />
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
        <Button
          variant="outline"
          onClick={() => setIsAdvancedOpen(!isAdvancedOpen)}
          className="gap-2"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
          필터
          {hasActiveFilters && (
            <span className="w-2 h-2 bg-emerald-500 rounded-full" />
          )}
        </Button>
      </div>

      {/* 고급 필터 */}
      <AnimatePresence>
        {isAdvancedOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="p-4 bg-gray-800/50 rounded-xl border border-gray-700 space-y-4">
              {/* 난이도 필터 */}
              <div>
                <label className="text-sm font-medium text-gray-300 mb-2 block">
                  난이도
                </label>
                <div className="flex gap-2">
                  {difficultyOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => handleDifficultyChange(option.value)}
                      className={cn(
                        'px-3 py-1.5 rounded-lg text-sm font-medium transition-all',
                        (filters.difficulty || 'all') === option.value
                          ? `${option.color} text-white`
                          : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
                      )}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 플레이어 수 필터 */}
              <div>
                <label className="text-sm font-medium text-gray-300 mb-2 block">
                  플레이어 수
                </label>
                <div className="flex gap-2 flex-wrap">
                  {playerCountOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => handlePlayerCountChange(option.value)}
                      className={cn(
                        'px-3 py-1.5 rounded-lg text-sm font-medium transition-all',
                        (filters.playerCount || 0) === option.value
                          ? 'bg-emerald-600 text-white'
                          : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
                      )}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 빌드 시간 필터 */}
              <div>
                <label className="text-sm font-medium text-gray-300 mb-2 block">
                  예상 빌드 시간
                </label>
                <div className="flex gap-2 flex-wrap">
                  {buildTimeOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => handleBuildTimeChange(option.value)}
                      className={cn(
                        'px-3 py-1.5 rounded-lg text-sm font-medium transition-all',
                        (filters.maxBuildTime || 0) === option.value
                          ? 'bg-emerald-600 text-white'
                          : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
                      )}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 태그 필터 */}
              {availableTags.length > 0 && (
                <div>
                  <label className="text-sm font-medium text-gray-300 mb-2 block">
                    태그
                  </label>
                  <div className="flex gap-2 flex-wrap max-h-24 overflow-y-auto">
                    {availableTags.map((tag) => (
                      <Badge
                        key={tag}
                        variant={(filters.tags || []).includes(tag) ? 'default' : 'secondary'}
                        className={cn(
                          'cursor-pointer transition-all',
                          (filters.tags || []).includes(tag)
                            ? 'bg-emerald-600 text-white'
                            : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
                        )}
                        onClick={() => handleTagToggle(tag)}
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* 필터 초기화 */}
              {hasActiveFilters && (
                <div className="pt-2 border-t border-gray-700">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearFilters}
                    className="text-gray-400 hover:text-white"
                  >
                    <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    필터 초기화
                  </Button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default SearchFilter;
