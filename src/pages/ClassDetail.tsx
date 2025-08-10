import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useData } from "../context/DataProvider";
import { Card } from "../components/Card";
import { ProgressBar } from "../components/ProgressBar";
import { CheckCircle2, Circle } from "lucide-react";
import { courseProgress, fmtDateRange } from "./helpers";

export const ClassDetail: React.FC = () => {
  const { id = "" } = useParams();
  const { courses, setSubtopicDone } = useData();
  const navigate = useNavigate();
  const course = courses.find((c) => c.id === id);

  if (!course) return (
    <div>
      <p className="text-secondary">Class not found.</p>
      <button className="btn btn-dark mt-2" onClick={() => navigate(-1)}>Go back</button>
    </div>
  );

  const progress = courseProgress(course);

  return (
    <div className="d-flex flex-column gap-3">
      <div className="d-flex align-items-start gap-3">
        <div className="rounded" style={{ width: 48, height: 48, backgroundColor: course.color || "#ced4da" }} />
        <div>
          <h1 className="h4 mb-1">{course.name}</h1>
          <div className="text-secondary small">{course.code} • {course.term} • {course.area}</div>
        </div>
      </div>

      <Card className="p-3">
        <div className="fw-medium mb-2">Progress</div>
        <ProgressBar value={progress} />
        <div className="text-secondary small mt-1">{Math.round(progress)}% complete ({course.subtopics?.filter(s => s.done).length ?? 0}/{course.subtopics?.length ?? 0} items)</div>
      </Card>

      <div className="row g-3">
        <div className="col-12 col-lg-6">
          <Card className="p-3">
            <div className="fw-medium mb-2">Syllabus / Subtopics</div>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
              {(course.subtopics ?? []).map((s) => (
                <li key={s.id} className="d-flex align-items-center gap-2">
                  <button className="btn btn-outline-secondary btn-sm" onClick={() => setSubtopicDone(course.id, s.id, !s.done)} aria-label={s.done ? "Mark as not done" : "Mark as done"}>
                    {s.done ? <CheckCircle2 size={18} /> : <Circle size={18} />}
                  </button>
                  <span className={`small ${s.done ? "text-decoration-line-through text-secondary" : ""}`}>{s.title}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
        <div className="col-12 col-lg-6">
          <Card className="p-3">
            <div className="fw-medium mb-2">Upcoming Sessions</div>
            <ul className="list-unstyled mb-0 d-flex flex-column gap-2">
              {(course.meetings ?? []).map((m) => (
                <li key={m.id} className="d-flex justify-content-between small">
                  <span>{fmtDateRange(m.startsAt, m.endsAt)}</span>
                  <span className="text-secondary">{m.location}</span>
                </li>
              ))}
              {!course.meetings?.length && <div className="text-secondary small">No sessions scheduled.</div>}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
};
