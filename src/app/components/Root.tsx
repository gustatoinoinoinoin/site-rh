import { Outlet } from "react-router";
import { Toaster } from "./ui/sonner";

export function Root() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400">
      <Outlet />
      <Toaster />
    </div>
  );
}
