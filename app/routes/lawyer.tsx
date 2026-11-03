import { IconCamera, IconScale, IconTrash, IconUserCircle } from "@tabler/icons-react";
import { useRef } from "react";
import { Link } from "react-router";

import { useActionMutation, useActionQuery } from "@agent-native/core/client/hooks";
import { APP_TITLE } from "@/lib/app-config";

const PHOTO_SIZE = 256;

export function meta() {
  return [{ title: APP_TITLE }, { name: "description", content: "Lawyer dashboard for saved cases" }];
}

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

function ProfilePhotoCard() {
  const photo = useActionQuery("get-profile-photo");
  const savePhoto = useActionMutation("set-profile-photo");
  const fileInput = useRef<HTMLInputElement>(null);
  const imageData = photo.data?.imageData ?? null;

  async function handleFile(file: File | undefined) {
    if (!file || !file.type.startsWith("image/")) return;
    const dataUrl = await resizeToDataUrl(file);
    savePhoto.mutate({ imageData: dataUrl }, { onSuccess: () => photo.refetch() });
  }

  return (
    <section className="flex flex-col gap-5 rounded-lg border border-border bg-card p-5 shadow-sm sm:flex-row sm:items-center">
      <div className="flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-full bg-accent text-accent-foreground">
        {imageData ? (
          <img src={imageData} alt="Profile photo" className="size-full object-cover" />
        ) : (
          <IconUserCircle className="size-12" />
        )}
      </div>
      <div className="flex-1 space-y-2">
        <p className="font-medium text-foreground">Profile photo</p>
        <p className="text-sm text-muted-foreground">JPG, PNG or WebP. It is cropped to a square.</p>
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
          <button
            type="button"
            onClick={() => fileInput.current?.click()}
            disabled={savePhoto.isPending}
            className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground disabled:opacity-60"
          >
            <IconCamera className="size-4" />
            {savePhoto.isPending ? "Saving..." : imageData ? "Change photo" : "Upload photo"}
          </button>
          {imageData && (
            <button
              type="button"
              onClick={() => savePhoto.mutate({ imageData: null }, { onSuccess: () => photo.refetch() })}
              disabled={savePhoto.isPending}
              className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-sm font-medium text-destructive disabled:opacity-60"
            >
              <IconTrash className="size-4" />
              Remove
            </button>
          )}
        </div>
        {savePhoto.isError && <p className="text-sm text-destructive">Could not save the photo. Try a smaller image.</p>}
      </div>
    </section>
  );
}

export default function LawyerRoute() {
  const cases = useActionQuery("list-cases");
  const role = cases.data?.role;
  const isLawyer = role === "lawyer" || role === "admin";
  const items = cases.data?.cases ?? [];
  const clients = new Set(items.map((item) => item.ownerEmail)).size;
  const recent = items.slice(0, 10);

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-6 py-10">
      <section className="space-y-4 border-t-2 border-primary pt-6">
        <div className="records-kicker flex items-center gap-2 text-primary">
          <IconScale className="size-4" />
          Lawyer login
        </div>
        <h1 className="text-4xl font-semibold leading-tight tracking-tight text-foreground">Lawyer dashboard</h1>
      </section>

      {cases.isError && (
        <div className="rounded-lg border border-dashed border-border bg-card/60 px-6 py-10 text-center">
          <p className="font-medium text-foreground">Sign in with a lawyer account to continue.</p>
          <Link to="/sign-in" className="mt-3 inline-block text-sm text-primary underline">
            Go to sign in
          </Link>
        </div>
      )}

      {cases.data && !isLawyer && (
        <div className="rounded-lg border border-dashed border-border bg-card/60 px-6 py-10 text-center">
          <p className="font-medium text-foreground">This page is only for lawyer accounts.</p>
          <p className="mt-1 text-sm text-muted-foreground">Regular users can use the home page and their saved cases.</p>
        </div>
      )}

      {cases.data && isLawyer && (
        <>
          <ProfilePhotoCard />

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
              <p className="text-xs text-muted-foreground">Saved cases</p>
              <p className="mt-1 text-3xl font-semibold text-foreground">{items.length}</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
              <p className="text-xs text-muted-foreground">Clients with cases</p>
              <p className="mt-1 text-3xl font-semibold text-foreground">{clients}</p>
            </div>
          </div>

          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="records-kicker text-primary">Recent cases</h2>
              <Link to="/cases" className="text-sm text-primary underline">
                View all cases
              </Link>
            </div>
            {recent.length === 0 && <p className="text-sm text-muted-foreground">No saved cases yet.</p>}
            {recent.map((item) => (
              <article key={item.id} className="space-y-2 rounded-lg border border-border bg-card p-5 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                  <span>{new Date(item.createdAt).toLocaleString()}</span>
                  <span className="font-medium text-foreground">{item.ownerEmail}</span>
                </div>
                <p className="text-sm leading-relaxed text-foreground">{item.description}</p>
              </article>
            ))}
          </section>
        </>
      )}
    </div>
  );
}
