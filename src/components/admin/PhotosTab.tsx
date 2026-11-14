"use client";

import { useState } from "react";
import imageCompression from "browser-image-compression";
import { insertGalleryItem } from "@/app/actions/admin";
import { Button } from "@/components/ui/Button";
import { Input, Select, TextArea } from "@/components/ui/Input";
import { WORKSHOP_CATEGORIES } from "@/lib/constants";
import { tryCreateClient } from "@/lib/supabase/client";

type Meta = {
  title: string;
  caption: string;
  category: (typeof WORKSHOP_CATEGORIES)[number];
  year: number;
};

export function PhotosTab() {
  const [files, setFiles] = useState<FileList | null>(null);
  const [meta, setMeta] = useState<Meta>({
    title: "",
    caption: "",
    category: "Community",
    year: 2026,
  });
  const [status, setStatus] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onUpload(e: React.FormEvent) {
    e.preventDefault();
    if (!files?.length) {
      setStatus("Choose one or more photos first.");
      return;
    }
    if (!meta.title.trim()) {
      setStatus("Add a title for this batch (used as a base name).");
      return;
    }

    const supabase = tryCreateClient();
    if (!supabase) {
      setStatus("Supabase is not configured — photo upload runs in live environments only.");
      return;
    }

    setPending(true);
    setStatus(null);
    let uploaded = 0;
    const errors: string[] = [];

    try {
      for (let i = 0; i < files.length; i++) {
        const original = files[i];
        const compressed = await imageCompression(original, {
          maxSizeMB: 0.3,
          maxWidthOrHeight: 1600,
          useWebWorker: true,
        });

        const ext = compressed.name.split(".").pop() || "jpg";
        const path = `${meta.year}/${Date.now()}-${i}.${ext}`;
        const { error: upErr } = await supabase.storage
          .from("workshop-photos")
          .upload(path, compressed, {
            contentType: compressed.type || "image/jpeg",
            upsert: false,
          });

        if (upErr) {
          errors.push(`${original.name}: ${upErr.message}`);
          continue;
        }

        const {
          data: { publicUrl },
        } = supabase.storage.from("workshop-photos").getPublicUrl(path);

        const title =
          files.length === 1 ? meta.title : `${meta.title} (${i + 1})`;
        const result = await insertGalleryItem({
          title,
          caption: meta.caption,
          category: meta.category,
          year: meta.year,
          image_path: path,
          image_url: publicUrl,
        });

        if (!result.success) {
          errors.push(`${original.name}: ${result.message}`);
        } else {
          uploaded += 1;
        }
      }
    } catch (err) {
      errors.push(err instanceof Error ? err.message : "Upload failed.");
    }

    setPending(false);
    setStatus(
      `Uploaded ${uploaded} photo${uploaded === 1 ? "" : "s"}.${
        errors.length ? ` Errors: ${errors.join(" · ")}` : ""
      }`,
    );
    if (uploaded) setFiles(null);
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl text-charcoal">Photos</h2>
        <p className="mt-2 text-base text-muted">
          Batch upload compresses images in the browser (max 1600px, under ~300KB) before sending
          them to the <code className="text-cedar">workshop-photos</code> bucket.
        </p>
      </div>

      <form onSubmit={onUpload} className="space-y-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="photos" className="text-base font-semibold">
            Photos
          </label>
          <input
            id="photos"
            type="file"
            accept="image/*"
            multiple
            className="tap-target block w-full text-base"
            onChange={(e) => setFiles(e.target.files)}
          />
        </div>
        <Input
          label="Title"
          name="title"
          required
          value={meta.title}
          onChange={(e) => setMeta((m) => ({ ...m, title: e.target.value }))}
          hint="For multiple files, a number is appended automatically."
        />
        <TextArea
          label="Caption"
          name="caption"
          value={meta.caption}
          onChange={(e) => setMeta((m) => ({ ...m, caption: e.target.value }))}
        />
        <Select
          label="Category"
          name="category"
          value={meta.category}
          onChange={(e) =>
            setMeta((m) => ({
              ...m,
              category: e.target.value as Meta["category"],
            }))
          }
        >
          {WORKSHOP_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </Select>
        <Input
          label="Year"
          name="year"
          type="number"
          min={2021}
          required
          value={meta.year}
          onChange={(e) =>
            setMeta((m) => ({ ...m, year: Number(e.target.value) }))
          }
        />
        <Button type="submit" disabled={pending}>
          {pending ? "Uploading…" : "Upload photos"}
        </Button>
      </form>

      {status ? (
        <p className="text-base text-charcoal" role="status">
          {status}
        </p>
      ) : null}
    </div>
  );
}
