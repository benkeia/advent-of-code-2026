let input =
  `ogovovbbvooobbvorgogbgvrovgogvgvrgvggvrgvbrbvvgroooooooovvgrvgvggoboobgggobrvgooogggoogobbvogggobvovoggvgogvrogrogobbboggvogooggogobogvggbvgovoobgvggoooobrrrorovggoorgogggooovooogvbvgrgrgrobovrgvggbbborgvgbvogovvogvvvvogvvrorbgvbvvgbrvrgobvbvvoogvbvvvvrovrggvbvobgovgogovovbbggrrggvvvggggggovgbrgoogbrrgoooorvgvgbgorrogobbobrgvbogovgogrgvgovrovogvovgoorobrovbbgoggvvgorvoorogggooogovrbroogobrovvgggrobrvvoogrvgoogvgoggoobogovvggvvbogbgboooogrogoovogrovgoggogvbovogvooobvggggrobgovrgggovogogggobggbovrobrgovobggvgrvovobgvvbgvrvbvoovogvogobvgrgovogvooggbovobvggvorrgvrgovogrvbgogvvbbrbovrrovgvgbovggrbgrgborgbvovoobovgboogroogrvrgobogrbvoovggoogvoovvovgbovgogobgvvvrbgbgrvgoooovorvvbbrrroobogogvbvgbvooggrgvvggvrvrorbvgvooggrbbrogbovvbgoggovvgobobrbvgvoboggbgogovgoobvvgooooobovoobvgrbgroggorovvgoggogvororvggbrrbbvrvorogoorvrgorbrvrgrgboovvoroorrvrrgogooogvvgbvgogorrggbgogobgboooogrvovbvoooggvvrgobroogovvrgoggvrgoooogroovogrbvgoobggggobgvgovgvovbvgorgobgvrggbgboggooorvvoobobvggbgogorbvvrvovgggrg`.split(
    "",
  );

//--- Day 2: Fulminating Farmland ---

//Partie 1

let program = "roygbv".split("");

let example_input = "roygbv";

let pos = 0;

for (let i = 0; i < input.length; i++) {
  pos += 1;
  while (input[i] != program[pos % 6]) {
    pos += 1;
  }
}

console.log("Partie 1 : " + pos);

// Partie 2

const compteur = {};
for (let i = 0; i < input.length; i++) {
  const n = input[i];
  if (compteur[n]) {
    compteur[n] = compteur[n] + 1;
  } else {
    compteur[n] = 1;
  }
}

let pos2 = 0;

for (let i = 0; i < input.length; i++) {
  for (let d = 6; d >= 1; d--) {
    const couleur = program[(pos2 + d) % 6];

    if (compteur[couleur] > 0) {
      compteur[couleur] -= 1;
      pos2 += d;
      break;
    }
  }
}

console.log("Exercice 2 : " + pos2);
