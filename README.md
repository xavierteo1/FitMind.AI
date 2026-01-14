# FitMind.AI 💪

Your always-on AI gym trainer that builds personalized workouts, tracks progress, and keeps you motivated—anytime, anywhere.

## Project Overview

FitMind.AI empowers young adults to build healthy fitness habits without the high cost of personal trainers. Using AI-driven workout planning, progress tracking, and real-time chat support, the platform makes strength training more accessible, personalized, and engaging.

## Features

🤖 **AI-Powered Workouts** - Custom routines generated based on goals, equipment, and fitness level

📊 **Progress Tracking** - Real-time analytics and visual charts to monitor strength gains

💬 **24/7 AI Support** - Instant form corrections and motivational guidance

🎯 **Goal Alignment** - Personalized plans aligned with fitness objectives

## Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Primary (Electric Cyan) | `#00D4FF` | Buttons, Links, Accents |
| Secondary (Deep Navy) | `#1A1A2E` | Text, Headers, Backgrounds |
| Accent (Vibrant Orange) | `#FF6B35` | Highlights, Progress Indicators |
| Success (Fresh Green) | `#00D965` | Achievements, Milestones |
| Neutral (Off-white) | `#F5F5F7` | Backgrounds, Cards |

## Project Structure

```
FitMind.AI/
├── index.html           # HTML5 boilerplate with semantic markup
├── css/
│   └── styles.css       # Complete styling with CSS variables & responsive design
├── js/
│   └── app.js           # Core application logic
├── README.md            # Project documentation
├── .gitignore           # Git ignore rules
└── .vscode-settings.json # Live Server & editor configuration
```

## JavaScript Features Implemented

### ✅ Core Functionality
- **Dynamic Navigation** - Mobile-responsive hamburger menu with smooth transitions
- **Modal Management** - User signup with email validation and confirmation modal
- **Local Storage** - Persist user preferences and workout history
- **Service Worker Ready** - Progressive Web App foundation
- **Performance Monitoring** - LCP and FID tracking
- **Event Tracking** - Built-in analytics integration points
- **Smooth Scrolling** - Anchor link navigation with smooth scroll behavior

### ✅ Advanced Features
- **Intersection Observer** - Lazy load animations for elements
- **Keyboard Navigation** - Escape key handling, focus management
- **Accessibility** - ARIA labels, semantic HTML, keyboard support
- **Error Handling** - Try-catch blocks for robust error management
- **Mock AI Generation** - Simulated workout plan creation

## Getting Started

### Installation

1. **Clone or download the project**
   ```bash
   git clone <repository-url>
   cd FitMind.AI
   ```

2. **Install Live Server Extension** (if using VS Code)
   - Open VS Code Extensions Marketplace
   - Search for "Live Server" by Ritwick Dey
   - Click Install

3. **Start Local Development Server**
   - Right-click `index.html`
   - Select "Open with Live Server"
   - Or use keyboard shortcut `Alt+L Alt+O`

### Using Live Server

The project includes `.vscode-settings.json` configuration for Live Server:
- **Port**: 5500
- **Root**: `/` (project root)
- **Auto-reload**: Enabled on file save

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Android)

## Key UX Design Principles

### 1. Accessibility First
- WCAG 2.1 AA compliance
- Semantic HTML structure
- ARIA labels and landmarks
- Keyboard navigation support
- Color contrast ratio ≥ 4.5:1

### 2. Mobile-First Design
- Responsive grid layouts
- Touch-friendly button sizes (min 44x44px)
- Flexible typography
- Mobile-optimized navigation

### 3. Progressive Disclosure
- Simplified onboarding flow
- Advanced features revealed gradually
- Clear call-to-actions (CTAs)
- Minimal cognitive load

### 4. Motivational Feedback
- Success animations
- Progress indicators
- Celebratory modals
- Visual confirmation of actions

### 5. Performance Optimization
- Lazy loading ready
- Optimized images (recommend WebP)
- CSS-only animations (no JavaScript required)
- Service Worker foundation for offline support

## Development Workflow

### Adding Features

1. **HTML** - Add semantic elements in `index.html`
2. **CSS** - Use CSS variables from `:root` in `styles.css`
3. **JavaScript** - Add event listeners in `setupEventListeners()` function

### Testing

- **Chrome DevTools** - F12 for debugging
- **Responsive Design Mode** - Ctrl+Shift+M to test mobile
- **Accessibility** - Use axe DevTools extension
- **Performance** - Check Lighthouse scores

### Git Workflow

```bash
# Initialize git (if not already done)
git init

# Check status
git status

# Stage changes
git add .

# Commit
git commit -m "feat: add feature description"

# Push to remote
git push origin main
```

## Customization Guide

### Changing Colors

Edit CSS variables in `css/styles.css`:

```css
:root {
    --color-primary: #00D4FF;
    --color-accent: #FF6B35;
    /* ... other colors */
}
```

### Adding New Sections

1. Add HTML structure in `index.html`
2. Create styles in `css/styles.css` (follow BEM naming)
3. Add interactivity in `js/app.js`

### Deploying

Recommended platforms:
- **Vercel** - `vercel.com` (recommended for performance)
- **Netlify** - `netlify.com`
- **GitHub Pages** - Free hosting
- **Firebase Hosting** - Google's platform

## API Integration Points

The application is structured to easily integrate with:

- **Backend API** - Create endpoints for workout generation
- **User Authentication** - Replace prompt() with proper auth
- **Database** - Store user profiles and progress
- **Analytics** - Google Analytics, Mixpanel, Amplitude
- **Email Service** - SendGrid, Mailgun for notifications

## Performance Tips

1. **Images** - Optimize with tools like TinyPNG
2. **Fonts** - Currently using Google Fonts (already optimized)
3. **Code Splitting** - Separate chunks for different features
4. **Caching** - Use Service Worker for offline support
5. **CDN** - Deploy static assets to CDN for faster delivery

## Security Considerations

- Sanitize user inputs before storing
- Use HTTPS for production
- Implement CSRF protection
- Keep dependencies updated
- Use environment variables for sensitive data

## Future Enhancements

- [ ] Backend API integration
- [ ] User authentication system
- [ ] Real AI workout generation
- [ ] Progress tracking dashboard
- [ ] Video form guides
- [ ] Social features (leaderboards, challenges)
- [ ] Native mobile app
- [ ] Wearable integration
- [ ] Nutrition tracking
- [ ] Community forum

## Troubleshooting

### Live Server Not Starting
- Ensure port 5500 is not in use
- Check firewall settings
- Try restarting VS Code

### Styles Not Updating
- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh (Ctrl+Shift+R)
- Check CSS file path in HTML

### JavaScript Not Working
- Open DevTools Console (F12) for errors
- Check script tag placement (should be before `</body>`)
- Verify file paths

## Resources

- [MDN Web Docs](https://developer.mozilla.org)
- [Can I Use](https://caniuse.com) - Browser compatibility
- [CSS-Tricks](https://css-tricks.com) - CSS guides
- [Web Accessibility Initiative](https://www.w3.org/WAI/)

## License

This project is open source and available under the MIT License.

## Support

For issues or feature requests, please create an issue in the repository.

---

**Made with 💪 by the FitMind.AI Team**
