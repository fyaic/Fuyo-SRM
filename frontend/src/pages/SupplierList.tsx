import React, { useState } from 'react';
import { 
  Building2, 
  Search, 
  Filter, 
  Plus, 
  MoreHorizontal, 
  MapPin, 
  Globe, 
  ArrowRight,
  LayoutGrid,
  List as ListIcon
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';

// --- Types ---
interface SupplierSummary {
  id: string;
  name: string;
  localName: string;
  category: string;
  status: 'Strategic' | 'Core' | 'Backup' | 'Trial';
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
  }
];

export function SupplierList() {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Strategic': return 'bg-purple-50 text-purple-700 border-purple-100';
      case 'Core': return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'Trial': return 'bg-amber-50 text-amber-700 border-amber-100';
      default: return 'bg-slate-50 text-slate-700 border-slate-100';
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      
      {/* Header Actions */}
      <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div>
          <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Building2 className="w-6 h-6 text-brand-500" />
            供应商名录 (Supplier Directory)
          </h1>
          <p className="text-sm text-slate-500 mt-1">管理 {suppliers.length} 家活跃供应商</p>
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
          
          <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200">
            <button 
              onClick={() => setViewMode('grid')}
              className={cn("p-1.5 rounded transition-all", viewMode === 'grid' ? "bg-white shadow-sm text-brand-600" : "text-slate-500 hover:text-slate-700")}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={cn("p-1.5 rounded transition-all", viewMode === 'list' ? "bg-white shadow-sm text-brand-600" : "text-slate-500 hover:text-slate-700")}
            >
              <ListIcon className="w-4 h-4" />
            </button>
          </div>

          <button className="flex items-center gap-2 px-4 py-2 bg-brand-500 text-white rounded-lg hover:bg-brand-600 transition-colors shadow-sm font-medium">
            <Plus className="w-4 h-4" />
            新建档案
          </button>
        </div>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {suppliers.map(supplier => (
            <div 
              key={supplier.id} 
              onClick={() => navigate(`/supplier-profile/${supplier.id}`)}
              className="group bg-white rounded-xl border border-slate-200 hover:border-brand-300 hover:shadow-md transition-all cursor-pointer flex flex-col"
            >
              <div className="p-5 flex-1">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-xl font-bold text-slate-600 group-hover:bg-brand-50 group-hover:text-brand-600 transition-colors">
                    {supplier.logoText}
                  </div>
                  <span className={cn("px-2.5 py-0.5 rounded-full text-xs font-bold border", getStatusColor(supplier.status))}>
                    {supplier.status}
                  </span>
                </div>
                
                <h3 className="font-bold text-slate-900 text-lg mb-1 group-hover:text-brand-600 transition-colors">{supplier.name}</h3>
                <p className="text-sm text-slate-500 mb-4 line-clamp-1">{supplier.localName}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {supplier.tags.map(tag => (
                    <span key={tag} className="px-2 py-1 bg-slate-50 text-slate-600 text-xs rounded border border-slate-100">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-4 py-4 border-t border-slate-100">
                  <div>
                    <p className="text-xs text-slate-400 mb-1">Total Spend</p>
                    <p className="font-semibold text-slate-900">{supplier.totalSpend}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 mb-1">Score</p>
                    <p className={cn("font-semibold", supplier.performanceScore >= 90 ? "text-emerald-600" : "text-amber-600")}>
                      {supplier.performanceScore} / 100
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-slate-50 p-3 rounded-b-xl border-t border-slate-100 flex justify-between items-center">
                <span className="text-xs text-slate-500 flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {supplier.location}
                </span>
                <span className="text-xs font-medium text-brand-600 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                  View Profile <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* List View */}
      {viewMode === 'list' && (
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
              {suppliers.map(supplier => (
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
                    <span className={cn("px-2 py-0.5 rounded-full text-xs font-bold border", getStatusColor(supplier.status))}>
                      {supplier.status}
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
      )}
    </div>
  );
}
