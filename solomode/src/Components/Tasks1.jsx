import React from "react";

const Tasks1 = () => {
  const pageWrapperStyle = {
    width: "100vw",
    height: "100vh",
    backgroundColor: "#f9f9f9",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop: "40px",
    boxSizing: "border-box",
    fontFamily: "Arial, sans-serif",
  };

  const containerStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "20px",
    flexWrap: "wrap",
    marginTop: "20px",
  };

  const cardStyle = {
    position: "relative",
    width: "150px",
    height: "200px",
    backgroundColor: "#fff",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
    overflow: "hidden",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  };

  const maroonBarStyle = {
    position: "absolute",
    backgroundColor: "#4B0000",
    zIndex: 0,
  };

  const leftBar = {
    ...maroonBarStyle,
    top: 0,
    left: 0,
    width: "15px",
    height: "100%",
    borderRadius: "10px 0 0 10px",
  };

  const bottomBar = {
    ...maroonBarStyle,
    bottom: 0,
    left: 0,
    width: "100%",
    height: "10px",
    borderRadius: "0 0 10px 10px",
  };

  const contentStyle = {
    position: "relative",
    zIndex: 1,
    textAlign: "center",
    padding: "10px",
  };

  const iconStyle = {
    width: "60px",
    height: "60px",
    marginBottom: "10px",
    objectFit: "contain",
  };

  const labelStyle = {
    color: "#4B0000",
    fontWeight: "bold",
    fontSize: "16px",
  };

  const tasks = [
    {
      title: "Title Defense",
      icon: "/path/to/your/title-defense-icon.png", // Replace with actual image
    },
    {
      title: "Oral Defense",
      icon: "/path/to/your/oral-defense-icon.png",
    },
    {
      title: "Final Defense",
      icon: "/path/to/your/final-defense-icon.png",
    },
  ];

  return (
    <div style={pageWrapperStyle}>
      <h3 style={{ color: "#4B0000", fontSize: "24px", marginBottom: "10px" }}>Tasks</h3>
      <div style={containerStyle}>
        {tasks.map((task, index) => (
          <div key={index} style={cardStyle}>
            <div style={leftBar}></div>
            <div style={bottomBar}></div>
            <div style={contentStyle}>
              <img src={task.icon} alt={task.title} style={iconStyle} />
              <div style={labelStyle}>{task.title}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tasks1;
