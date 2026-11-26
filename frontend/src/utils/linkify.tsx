import type { ReactNode } from "react";

const URL_REGEX = /(https?:\/\/[^\s<]+|www\.[^\s<]+)/gi;
const TRAILING_PUNCT = /[.,;:!?)\]}'"]+$/;

export function linkify(text: string): ReactNode[] {
  return text.split(URL_REGEX).map((part, i) => {
    // Odd indexes are the captured URLs
    if (i % 2 === 0) return part;

    const trailing = part.match(TRAILING_PUNCT)?.[0] ?? "";
    const url = trailing ? part.slice(0, -trailing.length) : part;
    const href = url.startsWith("www.") ? `https://${url}` : url;

    return (
      <span key={i}>
        <a href={href} target="_blank" rel="noopener noreferrer">
          {url}
        </a>
        {trailing}
      </span>
    );
  });
}