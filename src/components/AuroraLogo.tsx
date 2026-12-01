import Image from "next/image";
import mark from "@/assets/brand/aurora-birth-mark.png";
import fullLogo from "@/assets/brand/aurora-birth-logo.png";

/** The Aurora Birth mark: mother and baby in the purple circle. */
export function AuroraLogo({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <Image
      src={mark}
      alt="Aurora Birth logo"
      className={`object-contain ${className}`}
      sizes="64px"
      priority
    />
  );
}

/** The full stacked logo with the AURORA BIRTH wordmark. */
export function AuroraLogoFull({ className = "h-20 w-auto" }: { className?: string }) {
  return <Image src={fullLogo} alt="Aurora Birth" className={className} sizes="120px" />;
}
