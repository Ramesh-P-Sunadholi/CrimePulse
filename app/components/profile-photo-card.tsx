import { IconCamera, IconCheck, IconTrash, IconUserCircle, IconX } from "@tabler/icons-react";
import { useRef, useState } from "react";

import { useActionMutation, useActionQuery } from "@agent-native/core/client/hooks";

const PHOTO_SIZE = 256;

function resizeToDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      const scale = Math.max(PHOTO_SIZE / image.width, PHOTO_SIZE / image.height);
      const canvas = document.createElement("canvas");
      canvas.width = PHOTO_SIZE;
      canvas.height = PHOTO_SIZE;
      const context = canvas.getContext("2d");
      if (!context) {
        URL.revokeObjectURL(url);
        reject(new Error("Canvas unavailable"));
        return;
      }
      const width = image.width * scale;
      const height = image.height * scale;
      context.drawImage(image, (PHOTO_SIZE - width) / 2, (PHOTO_SIZE - height) / 2, width, height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.85));
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Could not read image"));
    };
    image.src = url;
  });
}

export function ProfilePhotoCard() {
  const photo = useActionQuery("get-profile-photo");
  const savePhoto = useActionMutation("set-profile-photo");
  const fileInput = useRef<HTMLInputElement>(null);
  const [draft, setDraft] = useState<string | null>(null);
  const [preparing, setPreparing] = useState(false);
  const imageData = photo.data?.imageData ?? null;
  const shownImage = draft ?? imageData;

  async function handleFile(file: File | undefined) {
    if (!file || !file.type.startsWith("image/")) return;
    setPreparing(true);
    try {
      setDraft(await resizeToDataUrl(file));
    } finally {
      setPreparing(false);
    }
  }

  function saveDraft() {
    if (!draft) return;
    savePhoto.mutate({ imageData: draft }, { onSuccess: () => { setDraft(null); void photo.refetch(); } });
  }

  function deletePhoto() {
    if (!window.confirm("Delete your profile photo?")) return;
    savePhoto.mutate({ imageData: null }, { onSuccess: () => { setDraft(null); void photo.refetch(); } });
  }

  return (
    <section className="flex flex-col gap-5 rounded-lg border border-border bg-card p-5 shadow-sm sm:flex-row sm:items-center">
      <div className="flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-full bg-accent text-accent-foreground">
        {shownImage ? (
          <img src={shownImage} alt="Profile photo" className="size-full object-cover" />
        ) : (
          <IconUserCircle className="size-12" />
        )}
      </div>
      <div className="flex-1 space-y-2">
        <p className="font-medium text-foreground">Profile photo</p>
        <p className="text-sm text-muted-foreground">
          {draft ? "Preview. Save to keep this photo." : "JPG, PNG or WebP. It is cropped to a square."}
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          <input
            ref={fileInput}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            onChange={(event) => {
              void handleFile(event.target.files?.[0]);
              event.target.value = "";
            }}
          />
          {draft ? (
            <>
              <button
                type="button"
                onClick={saveDraft}
                disabled={savePhoto.isPending}
                className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground disabled:opacity-60"
              >
                <IconCheck className="size-4" />
                {savePhoto.isPending ? "Saving..." : "Save photo"}
              </button>
              <button
                type="button"
                onClick={() => setDraft(null)}
                disabled={savePhoto.isPending}
                className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-sm font-medium text-foreground disabled:opacity-60"
              >
                <IconX className="size-4" />
                Cancel
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => fileInput.current?.click()}
              disabled={preparing || savePhoto.isPending}
              className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground disabled:opacity-60"
            >
              <IconCamera className="size-4" />
              {preparing ? "Preparing..." : imageData ? "Change photo" : "Upload photo"}
            </button>
          )}
          {imageData && !draft && (
            <button
              type="button"
              onClick={deletePhoto}
              disabled={savePhoto.isPending}
              className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-sm font-medium text-destructive disabled:opacity-60"
            >
              <IconTrash className="size-4" />
              Delete photo
            </button>
          )}
        </div>
        {savePhoto.isError && (
          <p className="text-sm text-destructive">Could not save the photo: {savePhoto.error.message}</p>
        )}
      </div>
    </section>
  );
}
