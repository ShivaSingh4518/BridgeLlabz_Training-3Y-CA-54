import React, { useState } from "react";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent
} from "./services/studentService";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [mode, setMode] = useState("list");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  // Fetch data only when the user clicks Load Students.
  const handleLoadStudents = async () => {
    try {
      setLoading(true);
      const data = await getStudents();
      setStudents(data);
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setSelectedStudent(null);
    setMode("add");
  };

  const handleEdit = (student) => {
    setSelectedStudent(student);
    setMode("edit");
  };

  // The same form is used for both adding and editing.
  const handleFormSubmit = async (studentData) => {
    try {
      setSaving(true);

      if (mode === "add") {
        await addStudent(studentData);
        alert("Student added successfully! Click Load Students to refresh the list.");
      } else {
        await updateStudent(selectedStudent.id, studentData);
        alert("Student updated successfully! Click Load Students to refresh the list.");
      }

      setSelectedStudent(null);
      setMode("list");
    } catch (error) {
      alert(error.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this student?");
    if (!confirmed) return;

    try {
      await deleteStudent(id);
      alert("Student deleted successfully! Click Load Students to refresh the list.");
    } catch (error) {
      alert(error.message);
    }
  };

  const handleView = (student) => {
    setSelectedStudent(student);
    setMode("details");
  };

  const handleCancel = () => {
    setSelectedStudent(null);
    setMode("list");
  };

  return (
    <div className="app">
      <header className="navbar">
        <div className="brand-mark">SR</div>
        <div>
          <h1>Student Result Management System</h1>
          <p>Simple academic record management</p>
        </div>
      </header>

      <main>
        {mode === "list" && (
          <StudentList
            students={students}
            onLoad={handleLoadStudents}
            onAdd={handleAdd}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onView={handleView}
            loading={loading}
          />
        )}

        {(mode === "add" || mode === "edit") && (
          <StudentForm
            key={`${mode}-${selectedStudent?.id || "new"}`}
            initialData={selectedStudent}
            onSubmit={handleFormSubmit}
            onCancel={handleCancel}
            saving={saving}
          />
        )}

        {mode === "details" && selectedStudent && (
          <StudentDetails student={selectedStudent} onBack={handleCancel} />
        )}
      </main>

      <footer>
        <p>Student Result Management System | React + JSON Server</p>
      </footer>
    </div>
  );
}

export default App;
