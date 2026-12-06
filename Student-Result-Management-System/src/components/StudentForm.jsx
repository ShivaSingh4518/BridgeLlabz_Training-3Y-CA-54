import React, { useState } from "react";

function StudentForm({ initialData, onSubmit, onCancel, saving }) {
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    section: initialData?.section || "",
    marks: initialData?.marks ?? "",
    grade: initialData?.grade || ""
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const marks = Number(formData.marks);
    if (!formData.name.trim() || !formData.section.trim() ||
        formData.marks === "" || !formData.grade) {
      alert("Please fill all fields.");
      return;
    }

    if (!Number.isFinite(marks) || marks < 0 || marks > 100) {
      alert("Marks must be between 0 and 100.");
      return;
    }

    onSubmit({
      name: formData.name.trim(),
      section: formData.section.trim(),
      marks,
      grade: formData.grade
    });
  };

  return (
    <section className="form-container">
      <h2>{initialData ? "Edit Student" : "Add New Student"}</h2>
      <p className="form-intro">Enter the student's academic information below.</p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Student Name</label>
        <input
          id="name"
          type="text"
          name="name"
          placeholder="Enter student name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label htmlFor="section">Section</label>
        <input
          id="section"
          type="text"
          name="section"
          placeholder="Example: 2CA"
          value={formData.section}
          onChange={handleChange}
          required
        />

        <label htmlFor="marks">Marks (0–100)</label>
        <input
          id="marks"
          type="number"
          name="marks"
          placeholder="Enter marks"
          min="0"
          max="100"
          value={formData.marks}
          onChange={handleChange}
          required
        />

        <label htmlFor="grade">Grade</label>
        <select
          id="grade"
          name="grade"
          value={formData.grade}
          onChange={handleChange}
          required
        >
          <option value="">Select Grade</option>
          <option value="A+">A+</option>
          <option value="A">A</option>
          <option value="B">B</option>
          <option value="C">C</option>
          <option value="D">D</option>
          <option value="F">F</option>
        </select>

        <div className="form-buttons">
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? "Saving..." : initialData ? "Update Student" : "Add Student"}
          </button>
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}

export default StudentForm;
