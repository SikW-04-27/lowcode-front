import DSLPanel from "@/app/components/modal/DSLPanel";
import useDispatch from "@/store/useDispatch";
import { Button } from "antd";
import { useState } from "react";

export default function CheckComponentDSL() {
  const [showDSL, setShowDSL] = useState(false);
  const { curSelectComId } = useDispatch();
  const check = () => {
    setShowDSL(true);
  };
  return (
    <div>
      <Button onClick={check}>查看组件DSL</Button>
      <DSLPanel
        showDSL={showDSL}
        setShowDSL={setShowDSL}
        selectComId={curSelectComId as string}
      />
    </div>
  );
}
