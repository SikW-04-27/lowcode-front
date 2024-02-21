import { Rate } from "antd";

export default function Index(props: any) {
  const { allowClear, allowHalf, count, disabled } = props;
  return (
    <div>
      <Rate
        allowClear={allowClear}
        allowHalf={allowHalf}
        count={parseInt(count) || 5}
        disabled={disabled}
      />
    </div>
  );
}
