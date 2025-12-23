import React from "react";
import { students } from "../data/students";

const StudentDetail = ({ studentId, onBack }) => {
  const student = students.find(s => s.id === studentId);

  if (!student) return <p>Student not found!</p>;

  return (
    <div className="container mt-3">
      <button className="btn btn-secondary mb-3" onClick={onBack}>
        Back to list
      </button>
      <div className="card">
        <img src={student.image} className="card-img-top img-fluid" alt={student.fullName} />
        <div className="card-body">
          <h3 className="card-title">{student.fullName}</h3>
          <p>ID: {student.id}</p>
          <p>Group: {student.group}</p>
          <p>Year: {student.year}</p>
          <p>GPA: {student.gpa}</p>
        </div>
      </div>
    </div>
  );
};

export default StudentDetail;
