import React from 'react';

import { useState } from "react";
import "../styles/Child.css";


function Selection({ applyColor }) {
  const [style, setStyle] = useState({});

  return (
    <div
      className="fix-box"
      style={style}
      onClick={() => applyColor(setStyle)}
    >
      Box
    </div>
  );
}

export default Selection;