import { useState, useEffect } from "react";
import ReactTimeout from "react-timeout";

import { getTimeRemaining } from "../Time/getTimeRemaining";
import { useStoreBook } from "../../store/storeBook.ts";

export const Timer = () => {
  const [startRead, setStartRead] = useState(Date.now);
  const [timer, setTimer] = useState<string>("00:00:00");
  const { totalTime, setTotalTime } = useStoreBook();

  // useEffect(()={
  // setTimeout();
  //    (() => {
  //   //   if ( Number(Date.now) > startRead) {
  //   //     setTotalTime(Number(Date.now)-startRead);
  //   //     setStartRead(Date.now);}
  //   }, 1000)
  // }, [])

  useEffect(() => {
    const { total, hours, minutes, seconds } = getTimeRemaining(totalTime);
    if (total >= 0) {
      setTimer(
        (hours > 9 ? hours : "0" + hours) +
          ":" +
          (minutes > 9 ? minutes : "0" + minutes) +
          ":" +
          (seconds > 9 ? seconds : "0" + seconds)
      );
    }
  }, [totalTime]);
  const RenderTimer = () => {
    return <>{timer}</>;
  };

  return <RenderTimer />;
};
