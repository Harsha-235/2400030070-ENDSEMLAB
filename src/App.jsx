import React from "react";

function App() {
  const student = {
    name: "Harha Ganeswara Reddy",
    roll: "2400030070",
    department: "CSE"
  };

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f8fafc",
      }}
    >
      <div
        style={{
          width: "350px",
          padding: "20px",
          borderRadius: "16px",
          backgroundColor: "#ffffff",
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          textAlign: "center",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <img
          src="student.jpg"
          alt="Student Profile"
          style={{
            width: "250px",
            height: "250px",
            borderRadius: "12px",
            objectFit: "cover",
            marginBottom: "20px",
          }}
        />

        <h2 style={{ color: "#1e293b", marginBottom: "16px" }}>Student Details</h2>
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
    </div>
  );
}

export default App;
