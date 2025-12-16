"use client";

import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";

export default function LogoutButton() {
  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/auth/logout-success"; // or /auth/logout-success
  };

  return (
    <Button
      variant="ghost"
      className="text-red-600 flex items-center w-full justify-start"
      onClick={handleLogout}
    >
      <LogOut className="mr-2 h-4 w-4" />
      Log Out
    </Button>
  );
}
