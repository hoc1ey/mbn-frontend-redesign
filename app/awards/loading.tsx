import { AwardsSkeleton } from "@/components/awards/awards-skeleton";

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col bg-obsidian text-offwhite">
      <AwardsSkeleton />
    </div>
  );
}
