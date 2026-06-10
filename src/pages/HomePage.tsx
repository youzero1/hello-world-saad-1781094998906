import { Sparkles } from 'lucide-react';
import clsx from 'clsx';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center">
      <div className="text-center px-6">
        <div className="flex justify-center mb-6">
          <div
            className={clsx(
              'w-20 h-20 rounded-full flex items-center justify-center',
              'bg-brand shadow-lg shadow-indigo-200'
            )}
          >
            <Sparkles className="w-10 h-10 text-white" />
          </div>
        </div>

        <h1 className="text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
          Hello,{' '}
          <span className="text-brand">World!</span>
        </h1>

        <p className="text-lg text-gray-500 max-w-md mx-auto">
          Welcome to your brand-new React + Vite + Tailwind v4 app.
          Edit <code className="bg-gray-100 text-brand px-1.5 py-0.5 rounded text-sm font-mono">src/pages/HomePage.tsx</code> to get started.
        </p>

        <div className="mt-8 flex flex-wrap gap-3 justify-center">
          <a
            href="https://vitejs.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-lg bg-brand text-white font-semibold hover:bg-brand-dark transition-colors duration-200 shadow-sm"
          >
            Vite Docs
          </a>
          <a
            href="https://react.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-lg border border-gray-200 text-gray-700 font-semibold hover:bg-gray-50 transition-colors duration-200"
          >
            React Docs
          </a>
        </div>
      </div>
    </main>
  );
}
