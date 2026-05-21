/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { CODE_SNIPPETS } from '../data';
import { Copy, Check, FileCode2 } from 'lucide-react';

export default function CodeViewer() {
  const [activeLang, setActiveLang] = useState<'java' | 'python'>('java');
  const [copied, setCopied] = useState<boolean>(false);

  const activeSnippet = CODE_SNIPPETS.find(snippet => snippet.language === activeLang) || CODE_SNIPPETS[0];

  const handleCopy = () => {
    navigator.clipboard.writeText(activeSnippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-4 sm:p-8 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <span className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-semibold uppercase tracking-wider rounded-full">
            Учебные Примеры
          </span>
          <h3 className="text-2xl font-bold text-slate-900 mt-2">
            Реализация на Практике
          </h3>
          <p className="text-slate-600 text-xs sm:text-sm mt-1">
            Изучите чистый, понятный код паттерна Proxy с подробными русскими комментариями.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex bg-slate-100 p-1.5 rounded-xl border border-slate-200 self-start md:self-auto uppercase tracking-wide text-xs font-bold">
          <button
            id="btn-tab-java"
            onClick={() => setActiveLang('java')}
            className={`px-4 py-2 rounded-lg transition-all cursor-pointer ${
              activeLang === 'java'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Java
          </button>
          <button
            id="btn-tab-python"
            onClick={() => setActiveLang('python')}
            className={`px-4 py-2 rounded-lg transition-all cursor-pointer ${
              activeLang === 'python'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Python
          </button>
        </div>
      </div>

      {/* Description text block */}
      <div className="mb-6 p-4 bg-slate-50 border-l-4 border-indigo-500 text-slate-700 text-sm rounded-r-xl">
        <p className="leading-relaxed">
          {activeSnippet.description}
        </p>
      </div>

      {/* Code Container */}
      <div className="relative rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 shadow-md">
        
        {/* Code Bar */}
        <div className="bg-slate-900 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-400 text-xs font-mono">
            <FileCode2 className="w-4 h-4 text-indigo-400" />
            <span>
              {activeLang === 'java' ? 'CachingProxy.java' : 'caching_proxy.py'}
            </span>
          </div>

          <button
            id="btn-copy-code"
            onClick={handleCopy}
            className="flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 transition-all cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span className="text-emerald-400">Скопировано!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Копировать</span>
              </>
            )}
          </button>
        </div>

        {/* Highlighted Code Output wrapper */}
        <div className="p-4 sm:p-6 overflow-x-auto">
          <pre className="font-mono text-xs sm:text-sm text-slate-300 leading-relaxed max-h-[480px]">
            <code>
              {activeSnippet.code.split('\n').map((line, idx) => {
                // Simplistic lexical styles for visual beauty
                let lineType = 'normal';
                if (line.trim().startsWith('//') || line.trim().startsWith('#')) {
                  lineType = 'comment';
                } else if (line.trim().startsWith('public') || line.trim().startsWith('class') || line.trim().startsWith('interface') || line.trim().startsWith('import') || line.trim().startsWith('from') || line.trim().startsWith('def ')) {
                  lineType = 'keyword';
                }

                return (
                  <div key={idx} className="table-row">
                    <span className="table-cell text-slate-600 select-none text-right pr-4 text-[10px] w-6">
                      {idx + 1}
                    </span>
                    <span className={`table-cell whitespace-pre ${
                      lineType === 'comment' ? 'text-slate-500 italic' : 
                      lineType === 'keyword' ? 'text-indigo-300' : 'text-slate-300'
                    }`}>
                      {line}
                    </span>
                  </div>
                );
              })}
            </code>
          </pre>
        </div>
      </div>
    </div>
  );
}
