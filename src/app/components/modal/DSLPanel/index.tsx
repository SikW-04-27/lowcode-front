import searchComFromComList from "@/common/searchComFromComList";
import useDispatch from "@/store/useDispatch";
import { Modal, Typography } from "antd";

const { Paragraph } = Typography;
interface PropsType {
  showDSL: boolean;
  setShowDSL: (state: boolean) => void;
  selectComId: string;
}
// TODO: 修改DSL可以同步组件
export default function DSLPanel(props: PropsType) {
  const { showDSL, setShowDSL, selectComId } = props;
  const { comList } = useDispatch();
  const comListTarget = JSON.parse(JSON.stringify(comList));
  const selectNode = searchComFromComList(comListTarget, selectComId);

  return (
    <Modal
      open={showDSL}
      onOk={() => {
        setShowDSL(false);
      }}
      onCancel={() => {
        setShowDSL(false);
      }}
      closable={false}
    >
      <Paragraph
        style={{
          maxWidth: 440,
          marginTop: 24,
        }}
      >
        <pre
          style={{
            border: "none",
            height: "370px",
            width: "450px",
            overflow: "auto",
          }}
        >
          {JSON.stringify(selectNode, null, 2)}
        </pre>
      </Paragraph>
    </Modal>
  );
}
