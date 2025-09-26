import { useState } from "react";

function Controller({ handleSetCount }) {
  // props 받을준비 - {handleSetCount}

  //   const [count, setCount] = useState(0);

  //   function handleSetCount(value) {
  //     setCount(count + value);
  //   }

  return (
    <div>
      {/* 함수 props로 호출시에는 () => 함수 이렇게 호출해준다 */}
      <button onClick={() => handleSetCount(-1)}>-1</button>
      <button onClick={() => handleSetCount(-10)}>-10</button>
      <button onClick={() => handleSetCount(-100)}>-100</button>
      <button onClick={() => handleSetCount(100)}>+100</button>
      <button onClick={() => handleSetCount(10)}>+10</button>
      <button onClick={() => handleSetCount(1)}>+1</button>
    </div>
  );
}

export default Controller;
