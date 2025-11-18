const myImage = document.querySelector("img");

myImage.addEventListener("click", () => {
  const mySrc = myImage.getAttribute("src");

  if (mySrc === "../images/palicoIcon.png") {
    myImage.setAttribute("src", "../images/rathalos_icon.png");
  } else {
    myImage.setAttribute("src", "../images/palicoIcon.png");
  }
});

let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

function setUserName() {
  const myName = prompt("Please enter your name.");
  if (!myName) {
    setUserName();
  } else {
    localStorage.setItem("name", myName);
    myHeading.textContent = `Monster Hunter is so cool, ${myName}`;
  }
}

if (!localStorage.getItem("name")) {
  setUserName();
} else {
  const storedName = localStorage.getItem("name");
  myHeading.textContent = `Monster Hunter is so cool, ${storedName}`;
}

myButton.addEventListener("click", () => {
  setUserName();
});
