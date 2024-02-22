import Nav from "@/app/components/lowcode/Nav";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col">
      <div className="flex-grow" style={{ background: "#f2f2f2" }}>
        {children}
      </div>
    </div>
  );
}
