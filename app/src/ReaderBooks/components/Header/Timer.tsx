import { useState, useEffect } from "react";

import { useStoreBook } from "../../store/storeBook.ts";

export const Timer = () => {
  const [timer, setTimer] = useState<string>("00:00:00");
  const { totalTime } = useStoreBook();
  const [maxTime] = useState<number>(600000); // 10 minutes in milliseconds

  useEffect(() => {
    if (totalTime < maxTime) {
      let deltaTime = maxTime - totalTime;
      const days = Math.floor(deltaTime / (1000 * 60 * 60 * 24));
      deltaTime = deltaTime - days * 1000 * 60 * 60 * 24;
      const hours = Math.floor(deltaTime / (1000 * 60 * 60));
      deltaTime = deltaTime - hours * 1000 * 60 * 60;
      const minutes = Math.floor(deltaTime / (1000 * 60));
      deltaTime = deltaTime - minutes * 1000 * 60;
      const seconds = Math.floor(deltaTime / 1000);
      setTimer(
        (hours > 9 ? hours : "0" + hours) +
          ":" +
          (minutes > 9 ? minutes : "0" + minutes) +
          ":" +
          (seconds > 9 ? seconds : "0" + seconds)
      );
    } else setTimer("00:00:00");
  }, [totalTime]);
  const RenderTimer = () => {
    return <>{timer}</>;
  };

  return <RenderTimer />;
};
