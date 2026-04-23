/* ╔══════════════════════════════════════════════════════════════╗
   ║  CONTACT FORM — Web3Forms submission                          ║
   ║                                                                ║
   ║  1. Get your free access key at https://web3forms.com          ║
   ║  2. Put it in the <form data-web3forms-key="..."> attribute    ║
   ║     on each language's index.html.                             ║
   ║  Messages are automatically read from the form's data-*        ║
   ║  attributes so no strings are hardcoded here.                  ║
   ╚══════════════════════════════════════════════════════════════╝ */

const ENDPOINT = "https://api.web3forms.com/submit";

export function initContactForm() {
  const form = document.querySelector("[data-contact-form]");
  if (!form) return;

  const status = form.querySelector("[data-form-status]");
  const submit = form.querySelector("[data-form-submit]");
  const key    = form.dataset.web3formsKey;

  const msg = {
    loading: form.dataset.msgLoading || "Sending...",
    success: form.dataset.msgSuccess || "Message sent. We will reply shortly.",
    error:   form.dataset.msgError   || "Something went wrong. Please try again or call us.",
    invalid: form.dataset.msgInvalid || "Please complete the required fields.",
    nokey:   form.dataset.msgNokey   || "Form is not configured. Add your Web3Forms key.",
  };

  const setStatus = (state, text) => {
    if (!status) return;
    status.dataset.state = state;
    status.textContent = text;
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Honeypot — silent drop
    const honey = form.querySelector("[name=botcheck]");
    if (honey && honey.value) return;

    if (!form.checkValidity()) {
      form.reportValidity();
      setStatus("error", msg.invalid);
      return;
    }

    if (!key || key === "YOUR_WEB3FORMS_KEY") {
      setStatus("error", msg.nokey);
      return;
    }

    submit.disabled = true;
    setStatus("loading", msg.loading);

    const data = new FormData(form);
    data.append("access_key", key);

    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      const json = await res.json();

      if (res.ok && json.success) {
        setStatus("success", msg.success);
        form.reset();
      } else {
        setStatus("error", json.message || msg.error);
      }
    } catch {
      setStatus("error", msg.error);
    } finally {
      submit.disabled = false;
    }
  });
}
