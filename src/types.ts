export type SiteLanguage = 'ky' | 'ru' | 'en';

export type SectorKey = 'agro' | 'craft' | 'tourism' | 'logistics';
export type SectorFilter = 'all' | SectorKey;

export type MembershipTierKey = 'small' | 'medium' | 'corporate';

export interface StrategicPillar {
  index: string;
  title: string;
  summary: string;
  outcome: string;
  deliverables: string[];
}

export interface IndustryCluster {
  id: string;
  sector: SectorKey;
  title: string;
  description: string;
  enterprisesCount: number;
  exportShare: string;
  imageSrc?: string;
  imageAlt?: string;
}

export interface ResidentCompany {
  id: string;
  name: string;
  sector: SectorKey;
  location: string;
  joinedYear: number;
  employees: number;
  specialty: string;
  description: string;
  markets: string;
  director: string;
}

export interface FlagshipInitiative {
  index: string;
  title: string;
  sector: string;
  metric: string;
  metricLabel: string;
  summary: string;
  status: string;
}

export interface AssociationEvent {
  id: string;
  date: string;
  time: string;
  title: string;
  location: string;
  format: string;
  seatsTotal: number;
  seatsLeft: number;
  description: string;
}
