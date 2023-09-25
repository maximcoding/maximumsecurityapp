export const createExpirationTime = (param?: Date) => {
  const date = param ? param : new Date();
  if (!param) {
    date.setDate(date.getDate() + 7);
  }
  return Math.floor(date.getTime());
}
