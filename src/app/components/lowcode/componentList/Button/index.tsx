import { Button } from "antd";
export default function Index(props: any) {
  const { caption } = props;
  return (
    <div>
      <Button>{caption || "按钮"}</Button>
    </div>
  );
}
