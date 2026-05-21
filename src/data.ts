/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SimulatorItem, QuizQuestion, CodeSnippet, Movie } from './types';

export const MOVIES_DATABASE: Movie[] = [
  {
    id: 'm-1',
    title: 'Начало',
    originalTitle: 'Inception',
    year: 2010,
    rating: 8.8,
    genre: 'Фантастика',
    duration: '148 мин',
    isPremium: false,
    description: 'Кобб — талантливый вор, лучший в опасном искусстве извлечения: он крадет ценные секреты из глубин подсознания во время сна.',
    posterBg: 'from-blue-900 to-indigo-950'
  },
  {
    id: 'm-2',
    title: 'Интерстеллар',
    originalTitle: 'Interstellar',
    year: 2014,
    rating: 8.6,
    genre: 'Фантастика',
    duration: '169 мин',
    isPremium: false,
    description: 'Когда время человечества на Земле подходит к концу, группа исследователей отправляется в самую важную миссию в истории человечества.',
    posterBg: 'from-slate-900 to-sky-950'
  },
  {
    id: 'm-3',
    title: 'Темный рыцарь',
    originalTitle: 'The Dark Knight',
    year: 2008,
    rating: 9.0,
    genre: 'Боевик',
    duration: '152 мин',
    isPremium: false,
    description: 'Бэтмен поднимает ставки в войне с криминалом. С помощью лейтенанта Джима Гордона он хочет очистить улицы Готэма.',
    posterBg: 'from-neutral-900 to-slate-950'
  },
  {
    id: 'm-4',
    title: 'Матрица: Возрождение (Эксклюзив)',
    originalTitle: 'The Matrix Resurrections',
    year: 2021,
    rating: 5.7,
    genre: 'Фантастика',
    duration: '148 мин',
    isPremium: true,
    description: 'В мире двух реальностей Нео снова придется выбрать, следовать ли за белым кроликом. Требует статус VIP для просмотра.',
    posterBg: 'from-emerald-950 to-neutral-950'
  },
  {
    id: 'm-5',
    title: 'Бойцовский клуб',
    originalTitle: 'Fight Club',
    year: 1999,
    rating: 8.8,
    genre: 'Драма',
    duration: '139 мин',
    isPremium: false,
    description: 'Терзаемый хронической бессонницей офисный клерк встречает харизматичного торговца мылом по имени Тайлер Дёрден.',
    posterBg: 'from-amber-950 to-neutral-900'
  },
  {
    id: 'm-6',
    title: 'Дюна: Часть вторая (Релиз VIP)',
    originalTitle: 'Dune: Part Two',
    year: 2024,
    rating: 8.5,
    genre: 'Приключения',
    duration: '166 мин',
    isPremium: true,
    description: 'Герцог Пол Атрейдес объединяется с фременами, чтобы отомстить заговорщикам, уничтожившим его семью. Доступно только подписчикам.',
    posterBg: 'from-orange-950 to-stone-900'
  },
  {
    id: 'm-7',
    title: 'Звездные войны: Эпизод 5',
    originalTitle: 'Star Wars: Episode V',
    year: 1980,
    rating: 8.7,
    genre: 'Приключения',
    duration: '124 мин',
    isPremium: false,
    description: 'Борьба за Галактику обостряется. Люк Скайуокер начинает обучение джедайскому искусству у великого магистра Йоды.',
    posterBg: 'from-indigo-950 to-purple-950'
  },
  {
    id: 'm-8',
    title: 'Престиж',
    originalTitle: 'The Prestige',
    year: 2006,
    rating: 8.5,
    genre: 'Драма',
    duration: '125 мин',
    isPremium: false,
    description: 'Иллюзионисты-соперники Роберт и Альфред ведут ожесточенную войну за секреты фантастических фокусов на рубеже веков.',
    posterBg: 'from-cyan-950 to-neutral-900'
  }
];

export const SIMULATOR_ITEMS: SimulatorItem[] = [
  {
    id: 'heavy-report',
    name: 'Sales Annual Analytics',
    russianName: 'Годовой финансовый отчет',
    size: '15.4 MB',
    dbFetchDelay: 2000,
    description: 'Агрегирует миллионы транзакций. Прямой запрос нагружает СУБД.'
  },
  {
    id: 'user-profile',
    name: 'User Database Query',
    russianName: 'Профиль пользователя #9822',
    size: '12 KB',
    dbFetchDelay: 800,
    description: 'Запрашивает информацию о правах, сессии и настройках из реляционной БД.'
  },
  {
    id: 'weather-feed',
    name: 'Weather API Feed',
    russianName: 'Прогноз погоды (Внешний API)',
    size: '4.2 KB',
    dbFetchDelay: 1500,
    description: 'Запрашивает данные с внешнего сервера погоды. Медленные сетевые задержки.'
  },
  {
    id: 'image-assets',
    name: 'Dynamic Vector Map',
    russianName: 'Векторная карта города',
    size: '2.8 MB',
    dbFetchDelay: 2500,
    description: 'Генерирует тяжелые SVG тайлы на лету. Требует много процессорного времени.'
  }
];

export const CODE_SNIPPETS: CodeSnippet[] = [
  {
    language: 'java',
    description: 'В Java паттерн Proxy реализуется через единый интерфейс MovieService. Класс MovieServiceProxy перехватывает запросы для кеширования и осуществляет защиту контента (Protection Proxy/Caching Proxy) перед отправкой в RealMovieService.',
    code: `// 1. Единый интерфейс доступа к видеотеке
public interface MovieService {
    Movie searchMovie(String title, boolean isUserPremium);
}

// Конструкция фильма (упрощенная модель)
class Movie {
    public String title;
    public boolean isPremiumOnly;
    public Movie(String title, boolean isPremiumOnly) {
        this.title = title;
        this.isPremiumOnly = isPremiumOnly;
    }
}

// 2. Реальная база данных фильмов (тяжелое подключение)
import java.util.ArrayList;
import java.util.List;

public class RealMovieService implements MovieService {
    private final List<Movie> db = new ArrayList<>();

    public RealMovieService() {
        db.add(new Movie("Inception", false));
        db.add(new Movie("Dune: Part Two", true)); // VIP фильм
    }

    @Override
    public Movie searchMovie(String title, boolean isUserPremium) {
        // Симуляция тяжелого поиска в SQL базе данных
        try { Thread.sleep(1200); } catch (InterruptedException ignored) {}
        
        for (Movie m : db) {
            if (m.title.equalsIgnoreCase(title)) return m;
        }
        return null;
    }
}

// 3. Заместитель (Proxy) с двойной ролью: Кэширование + Защита прав
import java.util.HashMap;
import java.util.Map;

public class MovieServiceProxy implements MovieService {
    private final MovieService realService;
    private final Map<String, Movie> cache = new HashMap<>(); // Быстрый кэш в RAM

    public MovieServiceProxy(MovieService realService) {
        this.realService = realService;
    }

    @Override
    public Movie searchMovie(String title, boolean isUserPremium) {
        // Шаг 1: Проверка в кэше (Кеширующий Прокси)
        String cacheKey = title.toLowerCase();
        if (cache.containsKey(cacheKey)) {
            Movie cachedMovie = cache.get(cacheKey);
            
            // Шаг 2: Проверка прав доступа к VIP фильму (Защищающий Прокси)
            if (cachedMovie != null && cachedMovie.isPremiumOnly && !isUserPremium) {
                throw new SecurityException("Доступ запрещен: требуется подписка!");
            }
            
            System.out.println("[Proxy] Результат взят из кэша мгновенно.");
            return cachedMovie;
        }

        // Шаг 3: Если в кэше нет, вызываем медленный реальный сервис
        System.out.println("[Proxy] Кэш пуст. Обращаемся к медленной БД...");
        Movie foundMovie = realService.searchMovie(title, isUserPremium);

        // Шаг 4: Защищаем незагруженные данные (на случай прямого обхода)
        if (foundMovie != null && foundMovie.isPremiumOnly && !isUserPremium) {
            throw new SecurityException("Доступ запрещен: требуется подписка!");
        }

        // Кэшируем результат для будущих запросов
        if (foundMovie != null) {
            cache.put(cacheKey, foundMovie);
        }
        return foundMovie;
    }
}
`
  },
  {
    language: 'python',
    description: 'В Python реализация защиты (Protection) и кеширования (Caching) через прокси пишется очень лаконично. Клиентский код опрашивает только прокси, не подозревая о наличии логики подписок и кеш-памяти.',
    code: `from abc import ABC, abstractmethod
import time

# 1. Абстрактный абстрактный класс (Конечная точка для клиента)
class MovieService(ABC):
    @abstractmethod
    def search_movie(self, title: str, is_premium_user: bool) -> dict:
        pass

# 2. Реальная база фильмов
class RealMovieService(MovieService):
    def __init__(self):
        self._db = {
            "inception": {"title": "Inception", "vip": False},
            "dune": {"title": "Dune: Part Two", "vip": True}
        }

    def search_movie(self, title: str, is_premium_user: bool) -> dict:
        # Имитируем тяжелый сетевой запрос
        time.sleep(1.2)
        return self._db.get(title.lower())

# 3. Proxy Заместитель
class MovieServiceProxy(MovieService):
    def __init__(self, real_service: RealMovieService):
        self._real_service = real_service
        self._cache = {} # Хранилище в ОЗУ

    def search_movie(self, title: str, is_premium_user: bool) -> dict:
        key = title.lower()

        # 1. Проверяем кэш
        if key in self._cache:
            movie = self._cache[key]
            
            # 2. Защита доступа (Protection Proxy)
            if movie and movie.get("vip") and not is_premium_user:
                raise PermissionError("Ошибка: Фильм доступен по подписке VIP!")
                
            print("[Proxy] Быстрый возврат из кэша.")
            return movie

        # 3. Делегирование оригинальному сервису
        print("[Proxy] Медленная загрузка из удаленной БД...")
        movie = self._real_service.search_movie(title, is_premium_user)

        # 4. Проверяем права после получения
        if movie and movie.get("vip") and not is_premium_user:
            raise PermissionError("Ошибка: Фильм доступен по подписке VIP!")

        # 5. Сохраняем в кэш
        if movie:
            self._cache[key] = movie
        return movie
`
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Каково ключевое условие, позволяющее заменить реальный сервис на Proxy незаметно для клиента?',
    options: [
      'Proxy и Сервис должны наследоваться от разных интерфейсов',
      'Proxy и Сервис должны реализовывать один и тот же интерфейс',
      'Клиент должен явно вызывать конструктор реального сервиса внутри своих методов',
      'Прокси должен быть написан на другом языке программирования'
    ],
    correctIndex: 1,
    explanation: 'Оба класса должны иметь общий интерфейс или базовый класс. Это позволяет передавать proxy-объект в любой клиентский метод, ожидающий реальный сервис.'
  },
  {
    id: 2,
    question: 'Какая разновидность Proxy используется для отложенной («ленивой») инициализации тяжелых объектов?',
    options: [
      'Виртуальный прокси (Virtual Proxy)',
      'Умная ссылка (Smart Reference)',
      'Защищающий прокси (Protection Proxy)',
      'Логирующий прокси (Logging Proxy)'
    ],
    correctIndex: 0,
    explanation: 'Виртуальный прокси создает реальный тяжелый объект только в тот момент, когда к нему происходит первое фактическое обращение, экономя оперативную память.'
  },
  {
    id: 3,
    question: 'Что из перечисленного является НЕДОСТАТКОМ использования Proxy?',
    options: [
      'Клиент начинает напрямую зависеть от деталей реализации СУБД',
      'Невозможно контролировать права доступа к сервису',
      'Может увеличиться время отклика из-за введения дополнительного промежуточного слоя',
      'Паттерн Proxy делает код полностью несовместимым с принципом единственной ответственности'
    ],
    correctIndex: 2,
    explanation: 'Введение дополнительного класса-заместителя добавляет косвенный вызов, что в некоторых критичных к задержкам системах может создавать накладные расходы.'
  },
  {
    id: 4,
    question: 'Какую основную задачу решает Защищающий (Protection) прокси?',
    options: [
      'Шифрование исходного кода клиентской программы',
      'Проверку прав доступа и авторизацию перед выполнением запроса к реальному сервису',
      'Автоматическое резервное копирование базы данных',
      'Кеширование статических картинок'
    ],
    correctIndex: 1,
    explanation: 'Protection Proxy проверяет права вызывающего кода (например, роль пользователя) перед передачей вызова реальному объекту, возвращая ошибку при отсутствии прав.'
  }
];

export const PROXY_TYPES = [
  {
    name: 'Кеширующий Прокси',
    english: 'Caching Proxy',
    icon: 'Database',
    description: 'Хранит результаты тяжелых запросов и выдает их повторно мгновенно.',
    example: 'Повторный запрос сложного финансового отчета возвращается из памяти без нагрузки на БД.'
  },
  {
    name: 'Виртуальный Прокси',
    english: 'Virtual Proxy',
    icon: 'Cpu',
    description: 'Позволяет отложить инициализацию («ленивая загрузка») ресурсоемкого объекта.',
    example: 'Тяжелый 3D-редактор открывается сразу, а сложные шейдеры грузятся только при выводе на экран.'
  },
  {
    name: 'Защищающий Прокси',
    english: 'Protection Proxy',
    icon: 'ShieldAlert',
    description: 'Проверяет права доступа клиента перед выполнением критичных действий.',
    example: 'Проверяет токен авторизации: обычный пользователь получает отказ, администратор допускается к сервису.'
  },
  {
    name: 'Умная ссылка',
    english: 'Smart Reference',
    icon: 'Clock',
    description: 'Производит дополнительные действия при обращении к объекту.',
    example: 'Подсчет активных ссылок на объект, логирование каждого вызова метода, блокировка объекта от изменений.'
  }
];
