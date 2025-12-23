import React, { useState } from "react";
import StudentList from "./components/StudentList";
import StudentDetail from "./components/StudentDetail";

function App() {
  const [selectedStudentId, setSelectedStudentId] = useState(null);

  const handleStudentSelect = id => setSelectedStudentId(id);
  const handleBack = () => setSelectedStudentId(null);

  return selectedStudentId ? (
    <StudentDetail studentId={selectedStudentId} onBack={handleBack} />
  ) : (
    <StudentList onStudentSelect={handleStudentSelect} />
  );
}

export default App;
