import { PageInfo } from "@/common/type";
import { getUserPages } from "@/request/api";
import { debounce } from "@/utils/utils";
import { Avatar, Button, Divider, Empty, Input, List, Skeleton } from "antd";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface PropsType {}
export default function MyProjectList(props: PropsType) {
  const router = useRouter();
  const [userPages, setUserPages] = useState<PageInfo[]>([]);
  const [isLogin, setIsLogin] = useState(false);
  const [loading, setLoading] = useState(true);

  const requestUserPages = (value?: string) => {
    getUserPages({ searchText: value || "" })
      .then((res) => {
        setIsLogin(true);
        setUserPages(res);
      })
      .catch((err) => {
        setIsLogin(false);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const createPage = () => {
    router.push("/create");
  };

  const toPageDetail = (pageId: number) => {
    router.push(`lowcode/${pageId}`);
  };

  const toLogin = () => {
    router.push("/user/login");
  };

  const debounceSearchUserPage = debounce(requestUserPages, 500);
  const onChange = (e: any) => {
    const value = e.target.value;
    debounceSearchUserPage(value);
  };

  useEffect(() => {
    requestUserPages();
  }, []);

  const projectList = userPages.map((pageInfo) => {
    const author = pageInfo?.author || {};
    return (
      <div key={pageInfo.id}>
        <div className="my-1 flex-row flex items-center">
          <Avatar
            className="w-5 h-5 mr-1"
            src={
              author?.avatar ||
              `https://api.dicebear.com/7.x/miniavs/svg?seed=${pageInfo.id}`
            }
          />
          <div className="">{author.userName || "默认用户"}</div>
          <div className="mx-1"> / </div>
          <a className="" onClick={() => toPageDetail(pageInfo.id)}>
            {pageInfo.pageName}
          </a>
        </div>
      </div>
    );
  });

  return loading ? (
    <div className="pt-6 px-7">
      <Skeleton active paragraph={{ rows: 4 }} />
    </div>
  ) : isLogin ? (
    <div className="pt-6 px-7">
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

      <Input className="mb-2" placeholder="请输入项目名" onChange={onChange} />
      {projectList}
    </div>
  ) : (
    <div className="h-full flex items-center justify-center">
      <Empty
        image="https://gw.alipayobjects.com/zos/antfincdn/ZHrcdLPrvN/empty.svg"
        imageStyle={{ height: 60 }}
        description={<span>想了解更多？请登录</span>}
      >
        <Button type="primary" onClick={toLogin}>
          登录
        </Button>
      </Empty>
    </div>
  );
}
