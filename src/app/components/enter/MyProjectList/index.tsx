import { projectItemInfo } from "@/common/type";
import { Avatar, Button, Divider, Input, List } from "antd";

interface PropsType {
  data: projectItemInfo[];
}
export default function MyProjectList(props: PropsType) {
  const data = props.data;
  const projectList = data.map((projectItem) => {
    return (
      <div key={projectItem.id}>
        <div className="my-1 flex-row flex items-center">
          <Avatar
            className="w-5 h-5 mr-1"
            src={
              projectItem.authorAvatar ||
              `https://api.dicebear.com/7.x/miniavs/svg?seed=${projectItem.id}`
            }
          />
          <div className="">{projectItem.projectName}</div>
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
