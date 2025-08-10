import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DataProvider } from "./context/DataProvider";
import { Shell } from "./components/Shell";
import { Dashboard } from "./pages/Dashboard";
import { ClassDetail } from "./pages/ClassDetail";
import { CalendarPage } from "./pages/CalendarPage";
import { SettingsPage } from "./pages/SettingsPage";

const App: React.FC = () => (
  <BrowserRouter>
    <DataProvider>
      <Shell>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/class/:id" element={<ClassDetail />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Routes>
      </Shell>
    </DataProvider>
  </BrowserRouter>
);
export default App;
