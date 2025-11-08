// Chart color scheme
const chartColors = {
    backgroundColor: '#2a2a2a',
    borderColor: '#4CAF50',
    textColor: '#ffffff'
};

// Initialize dashboard
document.addEventListener('DOMContentLoaded', () => {
    initializeCharts();
    loadDomainList();
    setupSearchListener();
    setupTabNavigation();
    setupBlockingControls();
    loadBlockedDomains();
});

// Initialize charts
async function initializeCharts() {
    const data = await loadHistoricalData();
    createTopTrackersChart(data);
    createTimelineChart(data);
}

// Load historical data from storage
async function loadHistoricalData() {
    const result = await chrome.storage.local.get(['domainHistory', 'dailyStats']);
    return {
        domainHistory: result.domainHistory || {},
        dailyStats: result.dailyStats || {}
    };
}

// Create top trackers chart
function createTopTrackersChart(data) {
    const domains = Object.entries(data.domainHistory)
        .sort((a, b) => b[1].count - a[1].count)
        .slice(0, 10);

    const ctx = document.getElementById('topTrackersChart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: domains.map(d => d[0]),
            datasets: [{
                label: 'Number of Requests',
                data: domains.map(d => d[1].count),
                backgroundColor: chartColors.borderColor,
                borderColor: chartColors.borderColor,
                borderWidth: 1
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: chartColors.textColor
                    }
                },
                y: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: chartColors.textColor
                    }
                }
            }
        }
    });
}

// Create timeline chart
function createTimelineChart(data) {
    const dates = Object.keys(data.dailyStats).sort();
    const uniqueDomainCounts = dates.map(date => data.dailyStats[date].uniqueDomains.length);
    const totalRequests = dates.map(date => data.dailyStats[date].totalRequests);

    const ctx = document.getElementById('timelineChart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: dates,
            datasets: [
                {
                    label: 'Unique Domains',
                    data: uniqueDomainCounts,
                    borderColor: '#4CAF50',
                    backgroundColor: 'rgba(76, 175, 80, 0.1)',
                    fill: true
                },
                {
                    label: 'Total Requests',
                    data: totalRequests,
                    borderColor: '#2196F3',
                    backgroundColor: 'rgba(33, 150, 243, 0.1)',
                    fill: true
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: {
                        color: chartColors.textColor
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: chartColors.textColor
                    }
                },
                y: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: chartColors.textColor
                    }
                }
            }
        }
    });
}

// Load and display domain list
async function loadDomainList() {
    const data = await loadHistoricalData();
    const domainList = document.getElementById('domainList');
    
    // Sort domains by count
    const sortedDomains = Object.entries(data.domainHistory)
        .sort((a, b) => b[1].count - a[1].count);

    // Create domain items with classification information
    domainList.innerHTML = (await Promise.all(sortedDomains.map(async ([domain, stats]) => {
        const classification = await window.trackerBlocker.getDomainClassification(domain);
        const classificationInfo = classification ? 
            `<span class="domain-classification">Classification: ${classification.classification}</span>` :
            '<span class="domain-classification">Classification: Unknown</span>';

        return `
            <div class="domain-item" data-domain="${domain}">
                <div class="domain-info">
                    <span class="domain-name">${domain}</span>
                    <span class="domain-stats">
                        Requests: ${stats.count} | 
                        First seen: ${new Date(stats.firstSeen).toLocaleDateString()} |
                        Last seen: ${new Date(stats.lastSeen).toLocaleDateString()}
                    </span>
                    ${classificationInfo}
                </div>
            </div>
        `;
    }))).join('');
}

// Set up search functionality
function setupSearchListener() {
    const searchInput = document.getElementById('searchInput');
    const domainItems = document.querySelectorAll('.domain-item');

    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        
        domainItems.forEach(item => {
            const domain = item.dataset.domain.toLowerCase();
            item.style.display = domain.includes(searchTerm) ? 'flex' : 'none';
        });
    });
}