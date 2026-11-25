export type DocumentStatus = "pending" | "processing" | "completed" | "failed";

export type DocumentProcessingStage =
  | "starting"
  | "downloading"
  | "parsing"
  | "chunking"
  | "embedding"
  | "summarizing"
  | "completed"
  | "failed";

export interface DocumentProgressEvent {
  document_id: string;
  user_id: string;
  status: DocumentStatus | string;
  stage: DocumentProcessingStage | string;
  progress: number;
  message: string;
  total_chunks?: number;
  error_message?: string | null;
  metadata?: Record<string, unknown> | null;
  timestamp?: string;
  is_terminal?: boolean;
}

export interface DocumentEntities {
  parties?: string[];
  dates?: string[];
  key_dates?: string[];
  monetary_amounts?: string[];
  financial_values?: string[];
  document_type?: string;
  classification?: string;
  topics?: string[];
  [key: string]: unknown;
}

export interface DocumentSummaryObject {
  executive_summary: string;
  key_takeaways?: string[];
  entities?: DocumentEntities;
  model?: string;
  provider?: string;
  execution_time_ms?: number;
  generated_at?: string;
}

export interface DocumentDetail {
  id: string;
  user_id: string;
  collection_id: string | null;
  file_id: string;
  title: string;
  original_filename: string;
  mime_type: string;
  file_size: number;
  status: DocumentStatus;
  error_message?: string | null;
  doc_metadata?: {
    page_count?: number;
    chunk_count?: number;
    token_count?: number;
    tables_count?: number;
    summary?: string | DocumentSummaryObject | null;
    entities?: DocumentEntities;
    [key: string]: unknown;
  } | null;
  download_url?: string | null;
  created_at: string;
  updated_at: string;
}

export interface DocumentUploadItem {
  document_id: string;
  collection_id?: string | null;
  status: string;
  filename: string;
  mime_type: string;
  file_size: number;
  created_at: string;
}

export interface FailedDocumentUpload {
  filename: string;
  error: string;
}

export interface DocumentBatchUploadResponse {
  collection_id?: string | null;
  uploaded: DocumentUploadItem[];
  failed: FailedDocumentUpload[];
  total_uploaded: number;
  total_failed: number;
  document_id?: string | null;
}

export interface DocumentListResponse {
  documents: DocumentDetail[];
  total: number;
}

export interface DocumentSummaryResponse {
  document_id: string;
  title: string;
  has_summary?: boolean;
  summary: string | DocumentSummaryObject | null;
  entities?: DocumentEntities;
}

export interface ListDocumentsParams {
  collection_id?: string;
  limit?: number;
  offset?: number;
}
