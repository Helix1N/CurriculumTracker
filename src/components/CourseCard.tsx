import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import type { Course } from "../types";
import { Card } from "./Card";
import { ProgressBar } from "./ProgressBar";

const courseProgress = (c: Course) => {
  const subs = c.subtopics ?? []; if (!subs.length) return 0; const done = subs.filter(s => s.done).length; return (done / subs.length) * 100;
};

export const CourseCard: React.FC<{ course: Course }> = ({ course }) => {
  const progress = courseProgress(course);
  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
      <Card className="p-3">
        <div className="d-flex align-items-start gap-3">
          <div className="rounded" style={{ width: 40, height: 40, backgroundColor: course.color || "#ced4da" }} />
          <div className="flex-grow-1">
            <div className="fw-semibold">{course.name}</div>
            <div className="text-secondary small">{course.code} • {course.term ?? ""} {course.area ? `• ${course.area}` : ""}</div>
          </div>
        </div>
        <div className="mt-3 d-flex flex-column gap-2">
          <ProgressBar value={progress} />
          <div className="text-secondary small">{Math.round(progress)}% complete</div>
          <Link to={`/class/${course.id}`} className="btn btn-dark btn-sm align-self-start">Open</Link>
        </div>
      </Card>
    </motion.div>
  );
};
