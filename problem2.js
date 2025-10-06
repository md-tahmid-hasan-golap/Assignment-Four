function onlyCharacter(str) {
  if (typeof str !== "string") {
    return "Invalid";
  }

 
  let cleaned = "";


  for (let i = 0; i < str.length; i++) {
    let char = str[i];
    if (char !== " ") {
      cleaned += char;
    }
  }

  return cleaned.toUpperCase();
}
