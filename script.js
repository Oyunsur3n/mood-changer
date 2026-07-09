const nameInput = document.getElementById("name-input");
const moodSelect = document.getElementById("mood-select");
// changeBtn 2-г кодноос сонгож аваарай

// title -г кодноос сонгож аваарай
const message = document.querySelector(".message");
const card = document.querySelector(".card");

changeBtn.addEventListener("click", function () {
  const name = ________; // name утгыг аваарай
  const mood = ________; // mood утгыг аваарай

  if (name === "") {
    // message дээр Please write your name гэж харуул
    return;
  }

  title.textContent = __________; // Hello, ... гэж харуулаарай ...-н оронд нэр бичигдэнэ

  if (mood === ____) {
    // mood-г орлуулаарай
    message.textContent = "Today is a good day!";
    card.style.background = "lightyellow";
  } else if (mood === "tired") {
    message.textContent = "Take a small break.";
    card.style.background = "lightblue";
  } else if (mood === ____) {
    // mood-г орлуулаарай
    message.textContent = "Breathe slowly.";
    card.style.background = "lightpink";
  } else {
    message.textContent = "Choose your mood.";
    // card-г анх байсан өнгөөр болгож өөрчлөөрэй
  }
});
