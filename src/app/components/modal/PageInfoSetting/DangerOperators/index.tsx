import { removeOnePage } from "@/request/api";
import { Button, message } from "antd";
import { useRouter } from "next/navigation";

interface PropsType {
  pageId: number;
}
export default function DangerOperators(props: PropsType) {
  const router = useRouter();
  const { pageId } = props;
  const removePage = () => {
    removeOnePage(+pageId)
      .then(() => {
        message.success("删除成功");
        router.push("/");
      })
      .catch((err) => {
        message.error(err.message || "删除失败");
      });
  };
  return (
    <div>
      <Button onClick={removePage} className="mr-2" danger type="primary">
        删除该页面
      </Button>
      <div className="mt-2">该删除页面操作不可撤回！！</div>
    </div>
  );
}
