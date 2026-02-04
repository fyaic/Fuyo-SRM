import React, { useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { 
  Building2, 
  MapPin, 
  Globe, 
  Phone, 
  Mail, 
  Tag, 
  TrendingUp, 
  ShieldCheck, 
  History,
  UserCheck,
  Briefcase,
  Network,
  Settings,
  CheckCircle2,
  ArrowRight,
  FileText,
  CreditCard,
  Lightbulb,
  BarChart2,
  Calendar,
  Users,
  Crown,
  AlertCircle,
  BarChart3,
  Share2,
  Upload,
  Check,
  X,
  FilePlus,
  PenTool,
  Landmark,
  ClipboardList,
  Target,
  Trash2,
  Plus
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
  const initialDecisionChain = [
    { 
      id: 1, 
      name: "James Smith", 
      title: "GM (General Manager)", 
      layer: "Decision", 
      role: "Decision Maker", 
      affinity: 3, 
      phone: "+86 139 0000 1111",
      email: "james.smith@supplier.com",
      tags: ["看重长期规划", "高尔夫爱好者"],
      conquestRecord: "2023 Q4 拜访达成年度框架意向",
      resources: [
        { id: 'res-1', name: '上海物流协会 (Shanghai Logistics Assn)', type: 'Association', desc: 'James 是该协会常务理事，享有优先审批权' },
        { id: 'res-2', name: '张总 (行业协会副会长)', type: 'Person', desc: '大学同学，可引荐上港高层' }
      ]
    },
    { 
      id: 2, 
      name: "Linda Chen", 
      title: "Ops Director", 
      layer: "Execution",
      role: "Influencer", 
      affinity: 5, 
      phone: "+86 138 0000 2222",
      email: "linda.chen@supplier.com",
      tags: ["极度专业", "讨厌迟到", "痛恨半夜打电话"],
      resources: [
        { id: 'res-3', name: 'XX 贸易公司', type: 'Company', desc: '家族关联企业，可作为备用资金渠道' },
        { id: 'res-4', name: '李处 (监管机构)', type: 'Official', desc: '前同事，负责审批航线资质' }
      ]
    },
    { 
      id: 3, 
      name: "Mike Wang", 
      title: "Booking Manager", 
      layer: "Operation",
      role: "Executor", 
      affinity: 4, 
      phone: "+86 137 0000 3333",
      email: "mike.wang@supplier.com",
      tags: ["响应快", "喜欢喝咖啡"],
      resources: []
    },
    { 
      id: 4, 
      name: "Sarah Lee", 
      title: "Logistics Specialist", 
      layer: "Operation",
      role: "Executor", 
      affinity: 3, 
      phone: "+86 136 0000 4444",
      email: "sarah.lee@supplier.com",
      tags: ["细心", "熟悉单证"],
      resources: []
    },
    { 
      id: 5, 
      name: "David Zhang", 
      title: "Customer Service", 
      layer: "Operation",
      role: "Executor", 
      affinity: 2, 
      phone: "+86 135 0000 5555",
      email: "david.zhang@supplier.com",
      tags: ["新手", "态度好"],
      resources: []
    },
    { 
      id: 6, 
      name: "Tom Wu", 
      title: "Ops Supervisor", 
      layer: "Execution",
      role: "Influencer", 
      affinity: 4, 
      phone: "+86 134 0000 6666",
      email: "tom.wu@supplier.com",
      tags: ["经验丰富", "解决问题能力强"],
      resources: []
    }
  ];
  
  const initialEngagementLogs = [
    {
      id: 1,
      date: '2024-02-01',
      title: 'Q1 季度业务回顾会议',
      author: 'Tommy',
      outcome: '锁定 Q2 舱位增量',
      tags: ['车队外包'],
      dimensions: {
        basic: '核对了最新的营业执照有效期，已更新至系统。',
        business: '回顾了 Q1 的货量表现，对方承诺在 Q2 旺季给予额外 20% 的舱位支持。',
        decision: '',
        derivative: ''
      }
    },
    {
      id: 2,
      date: '2024-01-15',
      title: 'James Smith 私人午宴',
      author: 'Sarah',
      outcome: '获取越南航线内幕信息',
      tags: ['高层公关'],
      dimensions: {
        basic: '',
        business: '',
        decision: '了解了对方集团最新的战略方向，James 提到可能会在越南增加新航线。',
        derivative: 'James 引荐了他的大学同学（行业协会副会长）。'
      }
    }
  ];
  
  
  
  const tiersConfig = [
  {
    id: 'strategic',
    level: 1,
    name: '战略合作伙伴 (Strategic)',
    desc: '深度绑定，共同分担风险与收益，享有最高优先级与资源倾斜。',
    color: 'bg-purple-600',
    lightColor: 'bg-purple-50',
    borderColor: 'border-purple-200',
    textColor: 'text-purple-700',
    ringColor: 'ring-purple-500',
    icon: Crown,
    count: 3,
    rights: [
      { label: '账期 (Payment)', value: 'T+60 Days (月结)' },
      { label: '舱位保障 (Allocation)', value: 'Tier 1 Priority (保舱保柜)' },
      { label: '返利政策 (Rebate)', value: '季度返利 2% (Quarterly)' },
      { label: '高层对接 (QBR)', value: 'CEO/VP 季度复盘' }
    ],
    criteria: '年合作金额 > $5M 且 绩效评分 > 90'
  },
  {
    id: 'core',
    level: 2,
    name: '核心供应商 (Core)',
    desc: '业务基本盘，提供稳定的服务与价格，标准化的合作模式。',
    color: 'bg-blue-600',
    lightColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    textColor: 'text-blue-700',
    ringColor: 'ring-blue-500',
    icon: ShieldCheck,
    count: 12,
    rights: [
      { label: '账期 (Payment)', value: 'T+45 Days (月结)' },
      { label: '舱位保障 (Allocation)', value: 'Tier 2 Standard (协议量)' },
      { label: '高层对接 (QBR)', value: '总监级 半年复盘' }
    ],
    criteria: '年合作金额 > $1M 且 绩效评分 > 80'
  },
  {
    id: 'backup',
    level: 3,
    name: '储备/备份 (Backup)',
    desc: '补充运力与特定航线资源，作为核心供应商的替补与竞价参照。',
    color: 'bg-slate-500',
    lightColor: 'bg-slate-50',
    borderColor: 'border-slate-200',
    textColor: 'text-slate-700',
    ringColor: 'ring-slate-500',
    icon: TrendingUp,
    count: 45,
    rights: [
      { label: '账期 (Payment)', value: 'T+30 Days (月结)' },
      { label: '舱位保障 (Allocation)', value: 'Market (随行就市)' },
      { label: '高层对接 (QBR)', value: 'N/A (按需沟通)' }
    ],
    criteria: '已通过考察试单'
  },
  {
    id: 'probation',
    level: 4,
    name: '考察期 (Probation)',
    desc: '新引入或待观察供应商，合作受限，需密切监控。',
    color: 'bg-amber-500',
    lightColor: 'bg-amber-50',
    borderColor: 'border-amber-200',
    textColor: 'text-amber-700',
    ringColor: 'ring-amber-500',
    icon: AlertCircle,
    count: 8,
    rights: [
      { label: '账期 (Payment)', value: 'Prepaid (预付/现结)' },
      { label: '舱位保障 (Allocation)', value: 'No Guarantee' },
      { label: '高层对接 (QBR)', value: 'N/A' }
    ],
    criteria: '新注册或绩效不达标'
  }
];

export function SupplierDetail() {
  const { id } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = (searchParams.get('tab') as 'asset' | 'contract' | 'engagement' | 'performance' | 'settings') || 'asset';

  const [expandedPersonId, setExpandedPersonId] = useState<number | null>(null);

  // --- New State for Interactive Features ---
  const [people, setPeople] = useState(initialDecisionChain);
  const [engagementLogs, setEngagementLogs] = useState(initialEngagementLogs);
  const [isAddPersonOpen, setIsAddPersonOpen] = useState(false);
  const [editingResourcePersonId, setEditingResourcePersonId] = useState<number | null>(null);
  
  // --- Visit Plan State ---
  const [isPlanVisitOpen, setIsPlanVisitOpen] = useState(false);
  const [visitPlan, setVisitPlan] = useState({
    date: '',
    type: 'Regular',
    purpose: '',
    participants: ''
  });

  // --- Add Log State ---
  const [isAddLogOpen, setIsAddLogOpen] = useState(false);
  const [newLog, setNewLog] = useState({
    date: new Date().toISOString().split('T')[0],
    title: '',
    outcome: '',
    tags: '',
    linkedPlan: '', // 'plan-id' or 'unplanned'
    dimensions: {
      basic: '',
      business: '',
      decision: '',
      derivative: ''
    }
  });

  // Mock Plans for the Dropdown
  const mockPendingPlans = [
    { id: 'plan-1', date: '2024-03-15', title: 'Q1 Business Review', type: 'QBR' },
    { id: 'plan-2', date: '2024-03-20', title: 'Contract Negotiation', type: 'Negotiation' }
  ];

  const handleAddLog = () => {
    if (!newLog.title || !newLog.linkedPlan) return;

    const tagsArray = newLog.tags 
      ? newLog.tags.split(/[,，]/).map(t => t.trim()).filter(Boolean) 
      : [];

    const logEntry = {
      id: engagementLogs.length > 0 ? Math.max(...engagementLogs.map(l => l.id)) + 1 : 1,
      date: newLog.date,
      title: newLog.title,
      author: 'CurrentUser', // Mock user
      outcome: newLog.outcome,
      tags: tagsArray,
      dimensions: newLog.dimensions,
      linkedPlan: newLog.linkedPlan // Store the link
    };

    // @ts-ignore
    setEngagementLogs([logEntry, ...engagementLogs]);
    setIsAddLogOpen(false);
    // Reset form
    setNewLog({
      date: new Date().toISOString().split('T')[0],
      title: '',
      outcome: '',
      tags: '',
      linkedPlan: '',
      dimensions: { basic: '', business: '', decision: '', derivative: '' }
    });
  };

  const handlePlanVisitSubmit = () => {
    // In a real app, this would make an API call to create a task
    console.log("Creating Visit Task:", visitPlan);
    alert("计划拜访任务已创建！(Mock: Task Created in Cockpit)");
    setIsPlanVisitOpen(false);
    setVisitPlan({ date: '', type: 'Regular', purpose: '', participants: '' });
  };
  
  const [newPerson, setNewPerson] = useState({
    name: '', title: '', layer: 'Execution', phone: '', email: '', 
    tags: '', resourceName: '', resourceType: 'Person', resourceDesc: ''
  });
  
  const [newResource, setNewResource] = useState({
    name: '', type: 'Person', desc: ''
  });

  const handleAddPerson = () => {
    if (!newPerson.name) return;
    
    const tagsArray = newPerson.tags 
      ? newPerson.tags.split(/[,，]/).map(t => t.trim()).filter(Boolean) 
      : [];

    const initialResources = [];
    if (newPerson.resourceName) {
      initialResources.push({
        id: `res-${Date.now()}`,
        name: newPerson.resourceName,
        type: newPerson.resourceType,
        desc: newPerson.resourceDesc
      });
    }

    const person = {
      id: people.length > 0 ? Math.max(...people.map(p => p.id)) + 1 : 1,
      name: newPerson.name,
      title: newPerson.title,
      layer: newPerson.layer,
      phone: newPerson.phone,
      email: newPerson.email,
      role: 'Influencer', 
      affinity: 3,
      tags: tagsArray,
      conquestRecord: '',
      resources: initialResources
    };
    // @ts-ignore
    setPeople([...people, person]);
    setIsAddPersonOpen(false);
    setNewPerson({ 
      name: '', title: '', layer: 'Execution', phone: '', email: '', 
      tags: '', resourceName: '', resourceType: 'Person', resourceDesc: '' 
    });
  };

  const handleAddResource = () => {
    if (!editingResourcePersonId || !newResource.name) return;
    
    setPeople(people.map(p => {
      if (p.id === editingResourcePersonId) {
        return {
          ...p,
          resources: [
            ...p.resources,
            // @ts-ignore
            { id: `res-${Date.now()}`, ...newResource }
          ]
        };
      }
      return p;
    }));
    setNewResource({ name: '', type: 'Person', desc: '' });
  };

  const handleDeleteResource = (personId: number, resourceId: string) => {
    setPeople(people.map(p => {
      if (p.id === personId) {
        return {
          ...p,
          resources: p.resources.filter(r => r.id !== resourceId)
        };
      }
      return p;
    }));
  };

  const handleTabChange = (tabId: string) => {
    setSearchParams({ tab: tabId });
  };
  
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
          <div className="px-4 border-r border-slate-100 min-w-[200px]">
             <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Supplier Level</p>
             <div className="flex items-center gap-2">
               <span className={cn(
                 "text-lg font-bold px-2 py-0.5 rounded flex-shrink-0",
                 tierInfo?.color || "bg-slate-100 text-slate-700"
               )}>
                 {tierInfo?.level || 'N/A'}
               </span>
               <span className="text-sm text-slate-600 font-medium truncate">
                 {tierInfo?.label?.split(' ')[0] || supplier.tier}
               </span>
             </div>
          </div>
          
          <div className="px-4 border-r border-slate-100 min-w-[180px]">
             <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Supplier Code</p>
             <div className="flex items-center gap-2">
               <span className="text-lg font-bold font-mono text-slate-700 truncate" title={supplier.code}>
                 {supplier.code}
               </span>
             </div>
          </div>

          <div className="px-4 border-r border-slate-100 min-w-[150px]">
            <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Total Spend</p>
            <p className="text-xl font-bold text-slate-900 truncate">¥ 12,450,000</p>
          </div>

          <div className="px-4 min-w-[150px]">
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
            { id: 'asset', label: '资产建档中心', icon: Building2 },
            { id: 'contract', label: '契约与规则中心', icon: FileText },
            { id: 'engagement', label: '动态成长中心', icon: Network },
            { id: 'performance', label: '绩效管理中心', icon: BarChart2 },
            { id: 'settings', label: '设置', icon: Settings },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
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

                  {/* Action Area: Audit */}
                  <div className="mt-6 pt-6 border-t border-slate-100">
                    <h4 className="font-medium text-slate-900 mb-3 text-sm">准入审核操作 (Audit Action)</h4>
                    <div className="flex gap-2">
                      <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-emerald-50 text-emerald-700 rounded-lg hover:bg-emerald-100 font-medium text-sm transition-colors border border-emerald-200">
                        <Check className="w-4 h-4" />
                        通过
                      </button>
                      <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 font-medium text-sm transition-colors border border-red-200">
                        <X className="w-4 h-4" />
                        驳回
                      </button>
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
                <button 
                  onClick={() => setIsAddPersonOpen(true)}
                  className="text-sm text-brand-600 font-medium hover:underline"
                >
                  + 新增关键人
                </button>
              </div>
              <div className="grid grid-cols-1 gap-6">
                {['Decision', 'Execution', 'Operation'].map((layer) => {
                  const layerPeople = people.filter(p => p.layer === layer);
                  if (layerPeople.length === 0) return null;
                  const layerTitle = { 'Decision': '决策层', 'Execution': '执行层', 'Operation': '操作层' }[layer];
                  const layerColor = { 'Decision': 'bg-purple-50 border-purple-100 text-purple-700', 'Execution': 'bg-blue-50 border-blue-100 text-blue-700', 'Operation': 'bg-slate-50 border-slate-100 text-slate-700' }[layer]; // Fixed syntax here

                  return (
                    <div key={layer} className="relative pl-6 border-l-2 border-slate-100">
                      <span className={cn("absolute -left-3 top-0 px-2 py-0.5 text-xs font-bold rounded border bg-white z-10", layerColor)}>
                        {layerTitle}
                      </span>
                      <div className="flex gap-4 overflow-x-auto pb-4 pt-4 scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent">
                        {layerPeople.map((person) => (
                          <div 
                            key={person.id} 
                            className={cn(
                              "group rounded-xl border bg-white transition-all overflow-hidden flex-shrink-0 w-[300px]",
                              expandedPersonId === person.id ? "border-brand-500 shadow-md ring-1 ring-brand-200" : "border-slate-200 hover:border-brand-200"
                            )}
                          >
                            <div 
                              className="p-4 flex items-start gap-4 cursor-pointer"
                              onClick={() => setExpandedPersonId(expandedPersonId === person.id ? null : person.id)}
                            >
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
                                <div className="flex flex-col gap-1 mb-3">
                                  <div className="flex items-center gap-2 text-xs text-slate-500">
                                    <Phone className="w-3 h-3" /> {person.phone}
                                  </div>
                                  <div className="flex items-center gap-2 text-xs text-slate-500">
                                    <Mail className="w-3 h-3" /> {person.email}
                                  </div>
                                </div>
                                <div className="flex flex-wrap gap-1">
                                  {person.tags.map(tag => (
                                    <span key={tag} className="text-[10px] text-slate-500 bg-slate-50 px-1.5 py-0.5 rounded border border-slate-100">{tag}</span>
                                  ))}
                                </div>
                                
                                {/* Resource Tags Preview */}
                                {person.resources.length > 0 && (
                                  <div className="mt-3 pt-3 border-t border-slate-50 flex flex-wrap gap-2">
                                    {person.resources.map(res => (
                                      <span key={res.id} className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] bg-brand-50 text-brand-700 border border-brand-100">
                                        <Share2 className="w-3 h-3" />
                                        {res.name.split(' ')[0]}
                                      </span>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </div>

                            {/* Expanded Details */}
                            {expandedPersonId === person.id && (
                              <div className="bg-slate-50 p-4 border-t border-slate-100 space-y-4">
                                <div>
                                  <div className="flex justify-between items-center mb-2">
                                    <h5 className="text-xs font-bold text-slate-900 flex items-center gap-2">
                                      <Share2 className="w-3.5 h-3.5 text-brand-500" />
                                      持有资源 (Resources)
                                    </h5>
                                    <button 
                                      onClick={() => setEditingResourcePersonId(person.id)}
                                      className="text-[10px] text-brand-600 hover:text-brand-700 flex items-center gap-1 font-medium bg-brand-50 px-2 py-1 rounded hover:bg-brand-100 transition-colors"
                                    >
                                      <PenTool className="w-3 h-3" />
                                      编辑/新增
                                    </button>
                                  </div>
                                  {person.resources.length > 0 ? (
                                    <div className="space-y-2">
                                      {person.resources.map(res => {
                                      const Icon = res.type === 'Association' ? Landmark : res.type === 'Company' ? Building2 : res.type === 'Person' ? UserCheck : Share2;
                                      return (
                                        <div key={res.id} className="p-2 bg-white rounded border border-slate-200 text-xs">
                                          <div className="flex justify-between mb-1">
                                            <div className="flex items-center gap-2">
                                              <Icon className="w-3.5 h-3.5 text-slate-400" />
                                              <span className="font-bold text-slate-700">{res.name}</span>
                                            </div>
                                            <Badge variant="outline">{res.type}</Badge>
                                          </div>
                                          <p className="text-slate-500 pl-5">{res.desc}</p>
                                        </div>
                                      );
                                    })}
                                    </div>
                                  ) : (
                                    <p className="text-xs text-slate-400 italic">暂无记录资源</p>
                                  )}
                                </div>
                                
                                <div>
                                  <h5 className="text-xs font-bold text-slate-900 mb-2 flex items-center gap-2">
                                    <History className="w-3.5 h-3.5 text-slate-500" />
                                    攻略记录 (Conquest Record)
                                  </h5>
                                  <p className="text-xs text-slate-600 bg-white p-2 rounded border border-slate-200">
                                    {person.conquestRecord || '暂无攻略记录'}
                                  </p>
                                </div>
                              </div>
                            )}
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
              
              {/* Left Column */}
              <div className="space-y-6">
                 {/* Contract Management */}
                 <Card className="p-6">
                   <div className="flex items-center justify-between mb-4">
                     <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                       <FileText className="w-5 h-5 text-brand-500" />
                       合同管理 (Contracts)
                     </h3>
                     <button className="text-xs flex items-center gap-1 bg-brand-50 text-brand-600 px-3 py-1.5 rounded-lg hover:bg-brand-100 font-medium">
                       <Upload className="w-3.5 h-3.5" />
                       上传合同
                     </button>
                   </div>
                   <div className="space-y-3">
                     <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded-lg group hover:border-brand-200 transition-colors cursor-pointer">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-white rounded border border-slate-200 flex items-center justify-center text-red-500">
                            <FileText className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-900">2024 年度美线运输框架协议.pdf</p>
                            <p className="text-xs text-slate-500">Expires: 2024-12-31 · Active</p>
                          </div>
                        </div>
                        <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">生效中</span>
                     </div>
                     <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded-lg opacity-60">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-white rounded border border-slate-200 flex items-center justify-center text-slate-400">
                            <FileText className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-900">2023 补充协议 A.pdf</p>
                            <p className="text-xs text-slate-500">Archived · 2023-12-31</p>
                          </div>
                        </div>
                        <span className="text-xs font-medium text-slate-500">已归档</span>
                     </div>
                   </div>
                 </Card>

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
        </div>
        )}

        {/* === TAB 3: ENGAGEMENT HUB === */}
        {activeTab === 'engagement' && (
          <div className="space-y-8">
            <div className="grid grid-cols-3 gap-6">
              
              {/* Left: Multi-Dim Logs */}
              <div className="col-span-2 space-y-6">
                <div className="flex justify-between items-center">
                   <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <History className="w-5 h-5 text-brand-500" />
                    全维动态日志 (Multi-Dim Logs)
                  </h3>
                  <button 
                    onClick={() => setIsAddLogOpen(true)}
                    className="text-sm text-brand-600 font-medium hover:underline"
                  >
                    + 新增日志
                  </button>
                </div>

                <div className="relative pl-6 border-l-2 border-slate-100 space-y-8">
                  {engagementLogs.map(log => (
                    <div key={log.id} className="relative">
                      {/* Timeline Dot */}
                      <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full border-2 bg-white border-brand-500" />
                      
                      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                        {/* Header: Date & Author */}
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <span className="text-sm font-bold text-slate-500">{log.date}</span>
                            <h4 className="text-base font-bold text-slate-900">{log.title}</h4>
                          </div>
                          <span className="text-xs text-slate-400">Recorded by {log.author}</span>
                        </div>
                        
                        {/* 4 Dimensions Grid */}
                        <div className="grid grid-cols-1 gap-3 mb-4">
                          {/* 1. Basic Info */}
                          <div className="flex gap-3 p-2 rounded-lg bg-slate-50 border border-slate-100">
                            <div className="mt-0.5 w-6 h-6 rounded flex items-center justify-center bg-white border border-slate-200 text-slate-400 flex-shrink-0" title="基础信息 (Basic)">
                              <Building2 className="w-3.5 h-3.5" />
                            </div>
                            <div className="flex-1">
                              <span className="text-xs font-bold text-slate-700 block mb-0.5">基础信息 (Basic)</span>
                              <p className="text-sm text-slate-600 leading-relaxed">
                                {log.dimensions.basic || <span className="text-slate-400 italic">无更新 (No Update)</span>}
                              </p>
                            </div>
                          </div>

                          {/* 2. Business Info */}
                          <div className="flex gap-3 p-2 rounded-lg bg-blue-50/50 border border-blue-100">
                            <div className="mt-0.5 w-6 h-6 rounded flex items-center justify-center bg-white border border-blue-200 text-blue-500 flex-shrink-0" title="业务信息 (Business)">
                              <Briefcase className="w-3.5 h-3.5" />
                            </div>
                            <div className="flex-1">
                              <span className="text-xs font-bold text-blue-800 block mb-0.5">业务信息 (Business)</span>
                              <p className="text-sm text-slate-700 leading-relaxed">
                                {log.dimensions.business || <span className="text-slate-400 italic">无更新 (No Update)</span>}
                              </p>
                            </div>
                          </div>

                          {/* 3. Decision Chain */}
                          <div className="flex gap-3 p-2 rounded-lg bg-purple-50/50 border border-purple-100">
                            <div className="mt-0.5 w-6 h-6 rounded flex items-center justify-center bg-white border border-purple-200 text-purple-500 flex-shrink-0" title="决策链 (Decision)">
                              <Users className="w-3.5 h-3.5" />
                            </div>
                            <div className="flex-1">
                              <span className="text-xs font-bold text-purple-800 block mb-0.5">决策链 (Decision)</span>
                              <p className="text-sm text-slate-700 leading-relaxed">
                                {log.dimensions.decision || <span className="text-slate-400 italic">无更新 (No Update)</span>}
                              </p>
                            </div>
                          </div>

                          {/* 4. Derivative Resources */}
                          <div className="flex gap-3 p-2 rounded-lg bg-amber-50/50 border border-amber-100">
                            <div className="mt-0.5 w-6 h-6 rounded flex items-center justify-center bg-white border border-amber-200 text-amber-500 flex-shrink-0" title="衍生资源 (Derivative)">
                              <Share2 className="w-3.5 h-3.5" />
                            </div>
                            <div className="flex-1">
                              <span className="text-xs font-bold text-amber-800 block mb-0.5">衍生资源 (Derivative)</span>
                              <p className="text-sm text-slate-700 leading-relaxed">
                                {log.dimensions.derivative || <span className="text-slate-400 italic">无更新 (No Update)</span>}
                              </p>
                            </div>
                          </div>
                        </div>
                        
                        {/* Insights (Outcomes) */}
                        <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                           <div className="flex items-start gap-2 mb-2">
                             <Lightbulb className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                             <div>
                               <span className="text-xs font-bold text-slate-700 block mb-1">成果/发现 (Insights)</span>
                               <p className="text-xs text-slate-600">{log.outcome}</p>
                             </div>
                           </div>
                           
                           {/* Tags */}
                           {log.tags && log.tags.length > 0 && (
                             <div className="flex gap-2 mt-2 ml-6">
                               {log.tags.map(tag => (
                                 <span key={tag} className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-600 border border-slate-200">
                                   <Tag className="w-3 h-3 mr-1" />
                                   {tag}
                                 </span>
                               ))}
                             </div>
                           )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Relationship Frequency */}
              <div className="border border-slate-200 rounded-xl shadow-sm p-6 bg-slate-50 border-blue-200">
                <h3 className="font-bold flex items-center gap-2 mb-6 text-slate-900">
                  <History className="w-5 h-5 text-blue-500" />
                  关系维护频率 (Engagement Frequency)
                </h3>
                
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                       <span className="text-sm font-medium text-slate-700">所需频率 (Required)</span>
                       <Badge variant="brand">每季度 (Quarterly)</Badge>
                    </div>
                    <p className="text-xs text-slate-500">基于供应商等级 {supplier.tier} 的系统建议</p>
                  </div>
                  
                  <div className="h-px bg-slate-200"></div>
                  
                  <div>
                    <div className="flex justify-between items-center mb-2">
                       <span className="text-sm font-medium text-slate-700">实际频率 (Actual)</span>
                       <span className="text-sm font-bold text-emerald-600">30 天 / 次</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                    </div>
                    <p className="text-xs text-slate-500 mt-2">过去 6 个月的平均接触频率</p>
                  </div>
                </div>

                {/* Add Visit Plan Button */}
                <div className="mt-6">
                   <button 
                     onClick={() => setIsPlanVisitOpen(true)}
                     className="w-full flex items-center justify-center gap-2 py-2 bg-blue-50 text-blue-700 border border-blue-200 rounded-lg hover:bg-blue-100 font-medium transition-colors"
                   >
                     <Calendar className="w-4 h-4" />
                     计划拜访 (Plan Visit)
                   </button>
                </div>

                {/* Mini Calendar Visualization */}
                <div className="mt-6 border-t border-slate-200 pt-6">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="text-sm font-bold text-slate-700">拜访日历 (Visit Calendar)</h4>
                    <span className="text-xs text-slate-500">2024 Mar</span>
                  </div>
                  
                  <div className="bg-white rounded-lg border border-slate-100 p-3">
                    <div className="flex gap-3 justify-end mb-3 text-[10px]">
                       <span className="flex items-center gap-1.5 text-slate-500">
                         <div className="w-2 h-2 rounded-full bg-emerald-400"></div> 已完成
                       </span>
                       <span className="flex items-center gap-1.5 text-slate-500">
                         <div className="w-2 h-2 rounded-full bg-blue-500"></div> 计划中
                       </span>
                    </div>
                    
                    <div className="grid grid-cols-7 gap-1 text-center">
                      {['S','M','T','W','T','F','S'].map(d => (
                        <div key={d} className="text-[10px] text-slate-400 font-medium py-1">{d}</div>
                      ))}
                      {/* Empty slots for start of month */}
                      <div className="col-span-5"></div>
                      
                      {Array.from({length: 31}, (_, i) => i + 1).map(date => {
                         // Mock data: 5th & 15th done, 22nd planned
                         const isDone = [5, 15].includes(date);
                         const isPlanned = [22].includes(date);
                         
                         return (
                           <div 
                             key={date} 
                             className={cn(
                               "text-[10px] py-1.5 rounded-full cursor-pointer transition-colors",
                               isDone ? "bg-emerald-100 text-emerald-700 font-bold" :
                               isPlanned ? "bg-blue-100 text-blue-700 font-bold" :
                               "text-slate-600 hover:bg-slate-50"
                             )}
                           >
                             {date}
                           </div>
                         )
                      })}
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
            <div className="grid grid-cols-3 gap-6">
              <div className="col-span-2 space-y-8">
                <Card className="p-6">
                   <div className="flex items-center justify-between mb-6">
                     <h3 className="font-bold text-slate-900 flex items-center gap-2">
                      <BarChart2 className="w-5 h-5 text-brand-500" />
                      绩效配置与表现 (Performance & Configuration)
                    </h3>
                    <button className="text-sm flex items-center gap-1 bg-brand-50 text-brand-600 px-3 py-1.5 rounded-lg hover:bg-brand-100 font-medium">
                      <FilePlus className="w-3.5 h-3.5" />
                      发起考核
                    </button>
                   </div>

                  {/* Pending Review Action */}
                  <div className="mb-8 p-4 bg-amber-50 border border-amber-100 rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
                        <PenTool className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900">Q1 2024 绩效评估 (待办)</h4>
                        <p className="text-xs text-slate-500">截止日期: Tomorrow · 请尽快完成评分</p>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-amber-500 text-white text-sm font-medium rounded-lg hover:bg-amber-600 shadow-sm transition-colors">
                      开始评分
                    </button>
                  </div>

                  {/* Dynamic Dimensions Display */}
                  <div className="mb-8">
                    <h4 className="text-sm font-bold text-slate-700 mb-4">考核维度 (Dimensions)</h4>
                    {!supplier.performanceConfig?.dimensions?.length ? (
                      <div className="p-4 bg-slate-50 text-slate-500 text-center rounded-lg">
                        未配置考核维度
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

              {/* Right Column: Win-Win Value Board (Moved Here) */}
              <div className="space-y-6">
                <div className="border border-slate-200 rounded-xl shadow-sm p-6 bg-slate-50 border-orange-200 sticky top-6">
                  <h3 className="font-bold flex items-center gap-2 mb-6 text-slate-900">
                    <TrendingUp className="w-5 h-5 text-orange-500" />
                    价值共赢看板 (Win-Win Value)
                  </h3>
                  <div className="space-y-6">
                    <div>
                      <p className="text-xs text-slate-500 uppercase mb-2">我给他的 (Given)</p>
                      <div className="space-y-3">
                        <div className="p-3 bg-white rounded-lg border border-slate-100 shadow-sm flex justify-between items-center">
                          <div>
                            <span className="block text-xl font-bold text-slate-900">¥12.4M</span>
                            <span className="text-xs text-slate-500">交易额 (YTD)</span>
                          </div>
                        </div>
                        <div className="p-3 bg-white rounded-lg border border-slate-100 shadow-sm flex justify-between items-center">
                          <div>
                            <span className="block text-xl font-bold text-emerald-600">18%</span>
                            <span className="text-xs text-slate-500">毛利贡献</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="h-px bg-slate-200"></div>
                    
                    <div>
                      <p className="text-xs text-slate-500 uppercase mb-2">他给我的 (Received)</p>
                      <div className="space-y-3">
                        <div className="p-3 bg-white rounded-lg border border-slate-100 shadow-sm flex justify-between items-center">
                          <div>
                            <span className="block text-xl font-bold text-slate-900">98.5%</span>
                            <span className="text-xs text-slate-500">准时履约率</span>
                          </div>
                        </div>
                        <div className="p-3 bg-white rounded-lg border border-slate-100 shadow-sm flex justify-between items-center">
                          <div>
                            <span className="block text-xl font-bold text-amber-600">2</span>
                            <span className="text-xs text-slate-500">重大异常解决</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* === TAB 5: SETTINGS === */}
        {activeTab === 'settings' && (
          <div className="space-y-8">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-slate-900 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-brand-500" />
                  分级策略与权益配置 (Tiering Strategy & Configuration)
                </h3>
                <span className="text-xs text-slate-500">
                  Current Tier: <span className="font-bold text-slate-900 uppercase">{supplier.tier}</span>
                </span>
              </div>

              <div className="space-y-6">
                {tiersConfig.map((tier) => {
                  const isCurrent = supplier.tier === tier.id;
                  return (
                    <div key={tier.id} className={cn(
                      "relative overflow-hidden rounded-xl border transition-all",
                      isCurrent 
                        // @ts-ignore
                        ? `ring-2 ${tier.ringColor} ring-offset-2 shadow-md` 
                        : "hover:border-slate-300 shadow-sm",
                      tier.borderColor,
                      isCurrent ? tier.lightColor : "bg-white"
                    )}>
                      {/* Left Border Strip */}
                      <div className={cn("absolute left-0 top-0 bottom-0 w-1.5", tier.color)} />

                      <div className="p-6 flex flex-col md:flex-row gap-6">
                        {/* Left: Identity */}
                        <div className="md:w-1/4 flex-shrink-0">
                          <div className="flex items-center gap-3 mb-2">
                            <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center bg-white border", tier.borderColor)}>
                              <tier.icon className={cn("w-6 h-6", tier.textColor)} />
                            </div>
                            <div>
                              <h3 className={cn("text-lg font-bold flex items-center gap-2", tier.textColor)}>
                                {tier.name}
                                {isCurrent && (
                                  <div className="absolute right-4 top-1/2 -translate-y-1/2 md:static md:translate-y-0">
                                    <CheckCircle2 className={cn("w-6 h-6", tier.textColor)} />
                                  </div>
                                )}
                              </h3>
                              <span className="text-xs font-medium text-slate-500">Level {tier.level}</span>
                            </div>
                          </div>
                          <p className="text-sm text-slate-600 leading-relaxed mb-4">
                            {tier.desc}
                          </p>
                          {/* Only show 'Set as Tier' button if not current */}
                          {!isCurrent && (
                            <button className="text-xs px-3 py-1.5 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-600 font-medium transition-colors">
                              设为 {tier.name.split(' ')[0]}
                            </button>
                          )}
                        </div>

                        {/* Middle: Rights Grid */}
                        <div className={cn("flex-1 border-l pl-6 border-dashed", isCurrent ? "border-slate-300" : "border-slate-100")}>
                          <h4 className={cn("text-sm font-bold mb-3 flex items-center gap-2", isCurrent ? "text-slate-800" : "text-slate-900")}>
                            <CheckCircle2 className={cn("w-4 h-4", isCurrent ? tier.textColor : "text-slate-400")} />
                            核心权益 (Core Rights)
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {tier.rights.map((right, idx) => (
                              <div key={idx} className={cn("flex justify-between items-center p-2.5 rounded border", isCurrent ? "bg-white/60 border-slate-200" : "bg-slate-50 border-slate-100")}>
                                <span className="text-xs text-slate-500">{right.label}</span>
                                <span className="text-sm font-semibold text-slate-900">{right.value}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Right: Criteria */}
                        <div className={cn("md:w-1/5 border-l pl-6 border-dashed flex flex-col justify-center", isCurrent ? "border-slate-300" : "border-slate-100")}>
                          <h4 className={cn("text-sm font-bold mb-2", isCurrent ? "text-slate-800" : "text-slate-900")}>晋升标准 (Criteria)</h4>
                          <div className={cn("p-3 rounded-lg border text-xs leading-relaxed", isCurrent ? "bg-white/60 border-slate-200" : "bg-amber-50 border-amber-100 text-amber-800")}>
                            {tier.criteria}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Info */}
              <div className="mt-8 bg-slate-50 rounded-xl p-6 border border-slate-200 flex gap-4">
                <AlertCircle className="w-5 h-5 text-slate-400 flex-shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-slate-900">分级动态调整机制</h4>
                  <p className="text-sm text-slate-600">
                    系统每年 1 月和 7 月会自动发起“分级复盘”任务。对于连续两个季度绩效评分低于 60 分的核心供应商，系统将自动触发降级预警（Downgrade Alert）。
                  </p>
                </div>
              </div>
            </Card>
          </div>
        )}

      </div>

      {/* --- Modals --- */}
      
      {/* Add Person Modal */}
      {isAddPersonOpen && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center sticky top-0 bg-white z-10">
              <h3 className="font-bold text-slate-900">新增关键人 (Add Key Person)</h3>
              <button onClick={() => setIsAddPersonOpen(false)} className="text-slate-400 hover:text-slate-500">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">姓名 (Name)</label>
                <input 
                  type="text" 
                  value={newPerson.name}
                  onChange={e => setNewPerson({...newPerson, name: e.target.value})}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                  placeholder="例如: 张三"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">职位 (Title)</label>
                  <input 
                    type="text" 
                    value={newPerson.title}
                    onChange={e => setNewPerson({...newPerson, title: e.target.value})}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                    placeholder="例如: 销售经理"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">层级 (Layer)</label>
                  <select 
                    value={newPerson.layer}
                    onChange={e => setNewPerson({...newPerson, layer: e.target.value})}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                  >
                    <option value="Decision">Decision (决策层)</option>
                    <option value="Execution">Execution (执行层)</option>
                    <option value="Operation">Operation (操作层)</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">联系方式 (Contact)</label>
                <div className="grid grid-cols-2 gap-4">
                  <input 
                    type="text" 
                    value={newPerson.phone}
                    onChange={e => setNewPerson({...newPerson, phone: e.target.value})}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                    placeholder="电话 (Phone)"
                  />
                  <input 
                    type="text" 
                    value={newPerson.email}
                    onChange={e => setNewPerson({...newPerson, email: e.target.value})}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                    placeholder="邮箱 (Email)"
                  />
                </div>
              </div>

              {/* Special Tags Input */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-2">
                  <Tag className="w-3.5 h-3.5 text-slate-400" />
                  特别标签 (Tags)
                </label>
                <input 
                  type="text" 
                  value={newPerson.tags}
                  onChange={e => setNewPerson({...newPerson, tags: e.target.value})}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                  placeholder="例如: 看重长期规划, 高尔夫爱好者 (用逗号分隔)"
                />
              </div>

              {/* Initial Resource Input */}
              <div className="pt-4 border-t border-slate-100">
                <label className="block text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
                  <Share2 className="w-3.5 h-3.5 text-slate-400" />
                  初始衍生资源 (Initial Resource) - 可选
                </label>
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-3">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="col-span-2">
                      <input 
                        type="text" 
                        value={newPerson.resourceName}
                        onChange={e => setNewPerson({...newPerson, resourceName: e.target.value})}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                        placeholder="资源名称 (例如: 上海物流协会)"
                      />
                    </div>
                    <div>
                      <select 
                        value={newPerson.resourceType}
                        onChange={e => setNewPerson({...newPerson, resourceType: e.target.value})}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                      >
                        <option value="Person">个人 (Person)</option>
                        <option value="Company">公司 (Company)</option>
                        <option value="Association">协会 (Assn)</option>
                        <option value="Official">官方 (Official)</option>
                      </select>
                    </div>
                  </div>
                  <input 
                    type="text" 
                    value={newPerson.resourceDesc}
                    onChange={e => setNewPerson({...newPerson, resourceDesc: e.target.value})}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                    placeholder="资源描述 (例如: 是该协会常务理事...)"
                  />
                </div>
              </div>

            </div>
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-3 sticky bottom-0 z-10">
              <button 
                onClick={() => setIsAddPersonOpen(false)}
                className="px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg"
              >
                取消
              </button>
              <button 
                onClick={handleAddPerson}
                className="px-4 py-2 text-sm font-medium text-white bg-brand-600 hover:bg-brand-700 rounded-lg"
              >
                新增
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Resources Modal */}
      {editingResourcePersonId && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-bold text-slate-900">资源管理 (Manage Resources)</h3>
              <button onClick={() => setEditingResourcePersonId(null)} className="text-slate-400 hover:text-slate-500">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-6">
              {/* Existing Resources List */}
              <div>
                <h4 className="text-xs font-bold text-slate-500 uppercase mb-3">现有资源 (Current Resources)</h4>
                <div className="space-y-2 max-h-[200px] overflow-y-auto pr-2">
                  {people.find(p => p.id === editingResourcePersonId)?.resources.length === 0 ? (
                    <p className="text-sm text-slate-400 italic">暂无资源 (No resources added yet)</p>
                  ) : (
                    people.find(p => p.id === editingResourcePersonId)?.resources.map(res => (
                      <div key={res.id} className="flex justify-between items-start p-3 bg-slate-50 rounded-lg border border-slate-100">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-bold text-slate-700 text-sm">{res.name}</span>
                            <Badge variant="outline">{res.type}</Badge>
                          </div>
                          <p className="text-xs text-slate-500">{res.desc}</p>
                        </div>
                        <button 
                          onClick={() => handleDeleteResource(editingResourcePersonId, res.id)}
                          className="text-slate-400 hover:text-red-500 p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Add New Resource Form */}
              <div className="pt-4 border-t border-slate-100">
                <h4 className="text-xs font-bold text-brand-600 uppercase mb-3 flex items-center gap-2">
                  <Plus className="w-3 h-3" /> 新增资源 (Add New Resource)
                </h4>
                <div className="space-y-3">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="col-span-2">
                      <input 
                        type="text" 
                        value={newResource.name}
                        onChange={e => setNewResource({...newResource, name: e.target.value})}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                        placeholder="资源名称 (例如: 上海物流协会)"
                      />
                    </div>
                    <div>
                      <select 
                        value={newResource.type}
                        onChange={e => setNewResource({...newResource, type: e.target.value})}
                        className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                      >
                        <option value="Person">个人 (Person)</option>
                        <option value="Company">公司 (Company)</option>
                        <option value="Association">协会 (Assn)</option>
                        <option value="Official">官方 (Official)</option>
                      </select>
                    </div>
                  </div>
                  <input 
                    type="text" 
                    value={newResource.desc}
                    onChange={e => setNewResource({...newResource, desc: e.target.value})}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                    placeholder="资源描述 (例如: 是该协会常务理事，享有优先审批权)"
                  />
                  <button 
                    onClick={handleAddResource}
                    disabled={!newResource.name}
                    className="w-full py-2 text-sm font-medium text-white bg-brand-600 hover:bg-brand-700 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    添加资源
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Log Modal */}
      {isAddLogOpen && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <History className="w-5 h-5 text-brand-500" />
                新增动态日志 (Add Log)
              </h3>
              <button onClick={() => setIsAddLogOpen(false)} className="text-slate-400 hover:text-slate-500">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              {/* Top Row: Plan Link & Date */}
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">关联计划 (Link to Plan)</label>
                  <select 
                    value={newLog.linkedPlan}
                    onChange={e => setNewLog({...newLog, linkedPlan: e.target.value})}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
                  >
                    <option value="">-- 请选择关联计划 --</option>
                    <optgroup label="待执行计划 (Pending Plans)">
                      {mockPendingPlans.map(plan => (
                        <option key={plan.id} value={plan.id}>
                          {plan.date} - {plan.title} ({plan.type})
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="其他">
                      <option value="unplanned">未计划/偶发事件 (Unplanned/Ad-hoc)</option>
                    </optgroup>
                  </select>
                  {newLog.linkedPlan === 'unplanned' && (
                    <p className="text-xs text-amber-600 mt-1">注意：偶发事件将不计入计划执行率。</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">日期 (Date)</label>
                  <input 
                    type="date" 
                    value={newLog.date}
                    onChange={e => setNewLog({...newLog, date: e.target.value})}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>
              </div>

              {/* Title & Tags */}
              <div className="grid grid-cols-3 gap-6">
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">日志标题 (Title)</label>
                  <input 
                    type="text" 
                    value={newLog.title}
                    onChange={e => setNewLog({...newLog, title: e.target.value})}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                    placeholder="例如: 与 CEO 晚餐会议"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">标签 (Tags)</label>
                  <input 
                    type="text" 
                    value={newLog.tags}
                    onChange={e => setNewLog({...newLog, tags: e.target.value})}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                    placeholder="逗号分隔"
                  />
                </div>
              </div>

              {/* Outcome */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-amber-500" />
                  主要成果/发现 (Outcome/Insights)
                </label>
                <textarea 
                  value={newLog.outcome}
                  onChange={e => setNewLog({...newLog, outcome: e.target.value})}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 min-h-[60px]"
                  placeholder="本次接触的核心结论..."
                />
              </div>

              {/* 4 Dimensions Update */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <h4 className="text-sm font-bold text-slate-700 mb-3">全维信息更新 (4-Dimension Updates)</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">基础信息 (Basic)</label>
                    <textarea 
                      value={newLog.dimensions.basic}
                      onChange={e => setNewLog({...newLog, dimensions: {...newLog.dimensions, basic: e.target.value}})}
                      className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 h-20"
                      placeholder="如：地址变更、证照更新..."
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-blue-500 mb-1">业务信息 (Business)</label>
                    <textarea 
                      value={newLog.dimensions.business}
                      onChange={e => setNewLog({...newLog, dimensions: {...newLog.dimensions, business: e.target.value}})}
                      className="w-full px-3 py-2 text-xs border border-blue-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 h-20"
                      placeholder="如：货量承诺、价格调整..."
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-purple-500 mb-1">决策链 (Decision)</label>
                    <textarea 
                      value={newLog.dimensions.decision}
                      onChange={e => setNewLog({...newLog, dimensions: {...newLog.dimensions, decision: e.target.value}})}
                      className="w-full px-3 py-2 text-xs border border-purple-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 h-20"
                      placeholder="如：人员变动、个人偏好..."
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-amber-500 mb-1">衍生资源 (Derivative)</label>
                    <textarea 
                      value={newLog.dimensions.derivative}
                      onChange={e => setNewLog({...newLog, dimensions: {...newLog.dimensions, derivative: e.target.value}})}
                      className="w-full px-3 py-2 text-xs border border-amber-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 h-20"
                      placeholder="如：新的人脉、关联公司..."
                    />
                  </div>
                </div>
              </div>

            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-3 sticky bottom-0">
              <button 
                onClick={() => setIsAddLogOpen(false)}
                className="px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg"
              >
                取消
              </button>
              <button 
                onClick={handleAddLog}
                disabled={!newLog.title || !newLog.linkedPlan}
                className="px-4 py-2 text-sm font-medium text-white bg-brand-600 hover:bg-brand-700 rounded-lg shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                提交日志 (Submit Log)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Plan Visit Modal (PDCA Framework) */}
      {isPlanVisitOpen && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-blue-50/50">
              <div>
                <h3 className="font-bold text-slate-900 flex items-center gap-2">
                  <ClipboardList className="w-5 h-5 text-blue-600" />
                  计划拜访 (Plan Visit)
                </h3>
                <p className="text-xs text-blue-600 mt-1">PDCA 闭环管理框架 (PDCA Closed Loop)</p>
              </div>
              <button onClick={() => setIsPlanVisitOpen(false)} className="text-slate-400 hover:text-slate-500">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              
              {/* P - PLAN */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-2">
                   <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs">P</div>
                   <h4 className="font-bold text-slate-800">计划 (Plan)</h4>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">拜访日期 (Date)</label>
                    <input 
                      type="date" 
                      value={visitPlan.date}
                      onChange={e => setVisitPlan({...visitPlan, date: e.target.value})}
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">拜访类型 (Type)</label>
                    <select 
                      value={visitPlan.type}
                      onChange={e => setVisitPlan({...visitPlan, type: e.target.value})}
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                    >
                      <option value="Regular">日常拜访 (Regular)</option>
                      <option value="QBR">季度复盘 (QBR)</option>
                      <option value="Negotiation">商务谈判 (Negotiation)</option>
                      <option value="Crisis">危机处理 (Crisis)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1 flex justify-between">
                    <span>拜访目的 (Purpose)</span>
                    <span className="text-xs text-brand-600 font-medium flex items-center gap-1">
                      <Target className="w-3 h-3" />
                      Must be SMART
                    </span>
                  </label>
                  <textarea 
                    value={visitPlan.purpose}
                    onChange={e => setVisitPlan({...visitPlan, purpose: e.target.value})}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 min-h-[80px]"
                    placeholder="请输入具体的拜访目的..."
                  />
                  <div className="mt-2 p-2 bg-slate-50 rounded border border-slate-100 text-xs text-slate-500">
                    <span className="font-bold text-slate-700">SMART 提示：</span>
                    S=具体(Specific), M=可衡量(Measurable), A=可达成(Achievable), R=相关性(Relevant), T=时限性(Time-bound)
                  </div>
                </div>

                <div>
                   <label className="block text-sm font-medium text-slate-700 mb-1">参与人员 (Participants)</label>
                   <input 
                      type="text" 
                      value={visitPlan.participants}
                      onChange={e => setVisitPlan({...visitPlan, participants: e.target.value})}
                      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                      placeholder="内部人员及对方人员"
                    />
                </div>
              </div>

              {/* A - ACTION */}
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <div className="flex items-center gap-2 mb-2">
                   <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">A</div>
                   <h4 className="font-bold text-slate-800">行动 (Action)</h4>
                </div>
                <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-lg flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5" />
                  <div className="text-sm">
                    <p className="text-emerald-900 font-medium mb-1">将自动生成待办任务</p>
                    <p className="text-emerald-700 text-xs">
                      提交后，该计划将自动同步至“驾驶舱-我的任务”列表，作为即将到来的行动提醒。
                    </p>
                  </div>
                </div>
              </div>

               {/* D & C - DO & CHECK (Preview) */}
               <div className="space-y-4 pt-4 border-t border-slate-100 opacity-60">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center font-bold text-xs">D</div>
                    <h4 className="font-medium text-slate-500">执行 (Do)</h4>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center font-bold text-xs">C</div>
                    <h4 className="font-medium text-slate-500">检查 (Check)</h4>
                  </div>
                </div>
                <p className="text-xs text-slate-400 pl-8">
                  * 拜访完成后，需在“全维动态日志”中填写执行记录与复盘总结，以完成闭环。
                </p>
              </div>

            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-3 sticky bottom-0">
              <button 
                onClick={() => setIsPlanVisitOpen(false)}
                className="px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg"
              >
                取消
              </button>
              <button 
                onClick={handlePlanVisitSubmit}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm"
              >
                创建任务 (Create Task)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
