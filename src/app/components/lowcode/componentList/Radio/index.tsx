import { Radio } from "antd";

export default function Index(props: any) {
  const { caption, disabled } = props;
  // TODO: 单选框需要引入单选框组
  return (
    <div>
      <Radio disabled={disabled}>{caption || "单选框"}</Radio>
    </div>
  );
}
