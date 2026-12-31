import Image from "next/image";
import icon from "@/app/icon.svg";

export default function Logo({ onDark = false }) {
  return (
    <span
      className={`flex items-center gap-2.5 text-lg font-semibold tracking-tight whitespace-nowrap ${
        onDark ? "text-white" : "text-[#0f2547]"
      }`}
    >
      <Image src={icon} alt="" loading="eager" className="size-8 shrink-0" />
      <span>
        DevMentor{" "}
        <span className={onDark ? "text-blue-300" : "text-blue-600"}>AI</span>
      </span>
    </span>
  );
}
