import { projectItemInfo } from "@/common/type";
import { Avatar, Card, Input } from "antd";
import { EyeOutlined, CopyOutlined } from "@ant-design/icons";

interface PropsType {
  projectList: projectItemInfo[];
}

export default function ProjectList(props: PropsType) {
  const projectList = props.projectList;
  const projectCards = projectList.map((item) => {
    return (
      <Card
        className="text-left m-2"
        key={item.id + new Date().valueOf()}
        size="small"
        style={{ width: 250 }}
        actions={[<EyeOutlined key="eye" />, <CopyOutlined key="copy" />]}
      >
        <Card.Meta
          avatar={
            <Avatar
              src={
                item.authorAvatar ||
                "https://api.dicebear.com/7.x/miniavs/svg?seed=2"
              }
            />
          }
          title={item.pageName}
          description={item.projectDescription}
        />
      </Card>
    );
  });
  return (
    <div className="flex flex-wrap">
      {projectCards}
      {projectCards}
    </div>
  );
}
