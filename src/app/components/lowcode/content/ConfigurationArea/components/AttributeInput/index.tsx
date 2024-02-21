import { Input, Switch, Select } from "antd";

export default function Index(props: any) {
  const { onChange, type, defaultValue, options, curSelectCom, value } = props;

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
    }
  };

  return <div>{getAttributeInput()}</div>;
}
