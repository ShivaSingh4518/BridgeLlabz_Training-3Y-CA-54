import React from "react";

function StudentList({
  students,
  onLoad,
  onAdd,
  onEdit,
  onDelete,
  onView,
  loading
}) {
  return (
    <section className="container">
      <div className="page-header">
        <div>
          <h2>Student Records</h2>
          <p>Manage student academic results</p>
        </div>

        <div className="header-buttons">
          <button className="btn btn-secondary" onClick={onLoad} disabled={loading}>
            {loading ? "Loading..." : "Load Students"}
          </button>
          <button className="btn btn-primary" onClick={onAdd}>
            + Add Student
          </button>
        </div>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Section</th>
              <th>Marks</th>
              <th>Grade</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan="6" className="empty">
                  No students loaded. Click "Load Students" to fetch records.
                </td>
              </tr>
            ) : (
              students.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>{student.name}</td>
                  <td>{student.section}</td>
                  <td>{student.marks}</td>
                  <td><span className="grade-badge">{student.grade}</span></td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn btn-view" onClick={() => onView(student)}>View</button>
                      <button className="btn btn-edit" onClick={() => onEdit(student)}>Edit</button>
                      <button className="btn btn-delete" onClick={() => onDelete(student.id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <p className="total">Total Loaded Students: {students.length}</p>
    </section>
  );
}

export default StudentList;
