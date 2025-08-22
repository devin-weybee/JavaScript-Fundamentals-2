"use strict";

const dolphinFirstGame = 85;
const dolphinSecondGame = 54;
const dolphinThirdGame = 41;

const koalasFirstGame = 24;
const koalasSecondGame = 34;
const koalasThirdGame = 27;

const avgScore = (score1, score2, score3) => {
  return (score1 + score2 + score3) / 3;
};

const avgDolphinScore = avgScore(dolphinFirstGame,dolphinSecondGame,dolphinThirdGame);
const avgKoalasScore = avgScore(koalasFirstGame,koalasSecondGame,koalasThirdGame);

function checkWinner(dolphinAVGScore, koalasAVGScore) {
  if (dolphinAVGScore >= 2 * koalasAVGScore) {
    return `Team Dolphin wins !! Score is ${dolphinAVGScore}`;
  } else if (koalasAVGScore >= 2 * dolphinAVGScore) {
    return `Team Koalas wins !! Score is ${koalasAVGScore}`;
  } else {
    return "No Team wins !!"
  }
}

console.log(checkWinner(avgDolphinScore, avgKoalasScore));
