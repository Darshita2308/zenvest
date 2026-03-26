/* ============================================
   ZENVEST - JAVASCRIPT FUNCTIONALITY
   Clean & Simple Version
   ============================================ */

// ============================================
// LOGIN PAGE FUNCTIONALITY
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');

    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const username = document.getElementById('username').value.trim();
            const password = document.getElementById('password').value.trim();
            const gender = document.getElementById('gender').value;

            // Validation
            if (!username || !password || !gender) {
                alert('Please fill in all fields');
                return;
            }

            // Store user data in localStorage
            localStorage.setItem('zenvest_username', username);
            localStorage.setItem('zenvest_gender', gender);
            localStorage.setItem('zenvest_logged_in', 'true');

            // Redirect to dashboard
            window.location.href = 'dashboard.html';
        });
    }
});

// ============================================
// SAMPLE DATA & VARIABLES
// ============================================

let spendingChart = null;
let trendChart = null;

const categoryIcons = {
    Food: '🍔',
    Shopping: '🛍️',
    Transport: '🚗',
    Entertainment: '🎮',
    Bills: '📋',
    Other: '💫'
};

// Sample expenses data (includes timestamp for consistency)
const sampleExpenses = [
    { category: 'Food', amount: 450, timestamp: Date.now() - 6*24*60*60*1000 },
    { category: 'Shopping', amount: 380, timestamp: Date.now() - 5*24*60*60*1000 },
    { category: 'Transport', amount: 520, timestamp: Date.now() - 4*24*60*60*1000 },
    { category: 'Entertainment', amount: 290, timestamp: Date.now() - 3*24*60*60*1000 },
    { category: 'Food', amount: 680, timestamp: Date.now() - 2*24*60*60*1000 },
    { category: 'Bills', amount: 920, timestamp: Date.now() - 24*60*60*1000 },
    { category: 'Other', amount: 410, timestamp: Date.now() }
];

let expensesData = [];
const DEFAULT_WEEKLY_DATA = [450, 380, 520, 290, 680, 920, 410];

// Get category totals
function getCategoryTotals() {
    const totals = {
        Food: 0,
        Shopping: 0,
        Transport: 0,
        Entertainment: 0,
        Bills: 0,
        Other: 0
    };

    sampleExpenses.forEach(expense => {
        if (totals.hasOwnProperty(expense.category)) {
            totals[expense.category] += expense.amount;
        }
    });

    return totals;
}

// Render category cards
function renderCategoryCards() {
    const container = document.getElementById('categoryCards');
    if (!container) return;

    const totals = getCategoryTotals();
    const entries = Object.entries(totals).sort((a, b) => b[1] - a[1]);

    container.innerHTML = entries.map(([category, amount]) => {
        const icon = categoryIcons[category] || '💡';
        return `<div class="category-card">
                    <span class="category-icon">${icon}</span>
                    <div class="category-info">
                        <p class="category-name">${category}</p>
                        <p class="category-amount">₹${amount.toLocaleString('en-IN')}</p>
                    </div>
                </div>`;
    }).join('');
}

// ============================================
// DASHBOARD PAGE FUNCTIONALITY
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    if (document.body.classList.contains('dashboard-page')) {
        const username = localStorage.getItem('zenvest_username');
        const gender = localStorage.getItem('zenvest_gender');
        const isLoggedIn = localStorage.getItem('zenvest_logged_in');

        // Redirect to login if not logged in
        if (!isLoggedIn || !username) {
            window.location.href = 'index.html';
            return;
        }

        // Set personalized greeting in header
        const userGreeting = document.getElementById('userGreeting');
        if (userGreeting) {
            if (gender === 'Male') {
                userGreeting.textContent = 'Welcome, Batman 🦇';
            } else if (gender === 'Female') {
                userGreeting.textContent = 'Welcome, Girlypop 💅';
            } else {
                userGreeting.textContent = `Welcome, ${username}!`;
            }
        }

        // Set hero greeting
        const heroGreeting = document.getElementById('heroGreeting');
        if (heroGreeting) {
            if (gender === 'Male') {
                heroGreeting.textContent = 'Hey Batman 🦇';
            } else if (gender === 'Female') {
                heroGreeting.textContent = 'Hey Girlypop 💅';
            } else {
                heroGreeting.textContent = `Hey ${username}! 👋`;
            }
        }

        // Initialize charts
        initializeChart();
        initializeLineChart();
        renderCategoryCards();
    }
});

// ============================================
// LOGOUT FUNCTIONALITY
// ============================================

function logout() {
    localStorage.removeItem('zenvest_username');
    localStorage.removeItem('zenvest_gender');
    localStorage.removeItem('zenvest_logged_in');
    window.location.href = 'index.html';
}

// ============================================
// MODAL FUNCTIONALITY
// ============================================

function openAddExpenseModal() {
    const modal = document.getElementById('expenseModal');
    if (modal) {
        modal.classList.add('active');
    }
}

function closeAddExpenseModal() {
    const modal = document.getElementById('expenseModal');
    if (modal) {
        modal.classList.remove('active');
    }
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('expenseModal');
    if (modal && event.target === modal) {
        closeAddExpenseModal();
    }
});

// ============================================
// CHART INITIALIZATION
// ============================================

function initializeChart() {
    const ctx = document.getElementById('spendingChart');
    if (!ctx) return;

    if (spendingChart) {
        spendingChart.destroy();
    }

    const categories = ['Food', 'Shopping', 'Transport', 'Entertainment', 'Bills', 'Other'];
    const totals = getCategoryTotals();
    const data = categories.map(cat => totals[cat] || 0);
    const totalSpent = data.reduce((a, b) => a + b, 0);

    const colors = ['#FF8906', '#7F5AF0', '#2CB67D', '#FFD803', '#FF5D73', '#00D4FF'];

    spendingChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: categories,
            datasets: [{
                data: data,
                backgroundColor: colors,
                borderColor: '#ffffff',
                borderWidth: 3,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '60%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        font: {
                            family: "'Poppins', sans-serif",
                            size: 12,
                            weight: '500'
                        },
                        color: '#1f2937',
                        padding: 15,
                        usePointStyle: true
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function (context) {
                            const value = context.parsed;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((value / total) * 100).toFixed(1);
                            return `${context.label}: ₹${value} (${percentage}%)`;
                        }
                    }
                }
            }
        },
        plugins: [{
            id: 'textCenter',
            beforeDraw(chart) {
                const { width, height, ctx } = chart;
                ctx.restore();
                
                const fontSize = (height / 200).toFixed(2);
                ctx.font = `bold ${fontSize * 15}px Poppins, sans-serif`;
                ctx.textBaseline = 'middle';
                ctx.textAlign = 'center';
                ctx.fillStyle = '#1e293b';
                
                ctx.fillText('₹' + totalSpent.toLocaleString('en-IN'), width / 2, height / 2 - 10);
                
                ctx.font = `${fontSize * 8}px Poppins, sans-serif`;
                ctx.fillStyle = '#64748b';
                ctx.fillText('Total Spent', width / 2, height / 2 + 15);
                
                ctx.save();
            }
        }]
    });
}

// Initialize Line Chart
function initializeLineChart() {
    const ctx = document.getElementById('expenseTrendChart');
    if (!ctx) return;

    if (trendChart) {
        trendChart.destroy();
    }

    const weeklyData = [500, 800, 400, 900, 600, 1200, 700];

    trendChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Daily Expenses',
                data: weeklyData,
                borderColor: '#8b5cf6',
                backgroundColor: 'rgba(139, 92, 246, 0.08)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointRadius: 6,
                pointBackgroundColor: '#8b5cf6',
                pointBorderColor: '#ffffff',
                pointBorderWidth: 2,
                pointHoverRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: {
                        font: {
                            family: "'Poppins', sans-serif",
                            size: 12,
                            weight: '500'
                        },
                        color: '#1f2937'
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function (context) {
                            return '₹' + context.parsed.y;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function (value) {
                            return '₹' + value;
                        }
                    }
                }
            }
        }
    });
}

// ============================================
// SMOOTH SCROLL ANIMATIONS
// ============================================

// ============================================
// ADVANCED ALERTS & WARNINGS SYSTEM
// ============================================

const alertsSystem = {
    alerts: [],
    thresholds: {
        critical: 90,  // 90% of budget
        warning: 70,   // 70% of budget
        info: 50       // 50% of budget
    },

    generateAlert: function(type, message, severity = 'warning') {
        const alert = {
            id: Date.now(),
            type: type,
            message: message,
            severity: severity, // 'critical', 'warning', 'info'
            timestamp: new Date(),
            dismissed: false
        };
        this.alerts.push(alert);
        this.displayAlert(alert);
        return alert.id;
    },

    checkOverspending: function(category, spent, budget) {
        const percentage = (spent / budget) * 100;
        
        if (percentage >= this.thresholds.critical) {
            return this.generateAlert(
                'OVERSPENDING_CRITICAL',
                `🚨 CRITICAL: ${category} spending is ${Math.round(percentage)}% of budget! You're overspending by ₹${Math.round(spent - budget)}.`,
                'critical'
            );
        } else if (percentage >= this.thresholds.warning) {
            return this.generateAlert(
                'OVERSPENDING_WARNING',
                `⚠️ WARNING: ${category} spending is ${Math.round(percentage)}% of budget. Be careful!`,
                'warning'
            );
        }
        return null;
    },

    displayAlert: function(alert) {
        const container = document.getElementById('alertsContainer') || this.createAlertContainer();
        const alertEl = document.createElement('div');
        alertEl.className = `alert-notification alert-${alert.severity}`;
        alertEl.id = `alert-${alert.id}`;
        alertEl.innerHTML = `
            <div class="alert-content">
                <p class="alert-message">${alert.message}</p>
                <button class="alert-dismiss" onclick="alertsSystem.dismissAlert(${alert.id})">✕</button>
            </div>
        `;
        container.appendChild(alertEl);
        
        setTimeout(() => {
            if (!alert.dismissed) this.dismissAlert(alert.id);
        }, 8000);
    },

    dismissAlert: function(id) {
        const alert = this.alerts.find(a => a.id === id);
        if (alert) alert.dismissed = true;
        const el = document.getElementById(`alert-${id}`);
        if (el) el.remove();
    },

    createAlertContainer: function() {
        const container = document.createElement('div');
        container.id = 'alertsContainer';
        container.className = 'alerts-container';
        document.body.insertBefore(container, document.body.firstChild);
        return container;
    }
};

// ============================================
// AI-DRIVEN RECOMMENDATIONS ENGINE
// ============================================

const aiRecommendations = {
    recommendations: [],

    generateRecommendations: function(categoryTotals, dailySpending, monthlySpending, gender) {
        this.recommendations = [];

        // Analyze spending patterns
        const topCategory = Object.entries(categoryTotals).reduce((a, b) => a[1] > b[1] ? a : b);
        
        // Rec 1: Category analysis
        if (topCategory[1] > 2000) {
            this.recommendations.push({
                id: Date.now() + 1,
                title: `Reduce ${topCategory[0]} Spending`,
                icon: '💰',
                description: `You're spending ₹${topCategory[1]} on ${topCategory[0]}. Try cutting it by 20%!`,
                savings: Math.round(topCategory[1] * 0.2),
                action: 'Set spending limit'
            });
        }

        // Rec 2: Daily limit
        if (dailySpending > 1500) {
            this.recommendations.push({
                id: Date.now() + 2,
                title: 'Stay Within Daily Limit',
                icon: '📅',
                description: `Your daily spending is ₹${dailySpending}. Try keeping it under ₹1000.`,
                savings: Math.round(dailySpending - 1000),
                action: 'Track daily'
            });
        }

        // Rec 3: Monthly budget
        if (monthlySpending > 40000) {
            this.recommendations.push({
                id: Date.now() + 3,
                title: 'Monthly Budget Alert',
                icon: '📊',
                description: `Monthly spending is ₹${monthlySpending}. Budget is ₹50000. You have ₹${50000 - monthlySpending} left.`,
                savings: 0,
                action: 'Plan ahead'
            });
        }

        // Rec 4: Smart saving
        const savingsPotential = Object.entries(categoryTotals)
            .filter(([cat, amt]) => cat !== 'Bills')
            .reduce((sum, [cat, amt]) => sum + Math.round(amt * 0.15), 0);
        
        if (savingsPotential > 500) {
            this.recommendations.push({
                id: Date.now() + 4,
                title: '💡 Smart Savings Tip',
                icon: '🎯',
                description: `You could save ₹${savingsPotential} by cutting discretionary spending by 15%!`,
                savings: savingsPotential,
                action: 'Start saving'
            });
        }

        // Rec 5: Personalized motivation
        const motivationMessages = {
            Male: [
                '🚀 Batman, you\'re crushing your finance goals!',
                '💪 Batman, keep this momentum going!',
                '🎯 Batman, let\'s save some serious money!'
            ],
            Female: [
                '✨ Girlypop, you\'re a financial boss!',
                '💅 Girlypop, keep slaying those budgets!',
                '🌟 Girlypop, you\'re making smart choices!'
            ]
        };

        const msgIndex = Math.floor(Math.random() * 3);
        const motivationalMsg = (motivationMessages[gender] || motivationMessages['Male'])[msgIndex];
        
        this.recommendations.push({
            id: Date.now() + 5,
            title: 'Motivational Boost',
            icon: '🌟',
            description: motivationalMsg,
            savings: 0,
            action: 'Keep it up'
        });

        return this.recommendations;
    },

    displayRecommendations: function() {
        const container = document.getElementById('aiRecommendationsContainer');
        if (!container) return;

        container.innerHTML = this.recommendations
            .slice(0, 3)
            .map(rec => `
                <div class="recommendation-card">
                    <div class="rec-header">
                        <span class="rec-icon">${rec.icon}</span>
                        <h4>${rec.title}</h4>
                    </div>
                    <p class="rec-description">${rec.description}</p>
                    ${rec.savings > 0 ? `<p class="rec-savings">💸 Potential savings: ₹${rec.savings}</p>` : ''}
                    <button class="rec-action-btn" onclick="aiRecommendations.actOnRecommendation('${rec.action}')">${rec.action}</button>
                </div>
            `).join('');
    },

    actOnRecommendation: function(action) {
        alertsSystem.generateAlert('RECOMMENDATION_ACTION', `✅ Action started: ${action}`, 'info');
    }
};

// ============================================
// GOAL-BASED PROGRESS TRACKING
// ============================================

const goalTracker = {
    goals: JSON.parse(localStorage.getItem('zenvest_goals')) || [
        { id: 1, name: 'Monthly Savings', target: 10000, current: 0, deadline: 'Monthly', icon: '🎯' },
        { id: 2, name: 'Emergency Fund', target: 50000, current: 0, deadline: 'Ongoing', icon: '🛡️' },
        { id: 3, name: 'Vacation Fund', target: 25000, current: 0, deadline: '6 Months', icon: '✈️' }
    ],

    saveGoals: function() {
        localStorage.setItem('zenvest_goals', JSON.stringify(this.goals));
    },

    updateGoal: function(goalId, amountAdded) {
        const goal = this.goals.find(g => g.id === goalId);
        if (goal) {
            goal.current += amountAdded;
            this.saveGoals();
            this.checkGoalProgress(goal);
            return goal;
        }
    },

    checkGoalProgress: function(goal) {
        const percentage = (goal.current / goal.target) * 100;
        
        if (percentage >= 100) {
            alertsSystem.generateAlert(
                'GOAL_ACHIEVED',
                `🎉 Congratulations! You've completed the goal: ${goal.name}!`,
                'info'
            );
        } else if (percentage >= 75) {
            alertsSystem.generateAlert(
                'GOAL_MILESTONE',
                `🌟 You're ${Math.round(percentage)}% towards your goal: ${goal.name}!`,
                'info'
            );
        }
    },

    displayGoals: function() {
        const container = document.getElementById('goalsContainer');
        if (!container) return;

        container.innerHTML = this.goals.map(goal => {
            const percentage = Math.min(100, (goal.current / goal.target) * 100);
            return `
                <div class="goal-card">
                    <div class="goal-header">
                        <span class="goal-icon">${goal.icon}</span>
                        <div class="goal-info">
                            <h4>${goal.name}</h4>
                            <p class="goal-deadline">${goal.deadline}</p>
                        </div>
                    </div>
                    <div class="goal-progress">
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${percentage}%"></div>
                        </div>
                        <p class="progress-text">₹${goal.current.toLocaleString('en-IN')} / ₹${goal.target.toLocaleString('en-IN')} (${Math.round(percentage)}%)</p>
                    </div>
                    <button class="goal-action-btn" onclick="goalTracker.updateGoal(${goal.id}, 1000)">Add ₹1000</button>
                </div>
            `;
        }).join('');
    }
};

// ============================================
// ACTIONABLE INSIGHTS GENERATOR
// ============================================

const insightsEngine = {
    insights: [],

    generateInsights: function(categoryTotals, dailySpending, monthlySpending, weekData) {
        this.insights = [];

        // Insight 1: Spending trend
        const thisWeekTotal = weekData.reduce((a, b) => a + b, 0);
        const avgDaily = thisWeekTotal / 7;
        
        if (thisWeekTotal > 4000) {
            this.insights.push({
                type: 'trend',
                emoji: '📈',
                title: 'High Spending Week',
                message: `Your spending this week is ₹${thisWeekTotal}, averaging ₹${Math.round(avgDaily)}/day`,
                actionText: 'View weekly breakdown',
                priority: 'medium'
            });
        }

        // Insight 2: Category dominance
        const categories = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]);
        const topSpending = (categories[0][1] / Object.values(categoryTotals).reduce((a, b) => a + b)) * 100;
        
        if (topSpending > 40) {
            this.insights.push({
                type: 'category',
                emoji: '📊',
                title: `${categories[0][0]} Dominates Spending`,
                message: `${categories[0][0]} accounts for ${Math.round(topSpending)}% of your total spending`,
                actionText: 'Optimize category',
                priority: 'high'
            });
        }

        // Insight 3: Budget health
        if (monthlySpending < 30000) {
            this.insights.push({
                type: 'positive',
                emoji: '✅',
                title: 'Healthy Budget Status',
                message: `You're only ${Math.round((monthlySpending / 50000) * 100)}% through your monthly budget!`,
                actionText: 'Maintain pace',
                priority: 'low'
            });
        }

        // Insight 4: Recurring pattern
        const lastThreeDays = weekData.slice(-3);
        const avgLastThree = lastThreeDays.reduce((a, b) => a + b, 0) / 3;
        
        if (avgLastThree > 1000) {
            this.insights.push({
                type: 'warning',
                emoji: '⚡',
                title: 'Recent Spending Surge',
                message: `Your last 3 days average ₹${Math.round(avgLastThree)}/day. That's higher than usual!`,
                actionText: 'Slow down spending',
                priority: 'high'
            });
        }

        return this.insights;
    },

    displayInsights: function() {
        const container = document.getElementById('actionableInsightsContainer');
        if (!container) return;

        const prioritizedInsights = this.insights.sort((a, b) => {
            const priorityOrder = { high: 1, medium: 2, low: 3 };
            return priorityOrder[a.priority] - priorityOrder[b.priority];
        });

        container.innerHTML = prioritizedInsights
            .slice(0, 3)
            .map(insight => `
                <div class="insight-item insight-${insight.priority}">
                    <div class="insight-header">
                        <span class="insight-emoji">${insight.emoji}</span>
                        <h4>${insight.title}</h4>
                    </div>
                    <p class="insight-message">${insight.message}</p>
                    <button class="insight-action-btn" onclick="insightsEngine.actOnInsight('${insight.actionText}')">${insight.actionText} →</button>
                </div>
            `).join('');
    },

    actOnInsight: function(action) {
        alertsSystem.generateAlert('INSIGHT_ACTION', `📌 Action: ${action}`, 'info');
    }
};

// ============================================
// UNIFIED SYSTEM INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    if (document.body.classList.contains('dashboard-page')) {
        // Initialize all systems after 1 second
        setTimeout(() => {
            const categoryTotals = getCategoryTotals();
            const totalExpenses = Object.values(categoryTotals).reduce((a, b) => a + b, 0);
            const gender = localStorage.getItem('zenvest_gender');
            
            // Generate and display recommendations
            aiRecommendations.generateRecommendations(categoryTotals, 800, totalExpenses, gender);
            aiRecommendations.displayRecommendations();
            
            // Display goals
            goalTracker.displayGoals();
            
            // Generate and display insights
            const weeklyData = [500, 800, 400, 900, 600, 1200, 700];
            insightsEngine.generateInsights(categoryTotals, 800, totalExpenses, weeklyData);
            insightsEngine.displayInsights();
            
            // Check for overspending
            Object.entries(categoryTotals).forEach(([category, amount]) => {
                const budgetLimit = category === 'Food' ? 2000 : category === 'Shopping' ? 3000 : 2000;
                if (amount > budgetLimit) {
                    alertsSystem.checkOverspending(category, amount, budgetLimit);
                }
            });
        }, 500);
    }
});

// ============================================
// SMOOTH SCROLL ANIMATIONS
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    const cards = document.querySelectorAll('.stat-card, .day-card, .insight-item, .overview-card, .category-card, .recommendation-card, .goal-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.5s ease';
        observer.observe(card);
    });
});
