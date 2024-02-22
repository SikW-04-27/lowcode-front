import { Progress } from "antd";
import { ComponentCommonProps } from "../commonType";

interface PropsType extends ComponentCommonProps {
  percent?: number;
  showInfo?: boolean;
  strokeColor?: string;
  status?: "normal" | "exception" | "active" | "success";
  size?: number | [number | string, number] | "small" | "default";
  type?: "line" | "circle" | "dashboard";
}
export default function Index(props: PropsType) {
  const { percent, showInfo, strokeColor, status, size, configStyle, type } =
    props;
  return (
    <div>
      <Progress
        style={{ width: "100px", ...configStyle }}
        percent={percent || 30}
        showInfo={showInfo}
        strokeColor={strokeColor}
        status={status}
        size={size}
        type={type}
      />
    </div>
  );
}
