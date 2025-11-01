const ecran = document.getElementById("ecran");
const touches = document.querySelectorAll("button");

let expression = "";

touches.forEach((touche) => {
  touche.addEventListener("click", () => {
    const valeur = touche.textContent;

    if (valeur === "C") {
      expression = "";
      ecran.value = "";
    } else if (valeur === "=") {
      try {
        ecran.value = eval(expression);
        expression = ecran.value;
      } catch (e) {
        ecran.value = "Erreur";
      }
    } else {
      expression += valeur;
      ecran.value = expression;
    }
  });
});
