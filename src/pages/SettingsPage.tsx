import React from "react";
import { Card } from "../components/Card";
import { SectionTitle } from "./_parts";

export const SettingsPage: React.FC = () => (
  <div className="d-flex flex-column gap-2">
    <SectionTitle sub="This is a placeholder for app preferences.">Settings</SectionTitle>
    <Card className="p-3">
      <ul className="mb-0 small text-secondary">
        <li>Connect your calendar and notification preferences here.</li>
        <li>Configure color themes per area (e.g., Matemática, E1, etc.).</li>
        <li>Choose progress calculation (by subtopics, by class hours, etc.).</li>
      </ul>
    </Card>
  </div>
);
