import { useState, useRef, useEffect } from "react";

type TimerProps = { sec: number };

export const Timer = (props: TimerProps) => {
  const Ref = useRef(null);
  const [timer, setTimer] = useState<string>("00:00:00");
  // @ts-expect-error&&&
  const getTimeRemaining = (e) => {
    // @ts-expect-error&&&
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
  // @ts-expect-error&&&
  const startTimer = (e) => {
    const { total, hours, minutes, seconds } = getTimeRemaining(e);
    if (total >= 0) {
      setTimer(
        (hours > 9 ? hours : "0" + hours) +
          ":" +
          (minutes > 9 ? minutes : "0" + minutes) +
          ":" +
          (seconds > 9 ? seconds : "0" + seconds)
      );
    }
  };
  // @ts-expect-error&&&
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
      {timer} {/*<button onClick={onClickReset}>Reset</button> */}
    </>
  );
};
