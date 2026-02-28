import React from 'react'
import "./view.css"
const SampleDataViewer = ({sampleData}) => {
    if (!sampleData) return null;
  return (
    <div className="sample-data-section">
      <h3>Sample Data</h3>

      {Object.keys(sampleData).map((tableName) => {
        const rows = sampleData[tableName];
        if (rows.length === 0) return null;

        const columns = Object.keys(rows[0]);

        return (
          <div key={tableName} className="sample-table">
            <h4>{tableName}</h4>

            <table>
              <thead>
                <tr>
                  {columns.map((col) => (
                    <th key={col}>{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr key={i}>
                    {columns.map((col) => (
                      <td key={col}>{row[col]}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  )
}

export default SampleDataViewer