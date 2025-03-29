import React from 'react'

const Buttons = ({selected , value,title, handleClick}) => {
  return (
    <div>
      <button className="btns rcmd-btn" style={selected === value ? {borderColor: "rgb(82, 139, 224)"} : null} value={value} onClick={handleClick}>{title}</button>
    </div>
  )
}

export default Buttons
