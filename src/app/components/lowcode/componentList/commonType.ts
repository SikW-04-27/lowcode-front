export interface ComAttribute {
  label: string;
  value: string;
  type: string;
  options?: Array<any>;
  defaultValue?: string;
}

export interface ComStyle {
  label: string;
  value: string;
  type: string;
  options?: Array<any>;
  defaultValue?: string;
  modalType?: string;
}

export interface ComponentCommonProps {
  configStyle?: any;
}

export type SizeType = "large" | "middle" | "small";
