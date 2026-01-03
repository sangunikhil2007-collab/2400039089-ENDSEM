import React, { useReducer } from 'react';

const initialState = { attendance: {} };

const reducer = (state, action) => {
  switch (action.type) {
    case 'MARK_PRESENT':
      return {
        ...state,
        attendance: {
          ...state.attendance,
          [action.studentId]: 'Present'
        }
      };
    case 'MARK_ABSENT':
      return {
        ...state,
        attendance: {
          ...state.attendance,
          [action.studentId]: 'Absent'
        }
      };
    default:
      return state;
  }
};

export default function AttendanceApp() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const students = [
    "Ravi",
    "Sita",
    "Rahul"
  ];

  const getStatus = (id) => state.attendance[id] || 'Unknown';

  return (
    <table>
      <thead>
        <tr>
          <th>Students</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {students.map((student, idx) => (
          <tr key={idx} className={getStatus(idx)}>
            <td>{student}</td>
            <td>
              <button onClick={() => dispatch({ type: 'MARK_PRESENT', studentId: idx })}>
                Present
              </button>
              <button onClick={() => dispatch({ type: 'MARK_ABSENT', studentId: idx })}>
                Absent
              </button>
              <span>{getStatus(idx)}</span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
