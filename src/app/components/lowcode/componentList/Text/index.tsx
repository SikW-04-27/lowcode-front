import { ComponentCommonProps } from "../commonType";

interface PropsType extends ComponentCommonProps {
  text: string;
}
export default function Index(props: PropsType) {
  const { configStyle, text } = props;
  return (
    <div
      style={{
        display: "flex",
        width: "30px",
        height: "30px",
        ...configStyle,
      }}
    >
      {text}
    </div>
  );
}
