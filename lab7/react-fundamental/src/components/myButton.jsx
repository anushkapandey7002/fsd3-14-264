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
const MyButton = (props) => {//increment button, App.jsx me call karenge

  const handleClick = () => {
    props.setCounter(props.counter + 1);
  };

  return (
    <>
      <button style={{ height: '50px', width: '100px', fontSize: '16px', fontWeight: 'bold' }} onClick={handleClick}
      >
        +
      </button>
    </>
  );
};

export default MyButton;