import { Input } from "antd";
import { ComponentCommonProps } from "../commonType";
interface PropsType extends ComponentCommonProps {
  disabled: boolean;
  size: "large" | "middle" | "small";
  maxLength: number;
  showCount: boolean;
  placeholder: string;
}
export default function Index(props: PropsType) {
  const { disabled, size, maxLength, showCount, placeholder, configStyle } =
    props;
  return (
    <div>
      <Input
        disabled={disabled}
        size={size}
        maxLength={maxLength}
        showCount={showCount}
        placeholder={placeholder}
        style={{ ...configStyle }}
      />
    </div>
  );
}
