export interface comType {
  name: string;
  id: string;
  style?: any;
  children?: comType[];
  configStyle?: any; // 用户在配置面板配置的样式
  [props: string]: any;
}

export interface projectItemInfo {
  author: string;
  id: string;
  pageName: string;
  updateTime: string;
  authorAvatar?: string;
  projectDescription?: string;
}
