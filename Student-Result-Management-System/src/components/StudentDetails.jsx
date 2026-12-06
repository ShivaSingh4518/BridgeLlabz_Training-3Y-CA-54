import React from "react";

function StudentDetails({ student, onBack }) {
  return (
    <section className="details-container">
      <h2>Student Result Details</h2>
      <p className="form-intro">Complete academic record for this student.</p>

      <div className="details-card">
        <div className="detail-row">
          <span>Student ID</span>
          <strong>{student.id}</strong>
        </div>
        <div className="detail-row">
          <span>Student Name</span>
          <strong>{student.name}</strong>
        </div>
        <div className="detail-row">
          <span>Section</span>
          <strong>{student.section}</strong>
        </div>
        <div className="detail-row">
          <span>Marks</span>
          <strong>{student.marks} / 100</strong>
        </div>
        <div className="detail-row">
          <span>Grade</span>
          <strong><span className="grade-badge">{student.grade}</span></strong>
        </div>
      </div>

      <button className="btn btn-secondary" onClick={onBack}>
        Back to Students
      </button>
    </section>
  );
}

export default StudentDetails;
