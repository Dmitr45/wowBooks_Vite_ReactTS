import { useState, useEffect } from "react";

import { useStoreBook } from "../../store/storeBook.ts";

export const Coin = () => {
  const [coin, setCoin] = useState<number>(0);
  const { totalTime } = useStoreBook();

  useEffect(() => {
    if (totalTime >= 0) {
      setCoin(Math.trunc((totalTime / (1000 * 60)) * 4 * 10) / 10); // 4 coins per minute
    }
  }, [totalTime]);
  const RenderCoin = () => {
    return <>{coin < 40 ? coin : 40}</>;
  };

  return <RenderCoin />;
};
