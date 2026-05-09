"use client";

import { ChangeEvent, useRef, useState } from "react";

export type UploadedImage = {
  id: string;
  name: string;
  file: File;
  previewUrl: string;
};

type UploadPanelProps = {
  images: UploadedImage[];
  onImagesChange: (images: UploadedImage[]) => void;
};

const maxImages = 5;

export function UploadPanel({ images, onImagesChange }: UploadPanelProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const selectedFiles = Array.from(event.target.files ?? []);
    event.target.value = "";

    if (selectedFiles.length === 0) {
      return;
    }

    const imageFiles = selectedFiles.filter((file) =>
      file.type.startsWith("image/"),
    );

    if (imageFiles.length !== selectedFiles.length) {
      setError("Only image files can be added to the studio.");
      return;
    }

    const availableSlots = maxImages - images.length;

    if (availableSlots <= 0) {
      setError("You can add up to 5 images for this prototype.");
      return;
    }

    const filesToAdd = imageFiles.slice(0, availableSlots);
    const newImages = filesToAdd.map((file) => ({
      id: `${file.name}-${file.lastModified}-${crypto.randomUUID()}`,
      name: file.name,
      file,
      previewUrl: URL.createObjectURL(file),
    }));

    if (imageFiles.length > availableSlots) {
      setError("Only the first available image slots were added.");
    } else {
      setError("");
    }

    onImagesChange([...images, ...newImages]);
  }

  function removeImage(id: string) {
    const imageToRemove = images.find((image) => image.id === id);

    if (imageToRemove) {
      URL.revokeObjectURL(imageToRemove.previewUrl);
    }

    onImagesChange(images.filter((image) => image.id !== id));
    setError("");
  }

  const primaryImage = images[0];
  const secondaryImages = images.slice(1);

  return (
    <section className="glass-panel bg-white/[0.025] p-3.5 sm:p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-teal-100/80">
            Source portrait
          </p>
          <h2 className="mt-2 text-xl font-semibold leading-tight text-white">
            Build from your face
          </h2>
          <p className="mt-2 text-sm leading-6 text-zinc-300">
            Add 1–5 clear photos. Provider generation uses the first source
            photo in this prototype.
          </p>
        </div>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="glass-key h-10 bg-[linear-gradient(135deg,#ffffff_0%,#d8fff8_48%,#9ee9ff_100%)] px-4 text-sm font-semibold text-black focus:outline-none focus:ring-2 focus:ring-teal-200/40 disabled:cursor-not-allowed"
        >
          Add Images
        </button>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="sr-only"
        onChange={handleFileChange}
      />

      {error ? (
        <p className="glass-card mt-3 px-4 py-3 text-sm text-amber-100">
          {error}
        </p>
      ) : null}

      {!primaryImage ? (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="poster-glass edge-glow group relative mt-4 flex min-h-[23rem] w-full items-end justify-center overflow-hidden border-dashed bg-black p-4 text-center focus:outline-none focus:ring-2 focus:ring-teal-200/30"
        >
          <img
            src="/create-assets/source-portrait-placeholder.png"
            alt=""
            className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.015]"
          />
          <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.02),rgba(0,0,0,0.06)_42%,rgba(0,0,0,0.82)),radial-gradient(circle_at_50%_28%,rgba(125,211,252,0.12),transparent_14rem)]" />
          <span className="relative z-10 block">
            <span className="block text-lg font-semibold text-white">
              Add your source portrait
            </span>
            <span className="mx-auto mt-2 block max-w-sm text-sm leading-6 text-zinc-300">
              The first image guides provider generation. Additional images stay
              as local studio references for now.
            </span>
          </span>
        </button>
      ) : (
        <div className="mt-4 space-y-3">
          <div className="glass-card group relative overflow-hidden p-1.5">
            <div
              className="h-[24rem] w-full rounded-md bg-cover bg-center transition duration-500 group-hover:scale-[1.015]"
              style={{ backgroundImage: `url(${primaryImage.previewUrl})` }}
              role="img"
              aria-label={`Preview of ${primaryImage.name}`}
            />
            <div className="absolute inset-1.5 rounded-md bg-gradient-to-t from-black/88 via-black/14 to-black/8" />
            <div className="glass-key absolute left-4 top-4 bg-black/25 px-3 py-1 text-xs uppercase tracking-[0.04em] text-zinc-100 backdrop-blur">
              Source 01
            </div>
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-xs text-zinc-200">
              <div>
                <p className="text-lg font-semibold text-white">
                  Primary source portrait
                </p>
                <p className="mt-1 max-w-64 truncate text-sm text-zinc-300">
                  {primaryImage.name}
                </p>
              </div>
              <button
                type="button"
                onClick={() => removeImage(primaryImage.id)}
                className="glass-key shrink-0 bg-black/25 px-3 py-2 text-white backdrop-blur hover:border-rose-200/50"
              >
                Remove
              </button>
            </div>
          </div>

          {secondaryImages.length > 0 ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {secondaryImages.map((image, index) => (
                <div
                  key={image.id}
                  className="glass-card group relative overflow-hidden p-1.5"
                >
                  <div
                    className="h-32 w-full rounded-md bg-cover bg-center transition duration-500 group-hover:scale-[1.025]"
                    style={{ backgroundImage: `url(${image.previewUrl})` }}
                    role="img"
                    aria-label={`Preview of ${image.name}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-95" />
                  <div className="glass-key absolute left-3 top-3 bg-white/[0.08] px-2 py-1 text-xs text-zinc-200 backdrop-blur">
                    Source {index + 2}
                  </div>
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3 text-xs text-zinc-200">
                    <span className="glass-input min-w-0 truncate px-3 py-2 backdrop-blur">
                      {image.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeImage(image.id)}
                      className="glass-key shrink-0 bg-white/[0.08] px-3 py-2 text-white backdrop-blur hover:border-rose-200/50"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      )}
    </section>
  );
}
