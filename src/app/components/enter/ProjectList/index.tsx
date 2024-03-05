import { PageInfo } from "@/common/type";
import { Avatar, Card, Input } from "antd";
import { EyeOutlined, CopyOutlined } from "@ant-design/icons";
import { useRouter } from "next/navigation";

interface PropsType {
  projectList: PageInfo[];
}

export default function ProjectList(props: PropsType) {
  const router = useRouter();
  const projectList = props.projectList;

  const toPageDetail = (pageId: number) => {
    router.push(`lowcode/${pageId}`);
  };

  const projectCards = projectList.map((pageInfo) => {
    return (
      <Card
        className="text-left m-2"
        key={pageInfo.id}
        size="small"
        style={{ width: 250 }}
        actions={[
          <EyeOutlined onClick={() => toPageDetail(pageInfo.id)} key="eye" />,
          <CopyOutlined key="copy" />,
        ]}
      >
        <Card.Meta
          avatar={
            <Avatar
              src={
                pageInfo?.author?.avatar ||
                "https://api.dicebear.com/7.x/miniavs/svg?seed=2"
              }
            />
          }
          title={pageInfo.pageName}
          description={pageInfo.pageDescription}
        />
      </Card>
    );
  });
  return <div className="flex flex-wrap">{projectCards}</div>;
}
