import { PageInfo, comType } from "@/common/type";
import { configureStore } from "@reduxjs/toolkit";
import { lowcodeAction } from "./actionType";

export interface initialStateType {
  comList: comType[];
  curCom: undefined | string;
  curSelectComId: string | undefined;
  pageInfo: PageInfo | null;
  injectCode: any;
}

const initialState: initialStateType = {
  comList: [],
  curCom: void 0,
  curSelectComId: void 0,
  pageInfo: null,
  injectCode: { data: { info: { title: "广州" } } },
};

const reducer = (state: any = initialState, action: any) => {
  switch (action.type) {
    case lowcodeAction.updateCurCom: {
      return { ...state, curCom: action.value };
    }
    case lowcodeAction.updateComList: {
      return { ...state, comList: action.value };
    }
    case lowcodeAction.updateSelectComId: {
      return { ...state, curSelectComId: action.value };
    }
    case lowcodeAction.updatePageInfo: {
      return { ...state, pageInfo: action.value };
    }
    case lowcodeAction.updateInjectCode: {
      return { ...state, injectCode: action.value };
    }
    default: {
      return state;
    }
  }
};

export default configureStore({
  reducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      //关闭redux序列化检测
      serializableCheck: false,
    }),
});
