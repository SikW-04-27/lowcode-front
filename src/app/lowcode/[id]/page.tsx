"use client";
import ErrorPage, { ErrorPageType } from "@/app/components/common/ErrorPage";
import CanvasArea from "@/app/components/lowcode/content/CanvasArea";
import ComponentsArea from "@/app/components/lowcode/content/ComponentsArea";
import ConfigurationArea from "@/app/components/lowcode/content/ConfigurationArea";
import { PageInfo } from "@/common/type";
import { getOnePage } from "@/request/api";
import errorCode from "@/request/errorCode";
import store, { initialStateType } from "@/store";
import { lowcodeAction } from "@/store/actionType";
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
  const [isErrorPage, setIsErrorPage] = useState(false);
  const [errorType, setErrorType] = useState<ErrorPageType>("remainLogin");
  const [errorMessage, setErrorMessage] = useState("");
  useEffect(() => {
    getOnePage(pageId)
      .then((res: PageInfo) => {
        let injectCode = {};
        try {
          // 执行数据库的injection字段，并将返回的对象存入redux的injectCode
          injectCode = eval(res.injection);
        } catch {
          console.warn("解析数据库的injectionCode失败");
        }

        dispatch({
          type: lowcodeAction.updateComList,
          value: res.pageDSL || [],
        });
        dispatch({ type: lowcodeAction.updatePageInfo, value: res });
        dispatch({ type: lowcodeAction.updateInjectCode, value: injectCode });
        setLoading(false);
      })
      .catch((err) => {
        if (err.code === errorCode.NOT_LOGIN) {
          setErrorType("remainLogin");
        } else if (err.code === errorCode.NOT_PERMISSION) {
          setErrorType("unauthorized");
        } else if (err.code === errorCode.NOT_FOUND) {
          setErrorType("notFound");
        }
        setErrorMessage(err.message);
        setIsErrorPage(true);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);
  return (
    <div className="flex flex-row h-screen justify-center">
      {loading ? (
        <Spin className="mt-32" />
      ) : isErrorPage ? (
        <ErrorPage type={errorType} size="large" message={errorMessage} />
      ) : (
        <>
          {pageInfo?.writable && <ComponentsArea pageId={pageId} />}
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
