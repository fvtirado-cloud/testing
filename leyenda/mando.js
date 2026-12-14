let key_Up = false;
let key_Down = false;
let key_Left = false;
let key_Right = false;
let key_Inter = false;
let key_Pause = false;
document.addEventListener("DOMContentLoaded", function () {
  document.addEventListener("keydown", function (event) {
    if (event.key === "ArrowUp") {
      key_Up = true;
    }
  });
  document.addEventListener("keyup", function (event) {
    if (event.key === "ArrowUp") {
      key_Up = false;
    }
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "ArrowDown") {
      key_Down = true;
    }
  });
  document.addEventListener("keyup", function (event) {
    if (event.key === "ArrowDown") {
      key_Down = false;
    }
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "ArrowRight") {
      key_Right = true;
    }
  });
  document.addEventListener("keyup", function (event) {
    if (event.key === "ArrowRight") {
      key_Right = false;
    }
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft") {
      key_Left = true;
    }
  });
  document.addEventListener("keyup", function (event) {
    if (event.key === "ArrowLeft") {
      key_Left = false;
    }
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "z") {
      key_Inter = true;
    }
  });
  document.addEventListener("keyup", function (event) {
    if (event.key === "z") {
      key_Inter = false;
    }
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === " ") {
      key_Pause = true;
    }
  });
  document.addEventListener("keyup", function (event) {
    if (event.key === " ") {
      key_Pause = false;
    }
  });
});
