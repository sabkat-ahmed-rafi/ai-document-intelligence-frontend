"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FolderPlus } from "lucide-react";
import { toast } from "sonner";
import { useCreateCollectionMutation } from "../api/collections-api";
import { collectionSchema, CollectionFormValues } from "../utils/collection-validation";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface CreateCollectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export function CreateCollectionModal({
  isOpen,
  onClose,
  onSuccess,
}: CreateCollectionModalProps) {
  const [createCollection, { isLoading }] = useCreateCollectionMutation();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CollectionFormValues>({
    resolver: zodResolver(collectionSchema),
    defaultValues: { name: "", description: "" },
  });

  const handleClose = () => {
    reset();
    setServerError(null);
    onClose();
  };

  const onSubmit = async (values: CollectionFormValues) => {
    setServerError(null);
    try {
      await createCollection({
        name: values.name.trim(),
        description: values.description?.trim() || undefined,
      }).unwrap();

      toast.success("Collection created");
      reset();
      onClose();
      onSuccess?.();
    } catch (err: unknown) {
      const msg =
        err && typeof err === "object" && "data" in err
          ? (err as { data?: { message?: string } }).data?.message || "Failed to create collection"
          : "Failed to create collection. Please try again.";
      setServerError(msg);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="New collection"
      subtitle="Organize related documents together for focused Q&A."
      disableClose={isLoading}
      icon={
        <div className="h-9 w-9 rounded-xl bg-amber-100/80 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 flex items-center justify-center">
          <FolderPlus className="h-4.5 w-4.5" />
        </div>
      }
      footer={
        <div className="flex items-center justify-end gap-2.5">
          <Button type="button" variant="outline" size="sm" onClick={handleClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button type="submit" form="create-collection-form" size="sm" isLoading={isLoading}>
            Create collection
          </Button>
        </div>
      }
    >
      <form id="create-collection-form" onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
            htmlFor="create-collection-description"
            className="block text-xs font-medium text-stone-700 dark:text-stone-300"
          >
            Description (optional)
          </label>
          <textarea
            id="create-collection-description"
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
