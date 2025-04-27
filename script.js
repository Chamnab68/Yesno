const btnNo = document.getElementById("btn-no");
const btnYes = document.getElementById("btn-yes");
const container = document.querySelector(".container");
btnYes.onclick = () => {
  window.open("https://youtu.be/hs53RyJaJ0g?si=0MgUhDG6UPI1Nn3O");
};

btnNo.onclick = () => {
  for (let i = 0; i < 5; i++) {
    const widthran = window.innerWidth;
    const heightran = window.innerHeight;

    const yesbtn = document.createElement("button");
    yesbtn.className = "animate__animated animate__bounceIn";
    yesbtn.id = "btn-yes";
    yesbtn.textContent = "Yes";
    yesbtn.style.position = "absolute";

    const randomX = Math.floor(Math.random() * (widthran - 100));
    const randomY = Math.floor(Math.random() * (heightran - 50));

    yesbtn.style.top = ` ${randomY}px`;
    yesbtn.style.left = ` ${randomX}px`;

    container.appendChild(yesbtn);
  }

  const allYesButtons = document.querySelectorAll("#btn-yes");
  allYesButtons.forEach((button) => {
    button.onclick = () => {
      window.open("https://youtu.be/hs53RyJaJ0g?si=0MgUhDG6UPI1Nn3O", "_self");
    };
  });
};
