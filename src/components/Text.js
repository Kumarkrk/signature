import React from 'react'
import { useState,useRef } from 'react'
function Text({ setSignature }) {
    const[form,setForm]=useState("");
    const[image,setImage]=useState(null);
    const canvas1=useRef(null);
const generate=async(req,res)=>
{
   const can=canvas1.current;
   const k=can.getContext("2d");
   can.width="500";
    can.height="700";
    k.fillStyle="#ffffff";
    k.fillRect(0,0,can.width,can.height);
    k.fillStyle="black";
    k.font="30px Arial";
    k.fillText(form,50,150);
    const img=can.toDataURL("image/png");
    setImage(img);
    setSignature(img); 

}
const save=()=>
{
  const canvas=canvas1.current;
  const k=canvas.toDataURL("image/png");
  const a=document.createElement("a");
  a.href=k;
  a.download="signature.png";
  a.click();
}
  return (
    <div>
<input type='text' value={form} onChange={(e)=>setForm(e.target.value)}></input>
<button onClick={generate}>generateImage</button>
<button onClick={save} >downloadimage</button>
<br></br>
<canvas ref={canvas1}></canvas>
<br></br>
{/* {image && (<div>
    <h3>generate signature preview</h3>
    <img src={image}
    alt="Generated"
            style={{ width: "300px", border: "1px solid #ccc" }} ></img>
    </div>)}
     */}

    </div>
  )
}

export default Text