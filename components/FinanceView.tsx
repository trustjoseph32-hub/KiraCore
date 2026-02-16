import React from 'react';
import { Transaction, Budget } from '../types';
import { Wallet, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownLeft, PieChart } from 'lucide-react';
import { motion } from 'framer-motion';

interface FinanceViewProps {
  data: {
    balance: number;
    currency: string;
    income: number;
    expenses: number;
    budgets: Budget[];
    transactions: Transaction[];
  };
}

export const FinanceView: React.FC<FinanceViewProps> = ({ data }) => {
  return (
    <div className="p-4 pb-24 max-w-lg mx-auto space-y-6">
      <header>
        <div className="flex justify-between items-end mb-4">
           <h1 className="text-3xl font-bold text-white tracking-tight">Финансы</h1>
           <span className="text-zinc-500 font-mono text-xs">
             {new Date().toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' })}
           </span>
        </div>

        {/* Main Balance Card */}
        <div className="bg-gradient-to-br from-emerald-900/40 to-zinc-900 border border-emerald-900/30 rounded-2xl p-6 relative overflow-hidden">
           <div className="absolute top-0 right-0 p-6 opacity-10">
              <Wallet className="w-32 h-32 text-emerald-400" />
           </div>
           
           <div className="relative z-10">
              <span className="text-zinc-400 text-xs font-semibold uppercase tracking-widest">Общий баланс</span>
              <div className="text-4xl font-mono font-bold text-white mt-2 mb-6">
                 {data.currency}{data.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div className="flex items-center gap-3">
                    <div className="p-2 bg-zinc-950/50 rounded-lg border border-zinc-800">
                       <ArrowDownLeft className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div>
                       <div className="text-[10px] text-zinc-500 uppercase">Доход</div>
                       <div className="text-sm font-mono text-zinc-200">+{data.currency}{data.income}</div>
                    </div>
                 </div>
                 <div className="flex items-center gap-3">
                    <div className="p-2 bg-zinc-950/50 rounded-lg border border-zinc-800">
                       <ArrowUpRight className="w-4 h-4 text-rose-400" />
                    </div>
                    <div>
                       <div className="text-[10px] text-zinc-500 uppercase">Расход</div>
                       <div className="text-sm font-mono text-zinc-200">-{data.currency}{data.expenses}</div>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </header>

      {/* Budgets */}
      <section>
         <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2">
               <PieChart className="w-4 h-4" />
               Бюджеты
            </h2>
         </div>
         
         <div className="space-y-4">
            {data.budgets.map(budget => {
               const percentage = Math.min(100, Math.round((budget.spent / budget.limit) * 100));
               const isWarning = percentage > 85;
               
               return (
                  <div key={budget.id} className="bg-zinc-900/30 border border-zinc-800 rounded-xl p-4">
                     <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-zinc-200">{budget.category}</span>
                        <span className="text-xs font-mono text-zinc-500">
                           {data.currency}{budget.spent} / {data.currency}{budget.limit}
                        </span>
                     </div>
                     <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                        <motion.div 
                           initial={{ width: 0 }}
                           animate={{ width: `${percentage}%` }}
                           className={`h-full ${isWarning ? 'bg-rose-500' : 'bg-emerald-500'}`}
                        />
                     </div>
                  </div>
               );
            })}
         </div>
      </section>

      {/* Recent Transactions */}
      <section>
         <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2">
               <TrendingUp className="w-4 h-4" />
               Транзакции
            </h2>
            <button className="text-xs text-emerald-500 font-medium">Все</button>
         </div>

         <div className="bg-zinc-900/30 border border-zinc-800 rounded-xl overflow-hidden">
            {data.transactions.map((tx, index) => (
               <div key={tx.id} className={`p-4 flex items-center justify-between ${index !== data.transactions.length - 1 ? 'border-b border-zinc-800' : ''}`}>
                  <div className="flex items-center gap-3">
                     <div className={`p-2 rounded-lg ${tx.type === 'income' ? 'bg-emerald-950/30 text-emerald-500' : 'bg-rose-950/30 text-rose-500'}`}>
                        {tx.type === 'income' ? <ArrowDownLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                     </div>
                     <div>
                        <div className="text-sm font-medium text-zinc-200">{tx.title}</div>
                        <div className="text-xs text-zinc-500">{tx.category} • {tx.date.substring(5)}</div>
                     </div>
                  </div>
                  <div className={`text-sm font-mono font-medium ${tx.type === 'income' ? 'text-emerald-400' : 'text-zinc-200'}`}>
                     {tx.type === 'income' ? '+' : '-'}{data.currency}{tx.amount.toFixed(2)}
                  </div>
               </div>
            ))}
         </div>
      </section>
    </div>
  );
};
