import React from "react";
import { useData } from "../context/DataProvider";
import { SectionTitle } from "./_parts";
import { CourseCard } from "../components/CourseCard";

export const Dashboard: React.FC = () => {
  const { courses, loading, error, refresh } = useData();
  if (loading) return <p className="text-secondary">Loading classes…</p>;
  if (error) return (
    <div className="d-inline-flex flex-column gap-2">
      <div className="text-danger">{error}</div>
      <button className="btn btn-dark" onClick={refresh}>Try again</button>
    </div>
  );

  return (
    <div className="d-flex flex-column gap-3">
      <SectionTitle sub="Your subjects by term">Classes</SectionTitle>
      <div className="row g-3">
        {courses.map((c) => (
          <div key={c.id} className="col-12 col-md-6 col-lg-4">
            <CourseCard course={c} />
          </div>
        ))}
      </div>
    </div>
  );
};
