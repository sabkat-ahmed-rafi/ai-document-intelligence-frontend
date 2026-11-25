"use client";

import React from "react";
import { LibraryView } from "./library-view";
import { useWorkspaceContext } from "../context/workspace-context";

export function LibraryRouteView() {
  const ws = useWorkspaceContext();

  return (
    <LibraryView
      collectionsCount={ws.collectionsCount}
      totalDocuments={ws.totalDocuments}
      totalThreads={ws.totalThreads}
      activeCollectionId={ws.activeCollectionId}
      onSelectCollection={ws.selectCollectionCard}
      onClearCollectionFilter={() => ws.setActiveCollectionId(undefined)}
      onOpenUploadDocument={ws.openUploadModal}
    />
  );
}
