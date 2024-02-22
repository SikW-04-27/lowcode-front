import searchComFromComList from "@/common/searchComFromComList";
import useDispatch from "@/store/useDispatch";
import { Form } from "antd";

export default function Index(props: any) {
  const {
    children,
    disabled,
    labelAlign,
    labelWrap,
    size,
    colon,
    configStyle,
  } = props;
  const { comList } = useDispatch();
  return (
    <div>
      <Form
        disabled={disabled}
        labelAlign={labelAlign}
        labelWrap={labelWrap}
        size={size}
        colon={colon}
        style={{
          width: "400px",
          height: "400px",
          border: "1px solid blue",
          ...configStyle,
        }}
      >
        {children &&
          children.map((item: any) => {
            return (
              <Form.Item
                label={searchComFromComList(comList, item.key)?.label}
                key={item.id}
              >
                {item}
              </Form.Item>
            );
          })}
      </Form>
    </div>
  );
}
