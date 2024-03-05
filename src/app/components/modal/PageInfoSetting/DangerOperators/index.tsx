import { removeOnePage } from "@/request/api";
import { Button } from "antd";

interface PropsType {
  pageId: number;
}
export default function DangerOperators(props: PropsType) {
  const { pageId } = props;
  const removePage = () => {
    removeOnePage(+pageId).then((res) => {
      console.log(res);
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
