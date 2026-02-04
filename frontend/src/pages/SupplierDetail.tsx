import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { 
  Building2, 
  MapPin, 
  Globe, 
  Phone, 
  Mail, 
  Tag, 
  TrendingUp, 
  ShieldCheck, 
  AlertTriangle,
  History,
  UserCheck,
  Briefcase,
  Network,
  Settings,
  CheckCircle2,
  Circle,
  ArrowRight,
  FileText,
  CreditCard,
  Lightbulb,
  MessageSquare,
  BarChart2,
  Calendar,
  Flag,
  Users
} from 'lucide-react';
import { cn } from '../lib/utils';
import { SUPPLIERS, DICTIONARIES } from '../data/mockData';

// --- UI Components for this page ---
const Card = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={cn("bg-white border border-slate-200 rounded-xl shadow-sm", className)}>
    {children}
  </div>
);

const Badge = ({ children, variant = 'default' }: { children: React.ReactNode; variant?: 'default' | 'outline' | 'brand' | 'success' | 'warning' | 'purple' }) => {
  const styles = {
    default: "bg-slate-100 text-slate-700",
    outline: "border border-slate-200 text-slate-600",
    brand: "bg-brand-50 text-brand-700 border border-brand-100",
    success: "bg-emerald-50 text-emerald-700 border border-emerald-100",
    warning: "bg-amber-50 text-amber-700 border border-amber-100",
    purple: "bg-purple-50 text-purple-700 border border-purple-100",
  };
  return (
    <span className={cn("px-2.5 py-0.5 rounded-full text-xs font-medium", styles[variant])}>
      {children}
    </span>
  );
};

// --- Mock Data Helpers ---
const decisionChain = [
  { 
    id: 1, 
    name: "James Smith", 
    title: "GM (General Manager)", 
    layer: "Decision", 
    role: "Decision Maker", 
    affinity: 3, 
    tags: ["看重长期规划", "高尔夫爱好者"],
    conquestRecord: "2023 Q4 拜访达成年度框架意向",
    resources: ["年度合约签署权"]
  },
  { 
    id: 2, 
    name: "Linda Chen", 
    title: "Ops Director", 
    layer: "Execution",
    role: "Influencer", 
    affinity: 5, 
    tags: ["极度专业", "讨厌迟到", "痛恨半夜打电话"],
    resources: ["旺季保舱权 (50 TEU/w)"]
  },
  { 
    id: 3, 
    name: "Mike Wang", 
    title: "Booking Manager", 
    layer: "Operation",
    role: "Executor", 
    affinity: 4, 
    tags: ["响应快", "喜欢喝咖啡"],
    resources: ["每日放舱操作"]
  }
];

const engagementLogs = [
  {
    id: 1,
    date: '2024-02-01',
    type: 'Business',
    title: 'Q1 季度业务回顾会议',
    content: '回顾了 Q1 的货量表现，对方承诺在 Q2 旺季给予额外 20% 的舱位支持。',
    outcome: '锁定 Q2 舱位增量',
    sentiment: 'Positive',
    author: 'Tommy'
  },
  {
    id: 2,
    date: '2024-01-15',
    type: 'Decision',
    title: 'James Smith 私人午宴',
    content: '了解了对方集团最新的战略方向，James 提到可能会在越南增加新航线。',
    outcome: '获取越南航线内幕信息',
    sentiment: 'Neutral',
    author: 'Sarah'
  }
];

export function SupplierDetail() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState<'asset' | 'contract' | 'engagement' | 'performance'>('asset');
  
  // Find supplier from mock data (default to first if not found for demo purposes)
  const supplier = SUPPLIERS.find(s => s.id === id) || SUPPLIERS[0];

  if (!supplier) {
    return <div className="p-8 text-center text-slate-500">Supplier not found</div>;
  }

  const getTierInfo = (tierId: string) => {
    return DICTIONARIES.tiers.find(t => t.id === tierId);
  };
  const tierInfo = getTierInfo(supplier.tier);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      
      {/* 1. Header Section: Identity & Status */}
      <Card className="p-6">
        <div className="flex justify-between items-start mb-6">
          <div className="flex gap-5">
            <div className="w-20 h-20 bg-slate-100 rounded-lg border border-slate-200 flex items-center justify-center text-2xl font-bold text-slate-500">
              {supplier.code.split('-')[1]}
            </div>
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-2xl font-bold text-slate-900">{supplier.name}</h1>
              </div>
              <p className="text-slate-500 mb-3">Local Name: {supplier.name}</p>
              <div className="flex items-center gap-2">
                {supplier.tags?.map(tag => (
                  <Badge key={tag} variant="outline">#{tag}</Badge>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-4 gap-4 border-t border-slate-100 pt-6">
          <div className="px-4 border-r border-slate-100">
             <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Supplier Level</p>
             <div className="flex items-center gap-2">
               <span className={cn(
                 "text-lg font-bold px-2 py-0.5 rounded",
                 tierInfo?.color || "bg-slate-100 text-slate-700"
               )}>
                 {tierInfo?.level || 'N/A'}
               </span>
               <span className="text-sm text-slate-600 font-medium truncate">
                 {tierInfo?.label?.split(' ')[0] || supplier.tier}
               </span>
             </div>
          </div>
          
          <div className="px-4 border-r border-slate-100">
             <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Supplier Code</p>
             <div className="flex items-center gap-2">
               <span className="text-lg font-bold font-mono text-slate-700">
                 {supplier.code}
               </span>
             </div>
          </div>

          <div className="px-4 border-r border-slate-100">
            <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Total Spend</p>
            <p className="text-xl font-bold text-slate-900">¥ 12,450,000</p>
          </div>

          <div className="px-4">
            <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Performance</p>
            <div className="flex items-center gap-2 text-emerald-600">
              <span className="text-xl font-bold">{supplier.systemScore || '-'}</span>
              <div className="flex items-center text-xs bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100">
                <TrendingUp className="w-3 h-3 mr-1" />
                <span>Top 10%</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* 2. Tabs Navigation (Centers) */}
      <div className="border-b border-slate-200">
        <nav className="flex gap-8">
          {[
            { id: 'asset', label: '资产建档中心 (Asset Builder)', icon: Building2 },
            { id: 'contract', label: '契约与规则中心 (Contract Hub)', icon: FileText },
            { id: 'engagement', label: '动态经营中心 (Engagement Hub)', icon: Network },
            { id: 'performance', label: '绩效管理中心 (Performance Hub)', icon: BarChart2 },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "pb-4 pt-2 flex items-center gap-2 text-sm font-medium border-b-2 transition-colors",
                activeTab === tab.id
                  ? "border-brand-500 text-brand-600"
                  : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
              )}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* 3. Tab Content */}
      <div className="min-h-[400px]">
        
        {/* === TAB 1: ASSET BUILDER === */}
        {activeTab === 'asset' && (
          <div className="space-y-8">
            {/* 1.1 Identity */}
            <section>
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <div className="w-1 h-6 bg-brand-500 rounded-full" />
                基础画像 (Identity)
              </h3>
              <div className="grid grid-cols-3 gap-6">
                <Card className="col-span-2 p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-6 text-sm">
                    <div>
                      <label className="block text-slate-500 mb-1">注册地址</label>
                      <p className="text-slate-900">上海市虹口区东大名路100号</p>
                    </div>
                    <div>
                      <label className="block text-slate-500 mb-1">统一社会信用代码</label>
                      <p className="text-slate-900 font-mono">91310000607XXXXXX</p>
                    </div>
                    <div>
                      <label className="block text-slate-500 mb-1">成立日期</label>
                      <p className="text-slate-900">2005-08-15</p>
                    </div>
                    <div>
                      <label className="block text-slate-500 mb-1">企业性质</label>
                      <p className="text-slate-900">外商独资</p>
                    </div>
                  </div>
                  <div className="pt-6 border-t border-slate-100">
                    <h4 className="font-medium text-slate-900 mb-4">联系方式</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-sm text-slate-600">
                        <MapPin className="w-4 h-4 text-slate-400" />
                        <span>上海市虹口区东大名路100号20楼</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm text-slate-600">
                        <Globe className="w-4 h-4 text-slate-400" />
                        <a href="#" className="text-brand-600 hover:underline">www.matson.com</a>
                      </div>
                      <div className="flex items-center gap-3 text-sm text-slate-600">
                        <Phone className="w-4 h-4 text-slate-400" />
                        <span>+86 21 6323 xxxx</span>
                      </div>
                    </div>
                  </div>
                </Card>
                <Card className="col-span-1 p-6">
                  <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-brand-500" />
                    资质与合规
                  </h3>
                  <div className="space-y-4">
                    <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-lg flex items-start gap-3">
                      <div className="w-2 h-2 mt-2 rounded-full bg-emerald-500" />
                      <div>
                        <p className="text-sm font-medium text-emerald-900">NVOCC 资质</p>
                        <p className="text-xs text-emerald-700">有效期至: 2028-12-31</p>
                      </div>
                    </div>
                    <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg flex items-start gap-3">
                      <div className="w-2 h-2 mt-2 rounded-full bg-slate-400" />
                      <div>
                        <p className="text-sm font-medium text-slate-900">ISO 9001</p>
                        <p className="text-xs text-slate-500">有效期至: 2025-06-30</p>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </section>

            {/* 1.2 Power Map */}
            <section>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <div className="w-1 h-6 bg-brand-500 rounded-full" />
                  决策链图谱 (Power Map)
                </h3>
                <button className="text-sm text-brand-600 font-medium hover:underline">+ 新增关键人</button>
              </div>
              <div className="grid grid-cols-1 gap-6">
                {['Decision', 'Execution', 'Operation'].map((layer) => {
                  const layerPeople = decisionChain.filter(p => p.layer === layer);
                  if (layerPeople.length === 0) return null;
                  const layerTitle = { 'Decision': '决策层', 'Execution': '执行层', 'Operation': '操作层' }[layer];
                  const layerColor = { 'Decision': 'bg-purple-50 border-purple-100 text-purple-700', 'Execution': 'bg-blue-50 border-blue-100 text-blue-700', 'Operation': 'bg-slate-50 border-slate-100 text-slate-700' }[layer]; // Fixed syntax here

                  return (
                    <div key={layer} className="relative pl-6 border-l-2 border-slate-100">
                      <span className={cn("absolute -left-3 top-0 px-2 py-0.5 text-xs font-bold rounded border bg-white", layerColor)}>
                        {layerTitle}
                      </span>
                      <div className="grid grid-cols-2 gap-4 pt-4">
                        {layerPeople.map((person) => (
                          <div key={person.id} className="group flex items-start gap-4 p-4 rounded-xl border border-slate-200 bg-white hover:border-brand-200 transition-all">
                            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold border border-slate-200">
                              {person.name.charAt(0)}
                            </div>
                            <div className="flex-1">
                              <div className="flex justify-between">
                                <h4 className="font-bold text-slate-900">{person.name}</h4>
                                <div className="flex gap-1">
                                  {[...Array(5)].map((_, i) => (
                                    <div key={i} className={cn("w-1.5 h-1.5 rounded-full", i < person.affinity ? "bg-amber-400" : "bg-slate-200")} />
                                  ))}
                                </div>
                              </div>
                              <p className="text-xs text-slate-500 mb-2">{person.title}</p>
                              <div className="flex flex-wrap gap-1">
                                {person.tags.map(tag => (
                                  <span key={tag} className="text-[10px] text-slate-500 bg-slate-50 px-1.5 py-0.5 rounded border border-slate-100">{tag}</span>
                                ))}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* === TAB 2: CONTRACT HUB === */}
        {activeTab === 'contract' && (
          <div className="space-y-8">
            <div className="grid grid-cols-2 gap-6">
              {/* Financial 4D Model */}
              <Card className="p-6 space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-brand-500" />
                    财务付款 4 维模型 (Financial Payment 4D Model)
                  </h3>
                  <span className="text-xs font-mono text-slate-400">Ref: Doc-06</span>
                </div>
                
                <div className="space-y-4">
                  {/* Visual Formula */}
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                    <div className="grid grid-cols-7 items-center text-sm text-slate-600 mb-4">
                      {/* 1. Interval */}
                      <div className="col-span-2 flex flex-col items-center gap-1">
                        <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">1</span>
                        <span className="text-xs font-medium">计算区间 (Interval)</span>
                      </div>
                      <div className="flex justify-center"><ArrowRight className="w-4 h-4 text-slate-300" /></div>
                      
                      {/* 2. Anchor */}
                      <div className="col-span-2 flex flex-col items-center gap-1">
                        <span className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold">2</span>
                        <span className="text-xs font-medium">计算节点 (Anchor)</span>
                      </div>
                      <div className="flex justify-center"><ArrowRight className="w-4 h-4 text-slate-300" /></div>

                      {/* 3. Credit Period */}
                      <div className="col-span-1 flex flex-col items-center gap-1">
                        <span className="w-6 h-6 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-xs font-bold">3</span>
                        <span className="text-xs font-medium">账期</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                       <div className="flex-1 p-2 bg-white rounded border border-slate-200 font-mono text-sm text-center text-slate-700 shadow-sm">
                         {supplier.financial.interval}
                       </div>
                       <span className="text-slate-400 font-bold">+</span>
                       <div className="flex-1 p-2 bg-white rounded border border-slate-200 font-mono text-sm text-center text-slate-700 shadow-sm">
                         {supplier.financial.anchor}
                       </div>
                       <span className="text-slate-400 font-bold">+</span>
                       <div className="flex-1 p-2 bg-white rounded border border-slate-200 font-mono text-sm text-center text-slate-700 shadow-sm">
                         {supplier.financial.period} Days
                       </div>
                    </div>
                  </div>
                  
                  {/* 4. Conditions */}
                  <div className="p-3 bg-amber-50 rounded-lg border border-amber-100 flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center text-xs font-bold mt-0.5 flex-shrink-0">4</div>
                    <div>
                      <span className="block text-xs font-bold text-amber-800 mb-1">附加条件 (Conditions)</span>
                      <ul className="text-xs text-amber-700 list-disc list-inside space-y-0.5">
                        <li>需见提单复印件 (Copy of BL required)</li>
                        <li>单笔订单金额 &lt; ¥500,000</li>
                      </ul>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm pt-2 border-t border-slate-100">
                    <div className="p-3 rounded-lg bg-slate-50">
                      <span className="block text-xs text-slate-500 mb-1">现金流出预估 (Estimated Payout)</span>
                      <span className="font-bold text-slate-900 font-mono">
                        {supplier.financial.anchor} + {supplier.financial.period} Days
                      </span>
                    </div>
                    <div className="p-3 rounded-lg bg-slate-50">
                      <span className="block text-xs text-slate-500 mb-1">信用额度 (Credit Limit)</span>
                      <span className="font-bold text-slate-900">¥ 500,000</span>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Ops DNA */}
              <Card className="p-6 space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-brand-500" />
                    操作指引 (Ops DNA)
                  </h3>
                  <div className="flex items-center gap-2 px-2 py-1 bg-emerald-50 border border-emerald-100 rounded text-xs font-medium text-emerald-700">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    已同步至 OMS 下单台
                  </div>
                </div>
                
                {supplier.opsGuide ? (
                  <div className="space-y-4">
                    {/* Cutoff Time */}
                    <div className="flex items-start gap-3 p-3 bg-red-50 border border-red-100 rounded-lg">
                      <div className="mt-0.5 px-2 py-0.5 bg-red-100 text-red-700 rounded text-xs font-bold whitespace-nowrap">
                        [截单时间]
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {supplier.opsGuide.cutoffTime}
                      </p>
                    </div>

                    {/* Booking Requirements */}
                    <div className="flex items-start gap-3 p-3 bg-blue-50 border border-blue-100 rounded-lg">
                      <div className="mt-0.5 px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs font-bold whitespace-nowrap">
                        [打单要求]
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {supplier.opsGuide.bookingReq}
                      </p>
                    </div>

                    {/* Prohibitions */}
                    <div className="flex items-start gap-3 p-3 bg-slate-50 border border-slate-100 rounded-lg">
                      <div className="mt-0.5 px-2 py-0.5 bg-slate-200 text-slate-700 rounded text-xs font-bold whitespace-nowrap">
                        [禁忌]
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {supplier.opsGuide.prohibitions}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 text-slate-400 text-sm">
                    暂无操作指引配置
                  </div>
                )}
              </Card>
            </div>
          </div>
        )}

        {/* === TAB 3: ENGAGEMENT HUB === */}
        {activeTab === 'engagement' && (
          <div className="space-y-8">
            <div className="grid grid-cols-3 gap-6">
              
              {/* Left: Dual Logs */}
              <div className="col-span-2 space-y-6">
                <div className="flex justify-between items-center">
                   <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <History className="w-5 h-5 text-brand-500" />
                    双维动态日志 (Dual-Log)
                  </h3>
                  <div className="flex gap-2">
                    <button className="text-xs px-3 py-1.5 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 font-medium">业务维记录</button>
                    <button className="text-xs px-3 py-1.5 bg-brand-50 text-brand-600 rounded-lg hover:bg-brand-100 font-medium">决策维记录</button>
                  </div>
                </div>

                <div className="relative pl-6 border-l-2 border-slate-100 space-y-8">
                  {engagementLogs.map(log => (
                    <div key={log.id} className="relative">
                      {/* Timeline Dot */}
                      <div className={cn(
                        "absolute -left-[31px] top-1 w-4 h-4 rounded-full border-2 bg-white",
                        log.type === 'Business' ? "border-slate-300" : "border-brand-500"
                      )} />
                      
                      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                        {/* Header: Date & Type */}
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-sm font-bold text-slate-500">{log.date}</span>
                          <Badge variant={log.type === 'Business' ? 'default' : 'purple'}>{log.type}</Badge>
                          <span className="text-xs text-slate-400">Recorded by {log.author}</span>
                        </div>
                        
                        {/* Content */}
                        <h4 className="text-base font-bold text-slate-900 mb-1">{log.title}</h4>
                        <p className="text-sm text-slate-600 mb-4 leading-relaxed">{log.content}</p>
                        
                        {/* Insights (Outcomes) */}
                        <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                           <div className="flex items-start gap-2 mb-2">
                             <Lightbulb className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                             <div>
                               <span className="text-xs font-bold text-slate-700 block mb-1">成果/发现 (Insights)</span>
                               <p className="text-xs text-slate-600">{log.outcome}</p>
                             </div>
                           </div>
                           
                           {/* Auto-Tags Demo */}
                           <div className="flex gap-2 mt-2 ml-6">
                             {log.type === 'Business' ? (
                               <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-blue-50 text-blue-600 border border-blue-100">
                                 <Tag className="w-3 h-3 mr-1" />
                                 系统动作: 自动打标 [车队外包]
                               </span>
                             ) : (
                               <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-purple-50 text-purple-600 border border-purple-100">
                                 <Users className="w-3 h-3 mr-1" />
                                 系统动作: 调整 James 影响力权重 +5%
                               </span>
                             )}
                           </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Win-Win Value Board */}
              <div className="border border-slate-200 rounded-xl shadow-sm p-6 bg-slate-50 border-orange-200">
                <h3 className="font-bold flex items-center gap-2 mb-6 text-slate-900">
                  <TrendingUp className="w-5 h-5 text-orange-500" />
                  价值共赢看板 (Win-Win Value)
                </h3>
                <div className="space-y-6">
                  <div>
                    <p className="text-xs text-slate-500 uppercase mb-2">我给他的 (Given)</p>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 bg-white rounded-lg border border-slate-100 shadow-sm">
                        <span className="block text-xl font-bold text-slate-900">¥12.4M</span>
                        <span className="text-xs text-slate-500">交易额 (YTD)</span>
                      </div>
                      <div className="p-3 bg-white rounded-lg border border-slate-100 shadow-sm">
                        <span className="block text-xl font-bold text-emerald-600">18%</span>
                        <span className="text-xs text-slate-500">毛利贡献</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="h-px bg-slate-200"></div>
                  
                  <div>
                    <p className="text-xs text-slate-500 uppercase mb-2">他给我的 (Received)</p>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 bg-white rounded-lg border border-slate-100 shadow-sm">
                        <span className="block text-xl font-bold text-slate-900">98.5%</span>
                        <span className="text-xs text-slate-500">准时履约率</span>
                      </div>
                      <div className="p-3 bg-white rounded-lg border border-slate-100 shadow-sm">
                        <span className="block text-xl font-bold text-amber-600">2</span>
                        <span className="text-xs text-slate-500">重大异常解决</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* === TAB 4: PERFORMANCE HUB === */}
        {activeTab === 'performance' && (
          <div className="space-y-8">
            <Card className="p-6">
               <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
                <BarChart2 className="w-5 h-5 text-brand-500" />
                绩效配置与表现 (Performance & Configuration)
              </h3>

              {/* Dynamic Dimensions Display */}
              <div className="mb-8">
                <h4 className="text-sm font-bold text-slate-700 mb-4">考核维度 (Dimensions)</h4>
                {!supplier.performanceConfig?.dimensions?.length ? (
                  <div className="p-4 bg-slate-50 text-slate-500 text-center rounded-lg">
                    未配置考核维度
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {supplier.performanceConfig.dimensions.map(dim => (
                      <div key={dim.id} className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                        <div className="flex justify-between items-start mb-2">
                          <span className="font-bold text-slate-700">{dim.name}</span>
                          <Badge variant="outline">{dim.weight}%</Badge>
                        </div>
                        <div className="w-full bg-slate-200 rounded-full h-1.5">
                          <div className="bg-brand-500 h-1.5 rounded-full" style={{ width: `${dim.weight}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Performance History */}
              <div className="mb-8">
                <h4 className="text-sm font-bold text-slate-700 mb-4">历史绩效表现 (Performance History)</h4>
                {!supplier.performanceHistory?.length ? (
                  <div className="p-4 bg-slate-50 text-slate-500 text-center rounded-lg">
                    暂无历史绩效记录
                  </div>
                ) : (
                  <div className="space-y-3">
                    {supplier.performanceHistory.map((history, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 bg-white border border-slate-100 rounded-lg hover:shadow-sm transition-shadow">
                        <div className="flex items-center gap-4">
                           <div className={cn(
                             "w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm",
                             history.score >= 90 ? "bg-emerald-100 text-emerald-700" :
                             history.score >= 80 ? "bg-blue-100 text-blue-700" :
                             history.score >= 60 ? "bg-amber-100 text-amber-700" :
                             "bg-red-100 text-red-700"
                           )}>
                             {history.score}
                           </div>
                           <div>
                             <div className="font-medium text-slate-900">{history.period}</div>
                             <div className="text-xs text-slate-500">{history.date} · {history.rater}</div>
                           </div>
                        </div>
                        {history.comment && (
                          <div className="text-sm text-slate-500 max-w-xs truncate hidden md:block" title={history.comment}>
                            {history.comment}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="relative pb-12">
                 <div className="absolute top-4 left-0 right-0 h-0.5 bg-slate-100" />
                 <div className="grid grid-cols-5 relative">
                   {[
                     { id: 'lead', label: '线索' },
                     { id: 'inspect', label: '考察' },
                     { id: 'trial', label: '试用' },
                     { id: 'cooperation', label: '合作' },
                     { id: 'freeze', label: '冻结' }
                   ].map((step, i) => {
                     // Simplified logic for demo: Tier determines stage
                     let currentStageIndex = 0;
                     if (supplier.tier === 'probation') currentStageIndex = 2; // Trial
                     else if (supplier.tier === 'backup') currentStageIndex = 3; // Cooperation
                     else if (supplier.tier === 'core') currentStageIndex = 3; // Cooperation
                     else if (supplier.tier === 'strategic') currentStageIndex = 3; // Cooperation
                     else if (supplier.status === 'blacklisted') currentStageIndex = 4; // Freeze

                     const isCurrent = i === currentStageIndex;
                     const isPast = i < currentStageIndex;
                     return (
                       <div key={step.id} className="flex flex-col items-center gap-2">
                         <div className={cn(
                           "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-4 transition-colors z-10",
                           isCurrent ? "bg-white border-brand-500 text-brand-600" :
                           isPast ? "bg-brand-500 border-brand-500 text-white" :
                           "bg-white border-slate-200 text-slate-300"
                         )}>
                           {i + 1}
                         </div>
                         <span className={cn(
                           "text-xs font-medium",
                           isCurrent ? "text-brand-600" : "text-slate-500"
                         )}>{step.label}</span>
                       </div>
                     )
                   })}
                 </div>
              </div>

              <div className="mt-8 border-t border-slate-100 pt-8 grid grid-cols-3 gap-8">
                <div>
                   <span className="text-sm text-slate-500 block mb-1">当前等级 (Tier)</span>
                   <Badge variant="purple">
                     <span className="font-bold mr-1">{tierInfo?.level}</span>
                     {tierInfo?.label || supplier.tier}
                   </Badge>
                   <p className="text-xs text-slate-400 mt-2">基于系统综合评分分级</p>
                </div>
                <div>
                   <span className="text-sm text-slate-500 block mb-1">最近考核 (Appraisal)</span>
                   <div className="flex items-baseline gap-2">
                     <span className="text-2xl font-bold text-slate-900">{supplier.systemScore || '-'}</span>
                     <span className="text-sm text-emerald-600 font-medium">稳定</span>
                   </div>
                   <p className="text-xs text-slate-400 mt-2">Cycle: {supplier.performanceConfig?.evaluationPeriod || 'Quarterly'}</p>
                </div>
                <div>
                   <span className="text-sm text-slate-500 block mb-1">下一次考核</span>
                   <div className="flex items-center gap-2 text-slate-700 font-medium">
                     <Calendar className="w-4 h-4 text-slate-400" />
                     2024-04-01
                   </div>
                </div>
              </div>
            </Card>
          </div>
        )}

      </div>
    </div>
  );
}
