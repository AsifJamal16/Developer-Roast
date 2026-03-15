import React, { useState } from 'react'
import './style.css'
const Index = () => {
  const [name,setName]=useState('');
  const [stack,setStack]=useState('');
  const [roast,setRoast]=useState('');
  const roasts = [
  "tera code dekh ke lagta hai laptop bhi dua mang raha hai",
  "tu itna ajeeb logic likhta hai ki error bhi respect se aata hai",
  "tera project kam aur experiment zyada lagta hai",
  "tera code samajhne ke liye alag se translator chahiye",
  "tu bug fix kam karta hai, naye bug zyada introduce karta hai",
  "tera output dekh ke lagta hai code ne khud decision liya hai",
  "tera syntax bhi kabhi kabhi tujhse naraz lagta hai",
  "tera code itna random hai ki result bhi surprise deta hai",
  "tu function likhta kam hai, confusion zyada create karta hai",
  "tera code chal jaye to wo skill nhi, kismat hoti hai"
];
  function generateRoast(){
    if(name==='' || stack===''){
      alert('fill the entries')
    }
    let random=Math.random();
    let index=Math.floor(random*10);
    setRoast(roasts[index]);
    setName('');
    setStack('');
  }
  return (
    <>
      <div className='main'>
        <div className="card">
          <h1>developer Roast Generator</h1>
          <input type="text" placeholder='Developer name' value={name} onChange={(e)=>setName(e.target.value)}/>
          <br />

          <input type="text" placeholder='Text Stack (React, Python etc...' value={stack} onChange={(e)=>setStack(e.target.value)}/>
          <br />

          <button onClick={generateRoast}>Generate Roast</button>
          <p>{roast}</p>
        </div>
      </div>
    </>
  )
}

export default Index


