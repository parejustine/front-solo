import React from "react";

const tasks = [
  {
    id: 1,
    name: "Re-Check: Chapter 1",
    dueDate: "Feb 5, 2025",
    time: "8:00 AM",
    status: "To Review",
    statusColor: "blue",
  },
  {
    id: 2,
    name: "Meeting: Capstone Team",
    dueDate: "Feb 4, 2025",
    time: "9:00 AM",
    status: "In Progress",
    statusColor: "green",
  },
  {
    id: 3,
    name: "Meeting: Capstone Adviser",
    dueDate: "Feb 3, 2025",
    time: "8:30 AM",
    status: "To Do",
    statusColor: "yellow",
  },
];

const Dashboard = () => {
  return (
    <div style={styles.container}>
      {/* Sidebar placeholder */}
      <div style={styles.sidebar}></div>

      {/* Main Content */}
      <div style={styles.mainContent}>
        {/* ✅ Task Table */}
        <div style={styles.taskCard}>
          <h3 style={styles.heading}>RECENT TASKS CREATED</h3>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>NO</th>
                <th style={styles.th}>Task name</th>
                <th style={styles.th}>Due Date</th>
                <th style={styles.th}>Time</th>
                <th style={styles.th}>Status</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task, index) => (
                <tr key={task.id}>
                  <td style={styles.td}>{index + 1}.</td>
                  <td style={styles.td}>{task.name}</td>
                  <td style={styles.td}>{task.dueDate}</td>
                  <td style={styles.td}>{task.time}</td>
                  <td style={styles.td}>
                    <span
                      style={{
                        ...styles.statusBadge,
                        ...styles[task.statusColor],
                      }}
                    >
                      {task.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Calendar Card */}
        <div style={styles.calendarCard}>
          <h3 style={styles.heading}>CALENDAR</h3>
          <div style={styles.calendarBox}>
            <div style={styles.calendarHeader}>
              <span>January 2025</span>
              <span style={styles.chevrons}>❮ ❯</span>
            </div>
            <table style={styles.calendarTable}>
              <thead>
                <tr>
                  {["S", "M", "T", "W", "T", "F", "S"].map((day) => (
                    <th key={day} style={styles.calendarTh}>
                      {day}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  [" ", " ", " ", "1", "2", "3", "4"],
                  ["5", "6", "7", "8", "9", "10", "11"],
                  ["12", "13", "14", "15", "16", "17", "18"],
                  ["19", "20", "21", "22", "23", "24", "25"],
                  ["26", "27", "28", "29", "30", "31", " "],
                ].map((week, rowIndex) => (
                  <tr key={rowIndex}>
                    {week.map((date, colIndex) => {
                      const isHighlighted = date === "8" || date === "15";
                      return (
                        <td
                          key={colIndex}
                          style={{
                            ...styles.calendarTd,
                            ...(isHighlighted && styles.highlightedDate),
                          }}
                        >
                          {date}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

// Styles (all wrapped in divs, no <body> tag)
const styles = {
  container: {
    display: "flex",
    minHeight: "100vh",
    fontFamily: "Arial, sans-serif",
  },
  sidebar: {
    width: "200px",
    backgroundColor: "#f5f5f5",
    boxShadow: "2px 0 6px rgba(0,0,0,0.1)",
  },
  mainContent: {
    flex: 1,
    padding: "40px",
    backgroundColor: "#fafafa",
    display: "flex",
    gap: "40px",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  taskCard: {
    flex: 2,
    backgroundColor: "#fff",
    borderRadius: "12px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    padding: "24px",
  },
  calendarCard: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: "12px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    padding: "24px",
    maxWidth: "350px",
  },
  heading: {
    color: "#5c1a1b",
    marginBottom: "20px",
    fontSize: "20px",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  th: {
    backgroundColor: "#f7f7f7",
    padding: "10px 12px",
    textAlign: "left",
    color: "#333",
    fontWeight: "bold",
    borderBottom: "1px solid #ddd",
  },
  td: {
    padding: "10px 12px",
    borderBottom: "1px solid #eee",
    fontSize: "14px",
  },
  statusBadge: {
    padding: "4px 10px",
    borderRadius: "20px",
    color: "#fff",
    fontSize: "0.75rem",
    fontWeight: 600,
  },
  blue: {
    backgroundColor: "#3b82f6", // "To Review"
  },
  green: {
    backgroundColor: "#22c55e", // "In Progress"
  },
  yellow: {
    backgroundColor: "#fbbf24", // "To Do"
  },
  calendarBox: {
    marginTop: "10px",
  },
  calendarHeader: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "14px",
    fontWeight: "bold",
    color: "#5c1a1b",
  },
  chevrons: {
    fontSize: "16px",
  },
  calendarTable: {
    width: "100%",
    textAlign: "center",
    borderCollapse: "collapse",
  },
  calendarTh: {
    padding: "10px",
    fontWeight: "bold",
    color: "#555",
  },
  calendarTd: {
    padding: "10px",
    borderRadius: "50%",
    cursor: "pointer",
    color: "#333",
  },
  highlightedDate: {
    backgroundColor: "#5c1a1b",
    color: "#fff",
    fontWeight: "bold",
  },
};

export default Dashboard;
