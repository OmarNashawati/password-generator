const weakWordsList = () => {
  return ["password", "admin", "1234", "qwerty"];
};

const sequencesList = () => {
  return ["abcdefghijklmnopqrstuvwxyz", "0123456789"];
};

export function calculatePasswordStrength(password) {
  let score = 0;

  // --- 1. Length Score ---
  const length = password.length;

  if (length >= 16) score += 40;
  else if (length >= 12) score += 30;
  else if (length >= 8) score += 20;
  else if (length >= 5) score += 10;
  else score += 5;

  // --- 2. Character Variety ---
  const hasLower = /[a-z]/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSymbol = /[^a-zA-Z0-9]/.test(password);

  const varietyCount = [hasLower, hasUpper, hasNumber, hasSymbol].filter(
    Boolean,
  ).length;

  score += varietyCount * 10; // max 40

  // --- 3. Weak Pattern Penalties ---

  // Repeated characters (aaaa, 1111)
  if (/(.)\1{2,}/.test(password)) {
    score -= 15;
  }

  // Sequential patterns (abc, 123)
  const sequences = sequencesList();

  for (let seq of sequences) {
    for (let i = 0; i < seq.length - 2; i++) {
      const part = seq.slice(i, i + 3);
      if (password.toLowerCase().includes(part)) {
        score -= 10;
        break;
      }
    }
  }

  // Common weak words
  const weakWords = weakWordsList();
  for (let word of weakWords) {
    if (password.toLowerCase().includes(word)) {
      score -= 20;
      break;
    }
  }

  // --- 4. Normalize Score ---
  if (score < 0) score = 0;
  if (score > 100) score = 100;

  // --- 5. Strength Levels ---
  let strength = "";

  if (score < 20) strength = "Very Weak";
  else if (score < 35) strength = "Weak";
  else if (score < 50) strength = "Fair";
  else if (score < 65) strength = "Good";
  else if (score < 80) strength = "Strong";
  else strength = "Very Strong";

  return {
    score,
    strength,
    details: {
      length,
      hasLower,
      hasUpper,
      hasNumber,
      hasSymbol,
    },
  };
}
