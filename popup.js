// Storage for entries
let entries = [];
let storageType = 'localStorage';

// Initialize popup
document.addEventListener('DOMContentLoaded', async () => {
  await loadSettings();
  renderEntries();
  setupEventListeners();
});

// Load settings from chrome.storage
async function loadSettings() {
  try {
    const result = await chrome.storage.local.get(['entries', 'storageType']);
    entries = result.entries || [];
    storageType = result.storageType || 'localStorage';

    // Set UI to match loaded settings
    document.getElementById('storageType').value = storageType;
  } catch (error) {
    console.error('Error loading settings:', error);
  }
}

// Save settings to chrome.storage
async function saveSettings() {
  try {
    await chrome.storage.local.set({
      entries: entries,
      storageType: storageType
    });
    showStatus('Settings saved successfully!', 'success');
  } catch (error) {
    console.error('Error saving settings:', error);
    showStatus('Error saving settings', 'error');
  }
}

// Setup event listeners
function setupEventListeners() {
  document.getElementById('addEntryBtn').addEventListener('click', addEntry);
  document.getElementById('saveSettingsBtn').addEventListener('click', saveSettings);
  document.getElementById('applyBtn').addEventListener('click', applyToCurrentTab);
  document.getElementById('storageType').addEventListener('change', (e) => {
    storageType = e.target.value;
  });
}

// Add a new entry
function addEntry() {
  entries.push({ key: '', value: '' });
  renderEntries();
}

// Remove an entry
function removeEntry(index) {
  entries.splice(index, 1);
  renderEntries();
}

// Update entry value
function updateEntry(index, field, value) {
  entries[index][field] = value;
}

// Render all entries
function renderEntries() {
  const entriesList = document.getElementById('entriesList');
  entriesList.innerHTML = '';

  if (entries.length === 0) {
    entriesList.innerHTML = '<p class="no-entries">No entries yet. Click "Add Entry" to get started.</p>';
    return;
  }

  entries.forEach((entry, index) => {
    const entryDiv = document.createElement('div');
    entryDiv.className = 'entry';
    entryDiv.innerHTML = `
      <input
        type="text"
        class="entry-input"
        placeholder="Key"
        value="${escapeHtml(entry.key)}"
        data-index="${index}"
        data-field="key"
      >
      <input
        type="text"
        class="entry-input"
        placeholder="Value"
        value="${escapeHtml(entry.value)}"
        data-index="${index}"
        data-field="value"
      >
      <button class="btn btn-danger btn-small" data-index="${index}">×</button>
    `;

    // Add event listeners
    const inputs = entryDiv.querySelectorAll('.entry-input');
    inputs.forEach(input => {
      input.addEventListener('input', (e) => {
        const idx = parseInt(e.target.dataset.index);
        const field = e.target.dataset.field;
        updateEntry(idx, field, e.target.value);
      });
    });

    const removeBtn = entryDiv.querySelector('.btn-danger');
    removeBtn.addEventListener('click', (e) => {
      const idx = parseInt(e.target.dataset.index);
      removeEntry(idx);
    });

    entriesList.appendChild(entryDiv);
  });
}

// Apply settings to current tab
async function applyToCurrentTab() {
  try {
    // Get the active tab
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    if (!tab) {
      showStatus('No active tab found', 'error');
      return;
    }

    // Filter out entries with empty keys
    const validEntries = entries.filter(entry => entry.key.trim() !== '');

    if (validEntries.length === 0) {
      showStatus('No valid entries to apply', 'error');
      return;
    }

    // Send message to content script
    await chrome.tabs.sendMessage(tab.id, {
      action: 'setStorage',
      storageType: storageType,
      entries: validEntries
    });

    showStatus(`Applied ${validEntries.length} entries to ${storageType}!`, 'success');
  } catch (error) {
    console.error('Error applying to tab:', error);
    showStatus('Error: ' + error.message, 'error');
  }
}

// Show status message
function showStatus(message, type) {
  const statusDiv = document.getElementById('status');
  statusDiv.textContent = message;
  statusDiv.className = `status ${type}`;
  statusDiv.style.display = 'block';

  setTimeout(() => {
    statusDiv.style.display = 'none';
  }, 3000);
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
