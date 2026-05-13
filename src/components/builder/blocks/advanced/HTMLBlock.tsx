"use client";

import React, { useRef, useEffect } from 'react';
import { AlertTriangle } from 'lucide-react';

interface HTMLBlockProps {
  html: string;
  sandbox?: boolean;
}

const HTMLBlock = ({ data }: { data: HTMLBlockProps }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (data.sandbox && iframeRef.current) {
      // Provide a complete HTML document structure for better CSS/JS isolation and execution
      const completeHtml = `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <style>
              body { font-family: system-ui, sans-serif; margin: 0; padding: 0; }
              /* Add base Tailwind-like reset if needed */
              *, ::before, ::after { box-sizing: border-box; }
            </style>
          </head>
          <body>
            ${data.html}
            <script>
              // Post message to parent to auto-resize iframe if needed
              const sendHeight = () => {
                const height = document.body.scrollHeight;
                window.parent.postMessage({ type: 'resize', height }, '*');
              };
              window.addEventListener('load', sendHeight);
              const observer = new ResizeObserver(sendHeight);
              observer.observe(document.body);
            </script>
          </body>
        </html>
      `;
      iframeRef.current.srcdoc = completeHtml;
    }
  }, [data.html, data.sandbox]);

  if (data.sandbox) {
    // Sandboxed mode - use iframe with complete document
    return (
      <div className="w-full py-8">
        <div className="container mx-auto px-4">
          <iframe
            ref={iframeRef}
            className="w-full min-h-[400px] border rounded-lg bg-white"
            sandbox="allow-scripts allow-same-origin"
            title="Custom HTML Content"
          />
        </div>
      </div>
    );
  }

  // Non-sandboxed mode - direct HTML injection (use with caution)
  return (
    <div className="w-full py-8">
      <div className="container mx-auto px-4">
        {/* Warning banner for non-sandboxed HTML */}
        <div className="mb-4 p-3 bg-yellow-100 dark:bg-yellow-900/20 border border-yellow-300 dark:border-yellow-700 rounded-lg flex items-center gap-2 text-sm">
          <AlertTriangle className="h-4 w-4 text-yellow-600 dark:text-yellow-500" />
          <span className="text-yellow-800 dark:text-yellow-200">
            Custom HTML block - Content is not sandboxed
          </span>
        </div>
        
        <div 
          className="custom-html-content"
          dangerouslySetInnerHTML={{ __html: data.html }}
        />
      </div>
    </div>
  );
};

export default HTMLBlock;
