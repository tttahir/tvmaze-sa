import { decodeHTML } from "entities";

export function getTextFromHtml(html: string): string {
  const text = html
    .replace(/<!--.*?(?:-->|$)/gs, "")
    .replace(/<(head|template)\b[^>]*>.*?<\/\1\s*>/gis, "")
    .replace(/<\/?[a-z](?:[^"'<>]|"[^"]*"|'[^']*')*>/gi, "")
    .replace(/\r\n?/g, "\n");

  return decodeHTML(text);
}
