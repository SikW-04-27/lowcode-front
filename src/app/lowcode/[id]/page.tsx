"use client";
import CanvasArea from "@/app/components/lowcode/content/CanvasArea";
import ComponentsArea from "@/app/components/lowcode/content/ComponentsArea";
import ConfigurationArea from "@/app/components/lowcode/content/ConfigurationArea";
import { PageInfo } from "@/common/type";
import { getOnePage } from "@/request/api";
import store, { initialStateType } from "@/store";
import { lowcodeAction } from "@/store/actionType";
import useDispatch from "@/store/useDispatch";
import { Spin } from "antd";
import { memo, useEffect, useState } from "react";
import { useSelector } from "react-redux";

interface PropsType {
  params: { id: string };
}
function Page(props: PropsType) {
  const dispatch = store.dispatch;
  const pageId = props.params.id;
  const pageInfo = useSelector((state: initialStateType) => state.pageInfo);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    getOnePage(pageId).then((res: PageInfo) => {
      dispatch({ type: lowcodeAction.updateComList, value: res.pageDSL || [] });
      dispatch({ type: lowcodeAction.updatePageInfo, value: res });
      setLoading(false);
    });
  }, []);
  return (
    <div className="flex flex-row h-screen justify-center">
      {loading ? (
        <Spin className="mt-32" />
      ) : (
        <>
          {pageInfo?.writable && <ComponentsArea />}
          <CanvasArea
            pageId={pageId}
            pageName={pageInfo?.pageName || ""}
            writable={pageInfo?.writable || false}
          />
          {pageInfo?.writable && <ConfigurationArea />}
        </>
      )}
    </div>
  );
}

export default memo(Page);
