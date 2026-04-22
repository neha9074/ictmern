import { Button, TextField } from '@mui/material'
import React, { useState } from 'react'

const Statebasic = () => {
  var[name,setname]=useState("arathi")
  var[a,seta]=useState("")
  const inputHandler=(e)=>{
    setname(e.target.value)
  }
  const submit=()=>{
    seta(name)  
  }
  return (
    <div>
      <br /><br /><br />
      <h1>welcome {a}</h1>
      <TextField variant='outlined' onChange={inputHandler}/><br /><br /> 
      <Button variant='contained' onClick={()=>setname(submit)}>add</Button>
    </div>
  )
}

export default Statebasic
