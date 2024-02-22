import { Button } from "antd";
import { ComponentCommonProps } from "../commonType";
interface PropsType extends ComponentCommonProps {
  caption: string;
  danger: boolean;
  disabled: boolean;
  ghost: boolean;
  shape: "default" | "circle" | "round";
  size: "large" | "middle" | "small";
}
export default function Index(props: PropsType) {
  const { caption, danger, disabled, ghost, shape, size, configStyle } = props;
  return (
    <div>
      <Button
        style={configStyle}
        danger={danger}
        disabled={disabled}
        ghost={ghost}
        shape={shape}
        size={size}
      >
        {caption || "按钮"}
      </Button>
    </div>
  );
}
