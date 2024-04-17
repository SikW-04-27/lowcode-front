import { User } from "@/common/type";
import {
  addCollaborator,
  findCollaborator,
  removeCollaborator,
} from "@/request/api";
import { debounce } from "@/utils/utils";
import { Avatar, Button, Input, List, message } from "antd";
import { useEffect, useState } from "react";

interface PropsType {
  pageId: number;
}
interface CollaboratorType extends User {
  isCollaborator: boolean;
  isAuthor: boolean;
}
export default function CollaboratorsPanel(props: PropsType) {
  const [collaborators, setCollaborators] = useState<CollaboratorType[]>([]);
  const [searchInput, setSearchInput] = useState("");

  const getFindCollaborator = (value?: string) => {
    findCollaborator({
      pageId: props.pageId,
      userName: value || "",
    }).then((res) => {
      console.log(res);
      setCollaborators(res);
    });
  };

  const searchUser = (value: string) => {
    getFindCollaborator(value);
  };

  const debounceSearchUser = debounce(getFindCollaborator, 500);

  const onChange = (e: any) => {
    const value = e.target.value;
    setSearchInput(value);
    debounceSearchUser(value);
  };

  const confirmRemoveCollaborator = (userId: number) => {
    removeCollaborator({
      pageId: props.pageId,
      userId,
    })
      .then((res) => {
        message.success("删除协作者成功");
        searchUser(searchInput);
      })
      .catch((err) => {
        message.error(err.message);
      });
  };

  const confirmAddCollaborator = (userId: number) => {
    addCollaborator({
      pageId: props.pageId,
      userId,
    })
      .then((res) => {
        message.success("添加协作者成功");
        searchUser(searchInput);
      })
      .catch((err) => {
        message.error(err.message);
      });
  };

  useEffect(() => {
    getFindCollaborator();
  }, []);

  return (
    <div>
      <Input
        className="mb-3"
        placeholder="搜索用户"
        onChange={onChange}
        value={searchInput}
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
                <div className="ml-2">{user.userName}</div>
              </div>
              <div>
                {user.isAuthor ? (
                  user.isCollaborator ? (
                    <Button
                      onClick={() => confirmRemoveCollaborator(user.id)}
                      danger
                      type="primary"
                    >
                      删除协作者
                    </Button>
                  ) : (
                    <Button
                      onClick={() => confirmAddCollaborator(user.id)}
                      className="bg-green-600"
                      type="primary"
                    >
                      添加协作者
                    </Button>
                  )
                ) : (
                  <></>
                )}
              </div>
            </List.Item>
          );
        }}
      />
    </div>
  );
}
