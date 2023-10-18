export const createExpirationTime = (param?: Date) => {
  const date = param ? param : new Date();
  if (!param) {
    date.setDate(date.getDate() + 7);
  }
  return Math.floor(date.getTime());
}

export const createRandom4DigitPinCode = () => {
  // Generate a random number between 1000 and 9999.
  const randomNumber = Math.floor(Math.random() * 9000) + 1000;
  // Return the random 4-digit number.
  return randomNumber;
}
