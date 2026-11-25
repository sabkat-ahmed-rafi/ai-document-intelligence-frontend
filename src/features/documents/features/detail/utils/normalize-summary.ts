import { DocumentDetail, DocumentEntities, DocumentSummaryObject } from "../../../types";

export interface RawSummaryData {
  title?: string;
  summary?: string | DocumentSummaryObject | null;
  entities?: DocumentEntities;
}

export interface NormalizedSummary {
  executiveSummaryText: string;
  keyTakeaways: string[];
  parties: string[];
  dates: string[];
  financialValues: string[];
  topics: string[];
  docType: string | null;
  hasEntities: boolean;
  isLlmError: boolean;
}

export function normalizeSummary(
  doc: DocumentDetail,
  summaryData: RawSummaryData | null
): NormalizedSummary {
  const summaryObj =
    typeof summaryData?.summary === "object" && summaryData?.summary !== null
      ? summaryData.summary
      : null;

  const executiveSummaryText =
    typeof summaryData?.summary === "string"
      ? summaryData.summary
      : summaryObj?.executive_summary || "";

  const keyTakeaways = Array.isArray(summaryObj?.key_takeaways)
    ? summaryObj.key_takeaways
    : [];

  const rawEntities =
    (summaryObj?.entities as Record<string, unknown> | undefined) ||
    (summaryData?.entities as Record<string, unknown> | undefined) ||
    (doc.doc_metadata?.entities as Record<string, unknown> | undefined) ||
    {};

  const parties = Array.isArray(rawEntities.parties) ? (rawEntities.parties as string[]) : [];
  const dates = Array.isArray(rawEntities.dates)
    ? (rawEntities.dates as string[])
    : Array.isArray(rawEntities.key_dates)
    ? (rawEntities.key_dates as string[])
    : [];
  const financialValues = Array.isArray(rawEntities.monetary_amounts)
    ? (rawEntities.monetary_amounts as string[])
    : Array.isArray(rawEntities.financial_values)
    ? (rawEntities.financial_values as string[])
    : [];
  const topics = Array.isArray(rawEntities.topics) ? (rawEntities.topics as string[]) : [];
  const docType =
    typeof rawEntities.document_type === "string"
      ? rawEntities.document_type
      : typeof rawEntities.classification === "string"
      ? rawEntities.classification
      : null;

  const hasEntities =
    parties.length > 0 ||
    dates.length > 0 ||
    financialValues.length > 0 ||
    topics.length > 0 ||
    Boolean(docType);

  const lower = executiveSummaryText.toLowerCase();
  const isLlmError = lower.includes("encountered an error") || lower.includes("error code:");

  return {
    executiveSummaryText,
    keyTakeaways,
    parties,
    dates,
    financialValues,
    topics,
    docType,
    hasEntities,
    isLlmError,
  };
}
