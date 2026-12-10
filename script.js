/*
  EDIT THESE SETTINGS before publishing.
  Use a local date/time in ISO format, e.g. "2027-01-10T13:00:00".
*/
const CONFIG = {
  babyName: "Baby Pias",
  eventDateTime: "2027-01-10T13:00:00",
  eventDateLabel: "Sunday, January 10, 2027",
  eventTimeLabel: "1:00 PM",
  venueName: "Paradisio Clubhouse",
  venueAddress: "11490 N 168th Ln, Surprise, AZ 85388",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=11490+N+168th+Ln+Surprise+AZ+85388",
  rsvpDeadline: "December 27, 2026",
  registryUrl: "https://my.babylist.com/caryssa-c",
  appsScriptUrl: "https://script.google.com/macros/s/AKfycbzvTnsPC6AjGj2nM3AlzORSmUrtGDFyGCkfHovG5uSxT3N3PGzYk0hvJeku_PkMfPcu/exec"
};

const $ = (id) => document.getElementById(id);

function applyEventDetails() {
  $("babyName").textContent = CONFIG.babyName;
  $("eventDate").textContent = CONFIG.eventDateLabel;
  $("eventTime").textContent = CONFIG.eventTimeLabel;
  $("venueName").textContent = CONFIG.venueName;
  $("venueAddress").textContent = CONFIG.venueAddress;
  $("rsvpDeadline").textContent = CONFIG.rsvpDeadline;
  $("mapLink").href = CONFIG.mapUrl;
  $("registryLink").href = CONFIG.registryUrl;
  $("rsvpForm").action = CONFIG.appsScriptUrl;
}

function updateCountdown() {
  const target = new Date(CONFIG.eventDateTime).getTime();
  const now = Date.now();
  const distance = target - now;
  if (!Number.isFinite(target)) return;
  if (distance <= 0) {
    ["days", "hours", "minutes", "seconds"].forEach(id => $(id).textContent = "0");
    return;
  }
  const days = Math.floor(distance / 86400000);
  const hours = Math.floor((distance % 86400000) / 3600000);
  const minutes = Math.floor((distance % 3600000) / 60000);
  const seconds = Math.floor((distance % 60000) / 1000);
  $("days").textContent = days;
  $("hours").textContent = hours;
  $("minutes").textContent = minutes;
  $("seconds").textContent = seconds;
}

$("openInvite").addEventListener("click", () => {
  $("invitation").scrollIntoView({ behavior: "smooth" });
});

document.querySelectorAll('input[name="attendance"]').forEach(radio => {
  radio.addEventListener("change", () => {
    const attending = radio.value === "Joyfully accepts";
    $("guestCountWrap").hidden = !attending;
    if (!attending) $("guestCount").value = "0";
    else if ($("guestCount").value === "0") $("guestCount").value = "1";
  });
});

$("rsvpForm").addEventListener("submit", (event) => {
  if (!CONFIG.appsScriptUrl || CONFIG.appsScriptUrl.includes("PASTE_YOUR")) {
    event.preventDefault();
    $("formStatus").textContent = "The RSVP form is in preview mode. The hosts still need to connect the Google Sheet.";
    return;
  }
  // The form posts to a hidden iframe to avoid browser cross-origin response restrictions.
  $("formStatus").textContent = "Sending your RSVP…";
  window.setTimeout(() => {
    $("formStatus").textContent = "Thank you! Your RSVP has been submitted. We can't wait to celebrate with you! ♡";
    $("rsvpForm").reset();
    $("guestCountWrap").hidden = false;
  }, 1200);
});

applyEventDetails();
updateCountdown();
window.setInterval(updateCountdown, 1000);
