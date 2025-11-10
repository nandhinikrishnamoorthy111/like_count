import { useState } from "react";

function Like() {
  const [text, setText] = useState("Like");

  function click() {
    setText(prev=> prev ==="Like" ? "Unlike": "Like");
  }
  

  return (
    <button onClick={click}>{text}</button>
  );
}

export default Like;
