const replyButtons = document.querySelectorAll(".reply-button");
const replyOutput = document.getElementById("replyOutput");

replyButtons.forEach((button) => {
  button.addEventListener("click", () => {
    replyOutput.textContent = button.dataset.message || "Your reply matters to me.";
  });
});
