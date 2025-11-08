// Rule management
class TrackerBlocker {
    constructor() {
        this.ruleIdCounter = 1;
        this.loadBlockedDomains();
        this.domainClassifications = {};
    }

    async loadBlockedDomains() {
        const result = await chrome.storage.local.get(['blockedDomains']);
        this.blockedDomains = result.blockedDomains || {};
    }

    async saveBlockedDomains() {
        await chrome.storage.local.set({ blockedDomains: this.blockedDomains });
    }

    async blockDomain(domain) {
        if (this.blockedDomains[domain]) {
            return; // Already blocked
        }

        // Get domain classification from the backend
        try {
            const classificationData = await classifyDomain(domain);
            this.domainClassifications[domain] = classificationData.data;
        } catch (error) {
            console.error('Error getting domain classification:', error);
        }

        const rule = {
            id: this.ruleIdCounter++,
            priority: 1,
            action: { type: "block" },
            condition: {
                domains: [domain],
                urlFilter: `||${domain}/*`,
                resourceTypes: [
                    "main_frame", "sub_frame", "stylesheet", "script", "image",
                    "font", "object", "xmlhttprequest", "ping", "media", "websocket"
                ]
            }
        };

        try {
            await chrome.declarativeNetRequest.updateDynamicRules({
                addRules: [rule],
                removeRuleIds: []
            });

            this.blockedDomains[domain] = {
                ruleId: rule.id,
                timestamp: new Date().toISOString()
            };

            await this.saveBlockedDomains();
            return true;
        } catch (error) {
            console.error('Error blocking domain:', error);
            return false;
        }
    }

    async unblockDomain(domain) {
        const domainInfo = this.blockedDomains[domain];
        if (!domainInfo) {
            return; // Not blocked
        }

        try {
            await chrome.declarativeNetRequest.updateDynamicRules({
                removeRuleIds: [domainInfo.ruleId],
                addRules: []
            });

            delete this.blockedDomains[domain];
            await this.saveBlockedDomains();
            return true;
        } catch (error) {
            console.error('Error unblocking domain:', error);
            return false;
        }
    }

    async isBlocked(domain) {
        return !!this.blockedDomains[domain];
    }

    async getBlockedDomains() {
        return Object.keys(this.blockedDomains);
    }

    async getDomainClassification(domain) {
        if (!this.domainClassifications[domain]) {
            try {
                const classificationData = await classifyDomain(domain);
                this.domainClassifications[domain] = classificationData.data;
            } catch (error) {
                console.error('Error getting domain classification:', error);
                return null;
            }
        }
        return this.domainClassifications[domain];
    }
}

// Initialize the blocker
const blocker = new TrackerBlocker();

// Export for use in popup and dashboard
window.trackerBlocker = blocker;