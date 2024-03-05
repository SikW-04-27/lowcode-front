import { PageInfo } from "@/common/type";
import { Avatar, Button, Divider, Input, List } from "antd";
import { useRouter } from "next/navigation";

interface PropsType {
  data: PageInfo[];
}
export default function MyProjectList(props: PropsType) {
  const router = useRouter();
  const data = props.data;

  const createPage = () => {
    router.push("/create");
  };

  const toPageDetail = (pageId: number) => {
    router.push(`lowcode/${pageId}`);
  };

  const projectList = data.map((pageInfo) => {
    const author = pageInfo.author;
    return (
      <div key={pageInfo.id}>
        <div className="my-1 flex-row flex items-center">
          <Avatar
            className="w-5 h-5 mr-1"
            src={
              pageInfo?.author?.avatar ||
              `https://api.dicebear.com/7.x/miniavs/svg?seed=${pageInfo.id}`
            }
          />
          <div className="">{author.userName}</div>
          <div className="mx-1"> / </div>
          <a className="" onClick={() => toPageDetail(pageInfo.id)}>
            {pageInfo.pageName}
          </a>
        </div>
        {/* <Divider className="my-1" /> */}
      </div>
    );
  });

  return (
    <div className="pt-6">
      <div className="px-7">
        <div className="my-2 flex justify-between items-center">
          <div className="font-bold ">我的项目</div>
          <Button
            type="primary"
            size="small"
            className="w-12 h-6 text-xs bg-green-600"
            onClick={createPage}
          >
            新建
          </Button>
        </div>

        <Input className="mb-2" placeholder="请输入项目名" />
        {projectList}
      </div>
    </div>
  );
}
