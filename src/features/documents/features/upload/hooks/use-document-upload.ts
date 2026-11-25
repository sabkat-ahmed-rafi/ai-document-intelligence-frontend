"use client";

import { useState, useRef, DragEvent, ChangeEvent } from "react";
import { toast } from "sonner";
import { useUploadDocumentsMutation } from "../../../api/documents-api";
import { useListCollectionsQuery } from "@/features/collections/api/collections-api";

const MAX_FILE_SIZE_BYTES = 50 * 1024 * 1024;

interface UseDocumentUploadOptions {
  isOpen: boolean;
  defaultCollectionId?: string;
  initialFiles?: File[];
  onClose: () => void;
}

export function useDocumentUpload({
  isOpen,
  defaultCollectionId,
  initialFiles,
  onClose,
}: UseDocumentUploadOptions) {
  const [files, setFiles] = useState<File[]>([]);
  const [selectedCollectionId, setSelectedCollectionId] = useState(defaultCollectionId || "");
  const [prevOpen, setPrevOpen] = useState(isOpen);
  const [isCreatingCollection, setIsCreatingCollection] = useState(false);
  const [newCollectionName, setNewCollectionName] = useState("");
  const [customTitle, setCustomTitle] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { data: collectionsData } = useListCollectionsQuery();
  const collections = collectionsData?.data?.collections || [];
  const [uploadDocuments, { isLoading }] = useUploadDocumentsMutation();

  if (isOpen !== prevOpen) {
    setPrevOpen(isOpen);
    if (isOpen) {
      setSelectedCollectionId(defaultCollectionId || "");
      if (initialFiles && initialFiles.length > 0) {
        const valid = initialFiles.filter((f) => f.size <= MAX_FILE_SIZE_BYTES);
        setFiles((prev) => [...prev, ...valid]);
      }
    }
  }

  const addFiles = (newFiles: File[]) => {
    const valid: File[] = [];
    for (const file of newFiles) {
      if (file.size > MAX_FILE_SIZE_BYTES) {
        toast.error(`"${file.name}" exceeds the 50 MB size limit.`);
        continue;
      }
      valid.push(file);
    }
    setFiles((prev) => [...prev, ...valid]);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files?.length) {
      addFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleFileInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) {
      addFiles(Array.from(e.target.files));
    }
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, idx) => idx !== index));
  };

  const resetAndClose = () => {
    setFiles([]);
    setCustomTitle("");
    setNewCollectionName("");
    setIsCreatingCollection(false);
    onClose();
  };

  const handleUpload = async () => {
    if (files.length === 0) {
      toast.error("Select at least one document to upload.");
      return;
    }

    const formData = new FormData();
    if (files.length === 1) {
      formData.append("file", files[0]);
      formData.append("files", files[0]);
      if (customTitle.trim()) formData.append("title", customTitle.trim());
    } else {
      files.forEach((file) => formData.append("files", file));
    }

    if (isCreatingCollection && newCollectionName.trim()) {
      formData.append("collection_name", newCollectionName.trim());
    } else if (selectedCollectionId) {
      formData.append("collection_id", selectedCollectionId);
    }

    try {
      const res = await uploadDocuments(formData).unwrap();
      if (res.data.total_failed > 0 && res.data.total_uploaded === 0) {
        toast.error(`Upload failed: ${res.data.failed[0]?.error || "Unknown error"}`);
        return;
      }
      if (res.data.total_failed > 0) {
        toast.warning(
          `${res.data.total_uploaded} uploaded. ${res.data.total_failed} failed: ${res.data.failed[0]?.error}`
        );
      } else {
        toast.success(
          `${res.data.total_uploaded} ${res.data.total_uploaded > 1 ? "documents" : "document"} uploaded and being prepared.`
        );
      }
      resetAndClose();
    } catch (err: unknown) {
      const errorObj = err as { data?: { message?: string } };
      toast.error(errorObj?.data?.message || "Upload failed. Please try again.");
    }
  };

  return {
    files,
    collections,
    selectedCollectionId,
    setSelectedCollectionId,
    isCreatingCollection,
    setIsCreatingCollection,
    newCollectionName,
    setNewCollectionName,
    customTitle,
    setCustomTitle,
    isDragging,
    isLoading,
    fileInputRef,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    handleFileInputChange,
    removeFile,
    handleUpload,
    resetAndClose,
  };
}
