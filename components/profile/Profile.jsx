"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { FiImage, FiUser } from "react-icons/fi";
import FormField from "@/components/auth/FormField";
import { getErrorMessage } from "@/lib/api";
import { updateUser, useSession } from "@/lib/auth-client";
import { isValidHttpsImageUrl } from "@/lib/validation";

function ProfileSkeleton() {
  return (
    <div className="grid gap-8 lg:grid-cols-[280px_1fr]" aria-hidden="true">
      <div className="rounded-3xl border border-base-300 bg-base-100 p-6">
        <div className="skeleton mx-auto h-24 w-24 rounded-full" />
        <div className="skeleton mx-auto mt-4 h-5 w-36" />
        <div className="skeleton mx-auto mt-2 h-4 w-44" />
      </div>
      <div className="rounded-3xl border border-base-300 bg-base-100 p-6 sm:p-8">
        <div className="skeleton h-5 w-28" />
        <div className="skeleton mt-6 h-11 w-full" />
        <div className="skeleton mt-5 h-5 w-36" />
        <div className="skeleton mt-2 h-11 w-full" />
        <div className="skeleton mt-8 h-11 w-40" />
      </div>
    </div>
  );
}

export default function Profile() {
  const { data: session, isPending } = useSession();
  const user = session?.user;
  const [values, setValues] = useState({ name: "", image: "" });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [ready, setReady] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    if (!user || ready) return;
    setValues({ name: user.name || "", image: user.image || "" });
    setReady(true);
  }, [user, ready]);

  useEffect(() => {
    setImageFailed(false);
  }, [user?.image]);

  const updateValue = (name, value) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!values.name.trim()) {
      nextErrors.name = "Name is required.";
    }
    if (!isValidHttpsImageUrl(values.image)) {
      nextErrors.image = "Enter a valid image URL starting with https://.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const resetForm = () => {
    setValues({ name: user?.name || "", image: user?.image || "" });
    setErrors({});
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validate()) {
      toast.error("Please fix the highlighted fields.");
      return;
    }

    setSaving(true);

    try {
      const name = values.name.trim();
      const image = values.image.trim();
      const { error } = await updateUser({ name, image });

      if (error) {
        toast.error(getErrorMessage(error, "Could not update your profile. Please try again."));
        return;
      }

      setValues({ name, image });
      toast.success("Profile updated successfully.");
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not update your profile. Please try again."));
    } finally {
      setSaving(false);
    }
  };

  if (isPending || (user && !ready)) {
    return <ProfileSkeleton />;
  }

  if (!user) {
    return (
      <div className="rounded-3xl border border-base-300 bg-base-100 p-8 text-center">
        <p className="text-base font-semibold text-base-content">We could not load your profile.</p>
        <p className="mt-2 text-sm text-base-content/65">
          Please reload the page or sign in again to continue.
        </p>
        <Link href="/login" className="btn btn-primary btn-sm mt-5">
          Go to login
        </Link>
      </div>
    );
  }

  const avatar =
    user.image && !imageFailed ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={user.image}
        alt={user.name || "Profile picture"}
        onError={() => setImageFailed(true)}
        className="h-full w-full object-cover"
      />
    ) : (
      <span className="flex h-full w-full items-center justify-center bg-primary text-2xl font-bold text-primary-content">
        {(user.name || "U").charAt(0).toUpperCase()}
      </span>
    );

  return (
    <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
      <aside className="h-fit rounded-3xl border border-base-300 bg-base-100 p-6 text-center shadow-sm">
        <div className="mx-auto h-24 w-24 overflow-hidden rounded-full ring-4 ring-primary/30">
          {avatar}
        </div>
        <h2 className="mt-4 break-words text-xl font-extrabold text-base-content">{user.name}</h2>
        <p className="mt-1 break-words text-sm text-base-content/65">{user.email}</p>
        <p className="mt-4 text-xs text-base-content/50">
          Update your name and photo to keep your profile recognisable.
        </p>
      </aside>

      <div className="rounded-3xl border border-base-300 bg-base-100 p-6 shadow-sm sm:p-8">
        <h2 className="text-lg font-bold text-base-content">Edit profile</h2>
        <p className="mt-1 text-sm text-base-content/65">
          Your new name and photo will appear on the navbar right after you save.
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
          <FormField
            label="Name"
            name="name"
            value={values.name}
            onChange={(event) => updateValue("name", event.target.value)}
            placeholder="Your full name"
            icon={FiUser}
            error={errors.name}
            autoComplete="name"
            disabled={saving}
          />

          <FormField
            label="Profile photo URL"
            name="image"
            type="url"
            value={values.image}
            onChange={(event) => updateValue("image", event.target.value)}
            placeholder="https://example.com/my-photo.jpg"
            icon={FiImage}
            error={errors.image}
            hint="Use a direct https image link. Leave it empty to use your initial."
            autoComplete="url"
            disabled={saving}
          />

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={resetForm}
              disabled={saving}
              className="btn btn-ghost"
            >
              Reset
            </button>
            <button type="submit" disabled={saving} className="btn btn-primary">
              {saving ? <span className="loading loading-spinner loading-sm" /> : null}
              {saving ? "Saving..." : "Save changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
