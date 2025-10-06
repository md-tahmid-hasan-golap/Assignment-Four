function totalFine(fare) {
  if (typeof fare !== "number" || fare <= 0) {
    return "Invalid";
  }

  let fine = fare + (fare * 20) / 100 + 30;
  return fine;
}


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


function bestTeam(player1, player2) {
  if (typeof player1 !== "object" || typeof player2 !== "object" || Array.isArray(player1) || Array.isArray(player2)) {
    return "Invalid";
  }

  let team1Score = player1.foul + player1.cardY + player1.cardR;
  let team2Score = player2.foul + player2.cardY + player2.cardR;

  if (team1Score < team2Score) {
    return player1.name;
  } else if (team2Score < team1Score) {
    return player2.name;
  } else {
    return "Tie";
  }
}


function isSame(arr1, arr2) {
  if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
    return "Invalid";
  }

  if (arr1.length !== arr2.length) {
    return false;
  }

  for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] !== arr2[i]) {
      return false;
    }
  }

  return true;
}


function resultReport(marks) {
  if (!Array.isArray(marks)) {
    return "Invalid";
  }

  if (marks.length === 0) {
    return { finalScore: 0, pass: 0, fail: 0 };
  }

  let total = 0;
  let pass = 0;
  let fail = 0;

  for (let i = 0; i < marks.length; i++) {
    let mark = marks[i];
    total += mark;
    if (mark >= 40) {
      pass++;
    } else {
      fail++;
    }
  }

  let average = Math.round(total / marks.length);
  return { finalScore: average, pass: pass, fail: fail };
}
