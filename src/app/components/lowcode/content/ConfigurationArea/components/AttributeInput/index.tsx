import { Input, Switch, Select, Button, ColorPicker } from "antd";
import { memo, useState } from "react";
import SelectIcon from "@/app/components/modal/SelectIcon";
import SizeInput from "./AttributeAtomInputs/SizeInput";
import ImagesUpload from "./AttributeAtomInputs/ImagesUpload";
import SpacingInput from "./AttributeAtomInputs/SpacingInput";
import { ApiOutlined } from "@ant-design/icons";
import DynamicAttribute from "./DynamicAttribute";

function AttributeInput(props: any) {
  const { onChange, type, defaultValue, options, curSelectCom, value, label } =
    props;

  const [showModal, setShowModal] = useState(false);
  const [isDynamic, setDynamic] = useState(
    type === "event" || curSelectCom[value]?.type === "dynamic"
  );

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
            value={
              curSelectCom?.configStyle?.[value] ||
              curSelectCom[value] ||
              defaultValue
            }
            style={{ width: "120px" }}
            options={options}
            onChange={onChange}
          ></Select>
        );
      }

      case "number": {
        return (
          <Input
            value={
              curSelectCom[value] ||
              parseInt(curSelectCom?.configStyle?.[value] || "") ||
              "0"
            }
            style={{ width: "120px" }}
            defaultValue={defaultValue}
            onChange={onChange}
          />
        );
      }

      case "modal": {
        return (
          <div>
            <Button
              onClick={() => setShowModal(true)}
              style={{ width: "120px" }}
            >
              {label}
            </Button>
            <SelectIcon openModal={showModal} showModal={setShowModal} />
          </div>
        );
      }

      case "color": {
        return (
          <ColorPicker
            showText
            value={
              curSelectCom?.configStyle?.[value] ||
              curSelectCom[value] ||
              "#000000"
            }
            style={{ width: "120px" }}
            defaultValue={defaultValue}
            onChangeComplete={onChange}
          />
        );
      }

      // TODO：限制单位
      case "size": {
        return (
          <SizeInput
            value={value}
            onChange={onChange}
            curSelectCom={curSelectCom}
          />
        );
      }

      case "imagesUpload": {
        return (
          <ImagesUpload
            curSelectCom={curSelectCom}
            onChange={onChange}
            value={value}
          />
        );
      }

      case "spacing": {
        return (
          <SpacingInput
            value={value}
            onChange={onChange}
            curSelectCom={curSelectCom}
          />
        );
      }
    }
  };

  return (
    <div className="flex">
      {isDynamic ? (
        <DynamicAttribute
          value={value}
          onChange={onChange}
          curSelectCom={curSelectCom}
        />
      ) : (
        getAttributeInput()
      )}
      {type !== "event" ? (
        <ApiOutlined className="ml-2" onClick={() => setDynamic(!isDynamic)} />
      ) : (
        <></>
      )}
    </div>
  );
}

export default memo(AttributeInput);
