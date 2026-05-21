/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  BookOpen, Sparkles, Code2, HelpCircle, Layers, CreditCard, PlayCircle, Eye, Info 
} from 'lucide-react';
import PatternDiagram from './components/PatternDiagram';
import MovieSearchProxy from './components/MovieSearchProxy';
import CodeViewer from './components/CodeViewer';
import Features from './components/Features';
import Quiz from './components/Quiz';

export default function App() {
  const [activeSegment, setActiveSegment] = useState<string>('all');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100 px-4 sm:px-8 py-3.5 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-sm">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-extrabold text-slate-900 text-sm sm:text-base leading-none">
              ПАТТЕРН PROXY
            </h1>
            <p className="text-[10px] sm:text-xs text-indigo-600 font-semibold tracking-wide uppercase mt-0.5">
              Учебное пособие & Интерактивный тренажер
            </p>
          </div>
        </div>

        {/* Top Anchor Links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600">
          <button
            onClick={() => scrollToSection('section-concept')}
            className="hover:text-indigo-600 transition-colors cursor-pointer"
          >
            Схема
          </button>
          <button
            onClick={() => scrollToSection('section-sandbox')}
            className="hover:text-indigo-600 transition-colors cursor-pointer"
          >
            Песочница
          </button>
          <button
            onClick={() => scrollToSection('section-code')}
            className="hover:text-indigo-600 transition-colors cursor-pointer"
          >
            Примеры кода
          </button>
          <button
            onClick={() => scrollToSection('section-features')}
            className="hover:text-indigo-600 transition-colors cursor-pointer"
          >
            Достоинства
          </button>
          <button
            onClick={() => scrollToSection('section-quiz')}
            className="hover:text-indigo-600 transition-colors cursor-pointer"
          >
            Тест
          </button>
        </nav>

        {/* Right side educational status widget */}
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
            <BookOpen className="w-3.5 h-3.5 text-slate-500" />
            Информатика / ООП
          </span>
          <button
            onClick={() => scrollToSection('section-quiz')}
            className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-xs"
          >
            Пройти тест
          </button>
        </div>
      </header>

      {/* Hero Banner Section */}
      <section className="bg-gradient-to-b from-indigo-50/70 to-transparent pt-12 pb-16 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Hero Left Info */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-indigo-100 text-indigo-800 text-xs font-bold uppercase tracking-wider rounded-full">
                <Sparkles className="w-3.5 h-3.5" />
                Structural Design Pattern
              </span>
              
              <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-950 tracking-tight leading-1.1">
                Паттерн Proxy <span className="text-indigo-600">(Заместитель)</span>
              </h2>
              
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                <strong>Proxy</strong> — это структурный паттерн проектирования, который предоставляет объект-заместитель вместо реального сервиса. Заместитель контролирует доступ к оригинальному объекту, позволяя выполнять дополнительные действия до или после запроса.
              </p>

              {/* Quick Navigation Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white p-3 rounded-2xl border border-slate-100">
                <button
                  onClick={() => scrollToSection('section-concept')}
                  className="p-3 text-center rounded-xl bg-slate-50 hover:bg-slate-100 transition-all cursor-pointer border border-transparent"
                >
                  <Eye className="w-5 h-5 text-indigo-600 mx-auto mb-1" />
                  <div className="text-xs font-bold text-slate-800">Теория</div>
                </button>
                <button
                  onClick={() => scrollToSection('section-sandbox')}
                  className="p-3 text-center rounded-xl bg-indigo-50/20 hover:bg-indigo-50/40 transition-all cursor-pointer border border-transparent"
                >
                  <PlayCircle className="w-5 h-5 text-indigo-600 mx-auto mb-1" />
                  <div className="text-xs font-bold text-indigo-900 border-indigo-100">Песочница</div>
                </button>
                <button
                  onClick={() => scrollToSection('section-code')}
                  className="p-3 text-center rounded-xl bg-slate-50 hover:bg-slate-100 transition-all cursor-pointer border border-transparent"
                >
                  <Code2 className="w-5 h-5 text-indigo-600 mx-auto mb-1" />
                  <div className="text-xs font-bold text-slate-800">Примеры кода</div>
                </button>
                <button
                  onClick={() => scrollToSection('section-quiz')}
                  className="p-3 text-center rounded-xl bg-emerald-50/20 hover:bg-emerald-50/40 transition-all cursor-pointer border border-transparent"
                >
                  <HelpCircle className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
                  <div className="text-xs font-bold text-emerald-900">Тест знаний</div>
                </button>
              </div>
            </div>

            {/* Hero Right: Analogy Card (Real World Analogy) */}
            <div className="lg:col-span-5 bg-white border border-slate-150 rounded-2xl p-6 shadow-xs relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-50 rounded-bl-full z-0 opacity-80" />
              
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                    <CreditCard className="w-4 h-4" />
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                    Аналогия из реальной жизни
                  </h4>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-2">
                  <span>
                    Представьте <b>пластиковую банковскую карту</b>. Она — полноценный <b>заместитель (Proxy)</b> ваших наличных денег в закрытом банковском сейфе.
                  </span>
                  <br className="my-2" />
                  <span>
                    Когда вы оплачиваете покупку, вы прикладываете карту. Терминал делает проверку лимита, логирует операцию и списывает средства. Вы не носите с собой тяжелый сейф — карта делает операции безопасными и отложенными.
                  </span>
                </p>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center gap-2 text-xs text-indigo-600 font-medium bg-indigo-50/30 p-2.5 rounded-lg border border-indigo-100/30">
                  <Info className="w-4 h-4 shrink-0" />
                  <span>Карта имеет тот же "интерфейс" оплаты, что и кэш!</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Main Educational Materials sections container */}
      <main className="max-w-6xl mx-auto px-4 sm:px-8 pb-20 space-y-16">
        
        {/* Section 1: Concept & Flowchart */}
        <section id="section-concept" className="scroll-mt-20">
          <div className="bg-indigo-600 text-white rounded-3xl p-6 sm:p-10 shadow-sm mb-8 flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
            <div className="space-y-2">
              <h3 className="text-2xl sm:text-3xl font-bold">Схема работы паттерна</h3>
              <p className="text-indigo-100 text-xs sm:text-sm max-w-xl">
                Давайте наглядно разберем, как именно Прокси встает между клиентом и оригинальным объектом.
              </p>
            </div>
            <div className="px-4 py-2 bg-indigo-700/50 border border-indigo-400 rounded-xl text-xs sm:text-sm font-semibold">
              Контроль ➔ Доставка ➔ Результат
            </div>
          </div>

          <PatternDiagram />
        </section>

        {/* Section 2: Sandbox Simulator */}
        <section id="section-sandbox" className="scroll-mt-20">
          <MovieSearchProxy />
        </section>

        {/* Section 3: Code examples */}
        <section id="section-code" className="scroll-mt-20">
          <CodeViewer />
        </section>

        {/* Section 4: Features, advantages and varieties */}
        <section id="section-features" className="scroll-mt-20">
          <Features />
        </section>

        {/* Section 5: Student interactive Test */}
        <section id="section-quiz" className="scroll-mt-20">
          <Quiz />
        </section>

      </main>

      {/* Modern Footer with authorship credits */}
      <footer className="bg-slate-900 text-slate-300 py-10 px-4 sm:px-8 border-t border-slate-805">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          
          <div className="space-y-1">
            <div className="flex items-center justify-center sm:justify-start gap-2 text-white font-bold text-sm">
              <Layers className="w-4 h-4 text-indigo-400" />
              <span>Proxy Pattern Study Hub</span>
            </div>
            <p className="text-xs text-slate-400">
              Понятные архитектурные шаблоны проектирования для студентов и ИТ-специалистов.
            </p>
          </div>

          <div className="text-xs text-slate-400 space-y-1">
            <p>© 2026 Учебный проект. Разработано в образовательных целях.</p>
            <p>Исходный код Java / Python подготовлен для беспрепятственной интеграции.</p>
          </div>

        </div>
      </footer>

    </div>
  );
}
