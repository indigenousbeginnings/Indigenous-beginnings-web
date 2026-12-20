import { SOCIAL_HANDLE, socialHref } from "@/lib/site-config";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  linkClassName?: string;
};

export function SocialHandle({ className, linkClassName }: Props) {
  const facebook = socialHref("facebook");
  const instagram = socialHref("instagram");

  if (!facebook && !instagram) {
    return <span className={className}>{SOCIAL_HANDLE}</span>;
  }

  return (
    <span className={cn("inline-flex flex-wrap items-center gap-x-3 gap-y-1", className)}>
      {facebook ? (
        <a
          href={facebook}
          className={cn("underline-offset-4 hover:underline", linkClassName)}
          rel="noopener noreferrer"
          target="_blank"
        >
          Facebook {SOCIAL_HANDLE}
        </a>
      ) : null}
      {instagram ? (
        <a
          href={instagram}
          className={cn("underline-offset-4 hover:underline", linkClassName)}
          rel="noopener noreferrer"
          target="_blank"
        >
          Instagram {SOCIAL_HANDLE}
        </a>
      ) : null}
      {!facebook || !instagram ? <span>{SOCIAL_HANDLE}</span> : null}
    </span>
  );
}
