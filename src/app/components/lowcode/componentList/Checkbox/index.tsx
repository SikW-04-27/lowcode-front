import { Checkbox } from "antd";

export default function Index(props: any) {
  const { caption, disabled } = props;
  return (
    <div>
      <Checkbox disabled={disabled}>{caption || "多选框"}</Checkbox>
    </div>
  );
}
