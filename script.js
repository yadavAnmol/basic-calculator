document.addEventListener("DOMContentLoaded", () => {
  const inputField = document.getElementById("display");
  const buttons = document.querySelectorAll(".btn");
  const themeToggle = document.getElementById("theme-toggle");
  let inputString = "";

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const buttonText = button.innerText;

      if (buttonText === "AC") {
        inputString = "";
      } else if (buttonText === "CL") {
        inputString = inputString.slice(0, -1);
      } else if (buttonText === "=") {
        try {
          inputString = eval(inputString).toString();
        } catch {
          inputString = "Error";
        }
      } else {
        inputString += buttonText;
      }

      inputField.value = inputString;
    });
  });

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    themeToggle.innerText = document.body.classList.contains("light-theme")
      ? "Dark Mode"
      : "Light Mode";
  });
});
