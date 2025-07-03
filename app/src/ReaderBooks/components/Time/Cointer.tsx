import { useState, useRef, useEffect } from "react";

type CointerProps = { sec: number };

export const Cointer = (props: CointerProps) => {
  const Ref = useRef(null);
  const [coiner, setCoiner] = useState<string>("00.0");
  //@ts-expect-error&&&
  const getTimeRemaining = (e) => {
    //@ts-expect-error&&&
    const total = Date.parse(e) - Date.parse(new Date());
    const seconds = Math.floor((total / 1000) % 60);
    const minutes = Math.floor((total / 1000 / 60) % 60);
    const hours = Math.floor(((total / 1000) * 60 * 60) % 24);
    return {
      total,
      hours,
      minutes,
      seconds,
    };
  };
  //@ts-expect-error&&&
  const startTimer = (e) => {
    const { total } = getTimeRemaining(e);
    if (total >= 0) {
      setCoiner(
        //@ts-expect-error&&&
        Math.floor(props.sec - total / 1000) / 10 // Convert milliseconds to seconds and format to one decimal place
      );
    }
  };
  //@ts-expect-error&&&
  const clearTimer = (e) => {
    if (Ref.current) clearInterval(Ref.current);
    const id = setInterval(() => {
      startTimer(e);
    }, 1000);
    // @ts-expect-error&&&
    Ref.current = id;
  };
  const getDeadTime = () => {
    const deadline = new Date();
    deadline.setSeconds(deadline.getSeconds() + props.sec); // 10 minutes
    return deadline;
  };
  useEffect(() => {
    clearTimer(getDeadTime());
  }, []);
  // const onClickReset = () => {
  //   clearTimer(getDeadTime());
  // };
  return (
    <>
      {coiner} {/*<button onClick={onClickReset}>Reset</button> */}
    </>
  );
};
