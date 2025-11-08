// Add these functions to dashboard.js

// Set up tab navigation
function setupTabNavigation() {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabName = button.dataset.tab;
            
            // Update active states
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            button.classList.add('active');
            document.getElementById(`${tabName}-tab`).classList.add('active');
        });
    });
}

// Set up blocking controls
function setupBlockingControls() {
    const blockDomainInput = document.getElementById('blockDomainInput');
    const blockDomainButton = document.getElementById('blockDomainButton');

    blockDomainButton.addEventListener('click', async () => {
        const domain = blockDomainInput.value.trim();
        if (!domain) return;

        const success = await window.trackerBlocker.blockDomain(domain);
        if (success) {
            blockDomainInput.value = '';
            await loadBlockedDomains();
        }
    });
}

// Load and display blocked domains
async function loadBlockedDomains() {
    const blockedList = document.getElementById('blockedList');
    const blockedDomains = await window.trackerBlocker.getBlockedDomains();

    blockedList.innerHTML = blockedDomains.map(domain => `
        <div class="blocked-item">
            <span>${domain}</span>
            <button onclick="unblockDomain('${domain}')">Unblock</button>
        </div>
    `).join('') || '<p>No domains blocked</p>';
}

// Function to unblock a domain
async function unblockDomain(domain) {
    const success = await window.trackerBlocker.unblockDomain(domain);
    if (success) {
        await loadBlockedDomains();
        // Refresh domain list to update UI
        await loadDomainList();
    }
}

// Update domain list to show blocking status
async function loadDomainList() {
    const data = await loadHistoricalData();
    const domainList = document.getElementById('domainList');
    
    // Sort domains by count
    const sortedDomains = Object.entries(data.domainHistory)
        .sort((a, b) => b[1].count - a[1].count);

    // Create domain items with blocking controls
    const domainItems = await Promise.all(sortedDomains.map(async ([domain, stats]) => {
        const isBlocked = await window.trackerBlocker.isBlocked(domain);
        return `
            <div class="domain-item" data-domain="${domain}">
                <div class="domain-info">
                    <span class="domain-name">${domain}</span>
                    <span class="domain-stats">
                        Requests: ${stats.count} | 
                        First seen: ${new Date(stats.firstSeen).toLocaleDateString()} |
                        Last seen: ${new Date(stats.lastSeen).toLocaleDateString()}
                    </span>
                </div>
                <button onclick="${isBlocked ? 'unblockDomain' : 'blockDomain'}('${domain}')" 
                        class="${isBlocked ? 'unblock-button' : 'block-button'}">
                    ${isBlocked ? 'Unblock' : 'Block'}
                </button>
            </div>
        `;
    }));

    domainList.innerHTML = domainItems.join('');
}