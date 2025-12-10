import React, { useRef ,useState} from 'react'

function Upload({ setSignature }) {
    const[pdf,setPdf]=useState("");
    const canvas1=useRef(null);
    const handle=(e)=>
    {
        const file=e.target.files[0];
        if(!file) return;
        const img=new Image();
        img.src=URL.createObjectURL(file);
        setPdf(img.src);
        img.onload=()=>
        {
            const canvas=canvas1.current;
            const k=canvas.getContext("2d");
            canvas.width=600;
            canvas.height=600;
            k.clearRect(0,0,canvas.width,canvas.height);
            k.drawImage(img, 0, 0, canvas.width, canvas.height);
             setSignature(canvas.toDataURL("image/png"));
        }
    }
    const save=()=>
    {
        const canvas=canvas1.current;
  const imgdata= canvas.toDataURL("image/png");
        const key=document.createElement("a");
        key.href=imgdata;
        key.download="signature.png";
        key.click();
    }
    const clear=()=>
    {
        const canvas=canvas1.current;
        const g=canvas.getContext("2d");
        g.clearRect(   0,0,200,200);
    }
  return (
    <div>
        <input type='file' onChange={handle}></input>
        <br></br>
        <button onClick={save}>save</button>
        <button onClick={clear}>clear</button>
        <br>
        </br>
        <canvas ref={canvas1} style={{border:"1px solid black"}} width={100} height={100}></canvas>
        <br>
        </br>
    </div>
  )
}

export default Upload