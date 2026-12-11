"use client";

import React from "react";
import { openQuoteModal } from "./QuotePopup";

interface RfqButtonProps {
  service?: string;
  details?: string;
  className?: string;
  children: React.ReactNode;
}

export default function RfqButton({
  service,
  details,
  className = "",
  children,
}: RfqButtonProps) {
  return (
    <button
      type="button"
      onClick={() => openQuoteModal(service, details)}
      className={className}
    >
      {children}
    </button>
  );
}
