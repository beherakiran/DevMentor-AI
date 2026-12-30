"use client";

import { useAuth } from "@/context/AuthContext";
import PageHeading from "./PageHeading";

export default function WelcomeSection() {
  const { user } = useAuth();

  return (
    <PageHeading
      title={`Welcome back, ${user.name}`}
      description="Continue your learning journey."
    />
  );
}
