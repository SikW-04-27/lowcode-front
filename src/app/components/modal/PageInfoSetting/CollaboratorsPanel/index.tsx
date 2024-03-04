import { User } from "@/common/type";
import { findCollaborator } from "@/request/api";
import { debounce } from "@/utils/utils";
import { Avatar, Button, Input, List } from "antd";
import { useEffect, useState } from "react";

interface PropsType {
  pageId: number;
}
export default function CollaboratorsPanel(props: PropsType) {
  const [collaborators, setCollaborators] = useState<User[]>([]);

  const getFindCollaborator = (value?: string) => {
    findCollaborator({
      pageId: props.pageId,
      userName: value || "",
    }).then((res) => {
      console.log(res);
      setCollaborators(res);
    });
  };

  const searchUser = (e: any) => {
    const value = e.target.value;
    getFindCollaborator(value);
  };

  useEffect(() => {
    getFindCollaborator();
  }, []);

  return (
    <div>
      <Input
        className="mb-3"
        placeholder="搜索用户"
        onChange={debounce(searchUser, 500)}
      />
      <List
        bordered
        dataSource={collaborators}
        renderItem={(user) => {
          return (
            <List.Item>
              <div className="flex items-center">
                <Avatar
                  src={
                    user.avatar ||
                    "https://api.dicebear.com/7.x/miniavs/svg?seed=2"
                  }
                />
                <div>{user.userName}</div>
              </div>
              <div>
                {user.isCollaborator ? (
                  <Button danger type="primary">
                    删除协作者
                  </Button>
                ) : (
                  <Button type="primary">添加协作者</Button>
                )}
              </div>
            </List.Item>
          );
        }}
      />
    </div>
  );
}
