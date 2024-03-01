"use client";
import CanvasArea from "@/app/components/lowcode/content/CanvasArea";
import ComponentsArea from "@/app/components/lowcode/content/ComponentsArea";
import ConfigurationArea from "@/app/components/lowcode/content/ConfigurationArea";
import { getOnePage } from "@/request/api";
import store from "@/store";
import { lowcodeAction } from "@/store/actionType";
import { useEffect } from "react";

interface PropsType {
  params: { id: string };
}
export default function Page(props: PropsType) {
  const dispatch = store.dispatch;
  const pageId = props.params.id;
  useEffect(() => {
    getOnePage(pageId).then((res) => {
      dispatch({ type: lowcodeAction.updateComList, value: res.pageDSL || [] });
    });
  }, []);
  return (
    <div className="flex flex-row">
      <ComponentsArea />
      <CanvasArea pageId={pageId} />
      <ConfigurationArea />
    </div>
  );
}
