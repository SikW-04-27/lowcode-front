import { Button, Empty } from "antd";
import { useRouter } from "next/navigation";

interface PropsType {
  size: "small" | "large";
}

export default function RemindLogin(props: PropsType) {
  const { size } = props;
  const height = size === "small" ? 60 : 200;
  const router = useRouter();

  const toLogin = () => {
    router.push("/user/login");
  };
  return (
    <Empty
      image="https://gw.alipayobjects.com/zos/antfincdn/ZHrcdLPrvN/empty.svg"
      imageStyle={{ height }}
      description={<span>想了解更多？请登录</span>}
    >
      <Button type="primary" onClick={toLogin}>
        登录
      </Button>
    </Empty>
  );
}
