import { useEffect } from "react";

function Even() {
  useEffect(() => {
    // 컴포넌트가 언마운트 되는 시점에서 실행되는 함수

    return () => {
      console.log("useEffect 콜백함수 청소(정리)");
      console.log("Even 컴포넌트 언마운트 되었습니다.");
    }; // useEffect함수에서 return에 콜백함수 -> 클린업 함수가 됨
    // -> 클린업 함수의 실행 시점 - 다시 useEffect 함수가 실행되기 바로 전에 실행
    // 이전 useEffec 함수를 정리해준다고 해서 클린업 함수
    // 클린업 함수 - 언마운트 시점에서 호출!
  }, []);

  return <div>☆현재 카운트는 짝수 입니다.☆</div>;
}

export default Even;
