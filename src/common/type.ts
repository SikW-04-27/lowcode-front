export interface comType {
  name: string;
  id: string;
  style?: any;
  children?: comType[];
  configStyle?: any; // 用户在配置面板配置的样式
  [props: string]: any;
}

export interface User {
  id: number;
  userName: string;
  avatar?: string;
}

export interface PageInfo {
  author: User;
  id: number;
  pageName: string;
  updateTime: string;
  authorAvatar?: string;
  pageDescription?: string;
  isPublic: boolean;
  pageDSL: any;
  tag: string;
  injection: string;

  writable?: boolean;
}
