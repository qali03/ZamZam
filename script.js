function openContactPopup() {
  document.getElementById("contactPopup").style.display = "flex";
}

function closeContactPopup() {
  document.getElementById("contactPopup").style.display = "none";
}
function closeSuccessPopup() {
  document.getElementById("successPopup").style.display = "none";
}
const form = document.getElementById("contactForm");

form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const formData = new FormData(form);

  const object = Object.fromEntries(formData);
  const json = JSON.stringify(object);

  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: json,
  });

  const result = await response.json();

  if (result.success) {
    document.getElementById("successPopup").style.display = "flex";

    form.reset();
  }
});
