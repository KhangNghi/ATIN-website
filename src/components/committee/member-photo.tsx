import type { CommitteeMember } from "@/lib/content";
import { cn } from "@/lib/utils";

function initials(name: string) {
  return name
    .replace(/,.*$/, "")
    .split(/\s+/)
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

/** Round headshot, or the organization mark / initials when there is no photo. */
export function MemberPhoto({
  member,
  className,
}: {
  member: Pick<CommitteeMember, "name" | "photo" | "org">;
  className?: string;
}) {
  if (member.photo) {
    return (
      <img
        src={member.photo}
        alt={`${member.name.replace(/,.*$/, "")} headshot`}
        width={320}
        height={320}
        loading="lazy"
        decoding="async"
        className={cn("aspect-square rounded-full object-cover", className)}
      />
    );
  }
  if (member.org.logo) {
    return (
      <span
        className={cn(
          "flex aspect-square items-center justify-center rounded-full bg-white p-4 shadow-border",
          className,
        )}
      >
        <img src={member.org.logo} alt="" className="brand-mark w-full object-contain" />
      </span>
    );
  }
  return (
    <span
      aria-hidden
      className={cn(
        "font-display flex aspect-square items-center justify-center rounded-full bg-mist/40 text-2xl text-moss",
        className,
      )}
    >
      {initials(member.name)}
    </span>
  );
}
