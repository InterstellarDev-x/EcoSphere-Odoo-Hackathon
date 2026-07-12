import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface ImageCardProps {
  imageUrl: string;
  title: string;
  meta: string;
  chips?: string[];
  avatarUrls?: string[];
  avatarExtra?: number;
  ctaLabel: string;
  onCta?: () => void;
  className?: string;
}

function ImageCard({
  imageUrl,
  title,
  meta,
  chips = [],
  avatarUrls = [],
  avatarExtra,
  ctaLabel,
  onCta,
  className,
}: ImageCardProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-outline-variant bg-surface-container",
        className,
      )}
    >
      <div className="relative h-36 w-full">
        <img src={imageUrl} alt={title} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/90 via-transparent to-transparent" />
        {chips.length > 0 && (
          <div className="absolute left-3 top-3 flex gap-1.5">
            {chips.map((chip) => (
              <Badge key={chip} variant="neutral" className="bg-surface-container-lowest/80 backdrop-blur">
                {chip}
              </Badge>
            ))}
          </div>
        )}
      </div>
      <div className="p-4">
        <h4 className="text-label-md font-semibold text-on-surface">{title}</h4>
        <p className="mt-1 text-label-sm text-on-surface-variant">{meta}</p>

        <div className="mt-4 flex items-center justify-between">
          {avatarUrls.length > 0 && (
            <div className="flex -space-x-2">
              {avatarUrls.slice(0, 4).map((url, i) => (
                <Avatar key={i} className="h-7 w-7 border-2 border-surface-container">
                  <AvatarImage src={url} />
                  <AvatarFallback>{i + 1}</AvatarFallback>
                </Avatar>
              ))}
              {avatarExtra ? (
                <div className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-surface-container bg-surface-container-high text-[11px] text-on-surface-variant">
                  +{avatarExtra}
                </div>
              ) : null}
            </div>
          )}
          <Button size="sm" variant="secondary" onClick={onCta} className="ml-auto">
            {ctaLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}

export { ImageCard };
