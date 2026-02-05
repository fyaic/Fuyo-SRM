
export interface Supplier {
  id: string;
  name: string;
  code: string;
  tier: 'strategic' | 'core' | 'backup' | 'probation' | 'blacklisted';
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
  address?: string;
  contactPhone?: string;
  website?: string;
  structure?: string;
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
  businessLines?: {
    type: string; // e.g. '海运', '空运', '铁路', '卡车', '报关清关'
    description?: string; // Optional tagline
    carriers?: string[]; // e.g. ['Matson', 'COSCO']
    routes?: string[]; // e.g. ['North America', 'Europe']
    contact: {
      name: string;
      title?: string;
      phone?: string;
      email?: string;
    };
  }[];
}

export const SUPPLIERS: Supplier[] = [
  {
    id: 'SUP-2024-001',
    name: 'Shanghai Matson Navigation',
    code: 'V-MSK-SH',
    tier: 'strategic',
    status: 'active',
    address: '上海市虹口区东大名路100号',
    contactPhone: '+86 21 6323 xxxx',
    website: 'www.matson.com',
    structure: 'Matson Navigation Company, Inc. 在华设立的全资分支机构，负责中国区所有海运业务运营。',
    financial: {
      interval: 'monthly',
      anchor: 'etd',
      period: 30
    },
    performanceConfig: {
      dimensions: [
        { id: 'cost', name: '成本优势', weight: 50 },
        { id: 'finance', name: '资金支撑', weight: 10 },
        { id: 'service', name: '服务水平', weight: 15 },
        { id: 'risk', name: '异常规避', weight: 15 },
        { id: 'growth', name: '发展潜力', weight: 10 }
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
    businessLines: [
      {
        type: '海运 (Ocean Freight)',
        description: '美西快船庄家 (West Coast Express Expert)',
        carriers: ['Matson (美森)', 'COSCO (中远海)'],
        routes: ['North America (北美)', 'Europe (欧洲)'],
        contact: {
          name: 'Jason Li',
          title: 'Ocean Dept. Manager',
          phone: '+86 139 1111 2222',
          email: 'jason.li@matson.com'
        }
      },
      {
        type: '报关清关 (Customs Brokerage)',
        description: '上海口岸 A 类报关行 (Shanghai Class-A Broker)',
        carriers: [],
        routes: ['Shanghai (上海)', 'Ningbo (宁波)'],
        contact: {
          name: 'Alice Wang',
          title: 'Customs Supervisor',
          phone: '+86 138 3333 4444',
          email: 'alice.wang@matson.com'
        }
      }
    ],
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
    tier: 'probation',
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
    name: 'Bad Apple Logistics',
    code: 'V-BAD-XX',
    tier: 'blacklisted',
    status: 'blacklisted',
    address: 'Unknown (Registered in BVI)',
    contactPhone: 'Disconnected',
    website: 'N/A',
    structure: '壳公司 (Shell Company)，疑似空壳运营，法人失联。',
    financial: {
      interval: 'per_shipment',
      anchor: 'invoice_date',
      period: 0
    },
    performanceConfig: {
      dimensions: [
        { id: 'cost', name: '成本竞争力', weight: 40 },
        { id: 'quality', name: '服务质量', weight: 30 },
        { id: 'delivery', name: '交付时效', weight: 30 }
      ],
      evaluationPeriod: 'monthly'
    },
    systemScore: 25,
    opsGuide: {
      cutoffTime: 'N/A',
      bookingReq: '禁止下单 (Do Not Book)',
      prohibitions: '全线拉黑'
    },
    performanceHistory: [
      { date: '2023-12-31', score: 35.0, period: '2023 Q4', rater: 'System', comment: '多次甩柜，无法联系' },
      { date: '2023-09-30', score: 42.0, period: '2023 Q3', rater: 'System', comment: '服务质量严重下滑' },
      { date: '2023-06-30', score: 55.0, period: '2023 Q2', rater: 'System', comment: '出现财务纠纷' }
    ],
    tags: ['信用破产', '已拉黑', '高风险'],
    businessLines: [
      {
        type: '海运 (Ocean Freight)',
        carriers: ['Unknown'],
        routes: ['Southeast Asia (东南亚)'],
        contact: {
          name: 'Unknown',
          title: 'Manager',
          phone: '-',
          email: '-'
        }
      }
    ],
    scarceResources: [],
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
    { id: 'blacklisted', level: 'Tier-5', label: '黑名单/禁用 (Blacklisted)', color: 'bg-red-100 text-red-700' },
  ]
};
