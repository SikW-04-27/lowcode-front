import { PageInfo } from "@/common/type";
import { Avatar, Card, Input } from "antd";
import { EyeOutlined, CopyOutlined } from "@ant-design/icons";
import { useRouter } from "next/navigation";
import { getAllPages } from "@/request/api";
import { useEffect, useState } from "react";
import { debounce } from "@/utils/utils";

interface PropsType {}

export default function ProjectList(props: PropsType) {
  const router = useRouter();
  const [pageList, setPageList] = useState<PageInfo[]>([]);

  const requestAllPages = (value?: string) => {
    getAllPages({ searchText: value || "" }).then((res) => {
      setPageList(res);
    });
  };

  const toPageDetail = (pageId: number) => {
    router.push(`lowcode/${pageId}`);
  };

  const debounceSearchAllPages = debounce(requestAllPages, 500);
  const onChange = (e: any) => {
    const value = e.target.value;
    debounceSearchAllPages(value);
  };

  useEffect(() => {
    requestAllPages();
  }, []);

  const projectCards = pageList.map((pageInfo) => {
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
          className="h-14"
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
  return (
    <div>
      <Input className="mb-2" placeholder="搜索社区项目" onChange={onChange} />
      <div className="flex flex-wrap">{projectCards}</div>
    </div>
  );
}
