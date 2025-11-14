// Listen for messages from the popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'setStorage') {
    try {
      const { storageType, entries } = request;

      // Get the appropriate storage object
      const storage = storageType === 'localStorage' ? window.localStorage : window.sessionStorage;

      // Set each entry in the storage
      let successCount = 0;
      entries.forEach(entry => {
        if (entry.key && entry.key.trim() !== '') {
          storage.setItem(entry.key, entry.value);
          successCount++;
        }
      });

      // Send success response
      sendResponse({
        success: true,
        message: `Successfully set ${successCount} items in ${storageType}`
      });

      console.log(`Storage Editor: Set ${successCount} items in ${storageType}`);
    } catch (error) {
      // Send error response
      sendResponse({
        success: false,
        message: error.message
      });

      console.error('Storage Editor error:', error);
    }
  }

  // Return true to indicate we'll send a response asynchronously
  return true;
});
