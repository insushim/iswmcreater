'use client';

import { useState, useMemo, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Concept, ConceptCategory } from '@/types';
import { CategoryTabs, CategoryGrid } from './CategoryTabs';
import { ConceptGrid, ConceptList } from './ConceptGrid';
import { SearchFilter } from './SearchFilter';
import { Button } from '@/components/ui/Button';
import {
  allConcepts,
  allCategories,
  getConceptsByCategory,
  searchConcepts,
} from '@/data/concepts';

interface ConceptSelectorProps {
  selectedConcept: Concept | null;
  onSelectConcept: (concept: Concept) => void;
  onConfirm?: () => void;
  viewMode?: 'grid' | 'list' | 'categories';
}

interface FilterOptions {
  difficulty?: 'easy' | 'normal' | 'hard' | 'all';
  playerCount?: number;
  maxBuildTime?: number;
  tags?: string[];
}

export function ConceptSelector({
  selectedConcept,
  onSelectConcept,
  onConfirm,
  viewMode: initialViewMode = 'grid',
}: ConceptSelectorProps) {
  const [selectedCategory, setSelectedCategory] = useState<ConceptCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterOptions>({});
  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'categories'>(initialViewMode);

  // 사용 가능한 태그 추출
  const availableTags = useMemo(() => {
    const tagSet = new Set<string>();
    allConcepts.forEach((concept) => {
      concept.tags.forEach((tag) => tagSet.add(tag));
    });
    return Array.from(tagSet).sort();
  }, []);

  // 필터링된 컨셉 목록
  const filteredConcepts = useMemo(() => {
    let concepts = selectedCategory === 'all'
      ? allConcepts
      : getConceptsByCategory(selectedCategory);

    // 검색 필터
    if (searchQuery) {
      concepts = concepts.filter((concept) =>
        searchConcepts(searchQuery).some((c) => c.id === concept.id)
      );
    }

    // 난이도 필터
    if (filters.difficulty && filters.difficulty !== 'all') {
      concepts = concepts.filter((concept) => concept.difficulty === filters.difficulty);
    }

    // 플레이어 수 필터
    if (filters.playerCount) {
      concepts = concepts.filter(
        (concept) =>
          concept.playerCount &&
          concept.playerCount.min <= filters.playerCount! &&
          concept.playerCount.max >= filters.playerCount!
      );
    }

    // 빌드 시간 필터
    if (filters.maxBuildTime) {
      concepts = concepts.filter(
        (concept) =>
          concept.estimatedBuildTime !== undefined &&
          concept.estimatedBuildTime <= filters.maxBuildTime!
      );
    }

    // 태그 필터
    if (filters.tags && filters.tags.length > 0) {
      concepts = concepts.filter((concept) =>
        filters.tags!.some((tag) =>
          concept.tags.some((t) => t.toLowerCase().includes(tag.toLowerCase()))
        )
      );
    }

    return concepts;
  }, [selectedCategory, searchQuery, filters]);

  const handleCategorySelect = useCallback((category: ConceptCategory | 'all') => {
    setSelectedCategory(category);
  }, []);

  const categoryData = useMemo(() => {
    return allCategories.map((cat) => ({
      id: cat.id,
      name: cat.name,
      icon: cat.icon,
      conceptCount: cat.conceptCount,
    }));
  }, []);

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">컨셉 선택</h2>
          <p className="text-gray-400 mt-1">
            생성할 맵의 컨셉을 선택하세요. {filteredConcepts.length}개의 컨셉이 있습니다.
          </p>
        </div>

        {/* 뷰 모드 전환 */}
        <div className="flex items-center gap-2 bg-gray-800/50 rounded-lg p-1">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-md transition-colors ${
              viewMode === 'grid' ? 'bg-gray-700 text-white' : 'text-gray-400 hover:text-white'
            }`}
            title="그리드 보기"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-md transition-colors ${
              viewMode === 'list' ? 'bg-gray-700 text-white' : 'text-gray-400 hover:text-white'
            }`}
            title="리스트 보기"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <button
            onClick={() => setViewMode('categories')}
            className={`p-2 rounded-md transition-colors ${
              viewMode === 'categories' ? 'bg-gray-700 text-white' : 'text-gray-400 hover:text-white'
            }`}
            title="카테고리 보기"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </button>
        </div>
      </div>

      {/* 검색 및 필터 */}
      <SearchFilter
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        filters={filters}
        onFiltersChange={setFilters}
        availableTags={availableTags}
      />

      {/* 카테고리 탭 */}
      <CategoryTabs
        categories={categoryData}
        selectedCategory={selectedCategory}
        onSelectCategory={handleCategorySelect}
      />

      {/* 컨셉 그리드/리스트 */}
      {viewMode === 'categories' ? (
        <CategoryGrid
          categories={categoryData}
          selectedCategory={selectedCategory}
          onSelectCategory={handleCategorySelect}
        />
      ) : viewMode === 'list' ? (
        <ConceptList
          concepts={filteredConcepts}
          selectedConceptId={selectedConcept?.id}
          onSelectConcept={onSelectConcept}
        />
      ) : (
        <ConceptGrid
          concepts={filteredConcepts}
          selectedConceptId={selectedConcept?.id}
          onSelectConcept={onSelectConcept}
          showDetails={true}
          columns={3}
        />
      )}

      {/* 선택 확인 */}
      {selectedConcept && onConfirm && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-0 left-0 right-0 p-4 bg-gray-900/95 backdrop-blur-lg border-t border-gray-800"
        >
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-emerald-600/20 flex items-center justify-center text-2xl">
                {allCategories.find((c) => c.id === selectedConcept.category)?.icon || '🎯'}
              </div>
              <div>
                <h3 className="font-bold text-white">{selectedConcept.name}</h3>
                <p className="text-sm text-gray-400 line-clamp-1">
                  {selectedConcept.description}
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button
                variant="ghost"
                onClick={() => onSelectConcept(null as unknown as Concept)}
              >
                취소
              </Button>
              <Button variant="minecraft" onClick={onConfirm}>
                이 컨셉으로 시작하기
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}

export default ConceptSelector;
