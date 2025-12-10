import React from 'react'
import { useRef,useState,useEffect } from 'react'

function Draw({setSignature}) {
    const canvas1=useRef(null);
    const isdrwaing=useRef(false);
    const[imgurl,setImgurl]=useState("");
    useEffect(()=>
    {
    const can=canvas1.current;
    can.width=600;
    can.height=600;
    const k=can.getContext("2d");
    k.lineWidth=2;
    k.lineCap="round";
    k.strokeStyle="black";
    },[])
    const startDrawing=(e)=>
    {
       isdrwaing.current=true;
    //    draw(e);
     const ctx = canvas1.current.getContext("2d");
  const { x, y } = getposition(e);

  ctx.beginPath();
  ctx.moveTo(x, y); 
    }
    const getposition=(e)=>
    {
        const canvas=canvas1.current;
        const d=canvas.getBoundingClientRect();
      
          if (e.touches) {
      return {
        x: e.touches[0].clientX - d.left,
        y: e.touches[0].clientY - d.top,
      };
    }

    return {
      x: e.clientX - d.left,
      y: e.clientY - d.top,
    };
    }
    const draw=(e)=>
    {
       if(!isdrwaing.current) return;
       const k=canvas1.current.getContext("2d");
       const{x,y}=getposition(e);
       k.lineTo(x,y);
       k.stroke();
    //    k.beginPath();
       k.moveTo(x,y);

    }
    const endDrawing=async(req ,res)=>
    {
  isdrwaing.current=false;
  const k=canvas1.current.getContext("2d");
  k.beginPath();
    }
    const clear1=async(req,res)=>
    {
        const canvas =canvas1.current;
        const k=canvas.getContext("2d");
       k.clearRect(0, 0, canvas.width, canvas.height);

        setImgurl("");
    }
    const save1=async(req,res)=>
    {
        const canvas=canvas1.current;
       const u=canvas.toDataURL("image/png");

    //    setImgurl(u);
      setSignature(u);  
       const a=document.createElement("a");
       a.href=u;
       a.download="signature.png";
       a.click();
    }
    const save= ()=>
    {
const canvas=canvas1.current;
const f=canvas.toDataURL("image/png");
 setImgurl(f);
 setSignature(f); 

    }

  return (
    <div>

        <canvas style={{border:"2px solid #0000",
            cursor:"crosshair",
            backgroundColor:"#fff"
        }}  onMouseDown={startDrawing}
        onMouseUp={endDrawing}
        onMouseMove={draw}
        onMouseLeave={endDrawing}
        onTouchStart={startDrawing}
        onTouchEnd={endDrawing}
        onTouchMove={draw} ref={canvas1}></canvas>
        <br>
        </br>
        <button onClick={clear1}>clear</button>
        <button onClick={save}>preview</button>
        <button onClick={save1}>save</button>
        {imgurl && (
            <>

            <img src={imgurl} style={{border:"1px solid gray"}}></img>
            </>
        )}

    </div>
  )
}

export default Draw