const requestsStorageKey = "gitAdmissionRequests";

function getSavedRequests() {
  try {
    const savedRequests = JSON.parse(localStorage.getItem(requestsStorageKey));
    return Array.isArray(savedRequests) ? savedRequests : [];
  } catch (error) {
    return [];
  }
}

function saveRequest(request) {
  const requests = getSavedRequests();
  requests.push(request);
  localStorage.setItem(requestsStorageKey, JSON.stringify(requests));
}

function handleInquirySubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const formData = new FormData(form);

  saveRequest({
    name: String(formData.get("name") || "").trim(),
    email: String(formData.get("email") || "").trim(),
    roleInterest: String(formData.get("roleInterest") || "").trim(),
    submittedAt: new Date().toISOString()
  });

  window.location.href = "requests.html";
}

document.querySelectorAll(".contact-form").forEach((form) => {
  form.addEventListener("submit", handleInquirySubmit);
});
