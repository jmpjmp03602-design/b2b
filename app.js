const EMAIL = "jmpjmp03602@gmail.com";
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${EMAIL}`;
const form = document.querySelector("#inquiry-form");
const submitButton = form.querySelector('button[type="submit"]');
const copyButton = document.querySelector("#copy-inquiry");
const note = document.querySelector("#form-note");

document.querySelector("#year").textContent = new Date().getFullYear();

function inquiryText() {
  const data = new FormData(form);
  return [
    "Beauty Naru sourcing inquiry",
    `Name: ${data.get("name") || ""}`,
    `Company: ${data.get("company") || ""}`,
    `Email: ${data.get("email") || ""}`,
    `Country: ${data.get("country") || ""}`,
    `Buyer type: ${data.get("buyerType") || ""}`,
    `Business goals and requirements: ${data.get("requirements") || ""}`,
  ].join("\n");
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  submitButton.disabled = true;
  submitButton.querySelector("span").textContent = "…";
  note.textContent = "Sending your inquiry…";

  const fields = Object.fromEntries(new FormData(form));
  fields._subject = "New Beauty Naru sourcing inquiry";
  fields._replyto = fields.email;

  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(fields),
    });
    const result = await response.json();
    if (!response.ok || result.success === false) {
      throw new Error(result.message || "The inquiry could not be sent.");
    }
    form.reset();
    note.textContent = "Inquiry submitted. If this is the first submission, Beauty Naru must activate the form from the confirmation email before messages can be delivered.";
  } catch (error) {
    note.textContent = "We couldn't send the inquiry. Please try again, or email jmpjmp03602@gmail.com directly.";
    console.error("Beauty Naru inquiry delivery failed", error);
  } finally {
    submitButton.disabled = false;
    submitButton.querySelector("span").textContent = "↗";
  }
});

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(inquiryText());
    copyButton.textContent = "Copied";
    note.textContent = "Your inquiry text is copied. Email it to Beauty Naru when ready.";
  } catch {
    const helper = document.createElement("textarea");
    helper.value = inquiryText();
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.append(helper);
    helper.select();
    const copied = document.execCommand("copy");
    helper.remove();
    copyButton.textContent = copied ? "Copied" : "Copy unavailable";
    note.textContent = copied
      ? "Your inquiry text is copied. Email it to Beauty Naru when ready."
      : "Please select and copy your inquiry details manually.";
  }
  window.setTimeout(() => { copyButton.textContent = "Copy inquiry text"; }, 2200);
});

const revealTargets = document.querySelectorAll(".section:not(.categories), .brief, .step");
revealTargets.forEach((item) => item.classList.add("reveal"));
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((item) => observer.observe(item));
} else {
  revealTargets.forEach((item) => item.classList.add("is-visible"));
}

