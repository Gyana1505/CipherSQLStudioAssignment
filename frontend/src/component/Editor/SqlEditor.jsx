import React from 'react'
import Editor from "@monaco-editor/react";
import "./editor.css"
const SqlEditor = ({ query, setQuery }) => {
  return (
    <div className="editor-container">
      <Editor
        height="250px"
        defaultLanguage="sql"
        value={query.query}
        theme="vs-dark"
        onChange={(value) =>
          setQuery({ query: value ?? "" })
        }
      />
    </div>
  )
}

export default SqlEditor