import React, { useState } from 'react';

const initialTasks = [
  {
    no: 1,
    task: 'Brainstorming',
    dateCreated: 'Dec 10, 2025',
    dueDate: 'Dec 12, 2025',
    time: '8:00 AM',
    phase: 'Planning',
    revision: 'No Revision',
    status: 'To Review',
  },
  {
    no: 2,
    task: 'Data Gathering: Internal Research',
    dateCreated: 'Dec 21, 2025',
    dueDate: 'Dec 25, 2025',
    time: '9:00 AM',
    phase: 'Planning',
    revision: 'No Revision',
    status: 'To Review',
  },
  {
    no: 3,
    task: 'Title Proposal: Concept & Layout',
    dateCreated: 'Jan 5, 2025',
    dueDate: 'Jan 8, 2025',
    time: '9:00 AM',
    phase: 'Planning',
    revision: 'No Revision',
    status: 'In Progress',
  },
  {
    no: 4,
    task: 'Title Defense: Mock Defense',
    dateCreated: 'Jan 9, 2025',
    dueDate: 'Jan 9, 2025',
    time: '8:00 AM',
    phase: 'Planning',
    revision: 'No Revision',
    status: 'In Progress',
  },
  {
    no: 5,
    task: 'Title Defense',
    dateCreated: 'Jan 11, 2025',
    dueDate: 'Jan 11, 2025',
    time: '10:00 AM',
    phase: 'Planning',
    revision: 'No Revision',
    status: 'To Do',
  },
  {
    no: 6,
    task: 'Re-Defense: Title Gathering',
    dateCreated: 'Jan 13, 2025',
    dueDate: 'Jan 13, 2025',
    time: '12:30 PM',
    phase: 'Planning',
    revision: 'No Revision',
    status: 'To Do',
  },
  {
    no: 7,
    task: 'Re-Defense: Refining the Selected Title',
    dateCreated: 'Jan 14, 2025',
    dueDate: 'Jan 17, 2025',
    time: '9:00 AM',
    phase: 'Planning',
    revision: 'No Revision',
    status: 'To Do',
  },
  {
    no: 8,
    task: 'Re-Defense: Presentation',
    dateCreated: 'Jan 22, 2025',
    dueDate: 'Jan 22, 2025',
    time: '9:30 AM',
    phase: 'Planning',
    revision: 'No Revision',
    status: 'To Do',
  },
];

const statusColors = {
  'To Do': '#f4b400',        // Yellow
  'In Progress': '#0f9d58',  // Green
  'To Review': '#4285f4',    // Blue
};

const TasksTitleDefense = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTasks = initialTasks.filter(task =>
    task.task.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2 style={styles.title}>📁 Tasks » Title Defense</h2>

        <div style={styles.topControls}>
          <button style={styles.createBtn}>⬤ Create Task</button>
          <div style={styles.rightControls}>
            <input
              type="text"
              placeholder="🔍 Search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={styles.searchInput}
            />
            <button style={styles.filterBtn}>⚙️ Filter</button>
          </div>
        </div>

        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th>Task</th>
                <th>Date Created</th>
                <th>📅 Due Date</th>
                <th>⏰ Time</th>
                <th>Project Phase</th>
                <th>Revision NO</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredTasks.map(task => (
                <tr key={task.no}>
                  <td>{task.task}</td>
                  <td>{task.dateCreated}</td>
                  <td>{task.dueDate}</td>
                  <td>{task.time}</td>
                  <td>{task.phase}</td>
                  <td>
                    <select defaultValue={task.revision} style={styles.select}>
                      <option>No Revision</option>
                      <option>Revision 1</option>
                      <option>Revision 2</option>
                    </select>
                  </td>
                  <td>
                    <span
                      style={{
                        ...styles.statusBadge,
                        backgroundColor: statusColors[task.status] || '#ccc',
                      }}
                    >
                      {task.status}
                    </span>
                  </td>
                  <td>
                    <button style={styles.actionBtn}>⋮</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={styles.pagination}>
          <button style={styles.paginationBtn}>« Previous</button>
          <button style={styles.paginationBtn}>Next »</button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: {
    width: '100vw',
    minHeight: '100vh',
    backgroundColor: '#f4f4f4',
    display: 'flex',
    justifyContent: 'center',
    padding: '2rem',
    boxSizing: 'border-box',
  },
  container: {
    backgroundColor: '#fff',
    padding: '1.5rem',
    borderRadius: '10px',
    width: '100%',
    maxWidth: '1200px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  },
  title: {
    color: '#750000',
    marginBottom: '1.5rem',
    fontSize: '1.4rem',
    fontWeight: '600',
  },
  topControls: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '1rem',
    flexWrap: 'wrap',
    gap: '1rem',
  },
  createBtn: {
    backgroundColor: '#750000',
    color: 'white',
    padding: '0.5rem 1rem',
    border: 'none',
    borderRadius: '5px',
    fontSize: '0.95rem',
    cursor: 'pointer',
  },
  rightControls: {
    display: 'flex',
    gap: '0.5rem',
  },
  searchInput: {
    padding: '0.5rem',
    borderRadius: '5px',
    border: '1px solid #ccc',
    width: '200px',
  },
  filterBtn: {
    backgroundColor: '#eee',
    padding: '0.5rem 1rem',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
  },
  tableWrapper: {
    overflowX: 'auto',
    borderRadius: '10px',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  select: {
    padding: '0.3rem',
    borderRadius: '5px',
    border: '1px solid #ccc',
  },
  statusBadge: {
    color: '#fff',
    padding: '0.3rem 0.6rem',
    borderRadius: '15px',
    fontSize: '0.8rem',
    fontWeight: 'bold',
    display: 'inline-block',
    textAlign: 'center',
    minWidth: '80px',
  },
  actionBtn: {
    background: 'none',
    border: 'none',
    fontSize: '1.2rem',
    cursor: 'pointer',
  },
  pagination: {
    marginTop: '1rem',
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '0.5rem',
  },
  paginationBtn: {
    backgroundColor: '#eee',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '5px',
    cursor: 'pointer',
  },
};

export default TasksTitleDefense;
