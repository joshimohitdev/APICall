// Global App State
const AppState = {
    user: {
        focusCoins: 0,
        focusStreak: 0,
        totalFocusTime: 0,
        completedSessions: 0,
        officeItems: 0,
        badgesEarned: 0,
        currentLevel: 1
    },
    timer: {
        isRunning: false,
        isPaused: false,
        currentTime: 25 * 60, // 25 minutes in seconds
        originalTime: 25 * 60,
        currentTask: '',
        sessionType: 'focus' // 'focus' or 'break'
    },
    office: {
        items: [],
        unlockedItems: []
    },
    trees: [],
    teamRooms: [],
    goals: [],
    analytics: {
        dailyFocus: [],
        weeklyFocus: [],
        moodData: []
    },
    marketplace: {
        items: {
            office: [
                { id: 1, name: 'Modern Desk', icon: '🏢', price: 50, unlocked: false },
                { id: 2, name: 'Ergonomic Chair', icon: '🪑', price: 75, unlocked: false },
                { id: 3, name: 'Coffee Machine', icon: '☕', price: 100, unlocked: false },
                { id: 4, name: 'Plant', icon: '🌱', price: 30, unlocked: false },
                { id: 5, name: 'Bookshelf', icon: '📚', price: 80, unlocked: false },
                { id: 6, name: 'Whiteboard', icon: '📝', price: 60, unlocked: false }
            ],
            trees: [
                { id: 7, name: 'Cherry Blossom', icon: '🌸', price: 120, unlocked: false },
                { id: 8, name: 'Palm Tree', icon: '🌴', price: 90, unlocked: false },
                { id: 9, name: 'Pine Tree', icon: '🌲', price: 70, unlocked: false },
                { id: 10, name: 'Willow Tree', icon: '🌿', price: 85, unlocked: false }
            ],
            backgrounds: [
                { id: 11, name: 'Ocean View', icon: '🌊', price: 150, unlocked: false },
                { id: 12, name: 'Mountain Peak', icon: '🏔️', price: 130, unlocked: false },
                { id: 13, name: 'City Skyline', icon: '🏙️', price: 110, unlocked: false }
            ],
            badges: [
                { id: 14, name: 'Focus Master', icon: '🏆', price: 200, unlocked: false },
                { id: 15, name: 'Night Owl', icon: '🦉', price: 180, unlocked: false },
                { id: 16, name: 'Early Bird', icon: '🐦', price: 180, unlocked: false }
            ]
        }
    }
};

// Utility Functions
const Utils = {
    formatTime: (seconds) => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
    },

    formatDuration: (minutes) => {
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        if (hours > 0) {
            return `${hours}h ${mins}m`;
        }
        return `${mins}m`;
    },

    saveToLocalStorage: () => {
        localStorage.setItem('focusBuilderState', JSON.stringify(AppState));
    },

    loadFromLocalStorage: () => {
        const saved = localStorage.getItem('focusBuilderState');
        if (saved) {
            const parsed = JSON.parse(saved);
            Object.assign(AppState, parsed);
        }
    },

    showAchievement: (title, description, icon = '🏆') => {
        const popup = $(`
            <div class="achievement-popup">
                <i class="fas fa-trophy"></i>
                <strong>${title}</strong><br>
                <small>${description}</small>
            </div>
        `);
        
        $('body').append(popup);
        setTimeout(() => popup.addClass('show'), 100);
        setTimeout(() => {
            popup.removeClass('show');
            setTimeout(() => popup.remove(), 500);
        }, 3000);
    },

    playNotificationSound: () => {
        // Create a simple notification sound using Web Audio API
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = 800;
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.5);
        } catch (e) {
            console.log('Audio notification not supported');
        }
    }
};

// Timer Module
const Timer = {
    interval: null,

    start: () => {
        if (Timer.interval) clearInterval(Timer.interval);
        
        AppState.timer.isRunning = true;
        AppState.timer.isPaused = false;
        
        Timer.interval = setInterval(() => {
            if (AppState.timer.currentTime > 0) {
                AppState.timer.currentTime--;
                Timer.updateDisplay();
            } else {
                Timer.complete();
            }
        }, 1000);
        
        Timer.updateControls();
        Timer.updateDisplay();
    },

    pause: () => {
        clearInterval(Timer.interval);
        AppState.timer.isPaused = true;
        AppState.timer.isRunning = false;
        Timer.updateControls();
    },

    reset: () => {
        clearInterval(Timer.interval);
        AppState.timer.isRunning = false;
        AppState.timer.isPaused = false;
        AppState.timer.currentTime = AppState.timer.originalTime;
        Timer.updateDisplay();
        Timer.updateControls();
    },

    complete: () => {
        clearInterval(Timer.interval);
        AppState.timer.isRunning = false;
        
        Utils.playNotificationSound();
        
        if (AppState.timer.sessionType === 'focus') {
            Timer.handleFocusComplete();
        } else {
            Timer.handleBreakComplete();
        }
        
        Timer.reset();
    },

    handleFocusComplete: () => {
        const sessionMinutes = AppState.timer.originalTime / 60;
        
        // Update stats
        AppState.user.completedSessions++;
        AppState.user.totalFocusTime += sessionMinutes;
        AppState.user.focusCoins += Math.floor(sessionMinutes / 5) * 10; // 10 coins per 5 minutes
        
        // Add office item
        Office.addRandomItem();
        
        // Update trees
        Trees.growTrees();
        
        // Show achievement
        Utils.showAchievement(
            'Focus Session Complete!',
            `+${Math.floor(sessionMinutes / 5) * 10} coins earned`
        );
        
        // Start break timer
        AppState.timer.sessionType = 'break';
        AppState.timer.originalTime = 5 * 60; // 5 minute break
        AppState.timer.currentTime = 5 * 60;
        $('#timer-label').text('Break Time');
        
        Dashboard.updateStats();
        Utils.saveToLocalStorage();
    },

    handleBreakComplete: () => {
        Utils.showAchievement('Break Complete!', 'Ready for another focus session?');
        
        // Reset to focus mode
        AppState.timer.sessionType = 'focus';
        AppState.timer.originalTime = 25 * 60;
        AppState.timer.currentTime = 25 * 60;
        $('#timer-label').text('Focus Time');
    },

    updateDisplay: () => {
        const minutes = Math.floor(AppState.timer.currentTime / 60);
        const seconds = AppState.timer.currentTime % 60;
        
        $('#timer-minutes').text(minutes.toString().padStart(2, '0'));
        $('#timer-seconds').text(seconds.toString().padStart(2, '0'));
        
        // Update progress circle
        const progress = ((AppState.timer.originalTime - AppState.timer.currentTime) / AppState.timer.originalTime) * 100;
        $('.timer-circle').css('background', 
            `conic-gradient(from 0deg, var(--primary-color) 0%, var(--secondary-color) ${progress}%, #e9ecef ${progress}%)`
        );
    },

    updateControls: () => {
        if (AppState.timer.isRunning) {
            $('#start-timer').prop('disabled', true);
            $('#pause-timer').prop('disabled', false);
        } else {
            $('#start-timer').prop('disabled', false);
            $('#pause-timer').prop('disabled', true);
        }
    },

    setTask: (task) => {
        AppState.timer.currentTask = task;
        $('#current-task-display').html(`
            <div class="alert alert-info">
                <i class="fas fa-tasks me-2"></i>Working on: <strong>${task}</strong>
            </div>
        `);
    }
};

// Dashboard Module
const Dashboard = {
    init: () => {
        Dashboard.updateStats();
        Dashboard.loadMotivationQuote();
        Dashboard.updateProgressCircle();
    },

    updateStats: () => {
        $('#focus-coins').text(AppState.user.focusCoins);
        $('#focus-streak').text(AppState.user.focusStreak);
        $('#total-focus-time').text(Utils.formatDuration(AppState.user.totalFocusTime));
        $('#completed-sessions').text(AppState.user.completedSessions);
        $('#office-items').text(AppState.user.officeItems);
        $('#badges-earned').text(AppState.user.badgesEarned);
        $('#marketplace-coins').text(AppState.user.focusCoins);
        
        // Update today's session stats
        $('#session-count').text(AppState.user.completedSessions);
        $('#focus-time-today').text(Utils.formatDuration(AppState.user.totalFocusTime));
    },

    updateProgressCircle: () => {
        const dailyGoal = 8 * 60; // 8 hours daily goal
        const progress = Math.min((AppState.user.totalFocusTime / dailyGoal) * 100, 100);
        
        $('.progress-circle').attr('data-percentage', progress);
        $('.progress-percentage').text(`${Math.round(progress)}%`);
        $('.progress-circle').css('background', 
            `conic-gradient(from 0deg, var(--primary-color) 0%, var(--secondary-color) ${progress}%, #e9ecef ${progress}%)`
        );
    },

    loadMotivationQuote: () => {
        const quotes = [
            { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
            { text: "Focus on being productive instead of busy.", author: "Tim Ferriss" },
            { text: "Concentration is the secret of strength.", author: "Ralph Waldo Emerson" },
            { text: "The successful warrior is the average man with laser-like focus.", author: "Bruce Lee" },
            { text: "Where focus goes, energy flows and results show.", author: "Tony Robbins" }
        ];
        
        const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
        $('.motivation-text').text(`"${randomQuote.text}"`);
        $('.motivation-card small').text(`- ${randomQuote.author}`);
    }
};

// Office Builder Module
const Office = {
    init: () => {
        Office.renderOffice();
        Office.loadInventory();
    },

    renderOffice: () => {
        const grid = $('#office-grid');
        grid.empty();
        
        // Create a 6x4 grid
        for (let i = 0; i < 24; i++) {
            const item = AppState.office.items[i];
            const cell = $(`
                <div class="office-cell" data-position="${i}">
                    ${item ? `
                        <div class="office-item">
                            <i class="${item.icon}"></i>
                            <div class="item-name">${item.name}</div>
                        </div>
                    ` : `
                        <div class="office-empty">
                            <i class="fas fa-plus text-muted"></i>
                        </div>
                    `}
                </div>
            `);
            grid.append(cell);
        }
    },

    addRandomItem: () => {
        const availableItems = [
            { name: 'Desk', icon: 'fas fa-desk' },
            { name: 'Chair', icon: 'fas fa-chair' },
            { name: 'Computer', icon: 'fas fa-desktop' },
            { name: 'Plant', icon: 'fas fa-seedling' },
            { name: 'Coffee', icon: 'fas fa-coffee' },
            { name: 'Books', icon: 'fas fa-books' },
            { name: 'Lamp', icon: 'fas fa-lightbulb' },
            { name: 'Calendar', icon: 'fas fa-calendar' }
        ];
        
        const emptySlots = [];
        for (let i = 0; i < 24; i++) {
            if (!AppState.office.items[i]) {
                emptySlots.push(i);
            }
        }
        
        if (emptySlots.length > 0) {
            const randomSlot = emptySlots[Math.floor(Math.random() * emptySlots.length)];
            const randomItem = availableItems[Math.floor(Math.random() * availableItems.length)];
            
            AppState.office.items[randomSlot] = randomItem;
            AppState.user.officeItems++;
            
            Office.renderOffice();
        }
    },

    loadInventory: () => {
        const inventory = $('#office-inventory');
        inventory.empty();
        
        AppState.marketplace.items.office.forEach(item => {
            if (item.unlocked) {
                const itemEl = $(`
                    <div class="col-md-2 mb-3">
                        <div class="office-inventory-item" data-item-id="${item.id}">
                            <div class="item-icon">${item.icon}</div>
                            <div class="item-name">${item.name}</div>
                        </div>
                    </div>
                `);
                inventory.append(itemEl);
            }
        });
    }
};

// Trees Module
const Trees = {
    init: () => {
        Trees.renderGarden();
    },

    renderGarden: () => {
        const garden = $('#tree-garden');
        garden.empty();
        
        AppState.trees.forEach((tree, index) => {
            const treeEl = $(`
                <div class="goal-tree" data-tree-id="${index}">
                    <div class="tree-goal">${tree.goal}</div>
                    <div class="tree-leaves ${tree.growth > 0 ? 'growing' : ''}" style="width: ${40 + tree.growth * 2}px; height: ${40 + tree.growth * 2}px; background: ${Trees.getTreeColor(tree.growth)}"></div>
                    <div class="tree-trunk"></div>
                    <div class="tree-progress">
                        <small>Growth: ${tree.growth}/20</small>
                    </div>
                </div>
            `);
            garden.append(treeEl);
        });
        
        // Add empty slot for new tree
        if (AppState.trees.length < 10) {
            const emptySlot = $(`
                <div class="tree-empty" data-bs-toggle="modal" data-bs-target="#plantTreeModal">
                    <i class="fas fa-plus"></i>
                    <div>Plant Tree</div>
                </div>
            `);
            garden.append(emptySlot);
        }
    },

    getTreeColor: (growth) => {
        const colors = [
            '#90EE90', '#98FB98', '#00FF7F', '#32CD32', '#228B22',
            '#006400', '#9ACD32', '#ADFF2F', '#7FFF00', '#7CFC00'
        ];
        return colors[Math.min(growth, colors.length - 1)];
    },

    plantTree: (goal) => {
        if (AppState.trees.length < 10) {
            AppState.trees.push({
                goal: goal,
                growth: 0,
                plantedAt: Date.now()
            });
            Trees.renderGarden();
            Utils.saveToLocalStorage();
        }
    },

    growTrees: () => {
        AppState.trees.forEach(tree => {
            if (tree.growth < 20) {
                tree.growth++;
                if (tree.growth === 20) {
                    Utils.showAchievement('Goal Tree Completed!', `"${tree.goal}" tree is fully grown!`);
                    AppState.user.focusCoins += 100;
                }
            }
        });
        Trees.renderGarden();
    }
};

// Team Module
const Team = {
    init: () => {
        Team.renderRooms();
        Team.renderGoalWall();
    },

    renderRooms: () => {
        const roomsContainer = $('#team-rooms');
        roomsContainer.empty();
        
        if (AppState.teamRooms.length === 0) {
            roomsContainer.html(`
                <div class="text-center text-muted">
                    <i class="fas fa-users fa-3x mb-3"></i>
                    <p>No team rooms yet. Create one to start collaborating!</p>
                </div>
            `);
            return;
        }
        
        AppState.teamRooms.forEach(room => {
            const roomEl = $(`
                <div class="team-room">
                    <div class="team-room-header">
                        <h6>${room.name}</h6>
                        <span class="badge bg-primary">${room.members.length} members</span>
                    </div>
                    <p class="text-muted">${room.description}</p>
                    <div class="room-stats">
                        <small><i class="fas fa-clock me-1"></i>Total: ${room.totalFocusTime}h</small>
                        <small class="ms-3"><i class="fas fa-fire me-1"></i>Streak: ${room.streak} days</small>
                    </div>
                    <div class="room-members">
                        ${room.members.map(member => `
                            <div class="member-avatar" title="${member.name}">
                                ${member.name.charAt(0).toUpperCase()}
                            </div>
                        `).join('')}
                    </div>
                </div>
            `);
            roomsContainer.append(roomEl);
        });
    },

    renderGoalWall: () => {
        const goalWall = $('#goal-wall');
        goalWall.empty();
        
        if (AppState.goals.length === 0) {
            goalWall.html(`
                <div class="text-center text-muted">
                    <i class="fas fa-target fa-2x mb-2"></i>
                    <p>No team goals yet. Add one to get started!</p>
                </div>
            `);
            return;
        }
        
        AppState.goals.forEach(goal => {
            const goalEl = $(`
                <div class="goal-wall-item">
                    <h6>${goal.title}</h6>
                    <p class="text-muted">${goal.description}</p>
                    <div class="goal-badges">
                        ${goal.completions.map(() => '<div class="goal-badge">✓</div>').join('')}
                    </div>
                    <small class="text-muted">${goal.completions.length} completions</small>
                </div>
            `);
            goalWall.append(goalEl);
        });
    },

    createRoom: (name, description) => {
        const newRoom = {
            id: Date.now(),
            name: name,
            description: description,
            members: [{ name: 'You', id: 'current-user' }],
            totalFocusTime: 0,
            streak: 0,
            createdAt: Date.now()
        };
        
        AppState.teamRooms.push(newRoom);
        Team.renderRooms();
        Utils.saveToLocalStorage();
    },

    addGoal: (title, description) => {
        const newGoal = {
            id: Date.now(),
            title: title,
            description: description,
            completions: [],
            createdAt: Date.now()
        };
        
        AppState.goals.push(newGoal);
        Team.renderGoalWall();
        Utils.saveToLocalStorage();
    }
};

// Analytics Module
const Analytics = {
    chart: null,

    init: () => {
        Analytics.initChart();
        Analytics.updateInsights();
    },

    initChart: () => {
        const ctx = document.getElementById('focus-chart');
        if (!ctx) return;
        
        Analytics.chart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Focus Time (minutes)',
                    data: [120, 150, 180, 90, 200, 45, 0],
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Minutes'
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    },

    updateInsights: () => {
        // This would typically be calculated from real data
        const insights = {
            bestTime: '10:00 AM - 12:00 PM',
            averageSession: '23 minutes',
            weeklyProgress: 65
        };
        
        $('.insight-item h6:contains("Best Focus Time")').next().text(insights.bestTime);
        $('.insight-item h6:contains("Average Session")').next().text(insights.averageSession);
        $('.progress-bar').css('width', `${insights.weeklyProgress}%`).text(`${insights.weeklyProgress}%`);
    }
};

// Marketplace Module
const Marketplace = {
    currentCategory: 'office',

    init: () => {
        Marketplace.renderItems();
        Marketplace.bindEvents();
    },

    renderItems: () => {
        const container = $('#marketplace-items');
        container.empty();
        
        const items = AppState.marketplace.items[Marketplace.currentCategory];
        
        items.forEach(item => {
            const canAfford = AppState.user.focusCoins >= item.price;
            const itemEl = $(`
                <div class="marketplace-item ${item.unlocked ? 'owned' : ''} ${!canAfford ? 'expensive' : ''}">
                    <div class="item-image">${item.icon}</div>
                    <h6>${item.name}</h6>
                    <div class="item-price">
                        <i class="fas fa-coins"></i>
                        ${item.price}
                    </div>
                    ${item.unlocked ? 
                        '<button class="btn btn-success btn-sm" disabled><i class="fas fa-check me-1"></i>Owned</button>' :
                        `<button class="btn btn-primary btn-sm buy-item" data-item-id="${item.id}" ${!canAfford ? 'disabled' : ''}>
                            <i class="fas fa-shopping-cart me-1"></i>Buy
                        </button>`
                    }
                </div>
            `);
            container.append(itemEl);
        });
    },

    bindEvents: () => {
        $('.marketplace-category').click(function() {
            $('.marketplace-category').removeClass('active');
            $(this).addClass('active');
            Marketplace.currentCategory = $(this).data('category');
            Marketplace.renderItems();
        });
        
        $(document).on('click', '.buy-item', function() {
            const itemId = $(this).data('item-id');
            Marketplace.buyItem(itemId);
        });
    },

    buyItem: (itemId) => {
        // Find item in all categories
        let item = null;
        let category = null;
        
        for (const cat in AppState.marketplace.items) {
            const found = AppState.marketplace.items[cat].find(i => i.id === itemId);
            if (found) {
                item = found;
                category = cat;
                break;
            }
        }
        
        if (item && AppState.user.focusCoins >= item.price) {
            AppState.user.focusCoins -= item.price;
            item.unlocked = true;
            
            Utils.showAchievement('Item Purchased!', `${item.name} is now available`);
            
            Dashboard.updateStats();
            Marketplace.renderItems();
            Utils.saveToLocalStorage();
        }
    }
};

// Wellness Module
const Wellness = {
    init: () => {
        Wellness.bindEvents();
    },

    bindEvents: () => {
        $('.wellness-btn').click(function() {
            const exercise = $(this).data('exercise');
            Wellness.startExercise(exercise);
        });
        
        $('.mood-btn').click(function() {
            $('.mood-btn').removeClass('selected');
            $(this).addClass('selected');
            const mood = $(this).data('mood');
            Wellness.recordMood(mood);
        });
    },

    startExercise: (type) => {
        const exercises = {
            breathing: {
                title: 'Deep Breathing Exercise',
                instructions: [
                    'Sit comfortably with your back straight',
                    'Breathe in slowly through your nose for 4 counts',
                    'Hold your breath for 4 counts',
                    'Exhale slowly through your mouth for 6 counts',
                    'Repeat 5 times'
                ]
            },
            stretch: {
                title: 'Quick Stretch Routine',
                instructions: [
                    'Roll your shoulders backwards 5 times',
                    'Turn your head left and right slowly',
                    'Reach your arms up and stretch',
                    'Touch your toes (or as far as comfortable)',
                    'Take 3 deep breaths'
                ]
            }
        };
        
        const exercise = exercises[type];
        if (exercise) {
            Wellness.showExerciseModal(exercise);
        }
    },

    showExerciseModal: (exercise) => {
        const modal = $(`
            <div class="modal fade" id="exerciseModal" tabindex="-1">
                <div class="modal-dialog">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title">${exercise.title}</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <ol>
                                ${exercise.instructions.map(instruction => `<li>${instruction}</li>`).join('')}
                            </ol>
                            <div class="text-center mt-3">
                                <button class="btn btn-success" id="complete-exercise">I'm Done!</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `);
        
        $('body').append(modal);
        modal.modal('show');
        
        modal.on('hidden.bs.modal', function() {
            modal.remove();
        });
        
        $('#complete-exercise').click(() => {
            AppState.user.focusCoins += 5;
            Utils.showAchievement('Wellness Break Complete!', '+5 focus coins earned');
            Dashboard.updateStats();
            modal.modal('hide');
        });
    },

    recordMood: (mood) => {
        AppState.analytics.moodData.push({
            mood: mood,
            date: Date.now()
        });
        Utils.saveToLocalStorage();
        
        Utils.showAchievement('Mood Recorded!', 'Thank you for sharing how you feel');
    }
};

// Navigation Module
const Navigation = {
    init: () => {
        Navigation.bindEvents();
        Navigation.showSection('dashboard');
    },

    bindEvents: () => {
        $('.nav-link').click(function(e) {
            e.preventDefault();
            const section = $(this).data('section');
            if (section) {
                Navigation.showSection(section);
                $('.nav-link').removeClass('active');
                $(this).addClass('active');
            }
        });
    },

    showSection: (sectionId) => {
        $('.content-section').removeClass('active');
        $(`#${sectionId}`).addClass('active');
        
        // Initialize section-specific functionality
        switch(sectionId) {
            case 'analytics':
                Analytics.init();
                break;
            case 'office-builder':
                Office.init();
                break;
            case 'goal-tree':
                Trees.init();
                break;
            case 'team-mode':
                Team.init();
                break;
            case 'marketplace':
                Marketplace.init();
                break;
        }
    }
};

// Event Handlers
$(document).ready(() => {
    // Load saved state
    Utils.loadFromLocalStorage();
    
    // Initialize modules
    Navigation.init();
    Dashboard.init();
    Wellness.init();
    
    // Timer controls
    $('#start-timer').click(() => {
        if (AppState.timer.currentTask) {
            Timer.start();
        } else {
            $('#current-task-input').focus().addClass('shake');
            setTimeout(() => $('#current-task-input').removeClass('shake'), 500);
        }
    });
    
    $('#pause-timer').click(Timer.pause);
    $('#reset-timer').click(Timer.reset);
    
    // Task setting
    $('#set-task').click(() => {
        const task = $('#current-task-input').val().trim();
        if (task) {
            Timer.setTask(task);
            $('#current-task-input').val('');
        }
    });
    
    $('#current-task-input').keypress((e) => {
        if (e.which === 13) {
            $('#set-task').click();
        }
    });
    
    // Modal handlers
    $('#start-focus-session').click(() => {
        const task = $('#modal-task-input').val().trim();
        const duration = parseInt($('#session-duration').val());
        
        if (task) {
            Timer.setTask(task);
            AppState.timer.originalTime = duration * 60;
            AppState.timer.currentTime = duration * 60;
            Timer.updateDisplay();
            
            $('#startFocusModal').modal('hide');
            Navigation.showSection('focus-timer');
            $('.nav-link[data-section="focus-timer"]').click();
        }
    });
    
    // Modal handlers for additional features
    $('#plant-tree-btn').click(() => {
        const goal = $('#tree-goal-input').val().trim();
        if (goal) {
            Trees.plantTree(goal);
            $('#tree-goal-input').val('');
            $('#plantTreeModal').modal('hide');
            Utils.showAchievement('Goal Tree Planted!', `"${goal}" tree is ready to grow`);
        }
    });
    
    $('#create-room-btn').click(() => {
        const name = $('#room-name-input').val().trim();
        const description = $('#room-description-input').val().trim();
        if (name && description) {
            Team.createRoom(name, description);
            $('#room-name-input').val('');
            $('#room-description-input').val('');
            $('#createRoomModal').modal('hide');
            Utils.showAchievement('Team Room Created!', `"${name}" is ready for collaboration`);
        }
    });
    
    $('#add-goal-btn').click(() => {
        const title = $('#goal-title-input').val().trim();
        const description = $('#goal-description-input').val().trim();
        if (title && description) {
            Team.addGoal(title, description);
            $('#goal-title-input').val('');
            $('#goal-description-input').val('');
            $('#addGoalModal').modal('hide');
            Utils.showAchievement('Team Goal Added!', `"${title}" goal is now on the wall`);
        }
    });
    
    // Deep Focus Mode
    $('#exit-focus-mode').click(() => {
        $('#focus-overlay').hide();
    });
    
    // Add deep focus mode toggle (optional feature)
    $(document).on('dblclick', '.timer-circle', () => {
        if (AppState.timer.isRunning) {
            $('#focus-overlay').show();
            $('#focus-overlay-task').text(AppState.timer.currentTask || 'Working...');
        }
    });
    
    // Auto-save every 30 seconds
    setInterval(Utils.saveToLocalStorage, 30000);
    
    // Initialize display
    Timer.updateDisplay();
    Timer.updateControls();
});

// Add some sample data for demo purposes
if (AppState.user.focusCoins === 0) {
    AppState.user.focusCoins = 150;
    AppState.user.focusStreak = 3;
    AppState.user.totalFocusTime = 480; // 8 hours
    AppState.user.completedSessions = 15;
    AppState.user.officeItems = 5;
    
    // Add sample trees
    AppState.trees = [
        { goal: 'Finish project proposal', growth: 12, plantedAt: Date.now() - 86400000 },
        { goal: 'Learn React hooks', growth: 8, plantedAt: Date.now() - 172800000 },
        { goal: 'Write documentation', growth: 20, plantedAt: Date.now() - 259200000 }
    ];
    
    // Add sample team room
    AppState.teamRooms = [
        {
            id: 1,
            name: 'Development Team',
            description: 'Frontend and backend developers focusing together',
            members: [
                { name: 'You', id: 'current-user' },
                { name: 'Alice', id: 'alice' },
                { name: 'Bob', id: 'bob' }
            ],
            totalFocusTime: 24,
            streak: 5,
            createdAt: Date.now() - 604800000
        }
    ];
    
    // Add sample goals
    AppState.goals = [
        {
            id: 1,
            title: 'Complete Sprint Tasks',
            description: 'Finish all assigned tasks for this sprint',
            completions: [
                { userId: 'alice', completedAt: Date.now() - 86400000 },
                { userId: 'bob', completedAt: Date.now() - 172800000 }
            ],
            createdAt: Date.now() - 604800000
        }
    ];
}

// React Components (if needed for more complex interactions)
const { useState, useEffect } = React;

// Focus Timer React Component (optional enhancement)
const FocusTimerComponent = () => {
    const [time, setTime] = useState(AppState.timer.currentTime);
    const [isRunning, setIsRunning] = useState(AppState.timer.isRunning);
    
    useEffect(() => {
        const interval = setInterval(() => {
            setTime(AppState.timer.currentTime);
            setIsRunning(AppState.timer.isRunning);
        }, 1000);
        
        return () => clearInterval(interval);
    }, []);
    
    return React.createElement('div', { className: 'react-timer' },
        React.createElement('div', { className: 'timer-display' },
            Utils.formatTime(time)
        ),
        React.createElement('div', { className: 'timer-status' },
            isRunning ? 'Running...' : 'Paused'
        )
    );
};

// Mount React components if needed
// ReactDOM.render(React.createElement(FocusTimerComponent), document.getElementById('react-timer-mount'));