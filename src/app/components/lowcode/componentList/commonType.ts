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
  type: AttributeInputType;
  options?: Array<any>;
  defaultValue?: string;
  modalType?: string;
}

export type AttributeInputType =
  | "input" // 文本输入框
  | "switch" // 开关
  | "select" // 选择下拉框
  | "number" // 数字输入框
  | "modal" // 弹窗
  | "color" // 颜色选择
  | "size"; // 尺寸选择

export interface ComponentCommonProps {
  configStyle?: any;
}

export type SizeType = "large" | "middle" | "small";
