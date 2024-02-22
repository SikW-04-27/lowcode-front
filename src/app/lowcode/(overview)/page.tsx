import CanvasArea from "@/app/components/lowcode/content/CanvasArea";
import ComponentsArea from "@/app/components/lowcode/content/ComponentsArea";
import ConfigurationArea from "@/app/components/lowcode/content/ConfigurationArea";

export default function Page() {
  return (
    <div className="flex flex-row">
      <ComponentsArea />
      <CanvasArea />
      <ConfigurationArea />
    </div>
  );
}
