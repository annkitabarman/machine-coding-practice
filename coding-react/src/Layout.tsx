import { Outlet } from "react-router-dom";
export default function Layout() {
  return (
    <div className="bg-pink-300 min-h-dvh p-10">
      <Outlet />
    </div>
  );
}
