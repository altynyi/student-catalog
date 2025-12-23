import React, { useState } from "react";
import { students } from "../data/students";
import StudentCard from "./StudentCard";

const StudentList = ({ onStudentSelect }) => {
  const [visibleCount, setVisibleCount] = useState(10);

  const handleSeeMore = () => setVisibleCount(students.length);

  return (
    <div className="container mt-3">
      <div className="row">
        {students.slice(0, visibleCount).map(student => (
          <StudentCard key={student.id} student={student} onClick={onStudentSelect} />
        ))}
      </div>
      {visibleCount < students.length && (
        <div className="text-center mt-3">
          <button className="btn btn-primary" onClick={handleSeeMore}>
            See More
          </button>
        </div>
      )}
    </div>
  );
};

export default StudentList;
