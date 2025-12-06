import React from "react";
function App() {
  const handleClick = ()=> {
    alert ("HELLO FROM REACT ..");
  };


  return(
    <div className="container" >
      <button className="btn" onClick={handleClick}>
        Click Me
      </button>
    </div>
  );
}

export default App;
