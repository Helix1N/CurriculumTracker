import React from "react";
export const Card: React.FC<{ className?: string; children: React.ReactNode }> = ({ className, children }) => (
  <div className={`card shadow-sm ${className ?? ""}`}>{children}</div>
);
