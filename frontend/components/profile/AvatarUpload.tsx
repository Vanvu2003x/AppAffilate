"use client";

import {
  Camera,
  CheckCircle2,
  ImagePlus,
  Loader2,
  UploadCloud,
} from "lucide-react";
import { ChangeEvent, useMemo, useRef, useState } from "react";

import { getAssetUrl, Profile, updateProfileFormData } from "@/lib/api";

const MAX_AVATAR_SIZE = 2 * 1024 * 1024;

type AvatarUploadProps = {
  profile: Profile;
  onUploaded: (profile: Profile) => void;
};

export default function AvatarUpload({
  profile,
  onUploaded,
}: AvatarUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const avatarUrl = useMemo(
    () => previewUrl || getAssetUrl(profile.avatar),
    [previewUrl, profile.avatar],
  );
  const initial = (profile.displayName || profile.fullName || profile.gmail)
    .slice(0, 1)
    .toUpperCase();
  const isSuccess = message.includes("Đã");

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const nextFile = event.target.files?.[0] || null;
    setMessage("");

    if (!nextFile) {
      setFile(null);
      setPreviewUrl("");
      return;
    }

    if (!nextFile.type.startsWith("image/")) {
      setMessage("Avatar phải là file ảnh");
      event.target.value = "";
      return;
    }

    if (nextFile.size > MAX_AVATAR_SIZE) {
      setMessage("Avatar tối đa 2MB");
      event.target.value = "";
      return;
    }

    setFile(nextFile);
    setPreviewUrl(URL.createObjectURL(nextFile));
  }

  async function upload() {
    if (!file) {
      setMessage("Hãy chọn ảnh trước");
      return;
    }

    const formData = new FormData();
    formData.append("avatar", file);
    setUploading(true);
    setMessage("");

    try {
      const result = await updateProfileFormData(formData);
      onUploaded(result.data);
      setFile(null);
      setPreviewUrl("");
      setMessage("Đã cập nhật avatar");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Không upload được avatar",
      );
    } finally {
      setUploading(false);
    }
  }

  return (
    <section className="rounded-xl border border-brand-line bg-background shadow-xl shadow-brand-primary/5 dark:border-slate-800 dark:bg-slate-900 transition-colors">
      <div className="flex items-start gap-3 border-b border-brand-line/60 px-5 py-4 dark:border-slate-800 transition-colors">
        <span className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-lg bg-brand-soft text-brand-primary dark:bg-slate-800 dark:text-orange-300 transition-colors">
          <Camera size={18} />
        </span>
        <div>
          <h2 className="text-base font-bold text-foreground dark:text-slate-50 transition-colors">
            Ảnh đại diện
          </h2>
          <p className="mt-1 text-sm leading-6 text-foreground/70 dark:text-slate-400 transition-colors">
            Dùng ảnh vuông, rõ mặt hoặc logo cá nhân. Hỗ trợ JPG/PNG, tối đa
            2MB.
          </p>
        </div>
      </div>

      <div className="grid gap-5 p-5 sm:grid-cols-[auto_1fr] sm:items-center">
        <div className="relative h-24 w-24">
          <div
            className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-brand-primary bg-cover bg-center text-3xl font-bold text-white ring-4 ring-brand-soft dark:ring-slate-800 transition-colors"
            style={
              avatarUrl ? { backgroundImage: `url("${avatarUrl}")` } : undefined
            }
          >
            {!avatarUrl && initial}
          </div>
          <button
            className="absolute bottom-0 right-0 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-background bg-brand-ink text-white shadow-lg transition-all hover:bg-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/30 dark:border-slate-900"
            onClick={() => inputRef.current?.click()}
            type="button"
            title="Chọn ảnh"
          >
            <ImagePlus size={17} />
          </button>
        </div>

        <div className="min-w-0">
          <input
            ref={inputRef}
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
            type="file"
          />

          <div className="flex flex-wrap items-center gap-3">
            <button
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-brand-line bg-background px-4 py-2 text-sm font-bold text-brand-accent transition-colors hover:bg-brand-soft focus:outline-none focus:ring-2 focus:ring-brand-primary/20 dark:border-slate-700 dark:bg-slate-950 dark:text-orange-300 dark:hover:bg-slate-800"
              onClick={() => inputRef.current?.click()}
              type="button"
            >
              <UploadCloud size={17} />
              Chọn ảnh mới
            </button>
            <button
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg bg-brand-primary px-4 py-2 text-sm font-bold text-white shadow-lg shadow-brand-primary/20 transition-all hover:bg-brand-primary-hover focus:outline-none focus:ring-2 focus:ring-brand-primary/25 disabled:cursor-not-allowed disabled:bg-brand-primary/50 disabled:shadow-none"
              disabled={!file || uploading}
              onClick={upload}
              type="button"
            >
              {uploading && <Loader2 className="animate-spin" size={17} />}
              {uploading ? "Đang upload..." : "Lưu avatar"}
            </button>
          </div>

          <div className="mt-3 min-h-6">
            {file && (
              <p className="truncate text-sm font-medium text-foreground dark:text-slate-200 transition-colors">
                Đã chọn: {file.name}
              </p>
            )}
            {message && (
              <p
                className={`mt-2 inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isSuccess
                    ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
                    : "bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300"
                }`}
              >
                {isSuccess && <CheckCircle2 size={16} />}
                {message}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
