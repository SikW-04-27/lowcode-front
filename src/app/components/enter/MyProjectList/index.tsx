import { projectItemInfo } from "@/common/type";
import { Avatar, Button, Divider, Input, List } from "antd";
import { useRouter } from "next/navigation";

interface PropsType {
  data: projectItemInfo[];
}
export default function MyProjectList(props: PropsType) {
  const router = useRouter();
  const data = props.data;

  const createPage = () => {
    router.push("/create");
  };

  const projectList = data.map((projectItem) => {
    console.log(projectItem);

    return (
      <div key={projectItem.id + new Date()}>
        <div className="my-1 flex-row flex items-center">
          <Avatar
            className="w-5 h-5 mr-1"
            src={
              projectItem.authorAvatar ||
              `https://api.dicebear.com/7.x/miniavs/svg?seed=${projectItem.id}`
            }
          />
          <div className="">{projectItem.pageName}</div>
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
