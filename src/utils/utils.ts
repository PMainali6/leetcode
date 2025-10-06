export const getId = (title: string) => {
  const list = title.split(" ");
  const id = list.map((item) => item.toLowerCase()).join("-");
  return id;
};
