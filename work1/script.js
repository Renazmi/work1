// Mock data for different users
const mockData = {
    'john.smith': {
        name: 'John Smith',
        status: 'Profile analysis complete',
        passwordChange: '1 hour ago',
        twoFactorStatus: 'Enabled (Authenticator)',
        securityEvents: '3 login attempts',
        deletedConvos: '3 conversations',
        deletedMessages: '20 messages',
        lastDeletion: '3 hours ago',
        accountAge: 'January 2019 (5 years)',
        profileUpdates: '4 updates',
        privacyChanges: '2 changes',
        friendsAdded: '3 friends',
        friendsRemoved: '1.4K friends',
        blockedUsers: '2 users',
        timeline: [
            { time: '2 hours ago', event: 'Changed profile picture' },
            { time: '1 day ago', event: 'Updated privacy settings' },
            { time: '2 days ago', event: 'Deleted conversation with Sarah M.' },
            { time: '5 days ago', event: 'Enabled two-factor authentication' },
            { time: '12 days ago', event: 'Password changed from mobile device' },
            { time: '18 days ago', event: 'Added new friend: Mike Johnson' }
        ]
    },
    'sarah.johnson': {
        name: 'Sarah Johnson',
        status: 'High activity profile detected',
        passwordChange: '1 hour ago',
        twoFactorStatus: 'Enabled (Authenticator)',
        securityEvents: '1 suspicious login',
        deletedConvos: '3 conversations',
        deletedMessages: '20 messages',
        lastDeletion: '3 hours ago',
        accountAge: 'January 2019 (5 years)',
        profileUpdates: '8 updates',
        privacyChanges: '5 changes',
        friendsAdded: '7 friends',
        friendsRemoved: '1.4K friends',
        blockedUsers: '5 users',
        timeline: [
            { time: '6 hours ago', event: 'Deleted multiple messages in group chat' },
            { time: '1 day ago', event: 'Blocked user: Unknown Profile' },
            { time: '3 days ago', event: 'Password reset via email' },
            { time: '1 week ago', event: 'Updated relationship status' },
            { time: '2 weeks ago', event: 'Changed phone number' },
            { time: '3 weeks ago', event: 'Removed 3 friends from friend list' }
        ]
    },
    'mike.davis': {
        name: 'Mike Davis',
        status: 'Minimal digital footprint',
        passwordChange: '1 hour ago',
        twoFactorStatus: 'Enabled (SMS)',
        securityEvents: 'No recent events',
        deletedConvos: '3 conversations',
        deletedMessages: '20 messages',
        lastDeletion: '3 hours ago',
        accountAge: 'January 2019 (5 years)',
        profileUpdates: '1 update',
        privacyChanges: '0 changes',
        friendsAdded: '1 friend',
        friendsRemoved: '1.4K friends',
        blockedUsers: '1 user',
        timeline: [
            { time: '1 week ago', event: 'Deleted conversation with work colleague' },
            { time: '3 weeks ago', event: 'Added friend: Family member' },
            { time: '45 days ago', event: 'Changed password' },
            { time: '2 months ago', event: 'Updated bio information' },
            { time: '4 months ago', event: 'Changed email address' },
            { time: '6 months ago', event: 'Updated profile picture' }
        ]
    }
};

// Animation and search functionality
let searchTimeout;

document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const resultsSection = document.getElementById('results');

    // Search button click handler
    searchBtn.addEventListener('click', function() {
        const query = searchInput.value.trim();
        if (query) {
            performSearch(query);
        }
    });

    // Enter key handler
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const query = searchInput.value.trim();
            if (query) {
                performSearch(query);
            }
        }
    });

    // Real-time search suggestions (optional enhancement)
    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        const query = this.value.trim();
        
        if (query.length > 2) {
            searchTimeout = setTimeout(() => {
                // Could add live suggestions here
            }, 300);
        }
    });
});

function searchUser(username) {
    document.getElementById('searchInput').value = username;
    performSearch(username);
}

function performSearch(query) {
    // Show custom modal confirmation dialog
    showTokenModal(query);
}

function showTokenModal(query) {
    const modal = document.getElementById('tokenModal');
    const profileNameElement = document.getElementById('modalProfileName');
    const confirmBtn = document.getElementById('confirmSearch');
    const cancelBtn = document.getElementById('cancelSearch');
    
    // Set the profile name in the modal
    profileNameElement.textContent = query;
    
    // Show the modal
    modal.style.display = 'flex';
    
    // Add event listeners for this specific search
    const handleConfirm = () => {
        modal.style.display = 'none';
        executeSearch(query);
        cleanup();
    };
    
    const handleCancel = () => {
        modal.style.display = 'none';
        cleanup();
    };
    
    const handleEscape = (e) => {
        if (e.key === 'Escape') {
            handleCancel();
        }
    };
    
    const handleClickOutside = (e) => {
        if (e.target === modal) {
            handleCancel();
        }
    };
    
    const cleanup = () => {
        confirmBtn.removeEventListener('click', handleConfirm);
        cancelBtn.removeEventListener('click', handleCancel);
        document.removeEventListener('keydown', handleEscape);
        modal.removeEventListener('click', handleClickOutside);
    };
    
    // Add event listeners
    confirmBtn.addEventListener('click', handleConfirm);
    cancelBtn.addEventListener('click', handleCancel);
    document.addEventListener('keydown', handleEscape);
    modal.addEventListener('click', handleClickOutside);
}

function executeSearch(query) {
    const resultsSection = document.getElementById('results');
    const normalizedQuery = query.toLowerCase().replace(/[^a-zA-Z0-9.]/g, '');
    
    // Show results section with loading state
    resultsSection.style.display = 'block';
    
    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    
    // Show loading state
    showLoadingState();
    
    // Simulate API delay
    setTimeout(() => {
        const userData = findUserData(normalizedQuery);
        if (userData) {
            populateResults(userData);
        } else {
            showNoResults(query);
        }
    }, 1500 + Math.random() * 1000); // Random delay between 1.5-2.5 seconds
}

function findUserData(query) {
    // Check for exact matches first
    if (mockData[query]) {
        return mockData[query];
    }
    
    // Check for partial matches
    for (const key in mockData) {
        if (key.includes(query) || query.includes(key.replace('.', ''))) {
            return mockData[key];
        }
    }
    
    // Generate random data for unknown users
    return generateRandomUserData(query);
}

function generateRandomUserData(query) {
    const randomDays = Math.floor(Math.random() * 90) + 1;
    const randomFriends = Math.floor(Math.random() * 10);
    
    // Fixed values as requested
    const twoFactorOptions = ['Enabled (SMS)', 'Enabled (Authenticator)'];
    const randomTwoFactor = twoFactorOptions[Math.floor(Math.random() * twoFactorOptions.length)];
    
    return {
        name: formatUsername(query),
        status: 'Profile analysis complete',
        passwordChange: '1 hour ago',
        twoFactorStatus: randomTwoFactor,
        securityEvents: `${Math.floor(Math.random() * 5)} recent events`,
        deletedConvos: '3 conversations',
        deletedMessages: '20 messages',
        lastDeletion: '3 hours ago',
        accountAge: 'January 2019 (5 years)',
        profileUpdates: `${Math.floor(Math.random() * 10)} updates`,
        privacyChanges: `${Math.floor(Math.random() * 5)} changes`,
        friendsAdded: `${randomFriends} friends`,
        friendsRemoved: '1.4K friends',
        blockedUsers: `${Math.floor(Math.random() * 8)} users`,
        timeline: generateRandomTimeline()
    };
}

function formatUsername(query) {
    return query.split('.').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
}

function generateRandomTimeline() {
    const events = [
        'Changed profile picture',
        'Updated privacy settings',
        'Deleted conversation',
        'Added new friend',
        'Changed password',
        'Updated bio information',
        'Blocked a user',
        'Changed relationship status',
        'Updated contact information',
        'Modified security settings'
    ];
    
    const timeline = [];
    const timeFrames = ['2 hours ago', '1 day ago', '3 days ago', '1 week ago', '2 weeks ago', '1 month ago'];
    
    for (let i = 0; i < 6; i++) {
        timeline.push({
            time: timeFrames[i],
            event: events[Math.floor(Math.random() * events.length)]
        });
    }
    
    return timeline;
}

function showLoadingState() {
    // Update profile info
    document.getElementById('profileName').textContent = 'Analyzing profile...';
    document.getElementById('profileStatus').textContent = 'Scanning security data...';
    
    // Update all stats with loading text
    const loadingElements = [
        'passwordChange', 'twoFactorStatus', 'securityEvents',
        'deletedConvos', 'deletedMessages', 'lastDeletion',
        'accountAge', 'profileUpdates', 'privacyChanges',
        'friendsAdded', 'friendsRemoved', 'blockedUsers'
    ];
    
    loadingElements.forEach(id => {
        const element = document.getElementById(id);
        element.textContent = 'Scanning...';
        element.className = 'stat-value loading';
    });
    
    // Update timeline
    const timeline = document.getElementById('timeline');
    timeline.innerHTML = `
        <div class="timeline-item">
            <div class="timeline-dot"></div>
            <div class="timeline-content">
                <div class="timeline-time">Analyzing...</div>
                <div class="timeline-event">Gathering activity data...</div>
            </div>
        </div>
    `;
}

function populateResults(userData) {
    // Update profile info
    document.getElementById('profileName').textContent = userData.name;
    document.getElementById('profileStatus').textContent = userData.status;
    
    // Update security card
    document.getElementById('passwordChange').textContent = userData.passwordChange;
    document.getElementById('twoFactorStatus').textContent = userData.twoFactorStatus;
    document.getElementById('securityEvents').textContent = userData.securityEvents;
    
    // Update messages card
    document.getElementById('deletedConvos').textContent = userData.deletedConvos;
    document.getElementById('deletedMessages').textContent = userData.deletedMessages;
    document.getElementById('lastDeletion').textContent = userData.lastDeletion;
    
    // Update activity card
    document.getElementById('accountAge').textContent = userData.accountAge;
    document.getElementById('profileUpdates').textContent = userData.profileUpdates;
    document.getElementById('privacyChanges').textContent = userData.privacyChanges;
    
    // Update network card
    document.getElementById('friendsAdded').textContent = userData.friendsAdded;
    document.getElementById('friendsRemoved').textContent = userData.friendsRemoved;
    document.getElementById('blockedUsers').textContent = userData.blockedUsers;
    
    // Remove loading class from all elements
    const loadingElements = document.querySelectorAll('.loading');
    loadingElements.forEach(element => {
        element.classList.remove('loading');
    });
    
    // Update timeline
    populateTimeline(userData.timeline);
    
    // Add entrance animations
    const cards = document.querySelectorAll('.data-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 200 + (index * 100));
    });
}

function populateTimeline(timelineData) {
    const timeline = document.getElementById('timeline');
    timeline.innerHTML = '';
    
    timelineData.forEach((item, index) => {
        const timelineItem = document.createElement('div');
        timelineItem.className = 'timeline-item';
        timelineItem.style.opacity = '0';
        timelineItem.style.transform = 'translateX(-20px)';
        
        timelineItem.innerHTML = `
            <div class="timeline-dot"></div>
            <div class="timeline-content">
                <div class="timeline-time">${item.time}</div>
                <div class="timeline-event">${item.event}</div>
            </div>
        `;
        
        timeline.appendChild(timelineItem);
        
        // Animate timeline items
        setTimeout(() => {
            timelineItem.style.transition = 'all 0.4s ease';
            timelineItem.style.opacity = '1';
            timelineItem.style.transform = 'translateX(0)';
        }, 800 + (index * 100));
    });
}

function showNoResults(query) {
    document.getElementById('profileName').textContent = 'User Not Found';
    document.getElementById('profileStatus').textContent = `No data available for "${query}"`;
    
    // Clear all stats
    const statElements = [
        'passwordChange', 'twoFactorStatus', 'securityEvents',
        'deletedConvos', 'deletedMessages', 'lastDeletion',
        'accountAge', 'profileUpdates', 'privacyChanges',
        'friendsAdded', 'friendsRemoved', 'blockedUsers'
    ];
    
    statElements.forEach(id => {
        document.getElementById(id).textContent = 'No data';
    });
    
    // Clear timeline
    const timeline = document.getElementById('timeline');
    timeline.innerHTML = `
        <div class="timeline-item">
            <div class="timeline-dot" style="background: #ff4444;"></div>
            <div class="timeline-content">
                <div class="timeline-time">Search completed</div>
                <div class="timeline-event">No matching profile found in database</div>
            </div>
        </div>
    `;
}
