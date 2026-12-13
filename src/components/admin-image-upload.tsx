import { useRef, useState } from "react";
import { toast } from "sonner";
import { Upload } from "lucide-react";
import { uploadImage } from "@/lib/db";

/** Reads a picture, shrinks it in the browser, returns a compact data URL. */
async function compress(file: File, maxSide: number): Promise<string> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const w = Math.max(1, Math.round(bitmap.width * scale));
  const h = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Could not process image.");
  ctx.drawImage(bitmap, 0, 0, w, h);
  bitmap.close();
  // WebP keeps transparency (logos) and is small; fall back to JPEG if unsupported.
  let url = canvas.toDataURL("image/webp", 0.86);
  if (!url.startsWith("data:image/webp")) url = canvas.toDataURL("image/jpeg", 0.86);
  return url;
}

export function ImageUpload({
  onUploaded,
  maxSide = 1600,
  label = "Upload from computer",
}: {
  onUploaded: (url: string) => void;
  maxSide?: number;
  label?: string;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);

  async function handleFile(file: File | undefined) {
    if (!file) return;
    if (!/^image\/(jpeg|png|webp|gif|avif)$/.test(file.type)) {
      toast.error("Please choose a JPG, PNG or WebP image.");
      return;
    }
    setBusy(true);
    try {
      const dataUrl = await compress(file, maxSide);
      const url = await uploadImage(dataUrl);
      onUploaded(url);
      toast.success("Image uploaded");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Upload failed";
      toast.error(
        /not configured|Unauthorized/i.test(msg)
          ? "Upload needs the database connected and an active admin login."
          : msg,
      );
    } finally {
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  }

  return (
    <div className="mb-2">
      <input
        ref={input}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
        className="hidden"
        onChange={(e) => void handleFile(e.target.files?.[0])}
      />
      <button
        type="button"
        disabled={busy}
        onClick={() => input.current?.click()}
        className="flex items-center gap-2 px-3 py-2 border border-accent/60 text-accent hover:bg-accent hover:text-ink transition-colors text-[11px] font-semibold tracking-wider uppercase rounded cursor-pointer disabled:opacity-50"
      >
        <Upload className="w-3.5 h-3.5" />
        {busy ? "Uploading…" : label}
      </button>
    </div>
  );
}
