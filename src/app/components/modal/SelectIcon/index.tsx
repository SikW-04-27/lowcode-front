import { Modal } from "antd";
import iconMap from "./iconMap";
import "./index.css";
import { memo, useState } from "react";
import useDispatch from "@/store/useDispatch";
import { comType } from "@/common/type";
import store, { initialStateType } from "@/store";
import { lowcodeAction } from "@/store/actionType";
import searchComFromComList from "@/common/searchComFromComList";
import { useSelector } from "react-redux";

interface propsType {
  openModal: boolean;
  showModal: (state: boolean) => void;
}
function SelectIconModal(props: propsType) {
  const dispatch = store.dispatch;
  const { openModal, showModal } = props;
  const [selectIcon, setSelectIcon] = useState("");
  const comList = useSelector((state: initialStateType) => state.comList);
  const curSelectComId = useSelector(
    (state: initialStateType) => state.curSelectComId
  );
  const comListTarget: comType[] = JSON.parse(JSON.stringify(comList));
  console.log(curSelectComId, comListTarget);
  const curSelectCom = searchComFromComList(
    comListTarget,
    curSelectComId || ""
  );

  const handleOk = () => {
    if (!curSelectCom) {
      throw new Error("当前没有选中的元素");
    }
    curSelectCom.type = selectIcon;
    dispatch({ type: lowcodeAction.updateComList, value: comListTarget });
    showModal(false);
    setSelectIcon("");
  };

  const handleCancel = () => {
    showModal(false);
    setSelectIcon("");
  };
  return (
    <div>
      <Modal
        open={openModal}
        onOk={handleOk}
        onCancel={handleCancel}
        closable={false}
      >
        <div className="iconList">
          {iconMap.map((item) => {
            const Icon = require("@ant-design/icons")[item];
            return (
              <div
                className={selectIcon === item ? "activeIcon" : "iconItem"}
                key={item}
                onClick={() => {
                  setSelectIcon(item);
                }}
              >
                <Icon />
              </div>
            );
          })}
        </div>
      </Modal>
    </div>
  );
}

export default memo(SelectIconModal);
