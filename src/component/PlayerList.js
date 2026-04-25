import React, { useState } from 'react'
import Players from './Players'

function PlayerList({person}) {
  const [show, setshow] = useState(false)
    
  return (
    <>
    <button onClick={()=>setshow(!show)}>
      Show person
    </button>
    
    {show==true?<div className='parent'>
     
          {person.map((el)=><Players el={el}/>)}
      </div>:null}
    </>
  )
}

export default PlayerList
