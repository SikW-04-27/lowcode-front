import { PageInfo } from "@/common/type";
import { Avatar, Card, Input, Pagination, Tag, message } from "antd";
import { EyeOutlined, CopyOutlined } from "@ant-design/icons";
import { useRouter } from "next/navigation";
import { getAllPages } from "@/request/api";
import { useEffect, useState } from "react";
import useDebounce from "@/utils/useDebounce";

interface PropsType {}

export default function ProjectList(props: PropsType) {
  const router = useRouter();
  const [pageList, setPageList] = useState<PageInfo[]>([]);
  const [total, setTotal] = useState(0);
  const [searchText, setSearchText] = useState("");
  const [pageNum, setPageNum] = useState(1);

  const requestAllPages = (
    searchText: string = "",
    pageNum?: number,
    limit: number = 10
  ) => {
    getAllPages({ searchText, pageNum, limit }).then((res: any) => {
      setPageList(res.data);
      setTotal(res.total);
    });
  };

  const toPageDetail = (pageId: number) => {
    router.push(`lowcode/${pageId}`);
  };

  const copyPageTag = (pageTag: string) => {
    navigator.clipboard
      .writeText(pageTag)
      .then(() => {
        message.success(`复制成功: ${pageTag}`);
      })
      .catch((err) => {
        message.success("复制失败");
      });
  };

  const debounceSearchAllPages = useDebounce(requestAllPages, 1000);
  const onChange = (e: any) => {
    const value = e.target.value;
    setSearchText(value);
    debounceSearchAllPages(value, 1);
    setPageNum(1);
  };

  const changePageNum = (e: number) => {
    setPageNum(e);
    requestAllPages(searchText, e);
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
          <CopyOutlined onClick={() => copyPageTag(pageInfo.tag)} key="copy" />,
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
          title={
            <div className="flex justify-between">
              <div
                className={`${
                  pageInfo.isPublic ? "" : "w-3/5"
                } overflow-hidden text-ellipsis`}
              >
                {pageInfo.pageName}
              </div>
              {!pageInfo.isPublic && <Tag color="geekblue">private</Tag>}
            </div>
          }
          description={pageInfo.pageDescription}
        />
      </Card>
    );
  });
  return (
    <div>
      <Input className="mb-2" placeholder="搜索社区项目" onChange={onChange} />
      <div className="flex flex-wrap">{projectCards}</div>
      <Pagination
        defaultPageSize={10}
        defaultCurrent={1}
        total={total}
        current={pageNum}
        onChange={changePageNum}
      />
    </div>
  );
}
