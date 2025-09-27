import React from 'react'
import { useCount } from './ZcountStore'

function ZCounter2() {
    const {count1 , count3, incrementCount3}=useCount()
  return (
    <>
        <h1>ZCounter</h1>
        <h1>Count 1 = {count1}</h1>
        <h1>Count 3 = {count3}</h1>
        <button onClick={()=>incrementCount3()}>increment Count3</button>
    </>
  )
}

export default ZCounter2;