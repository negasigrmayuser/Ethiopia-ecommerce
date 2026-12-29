import React from 'react'
import "../style/Loading.css"
const Loading = ({message="Loading..."}) => {
  return (
    <div className="loading-container" role="status" aria-live="polite">
      <div className="loading-spinner">
        <p>{message}</p>
      </div>
    </div>
  )
}

export default Loading
