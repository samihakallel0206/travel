const months = {
  1: "A",
  2: "B",
  3: "C",
  4: "D",
  5: "E",
  6: "H",
  7: "L",
  8: "M",
  9: "P",
  10: "R",
  11: "S",
  12: "T",
};

// function fiscalCode(person) {
//   const { name, surname, gender, dob } = person;
//   let cons = "zrtypmlkjhgfdsqwxcvbn";
//   let codeSurname = "";
//   if (surname.length === 1) {
//     codeSurname = surname + "XX";
//   }
//   if (surname.length === 2) {
//     codeSurname = surname + "X";
//   }
//   if (surname.length > 2) {
//     for (let lettre of surname) {
//       if (cons.includes(lettre.toLowerCase())) {
//         codeSurname += lettre;
//       }
//     }
//     if (codeSurname.length > 3) {
//       codeSurname = codeSurname.slice(0, 3);
//     } else {
//       if (codeSurname.length < 3) {
//         for (let lettre of surname) {
//           console.log(lettre);
//           if (!cons.includes(lettre.toLowerCase())) {
//             codeSurname += lettre;
//             if (codeSurname.length === 3) {
//               break;
//             }
//           }
//         }
//       }
//     }
//   }
//   //   --------------------------------name---------------------------
//   let codeName = "";
//   for (let lettre of name) {
//     if (cons.includes(lettre.toLowerCase())) {
//       codeName += lettre;
//     }
//   }

//   if (codeName.length > 4) {
//     codeName = codeName[0] + codeName[2] + codeName[3];
//   } else {
//     if (codeName.length < 3) {
//       for (let lettre of name) {
//         if (!cons.includes(lettre.toLowerCase())) {
//           codeName += lettre;
//           if (codeName.length === 3) {
//             break;
//           }
//         } else {
//           if (codeName === 2) {
//             codeName += "X";
//           } else {
//             codeName += "XX";
//           }
//         }
//       }
//     }
//   }

//   return (codeSurname + codeName).toUpperCase();
// }

// console.log(
//   fiscalCode({
//     name: "Al",
//     surname: "Rap",
//     gender: "M",
//     dob: "20/10/1980",
//   })
// );
function Consonants(chaine) {
  let cons = "zrtypmlkjhgfdsqwxcvbn";
  let chaineCons = "";
  for (let lettre of chaine) {
    if (cons.includes(lettre.toLowerCase())) chaineCons += lettre;
  }
  return chaineCons;
}
function Vowyels(chaine) {
  let voy = "euioa";
  let chaineVoy = "";
  for (let lettre of chaine) {
    if (voy.includes(lettre.toLowerCase())) chaineVoy += lettre;
  }
  return chaineVoy;
}

function fiscalCode(person) {
  const { name, surname, gender, dob } = person;

  codeUserName = "";
  codeName = "";
    codeGenderDob = "";
    codeUserName = Consonants(name);

  if (codeUserName.length > 3) {
    codeUserName = codeUserName[0] + codeUserName[2] + codeUserName[3];
  } else {
    if (codeUserName.length < 3) {
      codeUserName += Vowyels(name);
      console.log(codeUserName);
      if (codeUserName.length < 3) {
        codeUserName += "X".repeat(3 - codeUserName.length);
      } else {
        codeUserName = codeUserName.slice(0, 3);
      }
    }
  }
    return codeUserName.toUpperCase();
    
    
}

console.log(
  fiscalCode({
    name: "Al",
    surname: "Edabit",
    gender: "M",
    dob: "1/1/1900",
  })
);
