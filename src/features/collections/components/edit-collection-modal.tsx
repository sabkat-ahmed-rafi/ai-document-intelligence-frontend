"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Edit3 } from "lucide-react";
import { toast } from "sonner";
import { useUpdateCollectionMutation } from "../api/collections-api";
import { collectionSchema, CollectionFormValues } from "../utils/collection-validation";
import { Collection } from "../types";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface EditCollectionModalProps {
  collection: Collection | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export function EditCollectionModal({
  collection,
  isOpen,
  onClose,
  onSuccess,
}: EditCollectionModalProps) {
  const [updateCollection, { isLoading }] = useUpdateCollectionMutation();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<CollectionFormValues>({
    resolver: zodResolver(collectionSchema),
    defaultValues: {
      name: collection?.name || "",
      description: collection?.description || "",
    },
  });

  useEffect(() => {
    if (collection) {
      setValue("name", collection.name);
      setValue("description", collection.description || "");
    }
  }, [collection, setValue]);

  if (!collection) return null;

  const handleClose = () => {
    reset();
    setServerError(null);
    onClose();
  };

  const onSubmit = async (values: CollectionFormValues) => {
    setServerError(null);
    try {
      await updateCollection({
        id: collection.id,
        payload: {
          name: values.name.trim(),
          description: values.description?.trim() || undefined,
        },
      }).unwrap();

      toast.success("Collection updated");
      reset();
      onClose();
      onSuccess?.();
    } catch (err: unknown) {
      const msg =
        err && typeof err === "object" && "data" in err
          ? (err as { data?: { message?: string } }).data?.message || "Failed to update collection"
          : "Failed to update collection. Please try again.";
      setServerError(msg);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Edit collection"
      subtitle="Update the name or description for this collection."
      disableClose={isLoading}
      icon={
        <div className="h-9 w-9 rounded-xl bg-stone-200 dark:bg-stone-800 text-stone-800 dark:text-stone-200 flex items-center justify-center">
          <Edit3 className="h-4.5 w-4.5" />
        </div>
      }
      footer={
        <div className="flex items-center justify-end gap-2.5">
          <Button type="button" variant="outline" size="sm" onClick={handleClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button type="submit" form="edit-collection-form" size="sm" isLoading={isLoading}>
            Save changes
          </Button>
        </div>
      }
    >
      <form id="edit-collection-form" onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {serverError && (
          <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 text-xs text-rose-700 dark:text-rose-300">
            {serverError}
          </div>
        )}

        <Input
          label="Collection name"
          placeholder="e.g. Q3 Financial Reports"
          error={errors.name?.message}
          {...register("name")}
          autoFocus
        />

        <div className="w-full space-y-1.5 text-left">
          <label
            htmlFor="edit-collection-description"
            className="block text-xs font-medium text-stone-700 dark:text-stone-300"
          >
            Description (optional)
          </label>
          <textarea
            id="edit-collection-description"
            rows={3}
            placeholder="What documents belong in this collection?"
            className="flex w-full rounded-xl border border-stone-300 dark:border-stone-800 bg-white/90 dark:bg-stone-900/90 px-3.5 py-2.5 text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-400 dark:placeholder:text-stone-500 focus-visible:outline-none focus-visible:border-stone-600 dark:focus-visible:border-stone-400 focus-visible:ring-3 focus-visible:ring-stone-400/15 resize-none"
            {...register("description")}
          />
          {errors.description && (
            <p className="text-xs text-rose-600 dark:text-rose-400">
              {errors.description.message}
            </p>
          )}
        </div>
      </form>
    </Modal>
  );
}
