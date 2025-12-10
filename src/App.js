import "./App.css";
import Text from "./components/Text";
import Draw from "./components/Draw";
import Upload from "./components/Upload";
import DocumentSigner from "./components/DocumentSigner";
import { useState } from "react";

function App() {
  const [activeComponent, setActiveComponent] = useState(null);
  const [signature, setSignature] = useState(null);

  return (
    <div className="App">

      <h1>Signature Application</h1>

      <ul>
        <li onClick={() => setActiveComponent("text")}>Text</li>
        <li onClick={() => setActiveComponent("draw")}>Draw</li>
        <li onClick={() => setActiveComponent("upload")}>Upload</li>
        <li onClick={() => setActiveComponent("document")}>Place Signature</li>
      </ul>

      {activeComponent === "text" && <Text setSignature={setSignature} />}
      {activeComponent === "draw" && <Draw setSignature={setSignature} />}
      {activeComponent === "upload" && <Upload setSignature={setSignature} />}
      {activeComponent === "document" && (
        <DocumentSigner signature={signature} />
      )}
    </div>
  );
}

export default App;
