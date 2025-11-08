// Store domains for the active tab and history
let activeTabDomains = new Set();
let currentTabId = null;

// Helper function to extract domain from URL
function extractDomain(url) {
  try {
    const urlObj = new URL(url);
    return urlObj.hostname;
  } catch (e) {
    return null;
  }
}

// Helper function to update domain history
async function updateDomainHistory(domain) {
  const now = new Date().toISOString();
  const date = now.split('T')[0];
  
  // Get existing history
  const result = await chrome.storage.local.get(['domainHistory', 'dailyStats']);
  let history = result.domainHistory || {};
  let dailyStats = result.dailyStats || {};

  // Update domain history
  if (!history[domain]) {
    history[domain] = {
      firstSeen: now,
      lastSeen: now,
      count: 1
    };
  } else {
    history[domain].lastSeen = now;
    history[domain].count++;
  }

  // Update daily statistics
  if (!dailyStats[date]) {
    dailyStats[date] = {
      uniqueDomains: new Set([domain]),
      totalRequests: 1
    };
  } else {
    dailyStats[date].uniqueDomains.add(domain);
    dailyStats[date].totalRequests++;
  }

  // Convert Set to Array for storage
  dailyStats[date].uniqueDomains = Array.from(dailyStats[date].uniqueDomains);

  // Save updates
  await chrome.storage.local.set({
    domainHistory: history,
    dailyStats: dailyStats
  });

  // Also update session storage for popup
  await chrome.storage.session.set({
    domains: Array.from(activeTabDomains)
  });
}

// Listen for tab changes
chrome.tabs.onActivated.addListener(async (activeInfo) => {
  currentTabId = activeInfo.tabId;
  // Clear the domains set when switching tabs
  activeTabDomains.clear();
  // Clear the session storage for the previous tab
  await chrome.storage.session.remove('domains');
});

// Listen for web requests
chrome.webRequest.onBeforeRequest.addListener(
  async (details) => {
    if (details.tabId === currentTabId) {
      const domain = extractDomain(details.url);
      if (domain) {
        activeTabDomains.add(domain);
        // Update both session and history storage
        await updateDomainHistory(domain);
      }
    }
  },
  { urls: ["<all_urls>"] }
);