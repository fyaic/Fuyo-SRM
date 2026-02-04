
import { CreditCard, Globe, Crown, Zap, AlertTriangle } from 'lucide-react';

export interface Supplier {
  id: string;
  name: string;
  code: string;
  tier: 'strategic' | 'core' | 'backup' | 'probation';
  status: 'active' | 'inactive' | 'blacklisted';
  financial: {
    interval: string;
    anchor: string;
    period: number; // days
  };
  performanceConfig?: {
    dimensions: { id: string; name: string; weight: number }[];
    evaluationPeriod: 'monthly' | 'quarterly' | 'annual';
  };
  // Extended fields for Performance Appraisal
  systemScore?: number;
  opsGuide?: {
    cutoffTime: string;
    bookingReq: string;
    prohibitions: string;
  };
  performanceHistory?: {
    date: string;
    score: number;
    period: string; // e.g., '2023-Q4'
    rater: string;
    comment?: string;
  }[];
  scarceResources?: string[];
  tags?: string[];
  portalAccess: {
    demandBroadcast: boolean;
    empowermentCenter: boolean;
    ticketSystem: boolean;
    performanceView: boolean;
  };
}

export const SUPPLIERS: Supplier[] = [
  {
    id: 'SUP-2024-001',
    name: 'Shanghai Matson Navigation',
    code: 'V-MSK-SH',
    tier: 'strategic',
    status: 'active',
    financial: {
      interval: 'monthly',
      anchor: 'etd',
      period: 30
    },
    performanceConfig: {
      dimensions: [
        { id: 'cost', name: '成本竞争力', weight: 40 },
        { id: 'quality', name: '服务质量', weight: 30 },
        { id: 'delivery', name: '交付时效', weight: 30 }
      ],
      evaluationPeriod: 'quarterly'
    },
    systemScore: 92,
    opsGuide: {
      cutoffTime: 'ETD-2 16:00 (严格执行，超时必甩)',
      bookingReq: '需提供真实收发货人信息，品名需中英文对照，HS Code 必填',
      prohibitions: '严禁接运危险品、锂电池及仿牌货物'
    },
    performanceHistory: [
      { date: '2023-12-31', score: 90.5, period: '2023 Q4', rater: 'System' },
      { date: '2023-09-30', score: 88.0, period: '2023 Q3', rater: 'System' },
      { date: '2023-06-30', score: 91.2, period: '2023 Q2', rater: 'System' }
    ],
    tags: ['美西航线'],
    scarceResources: [],
    portalAccess: {
      demandBroadcast: true,
      empowermentCenter: true,
      ticketSystem: true,
      performanceView: true
    }
  },
  {
    id: 'SUP-2024-002',
    name: 'Cosco Shipping Lines',
    code: 'V-COS-CN',
    tier: 'core',
    status: 'active',
    financial: {
      interval: 'semi_monthly',
      anchor: 'gate_in',
      period: 45
    },
    systemScore: 88,
    tags: ['东南亚专线'],
    scarceResources: ['LBCT 优先提柜权', '旺季保舱协议'],
    portalAccess: {
      demandBroadcast: true,
      empowermentCenter: true,
      ticketSystem: true,
      performanceView: false
    }
  },
  {
    id: 'SUP-2024-003',
    name: 'Evergreen Marine Corp',
    code: 'V-EMC-TW',
    tier: 'backup',
    status: 'active',
    financial: {
      interval: 'per_shipment',
      anchor: 'invoice_date',
      period: 0
    },
    systemScore: 75,
    tags: ['欧洲铁路'],
    scarceResources: [],
    portalAccess: {
      demandBroadcast: false,
      empowermentCenter: true,
      ticketSystem: true,
      performanceView: false
    }
  },
  {
    id: 'SUP-2024-004',
    name: 'Yang Ming Transport',
    code: 'V-YML-TW',
    tier: 'probation',
    status: 'active',
    financial: {
      interval: 'per_shipment',
      anchor: 'gate_in',
      period: 0
    },
    performanceConfig: {
      dimensions: [
        { id: 'cost', name: '成本竞争力', weight: 50 },
        { id: 'quality', name: '服务质量', weight: 25 },
        { id: 'delivery', name: '交付时效', weight: 25 }
      ],
      evaluationPeriod: 'monthly'
    },
    systemScore: 58,
    tags: ['中东专线', '试用期'],
    scarceResources: [],
    portalAccess: {
      demandBroadcast: false,
      empowermentCenter: false,
      ticketSystem: true,
      performanceView: false
    }
  },
  {
    id: 'SUP-2024-005',
    name: 'Unknown Logistics Provider',
    code: 'V-UNK-XX',
    tier: 'backup',
    status: 'blacklisted',
    financial: {
      interval: 'per_shipment',
      anchor: 'invoice_date',
      period: 0
    },
    systemScore: 40,
    tags: ['已拉黑'],
    scarceResources: ['关键港口堆场'],
    portalAccess: {
      demandBroadcast: false,
      empowermentCenter: false,
      ticketSystem: false,
      performanceView: false
    }
  }
];

export const DICTIONARIES = {
  intervals: [
    { id: 'monthly', label: '月结 (Monthly)' },
    { id: 'semi_monthly', label: '半月结 (Semi-monthly)' },
    { id: 'weekly', label: '周结 (Weekly)' },
    { id: 'per_shipment', label: '票结 (Per Shipment)' },
  ],
  anchors: [
    { id: 'etd', label: '开船日 (ETD)' },
    { id: 'eta', label: '到港日 (ETA)' },
    { id: 'gate_in', label: '入仓日 (Gate-in)' },
    { id: 'invoice_date', label: '账单日 (Invoice Date)' },
  ],
  tiers: [
    { id: 'strategic', level: 'Tier-1', label: '战略合作伙伴 (Strategic)', color: 'bg-purple-100 text-purple-700' },
    { id: 'core', level: 'Tier-2', label: '核心供应商 (Core)', color: 'bg-blue-100 text-blue-700' },
    { id: 'backup', level: 'Tier-3', label: '储备/备份 (Backup)', color: 'bg-slate-100 text-slate-700' },
    { id: 'probation', level: 'Tier-4', label: '考察期 (Probation)', color: 'bg-amber-100 text-amber-700' },
  ]
};
