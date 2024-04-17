import NotFound from "./components/NotFound";
import RemindLogin from "./components/RemindLogin";
import Unauthorized from "./components/Unauthorized";

export type ErrorPageType = "remainLogin" | "unauthorized" | "notFound";

interface PropsType {
  type: ErrorPageType;
  size?: "small" | "large";
}

export default function ErrorPage(props: PropsType) {
  const type = props.type;
  const size = props.size || "small";
  const getErrorPage = () => {
    switch (type) {
      case "remainLogin": {
        return <RemindLogin size={size} />;
      }
      case "unauthorized": {
        return <Unauthorized size={size} />;
      }
      case "notFound": {
        return <NotFound size={size} />;
      }
    }
  };
  return getErrorPage();
}
