import type { RawEditorOptions } from "tinymce";
import { isHtml } from "@/lib/markdown";

/** Shared TinyMCE setup for product descriptions and policy pages. Keeps the output to what the storefront styles. */
export const RICH_TEXT_EDITOR = {
  // Self-hosted open-source build
  license_key: "gpl",
  promotion: false,
  branding: false,
  menubar: false,
  statusbar: true,
  elementpath: false,
  // Bundled skins (registered by the imported skin files)
  skin: "oxide",
  content_css: "default",
  plugins: "advlist autolink autoresize code fullscreen link lists searchreplace table wordcount",
  toolbar:
    "undo redo | blocks | bold italic underline strikethrough | bullist numlist | link table | alignleft aligncenter alignright | removeformat | searchreplace code fullscreen",
  toolbar_mode: "wrap",
  block_formats: "Paragraph=p; Heading 2=h2; Heading 3=h3; Heading 4=h4",
  max_height: 720,
  autoresize_bottom_margin: 24,
  link_default_target: "_blank",
  link_assume_external_targets: "https",
  convert_urls: false,
  // Pasting from Word or websites keeps structure but drops their fonts and colours
  paste_as_text: false,
  paste_block_drop: true,
  // HTML code pasted as text (e.g. copied from the Source code view) becomes real formatting, not visible tags.
  // TinyMCE still cleans it against its allowed elements afterwards.
  paste_preprocess: (_editor, args) => {
    if (args.internal) return;
    const text = new DOMParser().parseFromString(args.content, "text/html").body.textContent ?? "";
    if (isHtml(text)) args.content = text;
  },
  invalid_styles: { "*": "font-family font-size color background-color line-height" },
  content_style:
    "body{font-family:Poppins,system-ui,sans-serif;font-size:14px;line-height:1.7;color:#221510;margin:16px}a{color:#c2410c}",
} satisfies RawEditorOptions;
