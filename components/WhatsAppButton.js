"use client";

import { useState } from "react";
import { SITE_CONFIG, whatsappLink } from "@/config/site";

export default function WhatsAppButton({ message, className = "btn btn-blue", children }) {
  const [notice, setNotice] = useState(false);
  const link = whatsappLink(message);

  if (link) {
    return (
      <a className={className} href={link} target="_blank" rel="noreferrer">
        {children}
      </a>
    );
  }

  return (
    <>
      <button
        type="button"
        className={className}
        onClick={() => {
          setNotice(true);
          setTimeout(() => setNotice(false), 3600);
        }}
      >
        {children}
      </button>
      {notice && (
        <span className="toast" role="status">
          New WhatsApp number coming soon — it will appear here as {SITE_CONFIG.phoneDisplay} until updated.
        </span>
      )}
    </>
  );
}
