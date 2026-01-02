"use client";

import { Button } from "@/components/ui/button";
import api from "@/lib/api";
import { LogOut } from "lucide-react";
import { toast } from "react-toastify";

export default function LogoutButton() {

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");

      toast.info("Logged out successfully!");

      // Allow toast to render before redirect
      setTimeout(() => {
        window.location.href = "/"; 
      }, 300);
    } catch (error) {
      toast.error("Logout failed. Please try again.");
    }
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
