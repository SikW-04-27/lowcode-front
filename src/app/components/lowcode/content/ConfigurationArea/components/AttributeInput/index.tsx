import { Input, Switch, Select, Button } from "antd";
import { useState } from "react";
import SelectIcon from "@/app/components/modal/SelectIcon";

export default function Index(props: any) {
  const { onChange, type, defaultValue, options, curSelectCom, value, label } =
    props;

  const [showModal, setShowModal] = useState(false);

  const getAttributeInput = () => {
    switch (type) {
      case "input": {
        return (
          <Input
            style={{ width: "120px" }}
            defaultValue={defaultValue}
            onChange={onChange}
            value={curSelectCom[value] || ""}
          />
        );
      }
      case "switch": {
        return (
          <Switch
            value={curSelectCom[value] || false}
            defaultValue={defaultValue}
            onChange={onChange}
          />
        );
      }
      case "select": {
        return (
          <Select
            value={curSelectCom[value] || defaultValue}
            style={{ width: "120px" }}
            options={options}
            defaultValue={defaultValue}
            onChange={onChange}
          ></Select>
        );
      }

      case "number": {
        return (
          <Input
            type="number"
            value={curSelectCom[value] || ""}
            style={{ width: "120px" }}
            defaultValue={defaultValue}
            onChange={onChange}
          />
        );
      }

      case "modal": {
        return (
          <Button onClick={() => setShowModal(true)} style={{ width: "120px" }}>
            {label}
          </Button>
        );
      }
    }
  };

  return (
    <div>
      {getAttributeInput()}

      <SelectIcon openModal={showModal} showModal={setShowModal} />
    </div>
  );
}
