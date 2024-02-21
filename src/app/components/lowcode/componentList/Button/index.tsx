import { Button } from "antd";
export default function Index(props: any) {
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
