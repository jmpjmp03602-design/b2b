const form = document.querySelector("#inquiry-form");
const copyButton = document.querySelector("#copy-inquiry");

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

