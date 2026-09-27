export const randomExcept = (max: number, exclude: number) => {
  const num = Math.floor(Math.random() * max);

  return num >= exclude ? num + 1 : num;
};
