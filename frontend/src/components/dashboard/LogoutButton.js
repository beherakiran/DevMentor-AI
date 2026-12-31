"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { useAuth } from "@/context/AuthContext";
import { LogOut } from "@/components/icons";
import Button from "@/components/ui/Button";

export default function LogoutButton({ onError }) {
  const router = useRouter();
  const { logout } = useAuth();
  const [submitting, setSubmitting] = useState(false);

  async function handleLogout() {
    setSubmitting(true);

    const success = await logout();

    if (success) {
      toast.success("You have been logged out.");
      router.replace("/login");
    } else {
      setSubmitting(false);
      onError?.();
      toast.error("Couldn't log you out. Please try again.");
    }
  }

  return (
    <Button
      variant="ghost"
      size="row"
      onClick={handleLogout}
      disabled={submitting}
    >
      <LogOut />
      {submitting ? "Logging out..." : "Log out"}
    </Button>
  );
}
