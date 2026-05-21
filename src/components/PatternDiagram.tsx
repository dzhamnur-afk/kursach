/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Layers, Server, ArrowRight, CheckCircle2, AlertCircle, HelpCircle } from 'lucide-react';

export default function PatternDiagram() {
  const [activeNode, setActiveNode] = useState<'client' | 'interface' | 'proxy' | 'service' | null>('proxy');

  const nodes = {
    client: {
      title: 'Client (Клиент)',
      subtitle: 'Инициатор запроса',
      desc: 'Отправляет запрос на выполнение операции. Думает, что работает напрямую с реальным сервисом, так как прокси поддерживает тот же программный интерфейс.',
      color: 'bg-emerald-50 border-emerald-200 text-emerald-800 focus:ring-emerald-400',
      iconColor: 'bg-emerald-100 text-emerald-600'
    },
    interface: {
      title: 'Subject (Общий интерфейс)',
      subtitle: 'Контракт взаимодействия',
      desc: 'Задает единые правила (методы) для сервиса и его заместителя. Благодаря этому клиент может работать с прокси точно так же, как с реальным объектом.',
      color: 'bg-indigo-50 border-indigo-200 text-indigo-800 focus:ring-indigo-400',
      iconColor: 'bg-indigo-100 text-indigo-600'
    },
    proxy: {
      title: 'Proxy (Заместитель)',
      subtitle: 'Контроллер доступа',
      desc: 'Перехватывает запрос клиента. Здесь происходит магия: проверка прав, поиск ответа в локальном кэше или отложенная инициализация реального сервиса.',
      color: 'bg-rose-50 border-rose-200 text-rose-800 focus:ring-rose-400',
      iconColor: 'bg-rose-100 text-rose-600'
    },
    service: {
      title: 'RealSubject (Реальный сервис)',
      subtitle: 'Исполнитель бизнес-логики',
      desc: 'Выполняет непосредственную тяжелую работу (запросы к БД, сложный рендеринг, сетевые вычисления). Ничего не знает о существовании прокси.',
      color: 'bg-amber-50 border-amber-200 text-amber-800 focus:ring-amber-400',
      iconColor: 'bg-amber-100 text-amber-600'
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-6 sm:p-8 shadow-sm">
      <div className="max-w-3xl mx-auto text-center mb-8">
        <span className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-semibold uppercase tracking-wider rounded-full">
          Интерактивная Схема
        </span>
        <h3 className="text-2xl font-bold text-slate-950 mt-2">
          Как устроен паттерн Proxy
        </h3>
        <p className="text-slate-600 text-sm sm:text-base mt-2">
          Нажмите на любой элемент схемы ниже, чтобы изучить его назначение и логику в цепочке вызовов.
        </p>
      </div>

      {/* Diagram Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-6">
        
        {/* Visual Graph: 7 cols */}
        <div className="lg:col-span-7 flex flex-col md:flex-row items-center justify-between gap-4 relative">
          
          {/* Node 1: Client */}
          <div className="w-full md:w-auto flex flex-col items-center">
            <button
              id="btn-node-client"
              onClick={() => setActiveNode('client')}
              className={`w-full md:w-40 p-4 rounded-xl border-2 text-center transition-all cursor-pointer ${
                activeNode === 'client'
                  ? 'border-emerald-500 ring-4 ring-emerald-100 bg-emerald-50/70 shadow-md scale-105'
                  : 'border-slate-200 hover:border-slate-300 bg-slate-50/50'
              }`}
            >
              <div className="mx-auto w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-600 mb-2">
                <User className="w-5 h-5" />
              </div>
              <div className="text-xs text-slate-500 font-medium">1. Вызов</div>
              <div className="font-bold text-slate-800 text-sm">Client</div>
              <div className="text-[11px] text-slate-500">Клиентский код</div>
            </button>
          </div>

          <div className="hidden md:block text-slate-300">
            <ArrowRight className="w-6 h-6 animate-pulse" />
          </div>

          {/* Node 2: Proxy */}
          <div className="w-full md:w-auto flex flex-col items-center relative">
            
            {/* Interface Link Badge */}
            <button
              id="btn-node-interface"
              onClick={() => setActiveNode('interface')}
              className={`absolute -top-12 px-3 py-1 rounded-full border text-xs font-semibold shadow-xs transition-all cursor-pointer ${
                activeNode === 'interface'
                  ? 'border-indigo-400 bg-indigo-50 text-indigo-700 font-bold scale-105'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              implements interface
            </button>

            <button
              id="btn-node-proxy"
              onClick={() => setActiveNode('proxy')}
              className={`w-full md:w-44 p-4 rounded-xl border-2 text-center transition-all cursor-pointer ${
                activeNode === 'proxy'
                  ? 'border-rose-500 ring-4 ring-rose-100 bg-rose-50/70 shadow-md scale-105'
                  : 'border-slate-200 hover:border-slate-300 bg-slate-50/50'
              }`}
            >
              <div className="mx-auto w-10 h-10 rounded-full bg-rose-500/10 flex items-center justify-center text-rose-600 mb-2">
                <Layers className="w-5 h-5" />
              </div>
              <div className="text-xs text-slate-500 font-medium">2. Перехват</div>
              <div className="font-bold text-slate-800 text-sm">Proxy (Заместитель)</div>
              <div className="text-[11px] text-slate-400">Кэш / Проверка прав</div>
            </button>
          </div>

          <div className="hidden md:block text-slate-300">
            <ArrowRight className="w-6 h-6" />
          </div>

          {/* Node 3: Real Service */}
          <div className="w-full md:w-auto flex flex-col items-center">
            <button
              id="btn-node-service"
              onClick={() => setActiveNode('service')}
              className={`w-full md:w-40 p-4 rounded-xl border-2 text-center transition-all cursor-pointer ${
                activeNode === 'service'
                  ? 'border-amber-500 ring-4 ring-amber-100 bg-amber-50/70 shadow-md scale-105'
                  : 'border-slate-200 hover:border-slate-300 bg-slate-50/50'
              }`}
            >
              <div className="mx-auto w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-600 mb-2">
                <Server className="w-5 h-5" />
              </div>
              <div className="text-xs text-slate-500 font-medium">3. Делегирование</div>
              <div className="font-bold text-slate-800 text-sm">Real Service</div>
              <div className="text-[11px] text-slate-400">Тяжелая работа</div>
            </button>
          </div>

        </div>

        {/* Informational Panel: 5 cols */}
        <div className="lg:col-span-5">
          <AnimatePresence mode="wait">
            {activeNode && (
              <motion.div
                key={activeNode}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className={`p-5 rounded-2xl border ${nodes[activeNode].color} h-full flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`p-2 rounded-lg font-bold text-sm ${nodes[activeNode].iconColor}`}>
                      {activeNode === 'client' && '👤'}
                      {activeNode === 'interface' && '📜'}
                      {activeNode === 'proxy' && '🛡️'}
                      {activeNode === 'service' && '⚙️'}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 leading-tight">
                        {nodes[activeNode].title}
                      </h4>
                      <div className="text-xs text-slate-500 font-medium">
                        {nodes[activeNode].subtitle}
                      </div>
                    </div>
                  </div>
                  <p className="text-slate-700 text-sm leading-relaxed mt-3">
                    {nodes[activeNode].desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200/50 flex items-center gap-2 text-xs text-slate-500">
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                  </span>
                  Выберите другие блоки схемы для изучения
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>

      {/* Visual representation of why we do this */}
      <div className="mt-4 bg-slate-50 text-slate-700 text-xs sm:text-sm p-4 rounded-xl flex flex-col md:flex-row gap-4 items-center justify-between border border-slate-100">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="text-green-600 w-5 h-5 shrink-0" />
          <span>
            <strong>Почему клиент ничего не замечает?</strong> Потому что <code>Proxy</code> и <code>RealService</code> реализуют один интерфейс. Для клиента они выглядят идентично!
          </span>
        </div>
        <div className="flex gap-2">
          <button
            id="btn-activate-client"
            onClick={() => setActiveNode('client')}
            className="px-2.5 py-1 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded border border-slate-200 transition-all cursor-pointer text-xs"
          >
            Клиент
          </button>
          <button
            id="btn-activate-proxy"
            onClick={() => setActiveNode('proxy')}
            className="px-2.5 py-1 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded border border-slate-200 transition-all cursor-pointer text-xs"
          >
            Заместитель
          </button>
          <button
            id="btn-activate-service"
            onClick={() => setActiveNode('service')}
            className="px-2.5 py-1 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded border border-slate-200 transition-all cursor-pointer text-xs"
          >
            Сервис
          </button>
        </div>
      </div>
    </div>
  );
}
