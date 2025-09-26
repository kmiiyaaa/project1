import { useState, useEffect, useRef, use } from "react";
import "./App.css";
import Viewer from "./component/Viewer";
import Even from "./component/Even";
import Controller from "./component/Controller";

// Viewer → Controller에게 setCount 전달하려면 props 써야하는데 부모자식관계가 아니라 사용x
// Controller → Viewer 에서도 count값 전달하려면 props 사용하야하지만 할수 없음
// 각자 하지말고 App에 하기 App -> (count) -> Viewr  / App -> secCount -> Controller

function App() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  function handleSetCount(value) {
    setCount(count + value);
  }

  function handleSetText(e) {
    setText(e.target.value);
  }

  const didMountRef = useRef(false); // 꼭 useRef 사용해야하는 이유?
  //let mountFlag = false; // 재랜더링 되어도 다시 false로 찍힘 -> current 값이 찍히 지 않음

  //useEffect -> 랜더링 후에 발생하는 부작용(side effect)을 처리하는 함수
  //useEffect-> 랜더링 후에 무조건 실행되는 함수
  useEffect(() => {
    if (!didMountRef.current) {
      // console.log(mountFlag); //  처음에 false , 다른값 눌러도 계속 false
      //mountFlag = true; //최초인 경우 그냥 끝내기

      didMountRef.current = true; // 마운트 단계에서는 실행되지 않음
      return;
    } else {
      console.log("컴포넌트 업데이트"); //마운트 단계 제어
    }
  });
  //,[] : useEffect의 두번째 인수 -> 의존성 배열(dependency Array : deps)
  //의존성 배열을 생략하면 랜더링 발생 시 무조건 실행

  useEffect(() => {
    // 최초로 마운트 될때만 한번 실행되는 함수
    console.log("컴포넌트 마운트");
  }, []); // 의존성 배열을 빈 배열로 입력하면 → 마운트 시점에서만 롤백함수를 실행

  useEffect(() => {
    const intervalID = setInterval(() => {
      console.log("깜빡");
    }, 1000);
    return () => {
      // 값이 바뀌면 - return 생성 → 리랜더링 시 기존 interval은 멈추고 새로운 interval 시작
      console.log("클린업");
      clearInterval(intervalID);
    };
  }); // 의존성 배열 전달 없음 -> 랜더링 될 때 마다 실행

  return (
    <div className="App">
      <h1>Simple Counter</h1>
      <section>
        <input value={text} onChange={handleSetText}></input>
      </section>
      <section>
        <Viewer count={count} />
        {/* <h2>{count}</h2> 똑같이 작동 */}
        {count % 2 === 0 && <Even />}
      </section>
      <section>
        <Controller handleSetCount={handleSetCount} />
      </section>
    </div>
  );
}

export default App;
