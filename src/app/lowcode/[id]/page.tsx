"use client";
import CanvasArea from "@/app/components/lowcode/content/CanvasArea";
import ComponentsArea from "@/app/components/lowcode/content/ComponentsArea";
import ConfigurationArea from "@/app/components/lowcode/content/ConfigurationArea";
import { PageInfo } from "@/common/type";
import { getOnePage } from "@/request/api";
import store from "@/store";
import { lowcodeAction } from "@/store/actionType";
import useDispatch from "@/store/useDispatch";
import { useEffect } from "react";

interface PropsType {
  params: { id: string };
}
export default function Page(props: PropsType) {
  const dispatch = store.dispatch;
  const pageId = props.params.id;
  const { pageInfo } = useDispatch();
  useEffect(() => {
    getOnePage(pageId).then((res: PageInfo) => {
      dispatch({ type: lowcodeAction.updateComList, value: res.pageDSL || [] });
      dispatch({ type: lowcodeAction.updatePageInfo, value: res });
    });
  }, []);
  return (
    <div className="flex flex-row">
      {pageInfo?.writable && <ComponentsArea />}
      <CanvasArea
        pageId={pageId}
        pageName={pageInfo?.pageName || ""}
        writable={pageInfo?.writable || false}
      />
      {pageInfo?.writable && <ConfigurationArea />}
    </div>
  );
}
