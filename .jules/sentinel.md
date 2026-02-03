# Sentinel's Journal

## 2026-02-02 - Unsanitized Storefront Rendering
**Vulnerability:** Found `dangerouslySetInnerHTML` being used directly with user-controlled content in `ContentBlock` components (Storefront Builder).
**Learning:** The application allows "Business" users to build storefronts using a visual builder, but the text content is not sanitized before rendering. This creates a Stored XSS vector where a malicious business user could attack visitors or other users.
**Prevention:** Must implement a sanitizer like `dompurify` (or `isomorphic-dompurify` for SSR) for all user-generated HTML content before passing it to `dangerouslySetInnerHTML`.
