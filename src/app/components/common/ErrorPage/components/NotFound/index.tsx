import { Empty } from "antd";

interface PropsType {
  size: "small" | "large";
}

export default function NotFound(props: PropsType) {
  const { size } = props;
  const height = size === "small" ? 60 : 200;
  return (
    <Empty
      image="https://gw.alipayobjects.com/zos/antfincdn/ZHrcdLPrvN/empty.svg"
      imageStyle={{ height }}
      description={<span>找不到该页面</span>}
    ></Empty>
  );
}
