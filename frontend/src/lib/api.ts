import type { GitHubRepoItem } from "../data/portfolioData";

const API_BASE = import.meta.env.VITE_API_BASE_URL?.replace(/\/+$/, "") || "/api/v1";

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string; // Honeypot field for automated spam bots
}

export interface ContactResponse {
  id: string;
  status: string;
  message: string;
  delivered: boolean;
}

export interface HealthResponse {
  status: string;
  service: string;
  version: string;
  database: string;
  redis: string;
  timestamp: string;
}

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 9000);

  try {
    const response = await fetch(`${API_BASE}${path}`, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        ...(init?.headers ?? {}),
      },
      signal: controller.signal,
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const detail =
        typeof data?.detail === "string"
          ? data.detail
          : Array.isArray(data?.detail)
          ? data.detail.map((item: { msg?: string }) => item?.msg).filter(Boolean).join("; ")
          : "Request could not be completed.";
      throw new ApiError(detail || "Request failed", response.status);
    }
    return data as T;
  } finally {
    window.clearTimeout(timeoutId);
  }
}

export async function fetchHealth(): Promise<HealthResponse> {
  return requestJson<HealthResponse>("/health/ready");
}

export async function fetchGitHubRepos(): Promise<{
  source: string;
  repos: GitHubRepoItem[];
}> {
  return requestJson<{ source: string; repos: GitHubRepoItem[] }>("/github/repos");
}

export async function submitContact(payload: ContactPayload): Promise<ContactResponse> {
  return requestJson<ContactResponse>("/contact", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function getResumeViewUrl(): string {
  return `${API_BASE}/resume/view`;
}

export function getResumeDownloadUrl(): string {
  return `${API_BASE}/resume/download`;
}
