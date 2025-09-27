import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { blueButton, greenButton, redButton, skyButton, updateColor } from '../actions/colorAction'

function ColorPreview() {
  const colorValue = useSelector((store) => (store.color))
  const dispatch = useDispatch()
  const [colorState,setColorState]=useState("")

  function handleColor(){
    dispatch(updateColor(colorState))
    setColorState("")
    console.log(colorState)
  }
  return (
    <>
    <hr />
    <h1>Color Preview Component</h1>
    <div style={{height:"200px", width:"200px",background:colorValue}}></div> <br />
    <button onClick={()=>dispatch(redButton())}>RED btn</button>
    <button onClick={()=>dispatch(greenButton())}>GREEN btn</button>
    <button onClick={()=>dispatch(blueButton())}>BLUE btn</button>
    <button onClick={()=>dispatch(skyButton())}>SKY btn</button>
    <br />
    <input type="text" onChange={(e)=>setColorState(e.target.value)} value={colorState} />
    <button onClick={handleColor}>change color</button>
    </>
  )
}

export default ColorPreview