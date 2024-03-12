import { ComponentCommonProps } from "../commonType";

interface PropsType extends ComponentCommonProps {
  children?: any;
}
export default function Index(props: PropsType) {
  const { configStyle, children } = props;
  return (
    <div
      style={{
        display: "flex",
        width: "30px",
        height: "30px",
        ...configStyle,
      }}
    >
      {children && children.map((item: any) => item)}
    </div>
  );
}
