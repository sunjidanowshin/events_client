import Link from "next/link";
import { FaHandsHelping } from "react-icons/fa";

export default function Brand({ compact = false, className = "" }) {
  return (
    <Link href="/" className={`flex items-center gap-2 ${className}`}>
      <span
        className={`flex items-center justify-center rounded-full bg-primary text-primary-content ${
          compact ? "h-8 w-8" : "h-9 w-9"
        }`}
      >
        <FaHandsHelping className={compact ? "text-base" : "text-lg"} />
      </span>
      <span className={`font-bold tracking-tight ${compact ? "text-lg" : "text-xl"}`}>
        CommunityCare
      </span>
    </Link>
  );
}
