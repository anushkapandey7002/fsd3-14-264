// //function must return single element
// // <> </> is called fragement, used to group multiple elements without adding extra nodes to the DOM: works only in js and react but it will not work in the normal html there we have to use div only
// //COMPONENT: any js function returns html directly is called component, it can be called as html tag(tag must be closed) 
// //componet first character must be capital
// // 8 html ke andar js ko curly braces ka use karke call karte hai
// // import BookList from "./components/BookList";
// import { useState } from "react";

// import myButton from './components/myButton.jsx';
// import mySecondButton from './components/mySecondButton.jsx';

// export default function App(){
// // let counter = 10;

// //  const [counter, setCounter] = useState(10);
// //   function handleClick(){
// //     //counter++;
// //     setCounter(counter + 1);
// //     console.log("Counter : ",counter);
// //   }
//   return (
//   <>
  
//    <myButton />
//    <mySecondButton />

//   </>
//   );
// }
import { useState } from 'react';

import MyButton from './components/MyButton.jsx';
import MySecondButton from './components/MySecondButton.jsx';
import Products from './components/Products.jsx';

export default function App() {

  const [counter, setCounter] = useState(10);

  return (
    <>
      {/* <h2>Counter: {counter}</h2>

      <MyButton counter={counter} setCounter={setCounter} />
      <div>   </div>

      <MySecondButton counter={counter} setCounter={setCounter} /> */}
      <Products
    </>
  );
}