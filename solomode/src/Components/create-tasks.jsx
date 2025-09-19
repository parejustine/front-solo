import React, { useState } from "react";

const CreateTask = () => {
  const [taskData, setTaskData] = useState({
    task: "",
    phase: "",
    assignee: "",
    dueDate: "",
    time: "",
    team: "",
    comment: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTaskData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Task Created:", taskData);
    // Add API call here
  };

  // Outer wrapper to simulate <body> and center the form
  const wrapperStyle = {
    minHeight: "100vh",
    width: "100vw",
    overflowX: "hidden", // ✅ Prevent right-side scroll
    margin: 0,
    padding: 0,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f4f4f4",
    boxSizing: "border-box",
  };

  const containerStyle = {
    width: "100%",
    maxWidth: "600px",
    backgroundColor: "#fff",
    borderRadius: "10px",
    padding: "25px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    fontFamily: "Arial, sans-serif",
    color: "#333",
    boxSizing: "border-box",
  };

  const formRow = {
    display: "flex",
    gap: "15px",
    marginBottom: "15px",
    flexWrap: "wrap",
  };

  const inputStyle = {
    flex: 1,
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    fontSize: "14px",
    boxSizing: "border-box",
    minWidth: "150px",
  };

  const labelStyle = {
    marginBottom: "5px",
    fontWeight: "bold",
    fontSize: "14px",
    display: "block",
  };

  const textAreaStyle = {
    width: "100%",
    minHeight: "100px",
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    fontSize: "14px",
    resize: "vertical",
    boxSizing: "border-box",
  };

  const buttonStyle = {
    backgroundColor: "#7b0000",
    color: "#fff",
    border: "none",
    padding: "10px 20px",
    borderRadius: "5px",
    fontWeight: "bold",
    fontSize: "14px",
    cursor: "pointer",
    marginTop: "10px",
    float: "right",
  };

  const avatarStyle = {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "10px",
  };

  return (
    <div style={wrapperStyle}>
      <form onSubmit={handleSubmit} style={containerStyle}>
        <h3 style={{ color: "#4B0000", marginBottom: "20px" }}>📝 Create Task</h3>

        {/* Row 1: Task, Phase, Assignee */}
        <div style={formRow}>
          <div style={{ flex: 1 }}>
            <label style={labelStyle}>Task *</label>
            <select
              name="task"
              value={taskData.task}
              onChange={handleChange}
              style={inputStyle}
              required
            >
              <option value="">Select Task</option>
              <option value="Brainstorming">Brainstorming</option>
              <option value="Research">Research</option>
              <option value="Development">Development</option>
            </select>
          </div>

          <div style={{ flex: 1 }}>
            <label style={labelStyle}>Project Phase</label>
            <input
              type="text"
              name="phase"
              value={taskData.phase}
              onChange={handleChange}
              style={inputStyle}
            />
          </div>

          <div style={{ flex: 1 }}>
            <label style={labelStyle}>Assign Team/Member *</label>
            <select
              name="assignee"
              value={taskData.assignee}
              onChange={handleChange}
              style={inputStyle}
              required
            >
              <option value="">Select Member</option>
              <option value="Member A">Member A</option>
              <option value="Member B">Member B</option>
            </select>
          </div>
        </div>

        {/* Row 2: Due Date, Time, Team */}
        <div style={formRow}>
          <div style={{ flex: 1 }}>
            <label style={labelStyle}>Due Date *</label>
            <input
              type="date"
              name="dueDate"
              value={taskData.dueDate}
              onChange={handleChange}
              style={inputStyle}
              required
            />
          </div>

          <div style={{ flex: 1 }}>
            <label style={labelStyle}>Time</label>
            <input
              type="time"
              name="time"
              value={taskData.time}
              onChange={handleChange}
              style={inputStyle}
            />
          </div>

          <div style={{ flex: 1 }}>
            <label style={labelStyle}>Team</label>
            <input
              type="text"
              name="team"
              value={taskData.team}
              onChange={handleChange}
              style={inputStyle}
            />
          </div>
        </div>

        {/* Comment Section */}
        <div style={{ marginBottom: "15px" }}>
          <label style={labelStyle}>Leave Comment:</label>
          <div style={avatarStyle}>
            <img
              src="https://ui-avatars.com/api/?name=Addielene+Mendoza&background=4B0000&color=fff&size=32"
              alt="avatar"
              style={{ borderRadius: "50%", width: "32px", height: "32px" }}
            />
            <span style={{ fontWeight: "bold" }}>Addielene G Mendoza</span>
          </div>
          <textarea
            name="comment"
            placeholder="Enter your comment..."
            value={taskData.comment}
            onChange={handleChange}
            style={textAreaStyle}
          />
        </div>

        <button type="submit" style={buttonStyle}>Create</button>
      </form>
    </div>
  );
};

export default CreateTask;
