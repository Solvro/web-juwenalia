import { PaddingWrapper } from "@/components/padding-wrapper";
import { cn } from "@/lib/utils";

interface HomepageHeaderProps {
  children: React.ReactNode;
  variant?: "default" | "alternative";
}

export function HomepageHeader({
  children,
  variant = "default",
}: HomepageHeaderProps) {
  return (
    <PaddingWrapper
      className={cn(
        "bg-gradient-alt-4 text-background w-fit rounded-r-full py-2 text-2xl font-extrabold sm:text-xl md:text-3xl lg:py-3 lg:text-4xl xl:py-5",
        variant === "alternative" && "bg-gradient-alt-5",
      )}
    >
      <h2>{children}</h2>
    </PaddingWrapper>
  );
}
