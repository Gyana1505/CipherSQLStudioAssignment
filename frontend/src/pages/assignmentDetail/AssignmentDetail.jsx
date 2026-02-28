import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import ResultsPanel from '../../component/ResultsPanel/ResultsPanel';
import SqlEditor from '../../component/Editor/SqlEditor';
import HintBox from '../../component/Editor/HintBox';
import { executeQuery, getAiHint, getSingleAssignment } from '../../axios/api';
import Navbar from "../../component/navbar/Navbar"
import "./assignmentDetails.css"

import SampleDataViewer from '../../component/tableView/SampleDataViewer';
const AssignmentDetail = () => {
    const { id } = useParams();
  const [assignment, setAssignment] = useState(null);
  const [data, setData] = useState({query:""});
  const [result, setResult] = useState([]);
  const [isCorrect, setIsCorrect] = useState(null);
  const [hint, setHint] = useState("");
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const fetchAssignment = async () => {
      const res = await getSingleAssignment(id)
      console.log("hii",res)
      setAssignment(res);
    };

    fetchAssignment();
  }, [id]);

  const runQuery = async () => {
    setLoading(true);

    const res = await executeQuery(data,id)
    console.log(res)
    setResult(res.result);
    setIsCorrect(res.isCorrect);
    setLoading(false);
  };
if (!assignment) return <p>Loading...</p>;
  const getHint = async () => {
    const res = await getAiHint(data,id)

    setHint(res.hint);
  };
if (!assignment) return <p>Loadinghfdhdfh...</p>;
  return (
    <>
      <Navbar />

      <div className="problem-layout">
        {/* LEFT SIDE */}
        <div className="problem-left">
          <h2>{assignment.title}</h2>
          <p>{assignment.description}</p>

          <SampleDataViewer sampleData={assignment.sampleData}/>

          <HintBox hint={hint} />
        </div>

        {/* RIGHT SIDE */}
        <div className="problem-right">
          <SqlEditor query={data} setQuery={setData} />

          <div className="editor-buttons">
            <button onClick={runQuery}>
              {loading ? "Running..." : "Run Query"}
            </button>
            <button className="hint-btn" onClick={getHint}>
              Get Hint
            </button>
          </div>

          {isCorrect !== null && (
            <p className={isCorrect ? "success" : "error"}>
              {isCorrect ? "Correct Answer 🎉" : "Wrong Answer ❌"}
            </p>
          )}

          <ResultsPanel data={result} />
        </div>
      </div>
    </>
  )
}

export default AssignmentDetail