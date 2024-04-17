import { Empty } from "antd";

interface PropsType {
  size: "small" | "large";
  message?: string;
}

export default function Unauthorized(props: PropsType) {
  const { size, message } = props;
  const height = size === "small" ? 60 : 200;
  return (
    <Empty
      image="https://gw.alipayobjects.com/zos/antfincdn/ZHrcdLPrvN/empty.svg"
      imageStyle={{ height }}
      description={<span>{message || "无访问权限"}</span>}
    ></Empty>
  );
}
