import React from 'react'

export default function Button({ buttonName }) {
  function clickMe(){
    alert(`clicked from ${buttonName}`);
  }
  return (
    <button onClick={clickMe}>{buttonName}</button>
  )
}