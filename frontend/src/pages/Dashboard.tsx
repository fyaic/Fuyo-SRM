import { 
  TrendingUp, 
  TrendingDown,
  AlertCircle, 
  MoreHorizontal,
  ArrowRight,
  Wallet
} from 'lucide-react';
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  BarChart,
  Bar
} from 'recharts';
import { cn } from '../lib/utils';
import { useNavigate } from 'react-router-dom';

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

const taskList = [
  { id: 1, title: "审核 '宁波港通' 准入申请", type: "Approval", due: "Today", status: "High", supplierId: 'SUP-2024-004', targetTab: 'asset' },
  { id: 2, title: "填写 '美森轮船' Q1 绩效评估", type: "Review", due: "Tomorrow", status: "Medium", supplierId: 'SUP-2024-001', targetTab: 'performance' },
  { id: 3, title: "更新 '中欧班列' 2026 合同归档", type: "Doc", due: "Feb 10", status: "Low", supplierId: 'SUP-2024-003', targetTab: 'contract' },
  { id: 4, title: "跟进 '盐田堆场' 异常处理结果", type: "Follow-up", due: "Feb 12", status: "High", supplierId: 'SUP-2024-002', targetTab: 'engagement' },
];

const riskList = [
  { id: 1, supplier: "Global Link Logistics", issue: "资质 'NVOCC' 即将过期 (15天)", level: "High" },
  { id: 2, supplier: "Speedy Trucking", issue: "上月准时率低于 85%", level: "Medium" },
  { id: 3, supplier: "Euro Rail", issue: "单一资源依赖度 > 90%", level: "High" },
];

const devFunnelData = [
  { name: '潜在寻源 (Sourcing)', value: 24, fill: '#94a3b8' },
  { name: '初步审核 (Audited)', value: 12, fill: '#60a5fa' },
  { name: '正式准入 (Onboarded)', value: 4, fill: '#10b981' },
];

export function Dashboard() {
  const navigate = useNavigate();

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
        
        {/* 2. 异常看板 (Exception Dashboard) */}
        <Card className="col-span-2 border-l-4 border-l-red-500">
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
                {riskList.map((risk) => (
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

        {/* 3. 我的任务 (My Tasks) */}
        <Card className="col-span-1 flex flex-col">
          <CardHeader 
             title="我的任务 (Tasks)" 
             action={<span className="bg-brand-100 text-brand-700 text-xs font-bold px-2 py-0.5 rounded-full">4 Pending</span>}
          />
          <div className="p-0 flex-1 overflow-y-auto">
            {taskList.map((task, idx) => (
              <div 
                key={task.id} 
                onClick={() => navigate(`/supplier-profile/${task.supplierId}?tab=${task.targetTab}`)}
                className={cn(
                  "p-4 border-b border-slate-50 hover:bg-slate-50 transition-colors cursor-pointer group",
                  idx === taskList.length - 1 && "border-b-0"
                )}
              >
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

      {/* 3.5 Global Visit Calendar */}
      <Card className="mt-6">
        <CardHeader 
          title="全域拜访日历 (Global Visit Calendar)" 
          action={
            <div className="flex items-center gap-4">
               <div className="flex gap-3 text-xs">
                 <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-blue-500"></div> 计划中 (Planned)</span>
                 <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-emerald-500"></div> 已完成 (Completed)</span>
               </div>
               <select className="text-xs border-slate-200 rounded-lg py-1.5 px-2 bg-slate-50">
                 <option>2024年 3月 (March)</option>
               </select>
            </div>
          }
        />
        <div className="p-6">
           <div className="grid grid-cols-7 bg-slate-200 gap-px border border-slate-200 rounded-lg overflow-hidden">
             {['周日 (Sun)', '周一 (Mon)', '周二 (Tue)', '周三 (Wed)', '周四 (Thu)', '周五 (Fri)', '周六 (Sat)'].map(day => (
               <div key={day} className="bg-slate-50 p-3 text-center text-xs font-semibold text-slate-500">
                 {day}
               </div>
             ))}
             
             {/* Mock Calendar Days (35 slots) */}
             {Array.from({length: 35}).map((_, i) => {
                const date = i - 4; // Mock offset
                const day = date > 0 && date <= 31 ? date : '';
                const isCurrentMonth = date > 0 && date <= 31;
                
                // Mock Events
                const events = [];
                if (day === 5) events.push({ type: 'done', title: 'Dinner: James Smith' });
                if (day === 15) events.push({ type: 'done', title: 'Review: Linda Chen' });
                if (day === 22) events.push({ type: 'plan', title: 'QBR: Ningbo Port' });
                if (day === 24) events.push({ type: 'plan', title: 'Visit: Maersk' });
                
                return (
                  <div key={i} className={cn(
                    "bg-white min-h-[100px] p-2 transition-colors relative",
                    isCurrentMonth ? "hover:bg-slate-50" : "bg-slate-50/50"
                  )}>
                    <span className={cn(
                      "text-xs font-medium block mb-1", 
                      isCurrentMonth ? "text-slate-700" : "text-slate-300"
                    )}>{day}</span>
                    
                    <div className="space-y-1">
                      {events.map((evt, idx) => (
                        <div key={idx} className={cn(
                          "px-1.5 py-1 rounded text-[10px] truncate border",
                          evt.type === 'plan' ? "bg-blue-50 text-blue-700 border-blue-100" : "bg-emerald-50 text-emerald-700 border-emerald-100"
                        )}>
                          {evt.title}
                        </div>
                      ))}
                    </div>
                  </div>
                )
             })}
           </div>
        </div>
      </Card>

      {/* 4. 绩效看板 (Performance Dashboard) */}
      <Card className="mt-6">
          <CardHeader 
            title="我的个人绩效 (My Performance)" 
            action={
              <button className="text-sm text-brand-600 hover:underline flex items-center gap-1">
                View Report <ArrowRight className="w-4 h-4" />
              </button>
            }
          />
          <div className="p-6 grid grid-cols-2 gap-8">
            
            {/* Left: Supplier Development Funnel */}
            <div className="h-64">
              <h4 className="text-sm font-medium text-slate-500 mb-4 flex items-center gap-2">
                 <div className="w-1 h-4 bg-brand-500 rounded-full"></div>
                 新供应商开发漏斗 (Dev Funnel)
              </h4>
              <ResponsiveContainer width="100%" height="90%">
                <BarChart
                  layout="vertical"
                  data={devFunnelData}
                  margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                  <XAxis type="number" hide />
                  <YAxis 
                    dataKey="name" 
                    type="category" 
                    width={120} 
                    tick={{fontSize: 12, fill: '#64748b'}} 
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip 
                    cursor={{fill: '#f8fafc'}}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={24}>
                    {devFunnelData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Right: Key Targets Progress */}
            <div className="h-64 flex flex-col justify-center space-y-6 pl-4 border-l border-slate-100">
               <h4 className="text-sm font-medium text-slate-500 mb-0 flex items-center gap-2">
                 <div className="w-1 h-4 bg-emerald-500 rounded-full"></div>
                 核心指标达成 (Key KPI Targets)
              </h4>
              
              {/* Metric 1: Cost Savings */}
              <div>
                <div className="flex justify-between items-end mb-2">
                  <span className="text-sm font-medium text-slate-700">💰 年度降本 (Cost Savings)</span>
                  <span className="text-sm font-bold text-slate-900">¥1.35M <span className="text-xs font-normal text-slate-400">/ 3.0M</span></span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5">
                  <div className="bg-emerald-500 h-2.5 rounded-full" style={{ width: '45%' }}></div>
                </div>
                <p className="text-xs text-slate-400 mt-1 text-right">45% Achieved</p>
              </div>

              {/* Metric 2: Visit Compliance */}
              <div>
                <div className="flex justify-between items-end mb-2">
                  <span className="text-sm font-medium text-slate-700">🤝 拜访计划 (Visit Compliance)</span>
                  <span className="text-sm font-bold text-slate-900">17 <span className="text-xs font-normal text-slate-400">/ 20 Visits</span></span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5">
                  <div className="bg-blue-500 h-2.5 rounded-full" style={{ width: '85%' }}></div>
                </div>
                <p className="text-xs text-slate-400 mt-1 text-right">85% On Track</p>
              </div>

              {/* Metric 3: Risk Mitigation */}
              <div>
                <div className="flex justify-between items-end mb-2">
                  <span className="text-sm font-medium text-slate-700">🛡️ 风险处置 (Risk Mitigation)</span>
                  <span className="text-sm font-bold text-slate-900">2 <span className="text-xs font-normal text-slate-400">/ 2 Cases</span></span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5">
                  <div className="bg-amber-500 h-2.5 rounded-full" style={{ width: '100%' }}></div>
                </div>
                <p className="text-xs text-slate-400 mt-1 text-right">100% Resolved</p>
              </div>

            </div>
          </div>
      </Card>
    </div>
  );
}
