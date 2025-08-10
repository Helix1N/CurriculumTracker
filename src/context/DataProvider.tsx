import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Course, ID } from "../types";
import { api } from "../api";

interface DataState {
  courses: Course[]; loading: boolean; error?: string;
  refresh: () => void;
  setSubtopicDone: (courseId: ID, subtopicId: ID, done: boolean) => Promise<void>;
}
const DataCtx = createContext<DataState | null>(null);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | undefined>();

  const load = useCallback(async () => {
    setLoading(true); setError(undefined);
    try { const { data } = await api.listCourses(); setCourses(data); }
    catch (e: any) { setError(e?.message ?? "Failed to load courses"); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const setSubtopicDone = useCallback(async (courseId: ID, subtopicId: ID, done: boolean) => {
    setCourses(prev => prev.map(c => c.id !== courseId ? c : ({ ...c, subtopics: c.subtopics?.map(s => s.id === subtopicId ? { ...s, done } : s) })));
    try { await api.setSubtopicDone(courseId, subtopicId, done); }
    catch (e) {
      setCourses(prev => prev.map(c => c.id !== courseId ? c : ({ ...c, subtopics: c.subtopics?.map(s => s.id === subtopicId ? { ...s, done: !done } : s) })));
      console.error(e);
    }
  }, []);

  const value = useMemo(() => ({ courses, loading, error, refresh: load, setSubtopicDone }), [courses, loading, error, load, setSubtopicDone]);
  return <DataCtx.Provider value={value}>{children}</DataCtx.Provider>;
};

export const useData = () => {
  const ctx = useContext(DataCtx);
  if (!ctx) throw new Error("useData must be used within DataProvider");
  return ctx;
};
