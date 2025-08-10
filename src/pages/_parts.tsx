import React from "react";
export const SectionTitle: React.FC<{ children: React.ReactNode; sub?: string }> = ({ children, sub }) => (
  <div className="mb-3">
    <h2 className="h4 mb-1">{children}</h2>
    {sub && <div className="text-secondary small">{sub}</div>}
  </div>
);
