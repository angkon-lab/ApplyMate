const form = document.getElementById("profileForm");
const statusEl = document.getElementById("status");
const fieldNames = [...form.querySelectorAll("[name]")].map(el => el.name);

function showStatus(message, isError = false) {
  statusEl.textContent = message;
  statusEl.classList.toggle("error", isError);
}

function getProfileFromForm() {
  const profile = {};
  for (const name of fieldNames) {
    const el = form.elements.namedItem(name);
    profile[name] = el ? el.value.trim() : "";
  }
  return profile;
}

function populateForm(profile = {}) {
  for (const name of fieldNames) {
    const el = form.elements.namedItem(name);
    if (el && typeof profile[name] === "string") el.value = profile[name];
  }
}

async function loadProfile() {
  const result = await chrome.storage.local.get("applyMateProfile");
  populateForm(result.applyMateProfile || {});
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  await chrome.storage.local.set({ applyMateProfile: getProfileFromForm() });
  showStatus("Profile saved on this browser.");
});

document.querySelectorAll(".tab").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(tab => tab.classList.toggle("active", tab === button));
    document.querySelectorAll(".panel").forEach(panel =>
      panel.classList.toggle("active", panel.id === `panel-${button.dataset.tab}`)
    );
  });
});

document.getElementById("fillBtn").addEventListener("click", async () => {
  try {
    const profile = getProfileFromForm();
    await chrome.storage.local.set({ applyMateProfile: profile });
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab?.id || !tab.url || !/^https?:/.test(tab.url)) {
      showStatus("Open a normal website first. Browser internal pages are not supported.", true);
      return;
    }
    await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ["content.js"] });
    const response = await chrome.tabs.sendMessage(tab.id, { type: "APPLYMATE_FILL", profile });
    if (response?.ok) {
      showStatus(`Filled ${response.filled} field(s). Review them before submitting.`);
    } else {
      showStatus(response?.message || "Could not fill this page.", true);
    }
  } catch (error) {
    showStatus("Could not access this page. Refresh it and try again. Some protected pages cannot be filled.", true);
  }
});

document.getElementById("clearBtn").addEventListener("click", async () => {
  if (!confirm("Delete all saved ApplyMate profile information from this browser?")) return;
  await chrome.storage.local.remove("applyMateProfile");
  form.reset();
  showStatus("Saved profile deleted.");
});

loadProfile().catch(() => showStatus("Could not load saved profile.", true));
