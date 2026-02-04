import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  MoreHorizontal,
  ArrowRight,
  Wallet,
  PieChart as PieChartIcon
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { cn } from '../lib/utils';

// --- UI Components ---
const Card = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={cn("bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden", className)}>
    {children}
  </div>
);

const CardHeader = ({ title, action }: { title: string; action?: React.ReactNode }) => (
  <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
    <h3 className="font-semibold text-slate-900">{title}</h3>
    {action}
  </div>
);

// --- Mock Data ---
const performanceData = [
  { name: 'Jan', value: 85 },
  { name: 'Feb', value: 88 },
  { name: 'Mar', value: 87 },
  { name: 'Apr', value: 92 },
  { name: 'May', value: 90 },
  { name: 'Jun', value: 95 },
];

const supplierTierData = [
  { name: 'Strategic', value: 12, color: '#e83e0b' }, // Brand-500
  { name: 'Core', value: 45, color: '#ee7a5d' }, // Brand-400
  { name: 'Standard', value: 80, color: '#94a3b8' }, // Slate-400
  { name: 'Probation', value: 15, color: '#cbd5e1' }, // Slate-300
];

const taskList = [
  { id: 1, title: "审核 '宁波港通' 准入申请", type: "Approval", due: "Today", status: "High" },
  { id: 2, title: "填写 '美森轮船' Q1 绩效评估", type: "Review", due: "Tomorrow", status: "Medium" },
  { id: 3, title: "更新 '中欧班列' 2026 合同归档", type: "Doc", due: "Feb 10", status: "Low" },
  { id: 4, title: "跟进 '盐田堆场' 异常处理结果", type: "Follow-up", due: "Feb 12", status: "High" },
];

const riskList = [
  { id: 1, supplier: "Global Link Logistics", issue: "资质 'NVOCC' 即将过期 (15天)", level: "High" },
  { id: 2, supplier: "Speedy Trucking", issue: "上月准时率低于 85%", level: "Medium" },
  { id: 3, supplier: "Euro Rail", issue: "单一资源依赖度 > 90%", level: "High" },
];

export function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      
      {/* 1. 经营看板 (Business Operation Dashboard) */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <Wallet className="w-5 h-5 text-brand-500" />
          <h2 className="text-lg font-bold text-slate-900">经营看板 (Business Overview)</h2>
        </div>
        
        <div className="grid grid-cols-4 gap-6 mb-6">
          <Card className="p-5">
            <p className="text-sm text-slate-500 font-medium">合作供应商总数</p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-slate-900">152</span>
              <span className="text-xs text-emerald-600 font-medium flex items-center">
                <TrendingUp className="w-3 h-3 mr-0.5" /> +4
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">Active Suppliers</p>
          </Card>
          
          <Card className="p-5">
            <p className="text-sm text-slate-500 font-medium">本月采购总额 (YTD)</p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-slate-900">¥4.2M</span>
              <span className="text-xs text-emerald-600 font-medium flex items-center">
                <TrendingUp className="w-3 h-3 mr-0.5" /> +12%
              </span>
            </div>
             <p className="text-xs text-slate-400 mt-1">Total Spend</p>
          </Card>
          
          <Card className="p-5">
            <p className="text-sm text-slate-500 font-medium">核心资源覆盖率</p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-slate-900">88%</span>
              <span className="text-xs text-amber-600 font-medium flex items-center">
                <TrendingDown className="w-3 h-3 mr-0.5" /> -2%
              </span>
            </div>
             <p className="text-xs text-slate-400 mt-1">Resource Coverage</p>
          </Card>

          <Card className="p-5">
            <p className="text-sm text-slate-500 font-medium">平均账期 (DPO)</p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-slate-900">45<span className="text-sm font-normal text-slate-500 ml-1">days</span></span>
            </div>
             <p className="text-xs text-slate-400 mt-1">Days Payable Outstanding</p>
          </Card>
        </div>
      </section>

      <div className="grid grid-cols-3 gap-6">
        
        {/* 2. 绩效看板 (Performance Dashboard) */}
        <Card className="col-span-2">
          <CardHeader 
            title="绩效分布与趋势 (Performance)" 
            action={
              <button className="text-sm text-brand-600 hover:underline flex items-center gap-1">
                View Report <ArrowRight className="w-4 h-4" />
              </button>
            }
          />
          <div className="p-6 grid grid-cols-2 gap-8">
            {/* Chart 1: Supplier Tiers */}
            <div className="h-64">
              <h4 className="text-sm font-medium text-slate-500 mb-4 text-center">供应商分级结构</h4>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={supplierTierData}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {supplierTierData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex justify-center gap-4 text-xs text-slate-600 mt-2">
                 <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-brand-500"></div>Strategic</div>
                 <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-brand-400"></div>Core</div>
                 <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-slate-400"></div>Standard</div>
              </div>
            </div>

            {/* Chart 2: Avg Score Trend */}
            <div className="h-64">
              <h4 className="text-sm font-medium text-slate-500 mb-4 text-center">平均绩效得分趋势</h4>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={performanceData}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#e83e0b" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#e83e0b" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} domain={[60, 100]} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="value" stroke="#e83e0b" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Card>

        {/* 3. 我的任务 (My Tasks) */}
        <Card className="col-span-1 flex flex-col">
          <CardHeader 
             title="我的任务 (Tasks)" 
             action={<span className="bg-brand-100 text-brand-700 text-xs font-bold px-2 py-0.5 rounded-full">4 Pending</span>}
          />
          <div className="p-0 flex-1 overflow-y-auto">
            {taskList.map((task, idx) => (
              <div key={task.id} className={cn(
                "p-4 border-b border-slate-50 hover:bg-slate-50 transition-colors cursor-pointer group",
                idx === taskList.length - 1 && "border-b-0"
              )}>
                <div className="flex justify-between items-start mb-1">
                  <span className={cn(
                    "text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border",
                    task.type === 'Approval' ? "bg-purple-50 text-purple-600 border-purple-100" :
                    task.type === 'Review' ? "bg-blue-50 text-blue-600 border-blue-100" :
                    "bg-slate-50 text-slate-500 border-slate-100"
                  )}>{task.type}</span>
                  <span className={cn(
                    "text-xs font-medium",
                    task.due === 'Today' ? "text-red-500" : "text-slate-400"
                  )}>{task.due}</span>
                </div>
                <h4 className="text-sm font-medium text-slate-900 group-hover:text-brand-600 transition-colors mb-1">
                  {task.title}
                </h4>
                <div className="flex items-center gap-2">
                   {task.status === 'High' && <AlertCircle className="w-3 h-3 text-amber-500" />}
                   <span className="text-xs text-slate-400">Assigned to you</span>
                </div>
              </div>
            ))}
          </div>
          <div className="p-3 border-t border-slate-100 text-center">
            <button className="text-xs font-medium text-slate-500 hover:text-brand-600">View All Tasks</button>
          </div>
        </Card>
      </div>

      {/* 4. 异常看板 (Exception Dashboard) */}
      <Card className="mt-6 border-l-4 border-l-red-500">
        <CardHeader 
           title="风险与异常预警 (Risk Radar)" 
           action={<button className="p-1 hover:bg-slate-100 rounded"><MoreHorizontal className="w-5 h-5 text-slate-400" /></button>}
        />
        <div className="p-0">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-3 font-medium">供应商</th>
                <th className="px-6 py-3 font-medium">风险事项</th>
                <th className="px-6 py-3 font-medium">等级</th>
                <th className="px-6 py-3 font-medium text-right">操作</th>
              </tr>
            </thead>
            <tbody>
              {riskList.map((risk, idx) => (
                <tr key={risk.id} className="border-b border-slate-50 hover:bg-red-50/30 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-900">{risk.supplier}</td>
                  <td className="px-6 py-4 text-slate-600 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-red-500" />
                    {risk.issue}
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2 py-1 rounded-full text-xs font-medium",
                      risk.level === 'High' ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-700"
                    )}>
                      {risk.level}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-brand-600 hover:text-brand-700 font-medium text-xs">处理</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
