import React from 'react'
import { useCount } from './ZcountStore'

function ZCounter() {
    const {count1, incrementCount1}=useCount()
  return (
    <>
        <h1>ZCounter</h1>
        <h1>Count 1 = {count1}</h1>
        <button onClick={()=>incrementCount1()}>increment Count1</button>
    </>
  )
}

export default ZCounter