'use client';

import React, { useEffect, useState } from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-bash';
import { Check, Copy } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

interface CodeBlockProps {
  code: string;
  language?: 'json' | 'typescript' | 'javascript' | 'bash' | 'mcfunction' | 'text';
  title?: string;
  showLineNumbers?: boolean;
  showCopyButton?: boolean;
  maxHeight?: string;
  className?: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({
  code,
  language = 'text',
  title,
  showLineNumbers = true,
  showCopyButton = true,
  maxHeight = '400px',
  className,
}) => {
  const [copied, setCopied] = useState(false);
  const [highlightedCode, setHighlightedCode] = useState(code);

  useEffect(() => {
    if (language !== 'text' && language !== 'mcfunction') {
      const prismLanguage = Prism.languages[language];
      if (prismLanguage) {
        setHighlightedCode(Prism.highlight(code, prismLanguage, language));
      }
    } else if (language === 'mcfunction') {
      setHighlightedCode(highlightMcfunction(code));
    }
  }, [code, language]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const lines = code.split('\n');

  return (
    <div className={cn('rounded-lg overflow-hidden bg-gray-900 border border-gray-700', className)}>
      {(title || showCopyButton) && (
        <div className="flex items-center justify-between px-4 py-2 bg-gray-800 border-b border-gray-700">
          {title && (
            <span className="text-sm text-gray-400 font-mono">{title}</span>
          )}
          {showCopyButton && (
            <button
              onClick={handleCopy}
              className="p-1.5 rounded-md hover:bg-gray-700 transition-colors text-gray-400 hover:text-white"
            >
              {copied ? (
                <Check className="w-4 h-4 text-emerald-500" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          )}
        </div>
      )}
      <div
        className="overflow-auto p-4"
        style={{ maxHeight }}
      >
        <pre className="text-sm font-mono">
          <code className="block">
            {showLineNumbers ? (
              lines.map((line, index) => (
                <div key={index} className="flex">
                  <span className="select-none text-gray-600 w-8 shrink-0 text-right mr-4">
                    {index + 1}
                  </span>
                  {language === 'text' || language === 'mcfunction' ? (
                    <span
                      className="text-gray-200"
                      dangerouslySetInnerHTML={{
                        __html: language === 'mcfunction' ? highlightMcfunctionLine(line) : line || ' ',
                      }}
                    />
                  ) : (
                    <span
                      className="text-gray-200"
                      dangerouslySetInnerHTML={{
                        __html: Prism.languages[language]
                          ? Prism.highlight(line || ' ', Prism.languages[language], language)
                          : line || ' ',
                      }}
                    />
                  )}
                </div>
              ))
            ) : (
              <span
                className="text-gray-200"
                dangerouslySetInnerHTML={{ __html: highlightedCode }}
              />
            )}
          </code>
        </pre>
      </div>
    </div>
  );
};

function highlightMcfunction(code: string): string {
  return code.split('\n').map(highlightMcfunctionLine).join('\n');
}

function highlightMcfunctionLine(line: string): string {
  if (line.startsWith('#')) {
    return `<span class="text-gray-500">${escapeHtml(line)}</span>`;
  }

  const keywords = [
    'execute', 'run', 'as', 'at', 'positioned', 'if', 'unless', 'store',
    'result', 'score', 'matches', 'block', 'entity', 'data', 'facing',
  ];
  const commands = [
    'scoreboard', 'effect', 'give', 'summon', 'setblock', 'fill', 'clone',
    'tp', 'teleport', 'kill', 'title', 'tellraw', 'playsound', 'particle',
    'tag', 'team', 'bossbar', 'function', 'schedule', 'attribute', 'damage',
  ];

  let highlighted = escapeHtml(line);

  keywords.forEach((keyword) => {
    const regex = new RegExp(`\\b(${keyword})\\b`, 'g');
    highlighted = highlighted.replace(
      regex,
      '<span class="text-purple-400">$1</span>'
    );
  });

  commands.forEach((command) => {
    const regex = new RegExp(`\\b(${command})\\b`, 'g');
    highlighted = highlighted.replace(
      regex,
      '<span class="text-cyan-400">$1</span>'
    );
  });

  highlighted = highlighted.replace(
    /@[aeprs]\[?[^\]]*\]?/g,
    '<span class="text-yellow-400">$&</span>'
  );

  highlighted = highlighted.replace(
    /\b\d+(\.\d+)?\b/g,
    '<span class="text-orange-400">$&</span>'
  );

  highlighted = highlighted.replace(
    /"[^"]*"/g,
    '<span class="text-emerald-400">$&</span>'
  );

  highlighted = highlighted.replace(
    /minecraft:[a-z_]+/g,
    '<span class="text-blue-400">$&</span>'
  );

  return highlighted;
}

function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
}
