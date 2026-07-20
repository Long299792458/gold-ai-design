import type { DesignPreview, PreviewView } from "@/types/preview";
import Image from "next/image";
interface DesignPreviewCardProps {
  preview: DesignPreview;
}

const viewLabels: Record<PreviewView, string> = {
  front: "正面视图",
  side: "侧面视图",
  detail: "细节视图",
};

export default function DesignPreviewCard({
  preview,
}: DesignPreviewCardProps) {
  return (
    <article className="overflow-hidden rounded-3xl border border-amber-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-amber-50 via-stone-100 to-amber-100">
    <Image
  src={preview.imageUrl}
  alt={`${preview.title}：${preview.description}`}
  fill
  unoptimized
  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
  className="object-cover"
    />

        <span className="absolute left-4 top-4 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
          {viewLabels[preview.view]}
        </span>
      </div>

      <div className="space-y-2 p-5">
        <h3 className="text-lg font-semibold text-stone-900">
          {preview.title}
        </h3>

        <p className="text-sm leading-6 text-stone-600">
          {preview.description}
        </p>
      </div>
    </article>
  );
}