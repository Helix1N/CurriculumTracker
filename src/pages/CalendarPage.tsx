import React, { useMemo } from "react";
import { useData } from "../context/DataProvider";
import { Card } from "../components/Card";
import { Link } from "react-router-dom";
import { SectionTitle } from "./_parts";
import { fmtDateRange } from "./helpers";

export const CalendarPage: React.FC = () => {
  const { courses, loading } = useData();
  const allMeetings = useMemo(() => courses.flatMap(c => (c.meetings ?? []).map(m => ({ ...m, course: c }))), [courses]);
  const upcoming = allMeetings
    .filter(m => new Date(m.endsAt).getTime() >= Date.now())
    .sort((a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime());

  if (loading) return <p className="text-secondary">Loading…</p>;

  return (
    <div className="d-flex flex-column gap-3">
      <SectionTitle sub="Chronological list for the next sessions">Calendar</SectionTitle>
      <Card>
        <div className="list-group list-group-flush">
          {upcoming.map((m) => (
            <div key={m.id} className="list-group-item d-flex align-items-center gap-3">
              <div className="rounded-circle" style={{ width: 12, height: 12, backgroundColor: m.course.color || "#ced4da" }} />
              <div className="flex-grow-1">
                <div className="fw-medium small">{m.course.name}</div>
                <div className="small text-secondary">{fmtDateRange(m.startsAt, m.endsAt)} • {m.location}</div>
              </div>
              <Link to={`/class/${m.course.id}`} className="btn btn-dark btn-sm">View</Link>
            </div>
          ))}
          {!upcoming.length && <div className="list-group-item text-secondary small">No upcoming meetings.</div>}
        </div>
      </Card>
    </div>
  );
};
