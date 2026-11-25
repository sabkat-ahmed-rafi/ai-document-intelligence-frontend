export type SearchMode = "hybrid" | "vector" | "keyword";

export interface ChunkSearchRequest {
  query: string;
  mode?: SearchMode;
  limit?: number;
  collection_id?: string | null;
  document_id?: string | null;
  similarity_threshold?: number;
}

export interface ChunkSearchResult {
  id: string;
  document_id: string;
  collection_id?: string | null;
  content: string;
  metadata?: {
    page_number?: number;
    page_numbers?: number[];
    headings?: string[];
    token_count?: number;
    char_count?: number;
    chunk_index?: number;
    document_title?: string;
    original_filename?: string;
    [key: string]: unknown;
  };
  similarity: number;
  search_mode: string;
  vector_rank?: number | null;
  keyword_rank?: number | null;
  rrf_score?: number | null;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  error_code?: string;
}
