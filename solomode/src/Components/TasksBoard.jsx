import React from 'react';

const styles = {
  container: {
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#fafafa',
    minHeight: '100vh',
    minWidth: '100vw',
    display: 'flex',
    flexDirection: 'column',
    boxSizing: 'border-box',
  },
  tasksBoard: {
    margin: '24px auto',
    width: 960,
    boxSizing: 'border-box',
  },
  boardTitle: {
    fontWeight: 700,
    fontSize: 18,
    borderBottom: '2px solid #7a2a2a',
    paddingBottom: 6,
    marginBottom: 12,
    display: 'flex',
    alignItems: 'center',
    gap: 6,
  },
  searchBarInput: {
    width: 150,
    padding: '6px 10px',
    borderRadius: 6,
    border: '1px solid #b5b5b5',
    fontSize: 14,
    marginBottom: 16,
  },
  columns: {
    display: 'flex',
    gap: 16,
  },
  column: {
    background: 'white',
    flex: 1,
    borderRadius: 6,
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
    padding: '8px 8px 24px 8px',
    display: 'flex',
    flexDirection: 'column',
    height: 600,          // <-- height changed here
    overflowY: 'auto',
    boxSizing: 'border-box',
  },
  columnHeader: {
    margin: 0,
    padding: 8,
    fontWeight: 600,
    fontSize: 15,
    color: 'white',
    borderRadius: '4px 4px 0 0',
  },
  taskCard: {
    background: '#fff',
    border: '1px solid #ccc',
    marginBottom: 12,
    padding: '12px 14px',
    borderRadius: 6,
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
  },
  taskTitle: {
    fontWeight: 700,
    fontSize: 14,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  btnExpand: {
    background: 'none',
    border: 'none',
    fontSize: 14,
    cursor: 'pointer',
    color: '#555',
  },
  taskSubtitle: {
    fontSize: 12,
    color: '#555',
    borderTop: '1px solid #a76e6e',
    paddingTop: 6,
    whiteSpace: 'pre-line',
    marginBottom: 8,
  },
  taskDate: {
    fontSize: 12,
    color: '#9a1a1a',
    fontWeight: 600,
    display: 'flex',
    alignItems: 'center',
    gap: 6,
  },
  footer: {
    fontSize: 12,
    color: '#555',
    padding: '14px 24px',
    display: 'flex',
    justifyContent: 'space-between',
    borderTop: '1px solid #ddd',
    boxSizing: 'border-box',
  },
  terms: {
    color: '#555',
    textDecoration: 'none',
  },
};

const tasksData = {
  todo: [
    {
      title: 'Re-Check: Chapter 2',
      subtitle: 'No Revision',
      date: 'Feb 6, 2025',
    },
  ],
  inProgress: [
    {
      title: 'Meeting: Capstone Adviser',
      subtitle: '',
      date: 'Feb 5, 2025',
    },
  ],
  toReview: [
    {
      title: 'Re-Check: Chapter 1',
      subtitle: 'Specific Objective\n2nd Revision',
      date: 'Feb 2, 2025',
    },
  ],
  missed: [],
};

const columnColors = {
  todo: '#f5b623',
  inProgress: '#85992c',
  toReview: '#4981c9',
  missed: '#f00',
};

const TasksBoard = () => {
  return (
    <div style={styles.container}>
      <main style={{ display: 'flex', justifyContent: 'center' }}>
        <section style={styles.tasksBoard}>
          <h2 style={styles.boardTitle}>
            <span>📋</span> Tasks Board
          </h2>
          <div>
            <input
              type="search"
              placeholder="Search"
              style={styles.searchBarInput}
            />
          </div>

          <div style={styles.columns}>
            {['todo', 'inProgress', 'toReview', 'missed'].map((col) => (
              <div
                key={col}
                style={{
                  ...styles.column,
                  borderLeft: `6px solid ${columnColors[col]}`,
                }}
              >
                <h3
                  style={{
                    ...styles.columnHeader,
                    backgroundColor: columnColors[col],
                  }}
                >
                  {col === 'todo'
                    ? 'To Do'
                    : col === 'inProgress'
                    ? 'In Progress'
                    : col === 'toReview'
                    ? 'To Review'
                    : 'Missed Task'}
                </h3>

                {tasksData[col].length > 0 ? (
                  tasksData[col].map((task, idx) => (
                    <div key={idx} style={styles.taskCard}>
                      <div style={styles.taskTitle}>
                        {task.title}
                        <button style={styles.btnExpand} title="Expand">
                          🔗
                        </button>
                      </div>
                      <div style={styles.taskSubtitle}>{task.subtitle}</div>
                      <div style={styles.taskDate}>● {task.date}</div>
                    </div>
                  ))
                ) : (
                  <p
                    style={{
                      fontSize: 14,
                      fontStyle: 'italic',
                      color: '#999',
                      padding: 8,
                    }}
                  >
                    No missed tasks
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>

    </div>
  );
};

export default TasksBoard;
