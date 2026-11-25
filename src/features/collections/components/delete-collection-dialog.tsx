"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { useDeleteCollectionMutation } from "../api/collections-api";
import { Collection } from "../types";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";

interface DeleteCollectionDialogProps {
  collection: Collection | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export function DeleteCollectionDialog({
  collection,
  isOpen,
  onClose,
  onSuccess,
}: DeleteCollectionDialogProps) {
  const [deleteCollection, { isLoading }] = useDeleteCollectionMutation();
  const [serverError, setServerError] = useState<string | null>(null);

  if (!collection) return null;

  const handleDelete = async () => {
    setServerError(null);
    try {
      await deleteCollection(collection.id).unwrap();
      toast.success(`Deleted "${collection.name}"`);
      onClose();
      onSuccess?.();
    } catch (err: unknown) {
      const msg =
        err && typeof err === "object" && "data" in err
          ? (err as { data?: { message?: string } }).data?.message || "Failed to delete collection"
          : "Failed to delete collection. Please try again.";
      setServerError(msg);
    }
  };

  return (
    <ConfirmDialog
      isOpen={isOpen}
      onClose={onClose}
      onConfirm={handleDelete}
      title="Delete collection?"
      confirmLabel="Delete collection"
      isLoading={isLoading}
      error={serverError}
      description={
        <>
          Are you sure you want to delete{" "}
          <strong className="text-stone-900 dark:text-stone-100 font-semibold">
            &ldquo;{collection.name}&rdquo;
          </strong>
          ? This action cannot be undone.
        </>
      }
      warning={
        collection.document_count > 0 ? (
          <>
            This collection contains{" "}
            <strong>
              {collection.document_count}{" "}
              {collection.document_count === 1 ? "document" : "documents"}
            </strong>
            . Deleting it will permanently remove all of them as well.
          </>
        ) : undefined
      }
    />
  );
}
