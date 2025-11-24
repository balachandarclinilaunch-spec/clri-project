import { useState } from "react";
import axios from "axios";

export default function MyForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    number: "",
    state: "",
    city: "",
    language: "",
    course: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    // 1️⃣ Save to your backend
    await axios.post("http://localhost:8081/add-data", form);

    // 2️⃣ Send to Pabbly webhook
    await axios.post("https://connect.pabbly.com/workflow/sendwebhookdata/IjU3NjYwNTY0MDYzMTA0MzQ1MjY1NTUzNjUxMzIi_pc", form);

    alert("Form Submitted Successfully!");

  } catch (error) {
    console.error(error);
    alert("Submission Failed!");
  }
};

  return (
    <div className="p-6 max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="space-y-4">
        
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <input
          type="text"
          name="number"
          placeholder="Enter Number"
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <input
          type="text"
          name="state"
          placeholder="State"
          onChange={handleChange}
          className="border p-2 w-full"
        />
        <input
          type="text"
          name="city"
          placeholder="Enter City"
          onChange={handleChange}
          className="border p-2 w-full"
        />
        <input
          type="text"
          name="language"
          placeholder="Enter language"
          onChange={handleChange}
          className="border p-2 w-full"
        />
        <input
          type="text"
          name="course"
          placeholder="Enter course"
          onChange={handleChange}
          className="border p-2 w-full"
        />

        

        <button className="bg-blue-500 text-white px-4 py-2 rounded">
          Submit
        </button>
      </form>
    </div>
  );
}
