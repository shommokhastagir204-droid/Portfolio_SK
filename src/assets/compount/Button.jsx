import React from 'react'

const Button = (props) => {
  return (
    <div>
      <button 
        className={props.className }
        onClick={props.onClick}
      >
        {props.label || 'Click Me'}
      </button>
    </div>
  )
}

export default Button
