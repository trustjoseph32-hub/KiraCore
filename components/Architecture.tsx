import React from 'react';
import { Database, Server, Layout, Radio, BrainCircuit, Cpu, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const Architecture: React.FC = () => {
  const layers = [
    {
      id: 1,
      title: "Центральный Мозг (Database)",
      icon: Database,
      tech: ["PostgreSQL", "pgvector"],
      desc: "Основа всего. Долговременная память, хранящая проекты, иерархии задач и векторные «слепки» идей. Единственный источник правды.",
      color: "text-blue-400",
      border: "border-blue-900/30",
      bg: "bg-blue-950/10"
    },
    {
      id: 2,
      title: "Исполнительный Центр (Backend)",
      icon: Server,
      tech: ["FastAPI", "Whisper", "OCR"],
      desc: "Нервная система. Дробит задачи, анализирует состояние, синхронизируется с Google Calendar. Преобразует голос и изображения в данные.",
      color: "text-amber-400",
      border: "border-amber-900/30",
      bg: "bg-amber-950/10"
    },
    {
      id: 3,
      title: "Визуальный Интерфейс (Frontend)",
      icon: Layout,
      tech: ["React", "Tailwind", "Framer"],
      desc: "Окно управления. Таймлайн живого расписания, дерево задач с визуализацией прогресса и секторы ролей (клиника, финансы).",
      color: "text-emerald-400",
      border: "border-emerald-900/30",
      bg: "bg-emerald-950/10"
    },
    {
      id: 4,
      title: "Органы чувств (Integrations)",
      icon: Radio,
      tech: ["Niki Bridge", "FinData"],
      desc: "Слушает «Пульс» через внешние мосты. Забирает данные у Ники (балансы, звонки) и встраивает их в рабочий поток.",
      color: "text-rose-400",
      border: "border-rose-900/30",
      bg: "bg-rose-950/10"
    },
    {
      id: 5,
      title: "Интеллектуальный слой (AI Layer)",
      icon: BrainCircuit,
      tech: ["Gemini 3 Flash", "Gemini 3 Pro"],
      desc: "Постоянный аудит продуктивности. Замечает симптомы выгорания по логам и предлагает корректировку графика.",
      color: "text-purple-400",
      border: "border-purple-900/30",
      bg: "bg-purple-950/10"
    }
  ];

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <header className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Cpu className="w-6 h-6 text-zinc-400" />
          <h1 className="text-2xl font-bold text-white tracking-tight">Архитектура Системы</h1>
        </div>
        <p className="text-zinc-400 max-w-2xl">
          Технический стек и логическая структура ядра Kira Core.
        </p>
      </header>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
        {/* Connecting Line Decoration (Desktop only) */}
        <div className="hidden md:block absolute left-1/2 top-4 bottom-4 w-px bg-gradient-to-b from-zinc-800 via-emerald-900/50 to-zinc-800 -translate-x-1/2" />

        {layers.map((layer, index) => (
          <motion.div
            key={layer.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`
              relative p-5 rounded-lg border ${layer.border} ${layer.bg} 
              hover:border-opacity-50 transition-all duration-300 group
              backdrop-blur-sm
              ${index === layers.length - 1 ? 'md:col-span-2 md:w-3/4 md:mx-auto' : ''}
            `}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded bg-zinc-950/50 border border-zinc-800 ${layer.color}`}>
                  <layer.icon className="w-5 h-5" />
                </div>
                <h3 className={`font-mono font-bold text-sm tracking-wide ${layer.color}`}>
                  0{layer.id} // {layer.title}
                </h3>
              </div>
            </div>

            <p className="text-sm text-zinc-300 leading-relaxed mb-4 pl-1">
              {layer.desc}
            </p>

            <div className="flex flex-wrap gap-2 pl-1">
              {layer.tech.map(tech => (
                <span key={tech} className="text-[10px] uppercase font-mono px-2 py-1 rounded bg-zinc-950 border border-zinc-800 text-zinc-500 group-hover:text-zinc-300 transition-colors">
                  {tech}
                </span>
              ))}
            </div>

            {/* Decoration Corner */}
            <div className="absolute top-0 right-0 p-2">
              <div className="w-2 h-2 border-t border-r border-zinc-700 opacity-20 group-hover:opacity-100 transition-opacity" />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 p-4 border border-dashed border-zinc-800 rounded bg-zinc-900/30 text-center">
        <span className="text-xs text-zinc-500 font-mono">
          STATUS: SYSTEM NOMINAL • UPTIME: 99.9% • LAST SYNC: JUST NOW
        </span>
      </div>
    </div>
  );
};
