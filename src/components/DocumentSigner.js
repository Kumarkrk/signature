import React, { useRef, useState, useEffect } from "react";
import { DndContext, useDraggable } from "@dnd-kit/core";

import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf";

// Use correct worker from CDN (WORKS for pdf.js v3.x)
pdfjsLib.GlobalWorkerOptions.workerSrc =
  `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

// -------------------- DRAGGABLE SIGNATURE COMPONENT --------------------
function DraggableSignature({ signature, position }) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: "signature",
  });

  const style = {
    position: "absolute",
    left: position.x,
    top: position.y,
    width: "200px",
    height: "80px",
    cursor: "grab",
    opacity: 0.9,
    transform: transform
      ? `translate(${transform.x}px, ${transform.y}px)`
      : "none",
    zIndex: 10,
  };

  return (
    <img
      ref={setNodeRef}
      src={signature}
      alt="signature"
      style={style}
      {...listeners}
      {...attributes}
    />
  );
}

// --------------------------- MAIN COMPONENT ---------------------------

function DocumentSigner({ signature }) {
  const canvasRef = useRef(null);
  const [documentImage, setDocumentImage] = useState(null);
  const [position, setPosition] = useState({ x: 120, y: 120 });
  const [docSize, setDocSize] = useState({ width: 800, height: 1000 });

  // Draw document on canvas whenever image changes
  useEffect(() => {
    if (!documentImage) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = docSize.width;
    canvas.height = docSize.height;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.drawImage(documentImage, 0, 0, canvas.width, canvas.height);
  }, [documentImage]);

  // ---------------------- FILE UPLOAD ----------------------
  const uploadDocument = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Handle image upload
    if (file.type.includes("image")) {
      const img = new Image();
      img.src = URL.createObjectURL(file);

      img.onload = () => {
        setDocSize({ width: img.width, height: img.height });
        setDocumentImage(img);
      };
      return;
    }

    // Handle PDF upload
    if (file.type === "application/pdf") {
      const pdf = await pdfjsLib.getDocument(URL.createObjectURL(file)).promise;
      const page = await pdf.getPage(1);

      const viewport = page.getViewport({ scale: 1.5 });

      const tempCanvas = document.createElement("canvas");
      const tempCtx = tempCanvas.getContext("2d");

      tempCanvas.width = viewport.width;
      tempCanvas.height = viewport.height;

      await page.render({
        canvasContext: tempCtx,
        viewport,
      }).promise;

      const img = new Image();
      img.src = tempCanvas.toDataURL("image/png");

      img.onload = () => {
        setDocSize({ width: viewport.width, height: viewport.height });
        setDocumentImage(img);
      };
    }
  };

  // ---------------------- SAVE FINAL DOCUMENT ----------------------
  const exportSignedDocument = () => {
    if (!documentImage || !signature) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    // Draw background document
    ctx.drawImage(documentImage, 0, 0, canvas.width, canvas.height);

    // Draw signature
    const sign = new Image();
    sign.src = signature;

    sign.onload = () => {
      ctx.drawImage(sign, position.x, position.y, 200, 80);

      const output = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.href = output;
      link.download = "signed_document.png";
      link.click();
    };
  };

  // ---------------------- DRAG END UPDATE ----------------------
  const handleDragEnd = (event) => {
    const { delta } = event;
    setPosition((prev) => ({
      x: prev.x + delta.x,
      y: prev.y + delta.y,
    }));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Upload Document (PDF or Image)</h2>
      <input
        type="file"
        accept="application/pdf,image/*"
        onChange={uploadDocument}
      />

      <DndContext onDragEnd={handleDragEnd}>
        <div
          style={{
            position: "relative",
            width: docSize.width,
            height: docSize.height,
            border: "1px solid black",
            marginTop: "20px",
            overflow: "hidden",
            background: "#fff",
          }}
        >
          <canvas ref={canvasRef} style={{ position: "absolute", zIndex: 1 }} />

          {signature && (
            <DraggableSignature signature={signature} position={position} />
          )}
        </div>
      </DndContext>

      <button
        onClick={exportSignedDocument}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          background: "green",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        Export Signed Document
      </button>
    </div>
  );
}

export default DocumentSigner;
