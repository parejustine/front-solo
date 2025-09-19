import React from "react";

function Tasks() {
  const tasks = [
    {
      no: 1,
      task: "Re-Check Chapter 1",
      created: "Jan 30, 2025",
      due: "Feb 4, 2025",
      time: "8:00 AM",
      revision: "2nd Revision",
      status: "To Review",
    },
    {
      no: 2,
      task: "Meeting: Capstone Team",
      created: "Feb 1, 2025",
      due: "Feb 5, 2025",
      time: "9:00 AM",
      revision: "1st Revision",
      status: "In Progress",
    },
    {
      no: 3,
      task: "Meeting: Capstone Adviser",
      created: "Feb 4, 2025",
      due: "Feb 3, 2025",
      time: "8:30 AM",
      revision: "No Revision",
      status: "To Do",
    },
  ];

  const getStatusStyle = (status) => {
    switch (status) {
      case "To Review":
        return { backgroundColor: "#4c8bf5", color: "white" };
      case "In Progress":
        return { backgroundColor: "#f5b942", color: "white" };
      case "To Do":
        return { backgroundColor: "#f59e42", color: "white" };
      default:
        return {};
    }
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <div style={headerStyle}>
          <h2 style={{ fontSize: "28px" }}>📋 Tasks</h2>
          <button style={createBtnStyle}>+ Create Task</button>
        </div>

        <div style={searchFilterStyle}>
          <input type="text" placeholder="Search" style={searchInputStyle} />
          <button style={filterBtnStyle}>Filter</button>
        </div>

        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>No</th>
              <th style={thStyle}>Task</th>
              <th style={thStyle}>Date Created</th>
              <th style={thStyle}>Due Date</th>
              <th style={thStyle}>Time</th>
              <th style={thStyle}>Revision</th>
              <th style={thStyle}>Status</th>
              <th style={thStyle}>Action</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task.no}>
                <td style={tdStyle}>{task.no}</td>
                <td style={tdStyle}>{task.task}</td>
                <td style={tdStyle}>{task.created}</td>
                <td style={tdStyle}>{task.due}</td>
                <td style={tdStyle}>{task.time}</td>
                <td style={tdStyle}>
                  <select defaultValue={task.revision} style={selectStyle}>
                    <option>No Revision</option>
                    <option>1st Revision</option>
                    <option>2nd Revision</option>
                  </select>
                </td>
                <td style={tdStyle}>
                  <span style={{ ...statusBadgeStyle, ...getStatusStyle(task.status) }}>
                    {task.status}
                  </span>
                </td>
                <td style={tdStyle}>
                  <button style={actionBtnStyle}>⋮</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Styles (all inside div wrappers, no body tag)
const containerStyle = {
  display: "flex",
  justifyContent: "center",
  alignItems: "flex-start",
  minHeight: "100vh",
  backgroundColor: "#f0f2f5",
  padding: "40px",
  boxSizing: "border-box",
  margin: 0,
  width: "100vw",
};

const cardStyle = {
  width: "100%",
  maxWidth: "1200px",
  backgroundColor: "#fff",
  borderRadius: "10px",
  padding: "30px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  boxSizing: "border-box",
};

const headerStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "20px",
};

const createBtnStyle = {
  backgroundColor: "#4c8bf5",
  color: "white",
  border: "none",
  padding: "10px 16px",
  borderRadius: "8px",
  fontSize: "16px",
  cursor: "pointer",
};

const searchFilterStyle = {
  display: "flex",
  justifyContent: "space-between",
  marginBottom: "20px",
};

const searchInputStyle = {
  padding: "10px",
  border: "1px solid #ccc",
  borderRadius: "8px",
  fontSize: "16px",
  width: "100%",
  marginRight: "10px",
};

const filterBtnStyle = {
  backgroundColor: "#eee",
  border: "1px solid #aaa",
  padding: "10px 16px",
  borderRadius: "8px",
  fontSize: "16px",
  cursor: "pointer",
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
};

const thStyle = {
  padding: "14px",
  borderBottom: "2px solid #ddd",
  backgroundColor: "#f8f8f8",
  textAlign: "center",
  fontSize: "16px",
};

const tdStyle = {
  padding: "12px",
  borderBottom: "1px solid #eee",
  textAlign: "center",
  fontSize: "15px",
};

const selectStyle = {
  padding: "8px",
  borderRadius: "6px",
  fontSize: "14px",
};

const statusBadgeStyle = {
  padding: "6px 14px",
  borderRadius: "15px",
  fontSize: "13px",
  fontWeight: "bold",
};

const actionBtnStyle = {
  background: "none",
  border: "none",
  fontSize: "20px",
  cursor: "pointer",
};

export default Tasks;
