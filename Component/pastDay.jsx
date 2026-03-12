export const pastDay = (day) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return day < today;
};