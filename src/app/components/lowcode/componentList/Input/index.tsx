import { Input } from "antd";
export default function Index(props: any) {
  const { disabled, size, maxLength, showCount, placeholder } = props;
  return (
    <div>
      <Input
        disabled={disabled}
        size={size}
        maxLength={maxLength}
        showCount={showCount}
        placeholder={placeholder}
      />
    </div>
  );
}
