'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { GeneratorOptions, Concept } from '@/types';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { cn } from '@/lib/utils/cn';

interface OptionsPanelProps {
  concept: Concept;
  options: GeneratorOptions;
  onOptionsChange: (options: GeneratorOptions) => void;
}

const difficultySetting = [
  { value: 'easy', label: '쉬움', description: '초보자를 위한 편안한 난이도' },
  { value: 'normal', label: '보통', description: '적당한 도전이 있는 난이도' },
  { value: 'hard', label: '어려움', description: '숙련자를 위한 높은 난이도' },
];

const sizeSettings = [
  { value: 'small', label: '소형', description: '50x50 블록 기준' },
  { value: 'medium', label: '중형', description: '100x100 블록 기준' },
  { value: 'large', label: '대형', description: '200x200 블록 기준' },
];

export function OptionsPanel({
  concept,
  options,
  onOptionsChange,
}: OptionsPanelProps) {
  const [expandedSections, setExpandedSections] = useState<string[]>(['basic', 'gameplay']);

  const toggleSection = (section: string) => {
    setExpandedSections((prev) =>
      prev.includes(section)
        ? prev.filter((s) => s !== section)
        : [...prev, section]
    );
  };

  const updateOption = <K extends keyof GeneratorOptions>(
    key: K,
    value: GeneratorOptions[K]
  ) => {
    onOptionsChange({ ...options, [key]: value });
  };

  return (
    <div className="space-y-4">
      {/* 기본 설정 */}
      <OptionSection
        title="기본 설정"
        icon="⚙️"
        isExpanded={expandedSections.includes('basic')}
        onToggle={() => toggleSection('basic')}
      >
        <div className="space-y-4">
          <Input
            label="월드 이름"
            value={options.worldName}
            onChange={(e) => updateOption('worldName', e.target.value)}
            placeholder="마인크래프트 월드 이름"
          />

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              게임 난이도
            </label>
            <div className="grid grid-cols-3 gap-2">
              {difficultySetting.map((diff) => (
                <button
                  key={diff.value}
                  onClick={() => updateOption('difficulty', diff.value as GeneratorOptions['difficulty'])}
                  className={cn(
                    'p-3 rounded-lg border-2 transition-all text-left',
                    options.difficulty === diff.value
                      ? 'border-emerald-500 bg-emerald-500/10'
                      : 'border-gray-700 hover:border-gray-600'
                  )}
                >
                  <span className="block font-medium text-white">{diff.label}</span>
                  <span className="block text-xs text-gray-400 mt-1">{diff.description}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              맵 크기
            </label>
            <div className="grid grid-cols-3 gap-2">
              {sizeSettings.map((size) => (
                <button
                  key={size.value}
                  onClick={() => updateOption('size', size.value as GeneratorOptions['size'])}
                  className={cn(
                    'p-3 rounded-lg border-2 transition-all text-left',
                    options.size === size.value
                      ? 'border-emerald-500 bg-emerald-500/10'
                      : 'border-gray-700 hover:border-gray-600'
                  )}
                >
                  <span className="block font-medium text-white">{size.label}</span>
                  <span className="block text-xs text-gray-400 mt-1">{size.description}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </OptionSection>

      {/* 플레이어 설정 */}
      <OptionSection
        title="플레이어 설정"
        icon="👥"
        isExpanded={expandedSections.includes('player')}
        onToggle={() => toggleSection('player')}
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input
              type="number"
              label="최소 플레이어"
              value={options.playerCount.min}
              onChange={(e) =>
                updateOption('playerCount', {
                  ...options.playerCount,
                  min: parseInt(e.target.value) || 1,
                })
              }
              min={1}
              max={100}
            />
            <Input
              type="number"
              label="최대 플레이어"
              value={options.playerCount.max}
              onChange={(e) =>
                updateOption('playerCount', {
                  ...options.playerCount,
                  max: parseInt(e.target.value) || 1,
                })
              }
              min={1}
              max={100}
            />
          </div>
          <p className="text-xs text-gray-500">
            권장: {concept.playerCount.min}~{concept.playerCount.max}명
          </p>
        </div>
      </OptionSection>

      {/* 게임플레이 설정 */}
      <OptionSection
        title="게임플레이 설정"
        icon="🎮"
        isExpanded={expandedSections.includes('gameplay')}
        onToggle={() => toggleSection('gameplay')}
      >
        <div className="space-y-3">
          <ToggleOption
            label="스코어보드 포함"
            description="점수, 레벨 등 스코어보드 시스템 추가"
            checked={options.includeScoreboard}
            onChange={(checked) => updateOption('includeScoreboard', checked)}
          />
          <ToggleOption
            label="효과 포함"
            description="상태 효과, 버프/디버프 시스템 추가"
            checked={options.includeEffects}
            onChange={(checked) => updateOption('includeEffects', checked)}
          />
          <ToggleOption
            label="게임 규칙 포함"
            description="커스텀 게임 규칙 설정 추가"
            checked={options.includeRules}
            onChange={(checked) => updateOption('includeRules', checked)}
          />
        </div>
      </OptionSection>

      {/* 컨셉별 추가 설정 */}
      {concept.category === 'education' && concept.curriculum && (
        <OptionSection
          title="교육 설정"
          icon="📚"
          isExpanded={expandedSections.includes('education')}
          onToggle={() => toggleSection('education')}
        >
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">과목</span>
              <span className="text-white">{concept.curriculum.subject}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">학년</span>
              <span className="text-white">{concept.curriculum.grade}학년</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">단원</span>
              <span className="text-white">{concept.curriculum.unit}</span>
            </div>
            <div className="pt-2 border-t border-gray-700">
              <span className="text-gray-400 text-xs block mb-1">성취기준</span>
              <span className="text-white text-xs">{concept.curriculum.achievement}</span>
            </div>
          </div>
        </OptionSection>
      )}
    </div>
  );
}

// 섹션 컴포넌트
interface OptionSectionProps {
  title: string;
  icon: string;
  isExpanded: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

function OptionSection({
  title,
  icon,
  isExpanded,
  onToggle,
  children,
}: OptionSectionProps) {
  return (
    <Card variant="glass">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-4 text-left"
      >
        <div className="flex items-center gap-3">
          <span className="text-xl">{icon}</span>
          <span className="font-medium text-white">{title}</span>
        </div>
        <motion.svg
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="w-5 h-5 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </motion.svg>
      </button>
      <motion.div
        initial={false}
        animate={{
          height: isExpanded ? 'auto' : 0,
          opacity: isExpanded ? 1 : 0,
        }}
        transition={{ duration: 0.2 }}
        className="overflow-hidden"
      >
        <CardContent className="pt-0 pb-4 px-4">{children}</CardContent>
      </motion.div>
    </Card>
  );
}

// 토글 옵션 컴포넌트
interface ToggleOptionProps {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

function ToggleOption({ label, description, checked, onChange }: ToggleOptionProps) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={cn(
        'w-full flex items-center justify-between p-3 rounded-lg transition-all',
        'border-2',
        checked
          ? 'border-emerald-500 bg-emerald-500/10'
          : 'border-gray-700 hover:border-gray-600'
      )}
    >
      <div className="text-left">
        <span className="block font-medium text-white">{label}</span>
        {description && (
          <span className="block text-xs text-gray-400 mt-0.5">{description}</span>
        )}
      </div>
      <div
        className={cn(
          'w-12 h-6 rounded-full transition-colors relative',
          checked ? 'bg-emerald-600' : 'bg-gray-600'
        )}
      >
        <motion.div
          className="absolute top-1 w-4 h-4 bg-white rounded-full shadow"
          animate={{ left: checked ? '1.5rem' : '0.25rem' }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        />
      </div>
    </button>
  );
}

export default OptionsPanel;
