import React, { useState } from "react";

function StudentForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    mobile: "",
    gender: "",
    skills: [],
    address: ""
  });

  // Handle input change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      let updatedSkills = [...formData.skills];
      if (checked) {
        updatedSkills.push(value);
      } else {
        updatedSkills = updatedSkills.filter((s) => s !== value);
      }
      setFormData({ ...formData, skills: updatedSkills });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // Handle submit
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData); // you can send this to backend
    alert("Form Submitted!");
  };

  return (
    <div>
      <h2>Student Registration Form</h2>

      <form onSubmit={handleSubmit}>
        Name:
        <input type="text" name="name" onChange={handleChange} /><br />

        Email:
        <input type="email" name="email" onChange={handleChange} /><br />

        Password:
        <input type="password" name="password" onChange={handleChange} /><br />

        Mobile:
        <input type="text" name="mobile" onChange={handleChange} /><br />

        Gender:
        <input type="radio" name="gender" value="Male" onChange={handleChange} /> Male
        <input type="radio" name="gender" value="Female" onChange={handleChange} /> Female
        <br />

        Skills:
        <input type="checkbox" value="Software Engineer" onChange={handleChange} /> SE
        <input type="checkbox" value="Game Developer" onChange={handleChange} /> GD
        <input type="checkbox" value="Content Writer" onChange={handleChange} /> CW
        <br />

        Address:
        <textarea name="address" onChange={handleChange}></textarea>
        <br />

        <input type="submit" value="Submit" />
      </form>
    </div>
  );
}

export default StudentForm;