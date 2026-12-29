import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    age: "",
    course: "",
    phone: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetch("http://https://student-management-fullstack-le09.onrender.com/students")
        .then((response) => response.json())
        .then((data) => {
            setStudents(data);
        })
        .catch((error) => {
            console.error("Error fetching students:", error);
        });
}, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.course) {
        alert("Please fill all required fields");
        return;
    }

    try {
        const url = editingId
            ? `http://https://student-management-fullstack-le09.onrender.com/students/${editingId}`
            : "http://https://student-management-fullstack-le09.onrender.com/students";

        const response = await fetch(url, {
            method: editingId ? "PUT" : "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(form)
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.error || "Operation failed");
            return;
        }

        alert(editingId ? "Student Updated Successfully!" : "Student Registered Successfully!");

        const updatedResponse = await fetch("http://https://student-management-fullstack-le09.onrender.com/students");
        const updatedStudents = await updatedResponse.json();

        setStudents(updatedStudents);
        setEditingId(null);

        setForm({
            name: "",
            email: "",
            age: "",
            course: "",
            phone: ""
        });

    } catch (error) {
        console.error(error);
        alert("Backend connection failed");
    }
};
const handleEdit = (student) => {
  
    setEditingId(student.id);

    setForm({
        name: student.name,
        email: student.email,
        age: student.age,
        course: student.course,
        phone: student.phone || ""
    });
};

  const handleDelete = async (id) => {
    try {
        const response = await fetch(
            `http://https://student-management-fullstack-le09.onrender.com/students/${id}`,
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {
            alert("Failed to delete student");
            return;
        }

        const updatedResponse = await fetch(
            "http://https://student-management-fullstack-le09.onrender.com/students"
        );

        const updatedStudents = await updatedResponse.json();

        setStudents(updatedStudents);

        alert("Student Deleted Successfully!");

    } catch (error) {
        console.error(error);
        alert("Backend connection failed");
    }
};
const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase())
);

  return (
    <div className="app">
      <h1>Student Management System</h1>
      <p>Register and manage student details</p>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Student Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          name="email"
          type="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
        />

        <input
          name="age"
          type="number"
          placeholder="Age"
          value={form.age}
          onChange={handleChange}
        />

        <input
          name="course"
          placeholder="Course"
          value={form.course}
          onChange={handleChange}
        />

        <input
          name="phone"
          type="tel"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
        />  

        <button type="submit">{editingId ? "Update Student" : "Add Student"}</button>  
      </form>

      <h2>Student List</h2>
      <input
    type="text"
    placeholder="Search student by name..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
/>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Course</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredStudents.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.age}</td>
              <td>{student.course}</td>
              <td>
    <button
    type="button"
    onClick={() => handleEdit(student)}
>
    Edit
</button>

    <button onClick={() => handleDelete(student.id)}>
        Delete
    </button>
</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;