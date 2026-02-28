import React from 'react'
import AssignmentRow from './AssignmentRow'
import "./assignCard.css"
const AssignmentsTable = ({assignments}) => {
  return (
     <table className="assignmentTable">
      <thead>
        <tr>
          <th>#</th>
          <th>Title</th>
          <th>Difficulty</th>
        </tr>
      </thead>

      <tbody>
        {assignments.map((assignment, index) => (
          <AssignmentRow
            key={assignment._id}
            assignment={assignment}
            index={index}
          />
        ))}
      </tbody>
    </table>
  )
}

export default AssignmentsTable