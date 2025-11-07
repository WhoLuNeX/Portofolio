console.log("Script Chargée!");

const titrePrincipal = document.querySelector("#Titre-Principal");
const monBouton = document.querySelector('#Titre-Principal');

titrePrincipal.addEventListener('click', () => {

        titrePrincipal.textContent = "Vous avez cliqué sur le titre !";
      });

monBouton.addEventListener('click', () => {

        document.body.classList.toggle('monBouton');
      });

      
