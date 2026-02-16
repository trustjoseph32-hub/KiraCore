import { Project, Task, ScheduleItem, Transaction, Budget } from './types';

// Helper to get dynamic dates
const getDate = (diffDays: number) => {
  const date = new Date();
  date.setDate(date.getDate() + diffDays);
  return date.toISOString().split('T')[0]; // YYYY-MM-DD
};

export const projects: Project[] = [
  { id: 'p1', name: 'Система Kira Core', description: 'Разработка основного оркестратора. Интеграция LLM и создание адаптивного UI.', status: 'active' },
  { id: 'p2', name: 'Умный дом', description: 'IoT интеграция, датчики климата и управление энергопотреблением.', status: 'active' },
  { id: 'p3', name: 'Личные финансы', description: 'Бюджетирование Q4, ребалансировка портфеля и налоговая отчетность.', status: 'on_hold' },
  { id: 'p4', name: 'Здоровье и биоритмы', description: 'Трекинг сна, питания и интеграция с носимыми устройствами.', status: 'active' },
];

export const tasks: Task[] = [
  // Проект 1: Kira Core (Сегодня и ближайшее)
  { 
    id: 't1', 
    title: 'Внедрение нейроинтерфейса', 
    description: 'Подключение LLM API к фронтенду', 
    priority: 'high', 
    status: 'in_progress', 
    project_id: 'p1', 
    parent_id: null, 
    due_date: getDate(0),
    estimated_time: '2ч 30м',
    ai_steps: [
      'Изучить документацию Gemini 3 API',
      'Создать сервисный слой в FastAPI',
      'Настроить потоковую передачу (Streaming Response)',
      'Протестировать задержку ответа'
    ]
  },
  { id: 't1-1', title: 'Проектирование схемы API', priority: 'high', status: 'completed', project_id: 'p1', parent_id: 't1', due_date: getDate(-2) },
  { id: 't1-2', title: 'Middleware обработки ошибок', priority: 'medium', status: 'pending', project_id: 'p1', parent_id: 't1', due_date: getDate(0) },
  
  { 
    id: 't2', 
    title: 'Полировка UI дашборда', 
    description: 'Исправление отступов и контраста', 
    priority: 'medium', 
    status: 'pending', 
    project_id: 'p1', 
    parent_id: null, 
    due_date: getDate(1),
    estimated_time: '45 мин',
    ai_steps: [
      'Проверить мобильную верстку на iPhone',
      'Увеличить padding в блоке задач',
      'Снизить яркость границ в темной теме'
    ]
  },

  // Проект 2: Умный дом (Разброс по датам)
  { 
    id: 't3', 
    title: 'Охлаждение серверной стойки', 
    description: 'Установка новых вентиляторов', 
    priority: 'high', 
    status: 'blocked', 
    project_id: 'p2', 
    parent_id: null, 
    due_date: getDate(0),
    estimated_time: '1ч 00м',
    ai_steps: [
      'Обесточить стойку',
      'Демонтировать старые кулеры',
      'Установить Noctua NF-A12x25',
      'Проверить уровень шума и температуру'
    ]
  },
  { id: 't3-1', title: 'Закупка кулеров Noctua', priority: 'high', status: 'completed', project_id: 'p2', parent_id: 't3', due_date: getDate(-5) },
  { id: 't3-2', title: '3D-печать кронштейнов', priority: 'low', status: 'pending', project_id: 'p2', parent_id: 't3', due_date: getDate(2) },

  // Проект 3: Финансы
  { id: 't4', title: 'Налоговая отчетность', priority: 'medium', status: 'pending', project_id: 'p3', parent_id: null, due_date: getDate(5) },
  
  // Проект 4: Здоровье
  { 
    id: 't5', 
    title: 'Анализ фаз сна', 
    priority: 'low', 
    status: 'in_progress', 
    project_id: 'p4', 
    parent_id: null, 
    due_date: getDate(0),
    estimated_time: '20 мин',
    ai_steps: [
      'Выгрузить CSV из Oura Ring',
      'Сравнить глубокую фазу сна с прошлой неделей',
      'Записать выводы в журнал'
    ] 
  },
  { id: 't6', title: 'Заказ витаминов', priority: 'medium', status: 'pending', project_id: 'p4', parent_id: null, due_date: getDate(8) },
];

export const schedule: ScheduleItem[] = [
  { id: 's1', task_id: 't1', start_time: '09:00', end_time: '11:00', is_confirmed: true },
  { id: 's2', task_id: 't3', start_time: '13:00', end_time: '14:30', is_confirmed: false },
  { id: 's3', task_id: 't2', start_time: '15:00', end_time: '16:00', is_confirmed: true },
  { id: 's4', task_id: 't5', start_time: '18:00', end_time: '19:00', is_confirmed: true },
];

export const financeData = {
  balance: 12450.00,
  currency: '$',
  income: 4200.00,
  expenses: 2850.00,
  budgets: [
    { id: 'b1', category: 'Облачная инфраструктура', limit: 500, spent: 320 },
    { id: 'b2', category: 'Разработка ПО', limit: 2000, spent: 1800 },
    { id: 'b3', category: 'Офис и быт', limit: 1000, spent: 450 },
    { id: 'b4', category: 'Инвестиции', limit: 1500, spent: 1500 },
  ] as Budget[],
  transactions: [
    { id: 'tr1', title: 'Оплата AWS', amount: 145.20, type: 'expense', date: getDate(0), category: 'Infra' },
    { id: 'tr2', title: 'Поступление от клиента A', amount: 2500.00, type: 'income', date: getDate(-1), category: 'Business' },
    { id: 'tr3', title: 'Github Copilot', amount: 10.00, type: 'expense', date: getDate(-2), category: 'Dev' },
    { id: 'tr4', title: 'Закупка оборудования', amount: 850.00, type: 'expense', date: getDate(-3), category: 'Office' },
    { id: 'tr5', title: 'Дивиденды AAPL', amount: 45.50, type: 'income', date: getDate(-4), category: 'Invest' },
  ] as Transaction[]
};
