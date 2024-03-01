"use client";
import CanvasArea from "@/app/components/lowcode/content/CanvasArea";
import ComponentsArea from "@/app/components/lowcode/content/ComponentsArea";
import ConfigurationArea from "@/app/components/lowcode/content/ConfigurationArea";

interface PropsType {
  params: { id: string };
}
export default function Page(props: PropsType) {
  console.log(props.params.id);
  return (
    <div className="flex flex-row">
      <ComponentsArea />
      <CanvasArea />
      <ConfigurationArea />
    </div>
  );
}
