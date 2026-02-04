import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  Building2, 
  Search, 
  Plus, 
  MoreHorizontal, 
  Crown,
  ShieldCheck,
  TrendingUp,
  UserPlus,
  Ban
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';

// --- Types ---
interface SupplierSummary {
  id: string;
  name: string;
  localName: string;
  category: string;
  status: 'Strategic' | 'Core' | 'Backup' | 'Trial' | 'Blacklisted';
  location: string;
  totalSpend: string;
  performanceScore: number;
  tags: string[];
  logoText: string;
}

// --- Mock Data ---
const suppliers: SupplierSummary[] = [
  {
    id: "SUP-2024-001",
    name: "Shanghai Matson Navigation Co., Ltd.",
    localName: "美森轮船（上海）有限公司",
    category: "Ocean Carrier",
    status: "Strategic",
    location: "Shanghai, China",
    totalSpend: "¥ 12.4M",
    performanceScore: 92,
    tags: ["美线庄家", "快船资源", "自有柜"],
    logoText: "M"
  },
  {
    id: "SUP-2024-002",
    name: "COSCO SHIPPING Lines",
    localName: "中远海运集装箱运输有限公司",
    category: "Ocean Carrier",
    status: "Core",
    location: "Shanghai, China",
    totalSpend: "¥ 8.5M",
    performanceScore: 88,
    tags: ["全球航线", "国企背景"],
    logoText: "C"
  },
  {
    id: "SUP-2024-003",
    name: "Flexport International LLC",
    localName: "飞协博国际货运",
    category: "Forwarder",
    status: "Trial",
    location: "San Francisco, USA",
    totalSpend: "¥ 1.2M",
    performanceScore: 75,
    tags: ["数字化", "北美清关"],
    logoText: "F"
  },
  {
    id: "SUP-2024-004",
    name: "Sinotrans Limited",
    localName: "中国外运股份有限公司",
    category: "Logistics",
    status: "Backup",
    location: "Beijing, China",
    totalSpend: "¥ 500K",
    performanceScore: 82,
    tags: ["综合物流", "仓储资源"],
    logoText: "S"
  },
  {
    id: "SUP-2024-005",
    name: "Bad Apple Logistics",
    localName: "黑名单物流",
    category: "Logistics",
    status: "Blacklisted",
    location: "Unknown",
    totalSpend: "¥ 0",
    performanceScore: 0,
    tags: ["信用破产"],
    logoText: "B"
  }
];

const statusConfig = {
  Strategic: { label: '战略', color: 'bg-purple-50 text-purple-700 border-purple-100', activeColor: 'bg-purple-600 text-white border-purple-600', icon: Crown },
  Core: { label: '核心', color: 'bg-blue-50 text-blue-700 border-blue-100', activeColor: 'bg-blue-600 text-white border-blue-600', icon: ShieldCheck },
  Backup: { label: '储备', color: 'bg-slate-50 text-slate-700 border-slate-100', activeColor: 'bg-slate-600 text-white border-slate-600', icon: TrendingUp },
  Trial: { label: '潜在/考察', color: 'bg-amber-50 text-amber-700 border-amber-100', activeColor: 'bg-amber-500 text-white border-amber-500', icon: UserPlus },
  Blacklisted: { label: '黑名单', color: 'bg-red-50 text-red-700 border-red-100', activeColor: 'bg-red-600 text-white border-red-600', icon: Ban },
};

export function SupplierList() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  
  // Get active filter from URL or default to 'all'
  const activeType = searchParams.get('type') || 'all';

  // Map URL types to Statuses
  const getFilteredSuppliers = () => {
    switch (activeType) {
      case 'strategic': return suppliers.filter(s => s.status === 'Strategic');
      case 'active': return suppliers.filter(s => ['Core', 'Backup'].includes(s.status));
      case 'potential': return suppliers.filter(s => s.status === 'Trial');
      case 'blacklist': return suppliers.filter(s => s.status === 'Blacklisted');
      default: return suppliers;
    }
  };

  const filteredSuppliers = getFilteredSuppliers();

  const handleTabChange = (type: string) => {
    setSearchParams(type === 'all' ? {} : { type });
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      
      {/* Header Actions */}
      <div className="flex flex-col gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Building2 className="w-6 h-6 text-brand-500" />
              供应商名录 (Supplier Directory)
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              共找到 {filteredSuppliers.length} 家 
              {activeType !== 'all' && <span className="font-bold mx-1">{activeType}</span>} 
              供应商
            </p>
          </div>
          
          <div className="flex gap-3">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="搜索供应商..." 
                className="pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-brand-500 w-64"
              />
            </div>
            
            <button className="flex items-center gap-2 px-4 py-2 bg-brand-500 text-white rounded-lg hover:bg-brand-600 transition-colors shadow-sm font-medium">
              <Plus className="w-4 h-4" />
              新建档案
            </button>
          </div>
        </div>

        {/* Tier Tabs / Filter */}
        <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100">
          <button 
            onClick={() => handleTabChange('all')}
            className={cn(
              "px-3 py-1.5 rounded-lg text-sm font-medium transition-all border",
              activeType === 'all' 
                ? "bg-slate-800 text-white border-slate-800" 
                : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
            )}
          >
            全部 (All)
          </button>
          
          <button 
            onClick={() => handleTabChange('potential')}
            className={cn(
              "px-3 py-1.5 rounded-lg text-sm font-medium transition-all border flex items-center gap-2",
              activeType === 'potential' 
                ? statusConfig.Trial.activeColor
                : "bg-white text-slate-600 border-slate-200 hover:bg-amber-50 hover:text-amber-700"
            )}
          >
            <statusConfig.Trial.icon className="w-3.5 h-3.5" />
            {statusConfig.Trial.label}
          </button>

          <button 
            onClick={() => handleTabChange('active')}
            className={cn(
              "px-3 py-1.5 rounded-lg text-sm font-medium transition-all border flex items-center gap-2",
              activeType === 'active' 
                ? statusConfig.Core.activeColor
                : "bg-white text-slate-600 border-slate-200 hover:bg-blue-50 hover:text-blue-700"
            )}
          >
            <statusConfig.Core.icon className="w-3.5 h-3.5" />
            合作供应商 (Active)
          </button>

          <button 
            onClick={() => handleTabChange('strategic')}
            className={cn(
              "px-3 py-1.5 rounded-lg text-sm font-medium transition-all border flex items-center gap-2",
              activeType === 'strategic' 
                ? statusConfig.Strategic.activeColor
                : "bg-white text-slate-600 border-slate-200 hover:bg-purple-50 hover:text-purple-700"
            )}
          >
            <statusConfig.Strategic.icon className="w-3.5 h-3.5" />
            {statusConfig.Strategic.label}
          </button>

          <button 
            onClick={() => handleTabChange('blacklist')}
            className={cn(
              "px-3 py-1.5 rounded-lg text-sm font-medium transition-all border flex items-center gap-2",
              activeType === 'blacklist' 
                ? statusConfig.Blacklisted.activeColor
                : "bg-white text-slate-600 border-slate-200 hover:bg-red-50 hover:text-red-700"
            )}
          >
            <statusConfig.Blacklisted.icon className="w-3.5 h-3.5" />
            {statusConfig.Blacklisted.label}
          </button>
        </div>
      </div>

      {/* List View (Table) */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
            <tr>
              <th className="px-6 py-3">Supplier Name</th>
              <th className="px-6 py-3">Category</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Spend (YTD)</th>
              <th className="px-6 py-3">Score</th>
              <th className="px-6 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredSuppliers.map(supplier => (
              <tr key={supplier.id} className="hover:bg-slate-50/50 group cursor-pointer" onClick={() => navigate(`/supplier-profile/${supplier.id}`)}>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-600">
                      {supplier.logoText}
                    </div>
                    <div>
                      <div className="font-bold text-slate-900">{supplier.name}</div>
                      <div className="text-xs text-slate-500">{supplier.localName}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-600">{supplier.category}</td>
                <td className="px-6 py-4">
                  <span className={cn("px-2 py-0.5 rounded-full text-xs font-bold border flex items-center gap-1 w-fit", statusConfig[supplier.status].color)}>
                    {React.createElement(statusConfig[supplier.status].icon, { className: "w-3 h-3" })}
                    {statusConfig[supplier.status].label}
                  </span>
                </td>
                <td className="px-6 py-4 font-mono font-medium text-slate-900">{supplier.totalSpend}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className={cn("h-full rounded-full", supplier.performanceScore >= 90 ? "bg-emerald-500" : "bg-amber-500")} 
                        style={{ width: `${supplier.performanceScore}%` }}
                      />
                    </div>
                    <span className="text-xs font-medium text-slate-600">{supplier.performanceScore}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-brand-600 transition-colors">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
