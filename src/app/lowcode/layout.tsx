import Nav from "@/app/components/lowcode/Nav";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen flex-col md:flex-row md:overflow-hidden">
      <div className="">
        <Nav />
      </div>
      <div
        className="flex-grow md:overflow-y-auto "
        style={{ background: "#f2f2f2" }}
      >
        {children}
      </div>
    </div>
  );
}
