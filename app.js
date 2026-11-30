const form = document.querySelector("#inquiry-form");
const submitButton = form.querySelector('button[type="submit"]');
const copyButton = document.querySelector("#copy-inquiry");
const formStatus = document.createElement("span");
formStatus.className = "sr-only";
formStatus.setAttribute("role", "status");
formStatus.setAttribute("aria-live", "polite");
formStatus.style.cssText = "position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0";
submitButton.after(formStatus);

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

  const defaultButtonHTML = 'Send inquiry <span aria-hidden="true">↗</span>';
  submitButton.disabled = true;
  submitButton.setAttribute("aria-busy", "true");
  submitButton.innerHTML = 'Sending… <span aria-hidden="true">↗</span>';
  formStatus.textContent = "Sending your inquiry.";

  const fields = Object.fromEntries(new FormData(form));
  fields._subject = "New Beauty Naru sourcing inquiry";
  fields._replyto = fields.email;
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 20000);

  try {
    const response = await fetch("https://formsubmit.co/ajax/jmpjmp03602@gmail.com", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(fields),
      signal: controller.signal,
    });
    const result = await response.json().catch(() => null);
    if (!response.ok || String(result?.success).toLowerCase() !== "true") {
      throw new Error(result?.message || `Submission failed (${response.status}).`);
    }
    form.reset();
    submitButton.innerHTML = 'Sent <span aria-hidden="true">✓</span>';
    formStatus.textContent = "Your inquiry was submitted.";
  } catch (error) {
    submitButton.innerHTML = 'Try again <span aria-hidden="true">↗</span>';
    submitButton.title = error.name === "AbortError"
      ? "The request timed out. Please try again."
      : error.message;
    formStatus.textContent = submitButton.title;
  } finally {
    window.clearTimeout(timeout);
    submitButton.disabled = false;
    submitButton.removeAttribute("aria-busy");
    window.setTimeout(() => {
      submitButton.innerHTML = defaultButtonHTML;
      submitButton.removeAttribute("title");
    }, 3000);
  }
});

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(inquiryText());
    copyButton.textContent = "Copied";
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

