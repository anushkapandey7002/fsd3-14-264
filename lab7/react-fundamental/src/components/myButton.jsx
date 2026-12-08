// // import React from 'react'
// import { useState } from 'react'
// const myButton = () => {
//   const [counter, setCounter] = useState(0);
//   const handleClick = () => {
//     setCounter(counter + 1);
//   };
//   return (
//     <>
//       <button style={{ height: '50px', width: '100px' , fontSize: '16px', fontWeight: 'bold' }} onClick={handleClick}>
//         Clicked{counter}
//       </button>
//     </>
//   );
// };

// export default myButton;
import { useState } from "react";

const MyButton = () => {
  const [counter, setCounter] = useState(0);
  const handleClick = () => {
    setCounter(counter + 1);
  };
  return (
    <>
      <button style={{ height: "50px", width: "150px", fontSize:"1.5rem", fontWeight:"bold" }} onClick={handleClick}>
        Clicked {counter}
      </button>
    </>
  );
};
export default MyButton;