import React from "react";

function App() {
  // JSON Object for student details
  const student = {
    name: "Rahul Bharadwaj",
    roll: "22A91A05G1",
    department: "CSE"
  };

  return (
    <div
      style={{
        maxWidth: "350px",
        margin: "40px auto",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 0 10px rgba(0,0,0,0.2)",
        fontFamily: "Arial",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "16px" }}>Student Details</h2>

      <p>
        <strong>Name:</strong> {student.name}
      </p>
      <p>
        <strong>Roll Number:</strong> {student.roll}
      </p>
      <p>
        <strong>Department:</strong> {student.department}
      </p>
    </div>
  );
}

export default App;
