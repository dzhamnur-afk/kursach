/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CheckCircle2, XCircle, Database, ShieldAlert, Cpu, Clock, HelpCircle } from 'lucide-react';
import { PROXY_TYPES } from '../data';

export default function Features() {
  const advantages = [
    {
      title: 'Легкий контроль доступа',
      desc: 'Позволяет проверять права доступа и авторизовать запросы до того, как они нагрузят настоящий сервер.'
    },
    {
      title: 'Ленивая инициализация (Lazy Load)',
      desc: 'Позволяет создавать ресурсоемкие объекты строго по требованию, экономя оперативную память компьютера.'
    },
    {
      title: 'Следование принципу Open/Closed',
      desc: 'Позволяет внедрять новые промежуточные функции (кэш, логи, метрики) без необходимости редактировать код реального сервиса.'
    },
    {
      title: 'Стабильность и защищенность',
      desc: 'Заместитель может перехватывать ошибки подключения, возвращая заглушки или локальные копии при сбое сети.'
    }
  ];

  const disadvantages = [
    {
      title: 'Накладные расходы',
      desc: 'Поскольку создается дополнительный промежуточный класс, время отклика приложения на микроуровне может возрасти.'
    },
    {
      title: 'Усложнение архитектуры',
      desc: 'В систему добавляются вспомогательные интерфейсы и файлы, что может потребовать времени на изучение новичками.'
    },
    {
      title: 'Дублирование интерфейса',
      desc: 'При добавлении новых функций в реальный сервис приходится обязательно обновлять и сигнатуру методов в прокси.'
    }
  ];

  return (
    <div className="space-y-12">
      {/* Pros & Cons Section */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 sm:p-8 shadow-sm">
        <div className="text-center mb-8">
          <span className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-semibold uppercase tracking-wider rounded-full">
            Плюсы и Минусы
          </span>
          <h3 className="text-2xl font-bold text-slate-950 mt-2">
            Преимущества и Недостатки
          </h3>
          <p className="text-slate-600 text-sm mt-1 max-w-2xl mx-auto">
            Оцените целесообразность применения паттерна в зависимости от производительности и архитектурных задач вашего ПО.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Advantages Card */}
          <div className="bg-emerald-50/20 border border-emerald-100/50 rounded-2xl p-6">
            <h4 className="flex items-center gap-2 font-bold text-emerald-900 text-lg mb-4">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              Преимущества (Достоинства)
            </h4>
            <div className="space-y-4">
              {advantages.map((adv, idx) => (
                <div key={idx} className="flex gap-3">
                  <div className="text-emerald-600 text-xs font-bold bg-white w-6 h-6 rounded-full border border-emerald-200 flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                    {idx + 1}
                  </div>
                  <div>
                    <h5 className="font-semibold text-slate-900 text-sm sm:text-base">
                      {adv.title}
                    </h5>
                    <p className="text-slate-600 text-xs sm:text-sm mt-0.5 leading-relaxed">
                      {adv.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Disadvantages Card */}
          <div className="bg-rose-50/20 border border-rose-100/50 rounded-2xl p-6">
            <h4 className="flex items-center gap-2 font-bold text-rose-900 text-lg mb-4">
              <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
              Недостатки (Минусы)
            </h4>
            <div className="space-y-4">
              {disadvantages.map((dis, idx) => (
                <div key={idx} className="flex gap-3">
                  <div className="text-rose-600 text-xs font-bold bg-white w-6 h-6 rounded-full border border-rose-200 flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                    {idx + 1}
                  </div>
                  <div>
                    <h5 className="font-semibold text-slate-900 text-sm sm:text-base">
                      {dis.title}
                    </h5>
                    <p className="text-slate-600 text-xs sm:text-sm mt-0.5 leading-relaxed">
                      {dis.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Proxy Types Bento-grid */}
      <div>
        <div className="text-center mb-8">
          <span className="px-3 py-1 bg-rose-50 text-rose-700 text-xs font-semibold uppercase tracking-wider rounded-full">
            Классификация
          </span>
          <h3 className="text-2xl font-bold text-slate-950 mt-2">
            Разновидности паттерна Proxy
          </h3>
          <p className="text-slate-600 text-sm mt-1">
            4 ключевых архитектурных сценария, где заместитель решает типовые задачи.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROXY_TYPES.map((type, idx) => {
            return (
              <div key={idx} className="bg-white p-5 rounded-xl border border-slate-200 hover:shadow-md transition-all flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 border border-indigo-100/50">
                    {type.icon === 'Database' && <Database className="w-5 h-5" />}
                    {type.icon === 'Cpu' && <Cpu className="w-5 h-5" />}
                    {type.icon === 'ShieldAlert' && <ShieldAlert className="w-5 h-5" />}
                    {type.icon === 'Clock' && <Clock className="w-5 h-5" />}
                  </div>
                  <h4 className="font-bold text-slate-900 text-base">{type.name}</h4>
                  <div className="text-[11px] font-mono text-slate-400 font-semibold mb-2">
                    {type.english}
                  </div>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    {type.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-500">
                  <span className="font-bold text-slate-700 block mb-0.5">Пример применения:</span>
                  {type.example}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
