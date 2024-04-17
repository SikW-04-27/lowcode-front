import { Empty } from "antd";

interface PropsType {
  size: "small" | "large";
  message?: string;
}

export default function NotFound(props: PropsType) {
  const { size, message } = props;
  const height = size === "small" ? 60 : 200;
  return (
    <Empty
      image="https://gw.alipayobjects.com/zos/antfincdn/ZHrcdLPrvN/empty.svg"
      imageStyle={{ height }}
      description={<span>{message || "找不到该页面"}</span>}
    ></Empty>
  );
}
