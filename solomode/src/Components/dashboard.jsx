import React from "react";

const styles = {
  container: {
    display: "flex",
    height: "100vh",
    width: "100vw",
    fontFamily: "Arial, sans-serif",
    color: "#3f1c15",
    overflow: "hidden",
  },
  sidebar: {
    width: "220px",
    backgroundColor: "#f0f0f0",
    borderRight: "1px solid #ddd",
    height: "100vh",
    boxSizing: "border-box",
    padding: "20px",
  },
  mainContent: {
    flex: 1,
    padding: "30px",
    overflowY: "auto",
    boxSizing: "border-box",
    backgroundColor: "#fff",
  },
  upcomingTasks: {
    marginBottom: "40px",
  },
  upcomingTasksTitle: {
    fontWeight: "700",
    fontSize: "14px",
    marginBottom: "15px",
    color: "#4b1a15",
  },
  tasksList: {
    display: "flex",
    gap: "15px",
  },
  task: {
    background: "#fff",
    boxShadow: "0 2px 5px rgb(0 0 0 / 0.1)",
    borderRadius: "6px",
    padding: "12px 16px",
    width: "160px",
    fontSize: "13px",
    lineHeight: 1.3,
  },
  taskStrong: {
    fontWeight: "600",
    fontSize: "14px",
    display: "block",
    marginBottom: "6px",
    color: "#fff",
    borderRadius: "4px",
    padding: "4px 8px",
    boxSizing: "border-box",
  },
  taskGreen: {
    backgroundColor: "#2c7a2c",
  },
  taskOrange: {
    backgroundColor: "#e8a629",
  },
  taskBlue: {
    backgroundColor: "#4887c8",
  },
  summarySection: {
    display: "flex",
    justifyContent: "flex-start", // changed from space-between
    gap: "20px", // reduced gap from 40px to 20px
    marginTop: "20px",
  },
  summaryBox: {
    width: "300px",
    background: "#fff",
    borderRadius: "12px",
    padding: "20px",
    boxShadow: "0 2px 10px rgb(0 0 0 / 0.1)",
    boxSizing: "border-box",
  },
  summaryBoxTitle: {
    fontWeight: "700",
    fontSize: "14px",
    marginBottom: "15px",
    color: "#4b1a15",
  },
  barChart: {
    display: "flex",
    alignItems: "flex-end",
    gap: "6px",
    height: "140px",
    borderBottom: "1px solid #bfbfbf",
    paddingBottom: "10px",
    marginBottom: "10px",
  },
  bar: {
    width: "18px",
    borderRadius: "4px",
  },
  legend: {
    listStyle: "none",
    padding: 0,
    margin: 0,
    fontSize: "13px",
    color: "#4b1a15",
  },
  legendItem: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginBottom: "5px",
  },
  legendDot: {
    width: "12px",
    height: "12px",
    borderRadius: "50%",
    display: "inline-block",
  },
  donutChartWrapper: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  donutChart: {
    position: "relative",
    width: "180px",
    height: "180px",
    borderRadius: "50%",
    background:
      "conic-gradient(#e8a629 0% 25%, #6f7c2b 25% 60%, #4887c8 60% 100%)",
    boxShadow: "0 2px 10px rgb(0 0 0 / 0.1)",
    marginBottom: "15px",
  },
  donutCenter: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "90px",
    height: "90px",
    background: "white",
    borderRadius: "50%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontWeight: "700",
    fontSize: "18px",
    color: "#4b1a15",
    boxShadow: "inset 0 2px 5px rgb(0 0 0 / 0.1)",
  },
};

const Dashboard = () => {
  return (
    <div style={styles.container}>
      <div style={styles.sidebar}>
        {/* Blank sidebar */}
      </div>

      <div style={styles.mainContent}>
        <section style={styles.upcomingTasks}>
          <h3 style={styles.upcomingTasksTitle}>UPCOMING TASKS</h3>
          <div style={styles.tasksList}>
            <div style={styles.task}>
              <strong style={{ ...styles.taskStrong, ...styles.taskGreen }}>
                Re-Check: Chapter 2
              </strong>
              <p>Related Projects</p>
              <p>Feb 5, 2025 9:00 AM</p>
            </div>
            <div style={styles.task}>
              <strong style={{ ...styles.taskStrong, ...styles.taskOrange }}>
                Meeting: Capstone Team
              </strong>
              <p>Feb 6, 2025 8:30 AM</p>
            </div>
            <div style={styles.task}>
              <strong style={{ ...styles.taskStrong, ...styles.taskBlue }}>
                Re-Check: Chapter 2
              </strong>
              <p>Objectives</p>
              <p>Feb 2, 2025 8:00 AM</p>
            </div>
          </div>
        </section>

        <section style={styles.summarySection}>
          {/* Weekly Summary */}
          <div style={styles.summaryBox}>
            <h4 style={styles.summaryBoxTitle}>WEEKLY SUMMARY</h4>
            <div style={styles.barChart}>
              <div
                style={{
                  ...styles.bar,
                  backgroundColor: "#e8a629",
                  height: "35px",
                }}
              />
              <div
                style={{
                  ...styles.bar,
                  backgroundColor: "#6f7c2b",
                  height: "65px",
                }}
              />
              <div
                style={{
                  ...styles.bar,
                  backgroundColor: "#4887c8",
                  height: "80px",
                }}
              />
              <div
                style={{
                  ...styles.bar,
                  backgroundColor: "#af89ca",
                  height: "10px",
                }}
              />
              <div
                style={{
                  ...styles.bar,
                  backgroundColor: "#dc4040",
                  height: "6px",
                }}
              />
            </div>
            <ul style={styles.legend}>
              {[
                { label: "To Do", color: "#e8a629" },
                { label: "In Progress", color: "#6f7c2b" },
                { label: "To Review", color: "#4887c8" },
                { label: "Completed", color: "#af89ca" },
                { label: "Missed", color: "#dc4040" },
              ].map(({ label, color }) => (
                <li key={label} style={styles.legendItem}>
                  <span
                    style={{ ...styles.legendDot, backgroundColor: color }}
                  />
                  {label}
                </li>
              ))}
            </ul>
          </div>

          {/* Progress Overview */}
          <div style={{ ...styles.summaryBox, ...styles.donutChartWrapper }}>
            <h4 style={{ ...styles.summaryBoxTitle, alignSelf: "flex-start" }}>
              PROGRESS OVERVIEW
            </h4>
            <div style={styles.donutChart}>
              <div style={styles.donutCenter}>0%</div>
            </div>
            <ul style={{ ...styles.legend, alignSelf: "flex-start" }}>
              {[
                { label: "To Do", color: "#e8a629" },
                { label: "In Progress", color: "#6f7c2b" },
                { label: "To Review", color: "#4887c8" },
                { label: "Completed", color: "#af89ca" },
                { label: "Missed", color: "#dc4040" },
              ].map(({ label, color }) => (
                <li key={label} style={styles.legendItem}>
                  <span
                    style={{ ...styles.legendDot, backgroundColor: color }}
                  />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
