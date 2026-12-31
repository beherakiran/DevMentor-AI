import Link from "next/link";
import { ArrowLeft } from "@/components/icons";

export default function BackLink({ href, children }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 rounded text-sm font-medium text-blue-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
    >
      <ArrowLeft className="size-4" />
      {children}
    </Link>
  );
}
