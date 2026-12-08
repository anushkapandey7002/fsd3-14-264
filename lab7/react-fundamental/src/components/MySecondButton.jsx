const MySecondButton = (props) => {//decrement button, App.jsx me call karenge

  const handleClick = () => {
    if (props.counter > 0) {
    props.setCounter(props.counter - 1);
    }
  };

  return (
    <>
  <button style={{ height: '50px', width: '100px', fontSize: '16px', fontWeight: 'bold' }} onClick={handleClick}>
    -
  </button>
    </>
  );
};

export default MySecondButton;