import React from "react";
import { UploadOutlined } from "@ant-design/icons";
import { Button, Upload } from "antd";
import type { UploadFile, UploadProps } from "antd";

interface PropsType {
  curSelectCom: any;
  value: string;
  onChange: any;
}

function ImagesUpload(props: PropsType) {
  const { onChange, value, curSelectCom } = props;

  const changeUpload: UploadProps["onChange"] = (e) => {
    const file: UploadFile = e.file;
    const imageList = curSelectCom[value]
      ? JSON.parse(JSON.stringify(curSelectCom[value]))
      : [];
    if (e.file.status === "done") {
      const newImage = {
        uid: file.uid,
        name: file.name,
        status: file.status,
        url: file.response?.data?.url,
      };
      imageList.push(newImage);
      onChange(imageList);
    } else if (file.status === "removed") {
      onChange(e.fileList);
    }
  };

  return (
    <>
      <Upload
        action="http://localhost:5000/upload/avatar"
        listType="picture"
        defaultFileList={curSelectCom[value]}
        onChange={changeUpload}
      >
        <Button icon={<UploadOutlined />}>Upload</Button>
      </Upload>
    </>
  );
}

export default ImagesUpload;
