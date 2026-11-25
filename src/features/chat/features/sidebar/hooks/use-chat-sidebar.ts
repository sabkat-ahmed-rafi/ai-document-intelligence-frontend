"use client";

import { toast } from "sonner";
import { useAuth } from "@/features/auth/hooks/use-auth";
import {
  useListThreadsQuery,
  useUpdateThreadMutation,
  useDeleteThreadMutation,
} from "../../../api/chat-api";
import { useListCollectionsQuery } from "@/features/collections/api/collections-api";

export function useChatSidebar(activeThreadId: string | undefined, onNewChat: () => void) {
  const { isAuthenticated } = useAuth();
  const { data: threadsRes, isLoading: isThreadsLoading } = useListThreadsQuery(undefined, {
    skip: !isAuthenticated,
  });
  const threads = threadsRes?.data?.items || [];

  const { data: collectionsRes } = useListCollectionsQuery(undefined, {
    skip: !isAuthenticated,
  });
  const collections = collectionsRes?.data?.collections || [];

  const [deleteThread] = useDeleteThreadMutation();
  const [updateThread] = useUpdateThreadMutation();

  const handleRename = async (id: string, newTitle: string) => {
    try {
      await updateThread({ threadId: id, payload: { title: newTitle } }).unwrap();
      toast.success("Chat renamed");
    } catch {
      toast.error("Could not rename chat");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteThread(id).unwrap();
      toast.success("Chat deleted");
      if (activeThreadId === id) {
        onNewChat();
      }
    } catch {
      toast.error("Could not delete chat");
    }
  };

  return {
    threads,
    collections,
    isThreadsLoading,
    handleRename,
    handleDelete,
  };
}
