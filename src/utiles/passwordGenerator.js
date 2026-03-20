/**options = {
 * hasLower: boolean,
 * hasUpper: boolean,
 * hasNumber: boolean,
 * hasSymbol:boolean
 * length: number
 * } */

export const generatePassword = (options = {}) => {
  const lowercase = "abcdefghijklmnopqrstuvwxyz";
  const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numbers = "0123456789";
  const symbols = "!@#$%^&*()_+-=[]{}|;:,.<>/?~";

  const length = options.length || 8;

  let charPool = "";
  let requiredChars = [];

  if (options.hasLower) {
    charPool += lowercase;
    requiredChars.push(getRandomChar(lowercase));
  }

  if (options.hasUpper) {
    charPool += uppercase;
    requiredChars.push(getRandomChar(uppercase));
  }

  if (options.hasNumber) {
    charPool += numbers;
    requiredChars.push(getRandomChar(numbers));
  }

  if (options.hasSymbol) {
    charPool += symbols;
    requiredChars.push(getRandomChar(symbols));
  }

  // default fallback
  if (!charPool) charPool = lowercase + uppercase;

  let password = [...requiredChars];

  let lastChar = "";
  for (let i = password.length; i < length; i++) {
    const char = getRandomChar(charPool, lastChar);
    password.push(char);
    lastChar = char;
  }

  return shuffle(password).join("");
};

function getRandomChar(str, lastChar) {
  let char;
  do {
    const index = Math.floor(Math.random() * str.length);
    char = str[index];
  } while (char === lastChar);

  return char;
}

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}
