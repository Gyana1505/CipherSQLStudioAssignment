import React from 'react'
import "./editor.css"
const HintBox = ({hint}) => {
    if (!hint) return null;
  return (
     <div className="hint-box">
      <h4>Hint</h4>
      <p>{hint}</p>
    </div>
  )
}

export default HintBox