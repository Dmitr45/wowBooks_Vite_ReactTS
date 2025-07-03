interface IGetTime {
  total: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export const getTimeRemaining = (e: number): IGetTime => {
  //// @ts-expect-error&&&
  //const total = Date.parse(e) - Date.parse(new Date());
  const total = e;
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
