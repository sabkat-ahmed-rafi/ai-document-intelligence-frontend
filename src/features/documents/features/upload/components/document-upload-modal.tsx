"use client";

import React from "react";
import { UploadCloud, Loader2 } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { useDocumentUpload } from "../hooks/use-document-upload";
import { UploadCollectionPicker } from "./upload-collection-picker";
import { UploadFileDropzone } from "./upload-file-dropzone";
import { UploadStagedFiles } from "./upload-staged-files";

export interface DocumentUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultCollectionId?: string;
  initialFiles?: File[];
}

export function DocumentUploadModal({
  isOpen,
  onClose,
  defaultCollectionId,
  initialFiles,
}: DocumentUploadModalProps) {
  const upload = useDocumentUpload({ isOpen, defaultCollectionId, initialFiles, onClose });

  return (
    <Modal
      isOpen={isOpen}
      onClose={upload.resetAndClose}
      title="Upload documents"
      subtitle="Add PDFs, Word files, or images to search and ask questions."
      size="lg"
      disableClose={upload.isLoading}
      icon={
        <div className="h-9 w-9 rounded-xl bg-amber-100/80 dark:bg-amber-950/60 border border-amber-200/70 dark:border-amber-900/50 flex items-center justify-center text-amber-700 dark:text-amber-400">
          <UploadCloud className="h-5 w-5" />
        </div>
      }
      footer={
        <div className="flex items-center justify-end gap-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={upload.resetAndClose}
            disabled={upload.isLoading}
          >
            Cancel
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={upload.handleUpload}
            disabled={upload.isLoading || upload.files.length === 0}
          >
            {upload.isLoading ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>Uploading...</span>
              </>
            ) : (
              <>
                <UploadCloud className="h-3.5 w-3.5" />
                <span>
                  Upload {upload.files.length > 0 ? `(${upload.files.length})` : ""}
                </span>
              </>
            )}
          </Button>
        </div>
      }
    >
      <div className="space-y-5">
        <UploadCollectionPicker
          collections={upload.collections}
          selectedCollectionId={upload.selectedCollectionId}
          onSelectCollection={upload.setSelectedCollectionId}
          isCreating={upload.isCreatingCollection}
          onToggleCreating={upload.setIsCreatingCollection}
          newCollectionName={upload.newCollectionName}
          onNewCollectionNameChange={upload.setNewCollectionName}
          disabled={upload.isLoading}
        />

        {upload.files.length === 1 && (
          <div className="space-y-2">
            <label
              htmlFor="upload-custom-title"
              className="block text-xs font-medium text-stone-700 dark:text-stone-300"
            >
              Document title (optional)
            </label>
            <input
              id="upload-custom-title"
              type="text"
              placeholder="Defaults to the file name"
              value={upload.customTitle}
              onChange={(e) => upload.setCustomTitle(e.target.value)}
              disabled={upload.isLoading}
              className="w-full rounded-xl border border-stone-300 dark:border-stone-800 bg-white dark:bg-stone-900/90 px-3.5 py-2.5 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-600"
            />
          </div>
        )}

        <UploadFileDropzone
          isDragging={upload.isDragging}
          onDragOver={upload.handleDragOver}
          onDragLeave={upload.handleDragLeave}
          onDrop={upload.handleDrop}
          fileInputRef={upload.fileInputRef}
          onFileInputChange={upload.handleFileInputChange}
        />

        <UploadStagedFiles
          files={upload.files}
          onRemoveFile={upload.removeFile}
          isLoading={upload.isLoading}
        />
      </div>
    </Modal>
  );
}
