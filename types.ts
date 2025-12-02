export interface Fortune {
  id: string;
  text: string;
  category?: string;
  source?: string;
  file?: string;
  index?: number;
}

export enum AppView {
  HOME = 'HOME',
  EXPLORE = 'EXPLORE'
}

export type Theme = 'dark' | 'light';

export interface ExploreItem {
  name: string;
  type: 'directory' | 'file';
  path: string;
}