import { useState } from 'react';
import { 
  AlertCircle, 
  MoreHorizontal,
  Plus,
  ArrowRight,
  X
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

const initialTaskList = [
  { id: 1, title: "审核 '宁波港通' 准入申请", type: "Approval", due: "Today", status: "High", supplierId: 'SUP-2024-004', targetTab: 'asset', action: 'verify', assignee: "Tommy", source: "System" },
  { id: 2, title: "填写 '美森轮船' Q1 绩效评估", type: "Review", due: "Tomorrow", status: "Medium", supplierId: 'SUP-2024-001', targetTab: 'performance', action: 'score_modal', assignee: "Tommy", source: "System" },
  { id: 3, title: "更新 '中欧班列' 2026 合同归档", type: "Doc", due: "Feb 10", status: "Low", supplierId: 'SUP-2024-003', targetTab: 'contract', action: '', assignee: "Sarah", source: "System" },
  { id: 4, title: "跟进 '盐田堆场' 异常处理结果", type: "Follow-up", due: "Feb 12", status: "High", supplierId: 'SUP-2024-002', targetTab: 'engagement', action: 'log_modal', assignee: "Tommy", source: "System" },
];

const riskList = [
  { id: 1, supplier: "Global Link Logistics", issue: "资质 'NVOCC' 即将过期 (15天)", level: "High" },
  { id: 2, supplier: "Speedy Trucking", issue: "上月准时率低于 85%", level: "Medium" },
  { id: 3, supplier: "Euro Rail", issue: "单一资源依赖度 > 90%", level: "High" },
];

const devFunnelData = [
  { name: '潜在寻源', value: 24, fill: '#94a3b8' },
  { name: '初步审核', value: 12, fill: '#60a5fa' },
  { name: '正式准入', value: 4, fill: '#10b981' },
];

export function Dashboard() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState(initialTaskList);
  const [isAddTaskOpen, setIsAddTaskOpen] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', due: '', status: 'Medium' });

  const handleAddTask = () => {
    if (!newTask.title) return;
    const task = {
      id: tasks.length + 1,
      title: newTask.title,
      type: "Personal",
      due: newTask.due || "No Date",
      status: newTask.status,
      supplierId: '',
      targetTab: '',
      assignee: "Me",
      source: "Personal"
    };
    // @ts-ignore
    setTasks([task, ...tasks]);
    setIsAddTaskOpen(false);
    setNewTask({ title: '', due: '', status: 'Medium' });
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      
      <div className="space-y-6">
        
        {/* 2. 异常看板 */}
        <Card className="border-t-4 border-t-red-500">
          <CardHeader 
             title="异常看板" 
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
                    <td className="px-6 py-4 font-bold text-slate-900">{risk.supplier}</td>
                    <td className="px-6 py-4 text-slate-600 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-red-500" />
                      {risk.issue}
                    </td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "px-2 py-1 rounded border text-xs font-bold",
                        risk.level === 'High' ? "bg-red-50 text-red-700 border-red-100" : "bg-amber-50 text-amber-700 border-amber-100"
                      )}>
                        {risk.level}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-brand-600 hover:text-brand-700 font-medium text-xs hover:underline">处理</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

      <div className="grid grid-cols-2 gap-6">
        {/* 3. 我的任务 */}
        <Card className="flex flex-col border-t-4 border-t-blue-500 relative h-[400px]">
          <CardHeader 
             title="我的任务" 
             action={
               <div className="flex items-center gap-2">
                 <span className="bg-brand-100 text-brand-700 text-xs font-bold px-2 py-0.5 rounded-full">{tasks.length} Pending</span>
                 <button 
                   onClick={() => setIsAddTaskOpen(true)}
                   className="p-1 hover:bg-slate-100 rounded text-slate-500 hover:text-brand-600 transition-colors"
                   title="Add Personal Task"
                 >
                   <Plus className="w-4 h-4" />
                 </button>
               </div>
             }
          />
          <div className="p-0 flex-1 overflow-y-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className="px-4 py-3 font-medium">任务</th>
                  <th className="px-4 py-3 font-medium text-right">截止</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {tasks.map((task) => (
                  <tr 
                    key={task.id} 
                    onClick={() => {
                      if (task.supplierId) {
                        // @ts-ignore
                        const actionParam = task.action ? `&action=${task.action}` : '';
                        navigate(`/supplier-profile/${task.supplierId}?tab=${task.targetTab}${actionParam}`);
                      }
                    }}
                    className={cn(
                      "hover:bg-slate-50 transition-colors group",
                      task.supplierId ? "cursor-pointer" : "cursor-default"
                    )}
                  >
                    <td className="px-4 py-3">
                       <div className="flex items-start gap-2">
                         <div className={cn(
                           "mt-0.5 w-1.5 h-1.5 rounded-full flex-shrink-0",
                           task.status === 'High' ? "bg-red-500" : task.status === 'Medium' ? "bg-amber-500" : "bg-slate-300"
                         )} />
                         <div>
                           <div className="font-medium text-slate-900 group-hover:text-brand-600 transition-colors line-clamp-1" title={task.title}>
                             {task.title}
                           </div>
                           <div className="flex items-center gap-2 mt-1">
                             {task.source === 'Personal' ? (
                               <span className="text-[10px] font-bold px-1.5 py-0.5 rounded border bg-amber-50 text-amber-700 border-amber-100">
                                 Personal
                               </span>
                             ) : (
                               <span className={cn(
                                 "text-[10px] font-bold px-1.5 py-0.5 rounded border",
                                 task.type === 'Approval' ? "bg-purple-50 text-purple-600 border-purple-100" :
                                 task.type === 'Review' ? "bg-blue-50 text-blue-600 border-blue-100" :
                                 "bg-slate-50 text-slate-500 border-slate-100"
                               )}>
                                 {task.type}
                               </span>
                             )}
                             <span className="text-[10px] text-slate-400">{task.assignee}</span>
                           </div>
                         </div>
                       </div>
                    </td>
                    <td className="px-4 py-3 text-right align-top">
                      <span className={cn(
                        "text-xs font-bold",
                        task.due === 'Today' ? "text-red-500" : "text-slate-400"
                      )}>{task.due}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-3 border-t border-slate-100 text-center mt-auto">
            <button 
              className="text-xs font-medium text-slate-500 hover:text-brand-600 w-full py-1"
            >
              查看全部 (View All)
            </button>
          </div>

          {/* Add Task Modal (Inline Absolute) */}
          {isAddTaskOpen && (
            <div className="absolute inset-0 bg-white z-10 flex flex-col p-4 animate-in fade-in zoom-in-95 duration-200">
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-bold text-slate-900">新增个人任务</h4>
                <button onClick={() => setIsAddTaskOpen(false)} className="text-slate-400 hover:text-slate-600">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-4 flex-1">
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">任务标题 (Title)</label>
                  <input 
                    type="text" 
                    value={newTask.title}
                    onChange={e => setNewTask({...newTask, title: e.target.value})}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                    placeholder="例如: 联系 James 确认 Q3 报价"
                    autoFocus
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">截止日期 (Due Date)</label>
                    <input 
                      type="text" 
                      value={newTask.due}
                      onChange={e => setNewTask({...newTask, due: e.target.value})}
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                      placeholder="例如: 明天"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">优先级 (Priority)</label>
                    <select 
                      value={newTask.status}
                      onChange={e => setNewTask({...newTask, status: e.target.value})}
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
                    >
                      <option value="High">高 (High)</option>
                      <option value="Medium">中 (Medium)</option>
                      <option value="Low">低 (Low)</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="mt-auto pt-4 border-t border-slate-100 flex justify-end gap-2">
                <button 
                  onClick={() => setIsAddTaskOpen(false)}
                  className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded"
                >
                  取消
                </button>
                <button 
                  onClick={handleAddTask}
                  disabled={!newTask.title}
                  className="px-3 py-1.5 text-xs font-medium text-white bg-brand-600 hover:bg-brand-700 rounded disabled:opacity-50"
                >
                  确认添加
                </button>
              </div>
            </div>
          )}
        </Card>

        {/* 3.5 Global Visit Calendar - Moved next to Tasks */}
        <Card className="h-[400px] flex flex-col">
          <CardHeader 
            title="全域拜访日历" 
            action={
              <div className="flex items-center gap-4">
                 <div className="flex gap-3 text-xs">
                   <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-blue-500"></div> 计划中</span>
                   <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-emerald-500"></div> 已完成</span>
                 </div>
                 <select className="text-xs border-slate-200 rounded-lg py-1.5 px-2 bg-slate-50">
                   <option>2024年 3月</option>
                 </select>
              </div>
            }
          />
          <div className="p-6 flex-1 overflow-hidden">
             <div className="grid grid-cols-7 bg-slate-200 gap-px border border-slate-200 rounded-lg overflow-hidden h-full">
               {['周日', '周一', '周二', '周三', '周四', '周五', '周六'].map(day => (
                 <div key={day} className="bg-slate-50 p-2 text-center text-[10px] font-semibold text-slate-500 h-8 flex items-center justify-center">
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
                  if (day === 5) events.push({ type: 'done', title: 'Dinner: James' });
                  if (day === 15) events.push({ type: 'done', title: 'Review: Linda' });
                  if (day === 22) events.push({ type: 'plan', title: 'QBR: Ningbo' });
                  if (day === 24) events.push({ type: 'plan', title: 'Visit: Maersk' });
                  
                  return (
                    <div key={i} className={cn(
                      "bg-white p-1 transition-colors relative flex flex-col",
                      isCurrentMonth ? "hover:bg-slate-50" : "bg-slate-50/50"
                    )}>
                      <span className={cn(
                        "text-[10px] font-medium block mb-0.5", 
                        isCurrentMonth ? "text-slate-700" : "text-slate-300"
                      )}>{day}</span>
                      
                      <div className="space-y-0.5 flex-1 overflow-y-auto custom-scrollbar">
                        {events.map((evt, idx) => (
                          <div key={idx} className={cn(
                            "px-1 py-0.5 rounded text-[8px] truncate border leading-none",
                            evt.type === 'plan' ? "bg-blue-50 text-blue-700 border-blue-100" : "bg-emerald-50 text-emerald-700 border-emerald-100"
                          )} title={evt.title}>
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
      </div>
      </div>

      {/* 4. 绩效看板 (Performance Dashboard) - Moved above Calendar */}
      <Card className="mt-6">
          <CardHeader 
            title="我的个人绩效" 
            action={
              <button className="text-sm text-brand-600 hover:underline flex items-center gap-1">
                View Report <ArrowRight className="w-4 h-4" />
              </button>
            }
          />
          <div className="p-6 grid grid-cols-2 gap-8">
            
            {/* Left: Supplier Development Funnel */}
            <div className="h-48 flex flex-col space-y-4">
              <h4 className="text-sm font-medium text-slate-500 flex items-center gap-2">
                 <div className="w-1 h-4 bg-brand-500 rounded-full"></div>
                 新供应商开发漏斗
              </h4>
              <div className="flex-1 min-h-0">
                <ResponsiveContainer width="100%" height="100%">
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
            </div>

            {/* Right: Key Targets Progress */}
            <div className="h-48 flex flex-col space-y-3 pl-4 border-l border-slate-100 overflow-hidden">
               <h4 className="text-sm font-medium text-slate-500 flex items-center gap-2 mb-1">
                 <div className="w-1 h-4 bg-emerald-500 rounded-full"></div>
                 核心指标达成
              </h4>
              
              {/* Metric 1: Cost Savings */}
              <div>
                <div className="flex justify-between items-end mb-1">
                  <span className="text-sm font-medium text-slate-700">💰 年度降本</span>
                  <span className="text-sm font-bold text-slate-900">¥1.35M <span className="text-xs font-normal text-slate-400">/ 3.0M</span></span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-4 relative">
                  <div className="bg-emerald-500 h-4 rounded-full flex items-center justify-end px-2" style={{ width: '45%' }}>
                    <span className="text-[10px] text-white font-medium leading-none">45% 达成</span>
                  </div>
                </div>
              </div>

              {/* Metric 2: Visit Compliance */}
              <div>
                <div className="flex justify-between items-end mb-1">
                  <span className="text-sm font-medium text-slate-700">🤝 拜访计划</span>
                  <span className="text-sm font-bold text-slate-900">17 <span className="text-xs font-normal text-slate-400">/ 20 Visits</span></span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-4 relative">
                  <div className="bg-blue-500 h-4 rounded-full flex items-center justify-end px-2" style={{ width: '85%' }}>
                     <span className="text-[10px] text-white font-medium leading-none">85% 正常</span>
                  </div>
                </div>
              </div>

              {/* Metric 3: Risk Mitigation */}
              <div>
                <div className="flex justify-between items-end mb-1">
                  <span className="text-sm font-medium text-slate-700">🛡️ 风险处置</span>
                  <span className="text-sm font-bold text-slate-900">2 <span className="text-xs font-normal text-slate-400">/ 2 Cases</span></span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-4 relative">
                  <div className="bg-amber-500 h-4 rounded-full flex items-center justify-end px-2" style={{ width: '100%' }}>
                     <span className="text-[10px] text-white font-medium leading-none">100% 已解决</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
      </Card>
    </div>
  );
}
