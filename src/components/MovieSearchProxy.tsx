/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, Film, Laptop, Sparkles, Layers, ShieldCheck, Database, Zap, 
  Trash2, Play, Lock, Check, Clock, AlertTriangle, ShieldAlert, WifiOff, RefreshCw 
} from 'lucide-react';
import { MOVIES_DATABASE } from '../data';
import { Movie, LogEntry } from '../types';

const transliterate = (text: string): string => {
  const ru: Record<string, string> = {
    'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'д': 'd', 'е': 'e', 'ё': 'yo', 'ж': 'zh', 'з': 'z',
    'и': 'i', 'й': 'y', 'к': 'k', 'л': 'l', 'м': 'm', 'н': 'n', 'о': 'o', 'п': 'p', 'р': 'r',
    'с': 's', 'т': 't', 'у': 'u', 'ф': 'f', 'х': 'kh', 'ц': 'ts', 'ч': 'ch', 'ш': 'sh', 'щ': 'shch',
    'ъ': '', 'ы': 'y', 'ь': '', 'э': 'e', 'ю': 'yu', 'я': 'ya',
    'А': 'A', 'Б': 'B', 'В': 'V', 'Г': 'G', 'Д': 'D', 'Е': 'E', 'Ё': 'Yo', 'Ж': 'Zh', 'З': 'Z',
    'И': 'I', 'Й': 'Y', 'К': 'K', 'Л': 'L', 'М': 'M', 'Н': 'N', 'О': 'O', 'П': 'P', 'Р': 'R',
    'С': 'S', 'Т': 'T', 'У': 'U', 'Ф': 'F', 'Х': 'Kh', 'Ц': 'Ts', 'Ч': 'Ch', 'Ш': 'Sh', 'Щ': 'Shch',
    'Ъ': '', 'Ы': 'Y', 'Ь': '', 'Э': 'E', 'Ю': 'Yu', 'Я': 'Ya'
  };
  return text.split('').map(char => ru[char] || char).join('');
};

export default function MovieSearchProxy() {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedGenre, setSelectedGenre] = useState<string>('Все');
  const [isPremiumUser, setIsPremiumUser] = useState<boolean>(false);
  const [cachingEnabled, setCachingEnabled] = useState<boolean>(true);
  const [protectionEnabled, setProtectionEnabled] = useState<boolean>(true);
  
  // Results & Cache
  const [displayedMovies, setDisplayedMovies] = useState<Movie[]>(MOVIES_DATABASE);
  const [cache, setCache] = useState<Record<string, Movie[]>>({});
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  
  // Metrics
  const [stats, setStats] = useState({
    totalQueries: 0,
    dbCalls: 0,
    hitCount: 0,
    blockedAttempts: 0,
    savedTimeMs: 0
  });

  const loggerContainerRef = useRef<HTMLDivElement>(null);

  // Auto scroll logs internally without scrolling the browser page
  useEffect(() => {
    if (loggerContainerRef.current) {
      loggerContainerRef.current.scrollTo({
        top: loggerContainerRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [logs]);

  // Initial welcome logs
  useEffect(() => {
    addLog('client', 'Добро пожаловать в учебный Кинопоиск! Используйте поиск фильмов для демонстрации патернов Caching Proxy и Protection Proxy.', 'info');
    addLog('proxy', 'Proxy Заместитель активирован. Кэш-память пуста. Мониторинг защиты запущен.', 'success');
  }, []);

  const addLog = (
    source: 'client' | 'proxy' | 'service', 
    message: string, 
    type: 'info' | 'warn' | 'success' | 'error' = 'info'
  ) => {
    const ts = new Date().toLocaleTimeString('ru-RU', { hour12: false });
    const id = Math.random().toString(36).substring(7);
    setLogs(prev => [...prev, { id, timestamp: ts, source, message, type }]);
  };

  const handleClearCache = () => {
    setCache({});
    addLog('proxy', 'Локальный кэш Proxy очищен администратором ресурса.', 'warn');
  };

  const executeSearch = (query: string, genre: string, premiumOverride: boolean = isPremiumUser) => {
    if (isLoading) return;
    setIsLoading(true);
    setStats(prev => ({ ...prev, totalQueries: prev.totalQueries + 1 }));

    const cacheKey = `${genre.toLowerCase()}-${query.trim().toLowerCase()}`;
    const startTime = Date.now();
    let finalCount = 0;

    addLog('client', `Пользователь ввел запрос: "${query || 'Все'}" в жанре: [${genre}]`, 'info');

    // Simulate flow delays
    const timeline: { delay: number; action: () => void }[] = [];

    // Step 1: Request goes to Proxy
    timeline.push({
      delay: 300,
      action: () => {
        addLog('proxy', `Перехват запроса. Ключ поиска: "${cacheKey}"`, 'info');
      }
    });

    if (cachingEnabled && cache[cacheKey]) {
      // Proxy Cache Hit!
      timeline.push({
        delay: 500,
        action: () => {
          addLog('proxy', `🎯 ПОПАДАНИЕ В КЭШ! Найден готовый результат для ключа "${cacheKey}" в оперативной памяти.`, 'success');
          
          const rawResults = cache[cacheKey];
          
          // Apply protection check on cached data
          if (protectionEnabled) {
            const containsPremium = rawResults.some(m => m.isPremium);
            if (containsPremium && !premiumOverride) {
              addLog('proxy', `🛡️ [Protection Proxy] Обнаружен VIP контент! Проверка токена пользователя... Роль: Гость. ДОСТУП ЗАБЛОКИРОВАН.`, 'error');
              setStats(prev => ({ ...prev, blockedAttempts: prev.blockedAttempts + 1 }));
              
              // Filter out premium or restrict fully to raise educational alarm
              const restrictedResults = rawResults.filter(m => !m.isPremium);
              setDisplayedMovies(restrictedResults);
              finalCount = restrictedResults.length;
              addLog('client', `Внимание: Заместитель вырезал премиум-фильмы из выдачи для защиты авторских прав.`, 'warn');
            } else {
              if (containsPremium) {
                addLog('proxy', `🛡️ [Protection Proxy] Проверка подписки... Роль: Premium VIP. Доступ к эксклюзивам разрешен.`, 'success');
              }
              setDisplayedMovies(rawResults);
              finalCount = rawResults.length;
            }
          } else {
            // No protection, show all cached raw
            setDisplayedMovies(rawResults);
            finalCount = rawResults.length;
          }

          const savedTime = 1200 - 10; // saved 1190ms
          setStats(prev => ({
            ...prev,
            hitCount: prev.hitCount + 1,
            savedTimeMs: prev.savedTimeMs + savedTime
          }));
        }
      });
    } else {
      // Cache Miss or Proxy Cache disabled
      timeline.push({
        delay: 400,
        action: () => {
          if (cachingEnabled) {
            addLog('proxy', `❌ КЭШ-ПРОМАХ! Данные отсутствуют. Делегируем запрос в Удаленную БД...`, 'warn');
          } else {
            addLog('client', `⚠️ Прокси-кэширование ОТКЛЮЧЕНО. Отправляем тяжелый сетевой запрос напрямую к СУБД.`, 'warn');
          }
        }
      });

      // Network / Database retrieval simulation
      timeline.push({
        delay: 800,
        action: () => {
          addLog('service', `[БД Сервер] Начат парсинг SQL таблиц. Поиск соответствий по "${query}"...`, 'info');
          setStats(prev => ({ ...prev, dbCalls: prev.dbCalls + 1 }));
        }
      });

      timeline.push({
        delay: 1100,
        action: () => {
          // Perform actual filtering in local js database acting as mock database
          let queryFiltered = MOVIES_DATABASE.filter(movie => {
            const matchesQuery = query === '' || 
              movie.title.toLowerCase().includes(query.toLowerCase()) ||
              movie.originalTitle.toLowerCase().includes(query.toLowerCase());
            const matchesGenre = genre === 'Все' || movie.genre === genre;
            return matchesQuery && matchesGenre;
          });

          // Fallback: If no match was found locally but user query is not empty, dynamically generate
          // a movie using our transliterating dynamic model representing dynamic external query fetches!
          if (queryFiltered.length === 0 && query.trim() !== '') {
            const generatedTitle = query.charAt(0).toUpperCase() + query.slice(1);
            const isVip = query.toLowerCase().includes('vip') || query.toLowerCase().includes('премиум') || query.toLowerCase().includes('эксклюзив') || Math.random() < 0.35;
            const originalTitleGen = transliterate(generatedTitle);
            
            const genres = ['Фантастика', 'Боевик', 'Приключения', 'Драма'];
            const resolvedGenre = genre !== 'Все' ? genre : genres[Math.floor(Math.random() * genres.length)];
            
            const releaseYear = 2005 + Math.floor(Math.random() * 22); // 2005 - 2026
            const ratingScore = parseFloat((6.8 + Math.random() * 2.4).toFixed(1));
            const durationMins = 90 + Math.floor(Math.random() * 85);
            
            const gradients = [
              'from-slate-900 to-sky-950',
              'from-blue-900 to-indigo-950',
              'from-emerald-950 to-neutral-950',
              'from-amber-950 to-neutral-900',
              'from-orange-950 to-stone-900',
              'from-indigo-950 to-purple-950',
              'from-cyan-950 to-neutral-900',
              'from-rose-950 to-stone-950'
            ];
            const bgGrad = gradients[Math.floor(Math.random() * gradients.length)];
            
            const descriptions = [
              `Найден импортированный фильм «${generatedTitle}». Захватывающая история о судьбоносных встречах, раскрывающая характеры героев в неожиданных обстоятельствах. Настоящий шедевр жанра.`,
              `Полнобюджетный хит «${generatedTitle}». Потрясающая актерская игра, инновационная операторская работа и незабываемые саундтреки, завоевавшие престижные награды.`,
              `Оригинальный фильм «${generatedTitle}». Остросюжетная картина с удивительными визуальными решениями, сильным сценарием и непредсказуемой концовкой, которая заставит задуматься.`
            ];
            const desc = descriptions[Math.floor(Math.random() * descriptions.length)];

            const dynamicMovie: Movie = {
              id: `dyn-${Math.random().toString(36).substring(2, 7)}`,
              title: generatedTitle,
              originalTitle: originalTitleGen,
              year: releaseYear,
              rating: ratingScore,
              genre: resolvedGenre,
              duration: `${durationMins} мин`,
              isPremium: isVip,
              description: desc,
              posterBg: bgGrad
            };

            queryFiltered = [dynamicMovie];
            addLog('service', `[БД Сервер] Точечные совпадения отсутствуют. Выполнен поиск во внешнем реестре... Импортирован новый фильм: "${generatedTitle}" (${releaseYear})`, 'success');
          } else {
            addLog('service', `[БД Сервер] Сканирование завершено. Найдено локальных совпадений: ${queryFiltered.length} шт. Передача данных клиенту...`, 'success');
          }

          // Proxy receives data from DB and decides caching & protection rules
          if (protectionEnabled) {
            const containsPremium = queryFiltered.some(m => m.isPremium);
            if (containsPremium && !premiumOverride) {
              addLog('proxy', `🛡️ [Protection Proxy] Обнаружен VIP фильм в ответе сервера. Роль: Гость. Блокируем VIP-ресурсы.`, 'error');
              setStats(prev => ({ ...prev, blockedAttempts: prev.blockedAttempts + 1 }));
              
              // Cache original raw list for future if caching enabled, but filter display
              if (cachingEnabled) {
                setCache(prev => ({ ...prev, [cacheKey]: queryFiltered }));
                addLog('proxy', `💾 Результат сохранен в кэш Proxy для будущих запросов.`, 'success');
              }
              
              const restrictedResults = queryFiltered.filter(m => !m.isPremium);
              setDisplayedMovies(restrictedResults);
              finalCount = restrictedResults.length;
              addLog('client', `Безопасность: VIP-фильмы исключены из результатов поиска. Оформить VIP для просмотра.`, 'warn');
            } else {
              if (containsPremium) {
                addLog('proxy', `🛡️ [Protection Proxy] Авторизация подтверждена. Полный доступ открыт.`, 'success');
              }
              if (cachingEnabled) {
                setCache(prev => ({ ...prev, [cacheKey]: queryFiltered }));
                addLog('proxy', `💾 Результат сохранен в кэш Proxy для будущих запросов.`, 'success');
              }
              setDisplayedMovies(queryFiltered);
              finalCount = queryFiltered.length;
            }
          } else {
            // No protection at all
            if (cachingEnabled) {
              setCache(prev => ({ ...prev, [cacheKey]: queryFiltered }));
              addLog('proxy', `💾 Результат сохранен в кэш Proxy (без фильтрации защиты).`, 'success');
            }
            setDisplayedMovies(queryFiltered);
            finalCount = queryFiltered.length;
          }
        }
      });
    }

    // Done querying
    timeline.push({
      delay: 1300,
      action: () => {
        setIsLoading(false);
        const duration = Date.now() - startTime;
        addLog('client', `Поиск завершился за ${duration} мс. На экране отображено фильмов: ${finalCount}`, 'success');
      }
    });

    // Execute series of timeouts representing network lifecycle
    let sum = 0;
    timeline.forEach(step => {
      setTimeout(() => {
        step.action();
      }, step.delay);
    });
  };

  // Trigger search on submit
  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    executeSearch(searchQuery, selectedGenre);
  };

  // Handle click on genre badge
  const handleGenreChange = (genre: string) => {
    setSelectedGenre(genre);
    executeSearch(searchQuery, genre);
  };

  return (
    <div id="movie-search-showcase" className="bg-white rounded-3xl border border-slate-150 p-4 sm:p-8 shadow-sm">
      
      {/* Subheader */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 mb-8">
        <div>
          <span className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider rounded-full">
            Живой пример в реальном UI
          </span>
          <h3 className="text-2xl font-extrabold text-slate-900 mt-2">
            Интерактивный Поиск Фильмов на Proxy
          </h3>
          <p className="text-slate-600 text-xs sm:text-sm mt-1">
            Настоящее клиентское приложение. Прокси решает задачи кеширования запросов в СУБД и защиты платного контента.
          </p>
        </div>

        {/* Status widget client details */}
        <div className="flex flex-wrap items-center gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-200">
          <div className="flex items-center gap-2">
            <span className={`w-3 h-3 rounded-full ${isPremiumUser ? 'bg-amber-500 animate-pulse' : 'bg-slate-400'}`} />
            <span className="text-xs font-bold text-slate-700">
              Ваш Статус: {isPremiumUser ? '👑 VIP Подписчик' : '👤 Гость сайта'}
            </span>
          </div>
          <button
            id="btn-toggle-vip"
            onClick={() => {
              const nextState = !isPremiumUser;
              setIsPremiumUser(nextState);
              addLog('client', `Пользователь изменил свой статус подписки на: ${nextState ? 'VIP' : 'Гость'}`, 'warn');
              executeSearch(searchQuery, selectedGenre, nextState);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase cursor-pointer transition-all ${
              isPremiumUser 
                ? 'bg-amber-500 hover:bg-amber-600 text-white' 
                : 'bg-slate-200 hover:bg-slate-300 text-slate-700'
            }`}
          >
            {isPremiumUser ? 'Отменить VIP' : 'Получить VIP (Имитировать)'}
          </button>
        </div>
      </div>

      {/* Control board with Caching / Protection switches */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-indigo-50/40 border border-indigo-100/50 p-4 rounded-2xl mb-6">
        
        {/* Switch 1: Caching Proxy */}
        <div className="flex items-start gap-3">
          <input
            id="switch-caching-proxy"
            type="checkbox"
            checked={cachingEnabled}
            onChange={(e) => {
              setCachingEnabled(e.target.checked);
              addLog('proxy', `Сaching Proxy (кэширование) ${e.target.checked ? 'ВКЛЮЧЕН' : 'ОТКЛЮЧЕН'} администратором.`, 'warn');
            }}
            className="w-5 h-5 accent-indigo-600 rounded mt-0.5 cursor-pointer"
          />
          <div>
            <label htmlFor="switch-caching-proxy" className="font-bold text-slate-900 text-xs sm:text-sm cursor-pointer select-none">
              Использовать Caching Proxy
            </label>
            <p className="text-[11px] sm:text-xs text-slate-500">
              Сохраняет выполненные поисковые запросы в RAM. Повторные выборки будут мгновенными без сетевой задержки.
            </p>
          </div>
        </div>

        {/* Switch 2: Protection Proxy */}
        <div className="flex items-start gap-3">
          <input
            id="switch-protection-proxy"
            type="checkbox"
            checked={protectionEnabled}
            onChange={(e) => {
              setProtectionEnabled(e.target.checked);
              addLog('proxy', `Protection Proxy (контроль доступа) ${e.target.checked ? 'ВКЛЮЧЕН' : 'ОТКЛЮЧЕН'} администратором.`, 'warn');
            }}
            className="w-5 h-5 accent-indigo-600 rounded mt-0.5 cursor-pointer"
          />
          <div>
            <label htmlFor="switch-protection-proxy" className="font-bold text-slate-900 text-xs sm:text-sm cursor-pointer select-none">
              Включить Protection Proxy (Безопасность)
            </label>
            <p className="text-[11px] sm:text-xs text-slate-500">
              Проверяет авторизацию на стороне заместителя. Гости не увидят VIP-фильмы, запрашиваемые из базы.
            </p>
          </div>
        </div>

      </div>

      {/* Main Panel grid: Content + Sidebar logs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Search Form, Genres, Movie Results -> 7 cols */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Search bar form */}
          <form onSubmit={handleFormSubmit} className="flex gap-2.5">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
              <input
                id="search-films"
                type="text"
                placeholder="Поиск фильма (например: Начало, Интерстеллар, Дюна)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-slate-100 border border-slate-200 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 rounded-xl text-sm outline-hidden transition-all text-slate-900"
              />
            </div>
            <button
              id="btn-search-submit"
              type="submit"
              disabled={isLoading}
              className="px-5 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-100 text-white rounded-xl text-xs sm:text-sm font-bold shadow-xs transition-all uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
            >
              <Play className="w-4 h-4 text-indigo-250 fill-current" />
              <span>Поиск</span>
            </button>
          </form>

          {/* Genre Tabs */}
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-xs font-semibold text-slate-500 mr-1 uppercase">Жанр:</span>
            {['Все', 'Фантастика', 'Боевик', 'Приключения', 'Драма'].map((genre) => {
              const isSelected = selectedGenre === genre;
              return (
                <button
                  key={genre}
                  id={`tab-genre-${genre}`}
                  onClick={() => handleGenreChange(genre)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                    isSelected 
                      ? 'bg-slate-900 text-white' 
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                  }`}
                >
                  {genre}
                </button>
              );
            })}
          </div>

          {/* Skeletons Loader or Movie Grid */}
          <div className="min-h-[300px] relative">
            <AnimatePresence mode="wait">
              {isLoading ? (
                <motion.div
                  key="loader"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 animate-pulse space-y-3">
                      <div className="h-32 bg-slate-200 rounded-xl" />
                      <div className="h-4 bg-slate-200 rounded w-2/3" />
                      <div className="h-3 bg-slate-200 rounded w-1/2" />
                      <div className="h-6 bg-slate-200 rounded w-full" />
                    </div>
                  ))}
                </motion.div>
              ) : displayedMovies.length > 0 ? (
                <motion.div
                  key="grid"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                  {displayedMovies.map((movie) => {
                    return (
                      <div
                        id={`movie-card-${movie.id}`}
                        key={movie.id}
                        className="bg-white rounded-2xl border border-slate-250 overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-md hover:border-indigo-300 transition-all group"
                      >
                        {/* Film Poster emulation header */}
                        <div className={`p-4 bg-gradient-to-br ${movie.posterBg} text-white relative min-h-36 flex flex-col justify-between overflow-hidden`}>
                          <div className="absolute inset-0 bg-radial from-transparent to-black/30 mix-blend-multiply opacity-70" />
                          
                          <div className="flex items-center justify-between relative z-10">
                            <span className="text-[10px] font-mono tracking-widest text-slate-300 uppercase py-0.5 px-2 bg-black/40 rounded-full">
                              {movie.genre}
                            </span>
                            
                            <span className="text-xs font-bold text-yellow-400 bg-black/40 py-1 px-2.5 rounded-lg flex items-center gap-1">
                              ⭐ {movie.rating.toFixed(1)}
                            </span>
                          </div>

                          <div className="relative z-10 mt-6">
                            <h4 className="font-extrabold text-white text-base sm:text-lg leading-tight group-hover:text-indigo-200 transition-colors">
                              {movie.title}
                            </h4>
                            <span className="text-xs text-slate-300 italic">
                              {movie.originalTitle} ({movie.year})
                            </span>
                          </div>

                          {/* VIP overlay label */}
                          {movie.isPremium && (
                            <div className="absolute top-3.5 right-3.5 bg-amber-500 text-slate-950 font-bold text-[9px] uppercase tracking-wider py-1 px-2 rounded-lg z-20 flex items-center gap-1 shadow-sm">
                              <Lock className="w-3 h-3" /> VIP
                            </div>
                          )}
                        </div>

                        {/* Description content */}
                        <div className="p-4 space-y-3 flex-1 flex flex-col justify-between bg-slate-50/50">
                          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                            {movie.description}
                          </p>

                          <div className="flex items-center justify-between text-xs text-slate-500 pt-3 border-t border-slate-200/50">
                            <span>Длительность: {movie.duration}</span>
                            <span className="text-[10px] bg-slate-200 font-mono py-0.5 px-1.5 rounded text-slate-700">
                              REF: {movie.id}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-slate-50 border border-dashed border-slate-300 rounded-2xl p-8 text-center"
                >
                  <WifiOff className="w-10 h-10 text-slate-400 mx-auto mb-3" />
                  <h4 className="font-bold text-slate-900 text-base">Фильмы не найдены</h4>
                  <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                    Попробуйте ввести другие ключевые слова или сбросить поисковый фильтр жанра.
                  </p>
                  <button
                    id="btn-reset-filters"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedGenre('Все');
                      setDisplayedMovies(MOVIES_DATABASE);
                    }}
                    className="mt-4 px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold rounded-lg cursor-pointer inline-flex items-center gap-1"
                  >
                    <RefreshCw className="w-3.5 h-3.5" /> Сбросить фильтры
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Side: Execution Flow visualizer & Live Logs output -> 5 cols */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          
          {/* Real-time metrics widgets */}
          <div className="bg-slate-900 rounded-2xl p-4 sm:p-5 text-white border border-slate-800 shadow-sm space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-indigo-400 font-bold border-b border-slate-800 pb-2 flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-400" />
              Метрики Эффективности Proxy
            </h4>

            <div className="grid grid-cols-2 gap-3.5">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-500 font-mono block">ПОПАДАНИЯ (КЭШ)</span>
                <span className="text-2xl font-bold text-emerald-400 mt-0.5 block">{stats.hitCount}</span>
                <span className="text-[10px] text-slate-400 font-sans">запросов к СУБД сэкономлено</span>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-500 font-mono block">СЭКОНОМЛЕНО ВРЕМЕНИ</span>
                <span className="text-2xl font-bold text-indigo-400 mt-0.5 block">{stats.savedTimeMs} мс</span>
                <span className="text-[10px] text-slate-400 font-sans">сетевой задержки</span>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-500 font-mono block">ОБРАЩЕНИЯ К БД</span>
                <span className="text-2xl font-bold text-amber-500 mt-0.5 block">{stats.dbCalls}</span>
                <span className="text-[10px] text-slate-400 font-sans">дорогостоящих чтений диска</span>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-500 font-mono block">BLOCKED (PROTECTION)</span>
                <span className="text-2xl font-bold text-rose-500 mt-0.5 block">{stats.blockedAttempts}</span>
                <span className="text-[10px] text-slate-400 font-sans">несанкционированных атак</span>
              </div>
            </div>

            {/* Quick cache state tracker */}
            <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-805">
              <span>Элементов в кэше: {Object.keys(cache).length} ед.</span>
              <button
                id="btn-clear-cache-sidebar"
                onClick={handleClearCache}
                className="text-indigo-400 hover:text-indigo-300 font-semibold cursor-pointer flex items-center gap-1 text-[11px]"
              >
                <Trash2 className="w-3.5 h-3.5" /> Сбросить кэш
              </button>
            </div>
          </div>

          {/* Live system logs Console output */}
          <div className="bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 flex flex-col flex-1 h-96">
            <div className="bg-slate-900 px-4 py-2.5 border-b border-slate-800 flex justify-between items-center">
              <span className="text-xs font-mono text-slate-300 font-bold flex items-center gap-1">
                <Laptop className="w-4 h-4 text-emerald-400" />
                Proxy Logger Service
              </span>
              <span className="animate-ping w-1.5 h-1.5 rounded-full bg-emerald-500" />
            </div>

            {/* Scrollable list container */}
            <div ref={loggerContainerRef} className="p-4 flex-1 overflow-y-auto space-y-2.5 font-mono text-xs select-none scrollbar-thin scrollbar-thumb-slate-800">
              {logs.map((log) => {
                let badgeStyle = 'bg-slate-800 text-slate-400 border border-slate-700';
                let textStyle = 'text-slate-300';

                if (log.source === 'proxy') {
                  badgeStyle = 'bg-rose-950/80 text-rose-300 border border-rose-900/60';
                } else if (log.source === 'service') {
                  badgeStyle = 'bg-amber-950/80 text-amber-300 border border-amber-900/60';
                } else if (log.source === 'client') {
                  badgeStyle = 'bg-emerald-950/80 text-emerald-300 border border-emerald-950/60';
                }

                if (log.type === 'success') textStyle = 'text-emerald-400 font-bold';
                if (log.type === 'warn') textStyle = 'text-amber-400';
                if (log.type === 'error') textStyle = 'text-rose-400 font-bold';

                return (
                  <div key={log.id} className="flex items-start gap-2 hover:bg-slate-900 p-0.5 rounded transition-colors text-[11px]">
                    <span className="text-slate-600 shrink-0 select-none">{log.timestamp}</span>
                    <span className={`px-1.5 py-0.2 rounded uppercase text-[9px] font-extrabold tracking-wider shrink-0 ${badgeStyle}`}>
                      {log.source === 'service' ? 'DB_SERVER' : log.source}
                    </span>
                    <span className={`leading-relaxed flex-1 ${textStyle}`}>
                      {log.message}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
