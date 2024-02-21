import { Switch } from "antd";

export default function Index(props: any) {
  const { disabled, size } = props;
  return (
    <div>
      <Switch disabled={disabled} size={size} />
    </div>
  );
}
