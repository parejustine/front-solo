import React from 'react';

const TasksBoard = () => {
  const columns = [
    {
      title: 'To Do',
      tasks: [
        {
          title: 'Re-Check Chapter 2',
          note: 'No Revision',
          date: 'Feb 6, 2025',
        },
      ],
    },
    {
      title: 'In Progress',
      tasks: [
        {
          title: 'Meeting: Capstone Adviser',
          note: '',
          date: 'Feb 5, 2025',
        },
      ],
    },
    {
      title: 'To Review',
      tasks: [
        {
          title: 'Re-Check Chapter 1',
          note: 'Specific Objective\n2nd Revision',
          date: 'Feb 2, 2025',
        },
      ],
    },
    {
      title: 'Missed Task',
      tasks: [],
    },
  ];

  return (
    <div style={styles.pageWrapper}>
      <div style={styles.boardContainer}>
        <h2 style={styles.header}>
          <i className="fas fa-columns"></i> Tasks Board
        </h2>
        <input type="search" placeholder="Search" style={styles.searchInput} />
        <div style={styles.columnsContainer}>
          {columns.map((column, index) => (
            <div key={index} style={styles.column}>
              <div style={styles.columnHeader}>{column.title}</div>
              {column.tasks.map((task, idx) => (
                <div key={idx} style={styles.card}>
                  <div style={styles.cardTitle}>{task.title}</div>
                  {task.note && <div style={styles.cardNote}>{task.note}</div>}
                  <div style={styles.cardDate}>
                    <span style={styles.redDot}></span> {task.date}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  pageWrapper: {
    display: 'flex',
    justifyContent: 'center',
    backgroundColor: '#fff',
    padding: '20px',
    minHeight: '100vh',
    boxSizing: 'border-box',
  },
  boardContainer: {
    width: '100%',
    maxWidth: '1200px',
    fontFamily: 'Arial, sans-serif',
  },
  header: {
    marginBottom: '10px',
    fontSize: '20px',
    borderBottom: '2px solid #630000',
    paddingBottom: '5px',
    color: '#630000',
    textAlign: 'left',
  },
  searchInput: {
    marginBottom: '20px',
    padding: '6px 10px',
    width: '200px',
    borderRadius: '6px',
    border: '1px solid #ccc',
    display: 'block',
  },
  columnsContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '15px',
  },
  column: {
    flex: 1,
    minWidth: 0,
    borderRadius: '8px',
    padding: '10px',
    minHeight: '320px',
    backgroundColor: 'white', // plain white background for columns
    border: '1px solid #ddd',
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
  },
  columnHeader: {
    padding: '12px',
    borderRadius: '5px',
    color: '#630000',  // dark red text color for header
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: '15px',
    fontSize: '18px',
    backgroundColor: 'white', // no background color, just white
    borderBottom: '1px solid #ddd',
  },
  card: {
    backgroundColor: 'white',
    padding: '15px',
    marginBottom: '15px',
    borderRadius: '5px',
    boxShadow: 'rgba(0, 0, 0, 0.1) 0px 2px 5px',
  },
  cardTitle: {
    fontWeight: 'bold',
    fontSize: '16px',
    marginBottom: '5px',
  },
  cardNote: {
    fontSize: '0.9em',
    color: '#555',
    whiteSpace: 'pre-line',
    marginBottom: '10px',
  },
  cardDate: {
    fontSize: '0.8em',
    color: '#888',
    display: 'flex',
    alignItems: 'center',
  },
  redDot: {
    height: '10px',
    width: '10px',
    backgroundColor: 'red',
    borderRadius: '50%',
    display: 'inline-block',
    marginRight: '8px',
  },
};

export default TasksBoard;
