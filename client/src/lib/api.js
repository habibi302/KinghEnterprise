import axios from "axios";

const rawBaseUrl = (import.meta.env.VITE_API_BASE_URL || "").trim().replace(/\/$/, "");

export const apiBaseUrl = rawBaseUrl;

export const api = axios.create({
  baseURL: rawBaseUrl ? `${rawBaseUrl}/api` : "/api"
});

export function getAssetUrl(assetPath) {
  if (!assetPath) {
    return "";
  }

  if (/^https?:\/\//i.test(assetPath)) {
    try {
      const url = new URL(assetPath);
      return rawBaseUrl ? `${rawBaseUrl}${url.pathname}` : url.pathname;
    } catch (error) {
      return assetPath;
    }
  }

  const normalizedPath = assetPath.startsWith("/") ? assetPath : `/${assetPath}`;
  return rawBaseUrl ? `${rawBaseUrl}${normalizedPath}` : normalizedPath;
}

