import React from "react";
export const ProgressBar: React.FC<{ value: number }> = ({ value }) => (
  <div className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(value)}>
    <div className="progress-bar" style={{ width: `${Math.round(value)}%` }} />
  </div>
);
