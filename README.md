# FocusBuilder - Grow Your Focus, Build Your World

A gamified productivity and focus application that helps employees stay focused, avoid distractions, and feel rewarded while working. Build virtual offices, grow goal trees, and collaborate with team members in a unique and engaging way.

## 🌟 Features

### 🕐 Focus Timer (Pomodoro Style)
- **25-minute focus sessions** with 5-minute breaks
- **Customizable durations** (25 min, 45 min, 1 hour)
- **Task tracking** - Set what you're working on before starting
- **Visual timer** with animated progress circle
- **Audio notifications** when sessions complete
- **Deep Focus Mode** - Double-click timer for distraction-free environment

### 🏗️ Virtual Office Builder
- **Build your workspace** - Every focus session adds new office items
- **24-slot office grid** that fills up as you focus
- **Random items** include desks, chairs, plants, coffee machines, and more
- **Visual progress** of your growing virtual workspace
- **Unlockable premium items** through the marketplace

### 🌳 Goal Tree Room
- **Plant goal trees** with specific objectives
- **Trees grow** with each completed focus session
- **Visual progress tracking** (Growth: 0/20)
- **Color changes** as trees mature
- **Completion rewards** - 100 focus coins when trees fully grow
- **Multiple trees** - Plant up to 10 goal trees

### 👥 Team Focus Mode
- **Create team rooms** for collaborative focus
- **Real-time member tracking** with avatars
- **Team statistics** showing total focus time and streaks
- **Goal Wall** - Shared team objectives with completion badges
- **Team achievements** and motivation

### 📊 Analytics & Insights
- **Focus time trends** with interactive charts
- **Productivity insights** showing best focus times
- **Weekly progress tracking** with percentage completion
- **Mood tracking** with emoji scale (😫 to 😄)
- **Session statistics** including average duration

### 🪙 Focus Coins Marketplace
- **Earn coins** during focus sessions (10 coins per 5 minutes)
- **Four categories** of items:
  - **Office Items**: Desks, chairs, coffee machines (30-100 coins)
  - **Tree Themes**: Cherry blossom, palm trees, pine trees (70-120 coins)
  - **Backgrounds**: Ocean view, mountains, city skyline (110-150 coins)
  - **Special Badges**: Focus Master, Night Owl, Early Bird (180-200 coins)

### 🧘 Wellness Corner
- **Deep breathing exercises** with guided instructions
- **Quick stretch routines** for physical wellness
- **Wellness rewards** - Earn 5 focus coins for completing exercises
- **Mood tracking** to monitor emotional well-being

### 🏆 Gamification Elements
- **Focus coins** earned through productive sessions
- **Focus streaks** for consecutive days of productivity
- **Achievement popups** for milestones and completions
- **Badges and rewards** for different accomplishments
- **Progress circles** showing daily goal completion
- **Level system** (foundation for future updates)

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No server setup required - runs entirely in the browser

### Installation
1. **Download** all files to a local directory
2. **Open** `index.html` in your web browser
3. **Start** using the app immediately - no configuration needed

### First Steps
1. **Set a task** in the Focus Timer section
2. **Start your first session** (25 minutes recommended)
3. **Watch your office grow** as you complete sessions
4. **Plant your first goal tree** with a specific objective
5. **Explore the marketplace** and spend your earned coins

## 💻 Technology Stack

### Frontend Framework
- **HTML5** - Semantic markup and structure
- **CSS3** - Modern styling with gradients, animations, and responsive design
- **Bootstrap 5** - Responsive grid system and components
- **JavaScript ES6+** - Modern JavaScript features and modules

### Libraries & APIs
- **jQuery 3.7** - DOM manipulation and event handling
- **React 18** - Optional components for enhanced interactivity
- **Chart.js** - Interactive charts for analytics
- **Font Awesome 6** - Icon library for UI elements
- **Google Fonts** - Poppins font family for typography

### Browser APIs
- **Local Storage** - Persistent data storage
- **Web Audio API** - Notification sounds
- **CSS Custom Properties** - Dynamic theming
- **Intersection Observer** - Smooth animations (future enhancement)

## 🎨 Design Philosophy

### Visual Design
- **Glassmorphism effects** with backdrop blur and transparency
- **Gradient backgrounds** for modern, engaging appearance
- **Smooth animations** and hover effects throughout
- **Responsive design** that works on all device sizes
- **Color psychology** - Calming blues and energizing gradients

### User Experience
- **Intuitive navigation** with clear section indicators
- **Immediate feedback** through animations and notifications
- **Progressive disclosure** - Features unlock as users engage
- **Accessibility** considerations with proper contrast and focus states

## 🔧 Customization

### Modifying Colors
Edit the CSS custom properties in `styles.css`:
```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    /* Modify other colors as needed */
}
```

### Adding New Office Items
Extend the `availableItems` array in `script.js`:
```javascript
const availableItems = [
    { name: 'Your Item', icon: 'fas fa-icon-name' },
    // Add more items here
];
```

### Customizing Timer Durations
Modify the session duration options in the modal:
```html
<option value="15">15 minutes (Quick Focus)</option>
<option value="30">30 minutes (Extended)</option>
```

## 📱 Responsive Features

### Mobile Optimization
- **Touch-friendly** buttons and interactions
- **Responsive grid** layouts that adapt to screen size
- **Optimized typography** for mobile reading
- **Gesture support** for navigation

### Cross-Browser Compatibility
- **Modern browsers** with ES6+ support
- **Fallbacks** for older browsers where possible
- **Progressive enhancement** approach

## 🎯 Use Cases

### Individual Productivity
- **Freelancers** tracking project work
- **Students** studying for exams
- **Writers** maintaining writing sessions
- **Developers** coding with focused blocks

### Team Environments
- **Remote teams** staying connected during focus time
- **Coworking spaces** gamifying productivity
- **Study groups** working together virtually
- **Corporate teams** building focus habits

## 🛠️ Development

### File Structure
```
FocusBuilder/
├── index.html          # Main application HTML
├── styles.css          # All styling and animations
├── script.js           # Application logic and functionality
└── README.md          # Documentation (this file)
```

### Key Components
- **AppState** - Central state management object
- **Timer Module** - Pomodoro timer functionality
- **Office Module** - Virtual workspace building
- **Trees Module** - Goal tree management
- **Team Module** - Collaborative features
- **Analytics Module** - Data visualization
- **Marketplace Module** - Coin-based purchases

## 🚀 Future Enhancements

### Planned Features
- **Cloud sync** for cross-device data
- **Real multiplayer** team rooms
- **Advanced analytics** with machine learning insights
- **Mobile app** versions for iOS and Android
- **Integration** with calendar and task management tools
- **Customizable themes** and seasonal events
- **Advanced gamification** with leaderboards and competitions

### Contributing
This project is designed as a standalone application. For modifications:
1. **Fork** the project
2. **Create** feature branches
3. **Test** thoroughly across browsers
4. **Document** any new features

## 📄 License

This project is provided as-is for educational and personal use. Feel free to modify and distribute according to your needs.

## 🤝 Support

For questions or suggestions about FocusBuilder:
- Review the code comments for implementation details
- Check browser console for any error messages
- Ensure JavaScript is enabled in your browser

---

**Start building your focus today with FocusBuilder!** 🏗️✨

*Tagline: Grow your focus. Build your world*