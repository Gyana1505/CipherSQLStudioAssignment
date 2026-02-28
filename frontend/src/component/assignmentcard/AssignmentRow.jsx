import React from 'react'
import { useNavigate } from 'react-router-dom';
import "./assignCard.css"
const AssignmentRow = ({ assignment, index }) => {
    const navigate = useNavigate();

  const getDifficultylevel = (difficulty) => {
    if (!difficulty) return "";
  return difficulty.toLowerCase();
  };
  return (
    <tr
      className="assignmentRow"
      onClick={() => navigate(`/assignment/${assignment._id}`)}
    >
      <td>{index + 1}</td>
      <td>{assignment.title}</td>
      <td>
        <span
          className={`difficulty ${getDifficultylevel(
            assignment.difficulty
          )}`}
        >
          {assignment.difficulty}
        </span>
      </td>
    </tr>
  )
}

export default AssignmentRow