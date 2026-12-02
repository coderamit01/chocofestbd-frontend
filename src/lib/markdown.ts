const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const inlineToHtml = (value: string) =>
  escapeHtml(value)
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[\s(])_([^_]+)_(?=[\s).,!?]|$)/g, "$1<em>$2</em>");

export function markdownToHtml(markdown: string) {
  return markdown
    .replace(/\r\n/g, "\n")
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block) => {
      const heading = block.match(/^(#{2,3})\s+(.*)$/);
      if (heading) return `<h${heading[1].length}>${inlineToHtml(heading[2])}</h${heading[1].length}>`;

      const lines = block.split("\n");
      if (lines.every((line) => /^\s*-\s+/.test(line))) {
        return `<ul>${lines.map((line) => `<li>${inlineToHtml(line.replace(/^\s*-\s+/, ""))}</li>`).join("")}</ul>`;
      }

      return `<p>${lines.map(inlineToHtml).join("<br>")}</p>`;
    })
    .join("\n");
}

const HTML_TAG = /<(p|h[1-6]|ul|ol|li|br|strong|em|a|table|div|span|b|i|u|s|blockquote)\b[^>]*>/i;

/** True when the text was written in the rich text editor (HTML) rather than the old Markdown-style box. */
export const isHtml = (value: string) => HTML_TAG.test(value);

/** Descriptions are HTML now; older ones were Markdown-style text, so convert those on the fly. */
export const richTextToHtml = (value: string) => (isHtml(value) ? value : markdownToHtml(value));

/** Plain text of an HTML snippet, for "is this empty?" checks. */
export const htmlToText = (html: string) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
