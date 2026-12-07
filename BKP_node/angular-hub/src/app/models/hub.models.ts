export type ProjectStatus = 'online' | 'offline' | 'checking';

export interface NodeAppProject {
  id: string;
  name: string;
  db: string;
  defaultPort: number;
  searchPath: '/crud/search' | '/search/search' | '/search';
  readPath: '/crud/read' | '/read';
  hasFileRouter: boolean;
  hasCheckData: boolean;
  hasMongoEnabled: boolean;
  note?: string;
}

export interface RouteItem {
  id: string;
  title: string;
  pathTemplate: string;
  dynamicKind?: 'search' | 'read' | 'crud-edit' | 'link-show' | 'links-api';
  viewFile: string;
  description: string;
  badge?: string;
  warningNote?: string;
  requiresAuth?: boolean;
  searchModes?: string[];
}

export interface RouteCategory {
  id: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
  letter: string;
  title: string;
  subtitle: string;
  accent: string;
  items: RouteItem[];
}

export interface AdminRouteItem {
  id: string;
  title: string;
  path: string;
  viewFile: string;
  description: string;
  severity: 'critical' | 'warning';
  warningDetail: string;
  requireConfirm?: boolean;
}

export interface OrphanViewDoc {
  file: string;
  group: 'MongoDB (désactivé dans app.js)' | 'Vue orpheline';
  routers: string;
  reason: string;
}
