'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { allCategories, allConcepts } from '@/data/concepts';

const features = [
  { icon: '🤖', title: 'AI 기반 생성', description: 'Google Gemini AI가 창의적인 맵과 데이터팩을 자동으로 생성합니다.' },
  { icon: '📚', title: '교육 컨셉', description: '2022 개정 교육과정에 맞춘 과학 실험 맵으로 재미있게 학습하세요.' },
  { icon: '🎮', title: '다양한 게임 모드', description: 'RPG, 서바이벌, 타워 디펜스, 미니게임 등 다양한 장르를 지원합니다.' },
  { icon: '💬', title: 'AI 채팅 커스터마이징', description: 'AI와 대화하며 세부 설정을 자유롭게 조정할 수 있습니다.' },
  { icon: '📦', title: '즉시 다운로드', description: '완성된 데이터팩을 ZIP 파일로 바로 다운로드하세요.' },
  { icon: '🎯', title: '난이도 맞춤', description: '초보자부터 전문가까지, 모든 수준에 맞는 맵을 생성합니다.' },
];

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/80 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl">⛏️</span>
              <span className="font-vt323 text-xl text-white">MC Map Generator</span>
            </Link>
            <Link href="/generator" className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-medium transition-colors">시작하기</Link>
          </div>
        </div>
      </nav>

      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-900/20 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="font-vt323 text-5xl sm:text-6xl lg:text-7xl text-white mb-6">
              마인크래프트<br /><span className="text-emerald-400">AI 맵 생성기</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
              AI를 활용하여 교육용 과학 실험부터 RPG, 서바이벌까지<br />다양한 마인크래프트 맵과 데이터팩을 손쉽게 만들어보세요.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/generator" className="inline-flex items-center justify-center px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-lg transition-all transform hover:scale-105 shadow-lg shadow-emerald-900/50">
                <span className="mr-2">🚀</span>무료로 시작하기
              </Link>
              <a href="#features" className="inline-flex items-center justify-center px-8 py-4 bg-gray-800 hover:bg-gray-700 text-white rounded-xl font-bold text-lg transition-all border border-gray-700">자세히 알아보기</a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center"><div className="font-vt323 text-4xl text-emerald-400">{allConcepts.length}+</div><div className="text-gray-400 mt-1">컨셉 템플릿</div></div>
            <div className="text-center"><div className="font-vt323 text-4xl text-emerald-400">{allCategories.length}</div><div className="text-gray-400 mt-1">카테고리</div></div>
            <div className="text-center"><div className="font-vt323 text-4xl text-emerald-400">AI</div><div className="text-gray-400 mt-1">커스터마이징</div></div>
            <div className="text-center"><div className="font-vt323 text-4xl text-emerald-400">ZIP</div><div className="text-gray-400 mt-1">즉시 다운로드</div></div>
          </motion.div>
        </div>
      </section>

      <section id="features" className="py-20 px-4 bg-gray-800/50">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-16">
            <h2 className="font-vt323 text-4xl text-white mb-4">주요 기능</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">강력한 AI 기술로 누구나 쉽게 마인크래프트 맵을 만들 수 있습니다.</p>
          </motion.div>
          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <motion.div key={f.title} variants={itemVariants} className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-emerald-500/50 transition-colors">
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="font-vt323 text-xl text-white mb-2">{f.title}</h3>
                <p className="text-gray-400">{f.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-16">
            <h2 className="font-vt323 text-4xl text-white mb-4">지원 카테고리</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">교육부터 게임까지, 다양한 목적에 맞는 맵을 생성하세요.</p>
          </motion.div>
          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {allCategories.map((c) => (
              <motion.div key={c.id} variants={itemVariants} className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-gray-800 to-gray-900 p-6 border border-gray-700 hover:border-emerald-500/50 transition-all cursor-pointer">
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{c.icon}</div>
                <h3 className="font-vt323 text-xl text-white mb-2">{c.name}</h3>
                <p className="text-gray-400 text-sm">{c.description}</p>
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gradient-to-r from-emerald-900/50 to-cyan-900/50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h2 className="font-vt323 text-4xl text-white mb-4">지금 바로 시작하세요!</h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">복잡한 명령어를 몰라도 괜찮습니다. AI가 모든 것을 도와드립니다.<br />몇 번의 클릭만으로 나만의 마인크래프트 맵을 만들어보세요.</p>
            <Link href="/generator" className="inline-flex items-center justify-center px-10 py-5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xl transition-all transform hover:scale-105 shadow-xl shadow-emerald-900/50">
              <span className="mr-3 text-2xl">⛏️</span>맵 생성하기
            </Link>
          </motion.div>
        </div>
      </section>

      <footer className="py-12 px-4 border-t border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4"><span className="text-2xl">⛏️</span><span className="font-vt323 text-xl text-white">MC Map Generator</span></div>
              <p className="text-gray-400 text-sm">AI를 활용한 마인크래프트 맵 생성 도구.<br />교육과 게임을 위한 데이터팩을 쉽게 만들어보세요.</p>
            </div>
            <div>
              <h4 className="font-vt323 text-lg text-white mb-4">기능</h4>
              <ul className="space-y-2 text-gray-400 text-sm"><li>교육용 과학 실험 맵</li><li>RPG 시스템</li><li>서바이벌 모드</li><li>타워 디펜스</li><li>미니게임</li></ul>
            </div>
            <div>
              <h4 className="font-vt323 text-lg text-white mb-4">기술</h4>
              <ul className="space-y-2 text-gray-400 text-sm"><li>Google Gemini AI</li><li>마인크래프트 1.20+</li><li>데이터팩 형식</li><li>ZIP 다운로드</li></ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm"><p>Made with love using AI - Minecraft is a trademark of Mojang Studios</p></div>
        </div>
      </footer>
    </div>
  );
}
