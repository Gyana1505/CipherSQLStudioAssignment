import React, { useEffect, useState } from 'react'
import AssignmentsTable from '../../component/assignmentcard/AssignmentsTable'
import Navbar from '../../component/navbar/Navbar'
import { getAllAssignments } from '../../axios/api';
import "./assign.css"

const Assignments = () => {
    const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchAssignments = async () => {
      try {
        const res = await getAllAssignments()

        setAssignments(res);
         console.log("hwwww",res)
      } catch (err) {
        console.log(err)
      } finally {
        setLoading(false);
      }
    };

    fetchAssignments();
   
  }, []);
  return (
     <>
      <Navbar />

      <div className="assignments-container">
        <h2 className="page-title">SQL Practice Problems</h2>

        {loading ? (
          <p>Loading problems...</p>
        ) : (
          <AssignmentsTable assignments={assignments} />
        )}
      </div>
    </>
  )
}

export default Assignments