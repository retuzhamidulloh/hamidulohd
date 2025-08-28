let sozlar = ["non", "banan", "mashina", "asal", "olma", "aziza", "Gul"];

let aBoronlar = [];
let aYoqonlar = [];
let i = 0;

while (i < sozlar.length) {
  if (sozlar[i].includes("a")) {
    aBoronlar.push(sozlar[i]);
  } else {
    aYoqonlar.push(sozlar[i]);
  }
  i++;
}

console.log(aBoronlar, "'a' harfi ishtirok etgan so'zlar");
console.log(aYoqonlar, "'a' harfi ishtirok etmagan so'zlar");
