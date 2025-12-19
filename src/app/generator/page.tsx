'use client';

import { GeneratorWizard } from '@/components/generator';

export default function GeneratorPage() {
  return (
    <main className="min-h-screen py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <GeneratorWizard />
      </div>
    </main>
  );
}
