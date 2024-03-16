import { Carousel, Image } from "antd";
import { ComponentCommonProps } from "../commonType";

interface ImageType {
  name: string;
  status: string;
  uid: string;
  url: string;
}

interface PropsType extends ComponentCommonProps {
  images?: ImageType[];
  autoplay?: boolean;
  effect?: "fade" | "scrollx";
  preview?: boolean;
  dots?: boolean;
}
export default function Index(props: PropsType) {
  const {
    images,
    autoplay = true,
    effect,
    preview = true,
    dots = true,
    configStyle = {},
  } = props;
  const { height = "200px", width = "100%", objectFit = "cover" } = configStyle;
  return (
    <Carousel
      autoplay={autoplay}
      effect={effect || "scrollx"}
      dots={dots}
      style={{ width: "300px", height, ...configStyle }}
    >
      {images &&
        images.map((item) => {
          return (
            <div key={item.uid}>
              <Image
                style={{ objectFit }}
                alt={item.name}
                src={item.url}
                height={height}
                width={width}
                preview={preview}
              />
            </div>
          );
        })}
    </Carousel>
  );
}
