import React, { useState, useEffect } from "react";

function Create() {
  useEffect(() => {
    // Remove default margin/padding on html and body
    document.body.style.margin = "0";
    document.body.style.padding = "0";
    document.documentElement.style.margin = "0";
    document.documentElement.style.padding = "0";
    document.body.style.height = "100%";
    document.documentElement.style.height = "100%";

    // Cleanup on unmount (optional)
    return () => {
      document.body.style.margin = null;
      document.body.style.padding = null;
      document.documentElement.style.margin = null;
      document.documentElement.style.padding = null;
      document.body.style.height = null;
      document.documentElement.style.height = null;
    };
  }, []);

  const [task, setTask] = useState("Re-Check: Chapter 1");
  const [date, setDate] = useState("2025-02-06");
  const [time, setTime] = useState("08:30");
  const [note, setNote] = useState(
    "Raise all concerns related to the manuscript, especially those involving the clients, as they are currently unreachable."
  );

  const handleCreate = () => {
    alert("Task created!");
  };

  return (
    <div style={styles.fullScreenWrapper}>
      <div style={styles.pageContainer}>
        {/* Breadcrumb */}
        <div style={styles.breadcrumb}>
          📋 Tasks <span style={{ color: "#000" }}>»</span>{" "}
          <strong>Create Tasks</strong>
        </div>

        {/* Top Button */}
        <div style={{ marginTop: 10, marginBottom: 20 }}>
          <button style={styles.topBtn}>+ Create Tasks</button>
        </div>

        {/* Centered Form Card */}
        <div style={styles.formWrapper}>
          <div style={styles.formCard}>
            {/* Header */}
            <div style={styles.formHeader}>
              <strong style={{ fontSize: 18 }}>📝 Create Tasks</strong>
              <button style={styles.closeBtn}>✖</button>
            </div>

            {/* Task Select */}
            <div style={styles.formGroup}>
              <label style={styles.label}>Task *</label>
              <select
                value={task}
                onChange={(e) => setTask(e.target.value)}
                style={styles.input}
              >
                <option>Re-Check: Chapter 1</option>
                <option>Meeting: Capstone Team</option>
                <option>Meeting: Capstone Adviser</option>
              </select>
            </div>

            {/* Date and Time */}
            <div
              style={{
                display: "flex",
                gap: 20,
                marginBottom: 20,
              }}
            >
              <div style={{ flex: 1 }}>
                <label style={styles.label}>Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  style={styles.input}
                />
              </div>
              <div style={{ flex: 1 }}>
                <label style={styles.label}>Time</label>
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  style={styles.input}
                />
              </div>
            </div>

            {/* Leave Note */}
            <div style={styles.formGroup}>
              <label style={styles.label}>Leave Note:</label>
              <div style={styles.noteBox}>
                <div style={styles.noteHeader}>⚫ Hazwrd Zhen B. Lusson</div>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  style={styles.noteTextarea}
                  rows={4}
                />
              </div>
            </div>

            {/* Create Button */}
            <div style={{ textAlign: "right", marginTop: 20 }}>
              <button style={styles.createBtn} onClick={handleCreate}>
                Create
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  fullScreenWrapper: {
    width: "100vw",
    height: "100vh",
    boxSizing: "border-box",
    backgroundColor: "#f9f9f9",
    fontFamily: "Arial, sans-serif",
    display: "flex",
    flexDirection: "column",
    padding: 40,
    margin: 0,
  },
  pageContainer: {
    height: "100%",
    display: "flex",
    flexDirection: "column",
  },
  breadcrumb: {
    fontSize: 20,
    color: "#800000",
  },
  topBtn: {
    backgroundColor: "#f5f5f5",
    border: "1px solid #aaa",
    padding: "8px 14px",
    borderRadius: 5,
    fontSize: 14,
    cursor: "pointer",
  },
  formWrapper: {
    flex: 1, // take remaining vertical space
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  formCard: {
    backgroundColor: "#fff",
    border: "1px solid #ccc",
    borderRadius: 10,
    padding: 30,
    width: 600,
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },
  formHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
    fontSize: 18,
  },
  closeBtn: {
    background: "none",
    border: "none",
    fontSize: 20,
    color: "#999",
    cursor: "pointer",
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    display: "block",
    fontWeight: "bold",
    marginBottom: 8,
    fontSize: 15,
  },
  input: {
    width: "100%",
    padding: 10,
    fontSize: 15,
    borderRadius: 6,
    border: "1px solid #ccc",
  },
  noteBox: {
    backgroundColor: "#f9f9f9",
    border: "1px solid #ccc",
    borderRadius: 8,
    padding: 15,
  },
  noteHeader: {
    fontWeight: "bold",
    marginBottom: 8,
  },
  noteTextarea: {
    width: "100%",
    border: "none",
    resize: "none",
    background: "transparent",
    outline: "none",
    fontSize: 14,
  },
  createBtn: {
    backgroundColor: "#800000",
    color: "#fff",
    padding: "10px 20px",
    fontSize: 16,
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
  },
};

export default Create;
