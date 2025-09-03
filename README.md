# E-VAT Co-Pilot 📱

A comprehensive mobile application for small businesses in Ghana to manage VAT calculations, invoices, and tax compliance.

## 🎯 Overview

E-VAT Co-Pilot is a beginner-friendly, lightweight mobile app designed specifically for small businesses in Ghana. It helps traders and market women calculate VAT, generate invoices, track business insights, and stay compliant with Ghana Revenue Authority (GRA) requirements.

## 🚀 Features

### Phase 1: Smart VAT Calculator ✅
- Input field for amount
- Automatic 15% VAT calculation
- Display results in two boxes: VAT Amount & Total
- Error handling for invalid input
- Clean, intuitive interface

### Phase 2: Invoices & Records (Coming Soon)
- Generate invoices with business details
- Save invoice history locally
- Export invoices as PDF
- Search/filter invoices by customer or date

### Phase 3: Dashboard & Insights (Coming Soon)
- Total sales & VAT collected overview
- Simple bar/pie charts (daily, weekly, monthly)
- Top customers/items highlighting

### Phase 4: Language Integration (Coming Soon)
- English and Twi support
- Easy language switching in settings
- JSON translation files for easy expansion

### Phase 5: MoMo Payments (Coming Soon)
- MTN Mobile Money integration
- AT Money integration
- Telecel Cash integration
- Payment success/failure receipts

### Phase 6: GRA Compliance (Coming Soon)
- Connect to Ghana Revenue Authority system
- "Send to GRA" button for VAT invoice submission
- Submission confirmation

### Phase 7: AI Assistant (Coming Soon)
- In-app AI chatbot tax advisor
- Predictive insights for VAT calculations
- Smart reminders for filing deadlines

## 🎨 Design

- **Modern & Professional**: Clean interface inspired by mobile banking apps
- **Ghana-Inspired Colors**: Gold, Green, Black, White theme
- **Beginner-Friendly**: Simple, intuitive navigation
- **Responsive**: Works on both Android and iOS

## 🛠 Technology Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **Navigation**: React Navigation
- **Database**: SQLite (offline support)
- **Charts**: React Native Chart Kit
- **PDF Generation**: Expo Print
- **File System**: Expo File System

## 📱 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd EVATCoPilot
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on device/simulator**
   ```bash
   # For Android
   npm run android
   
   # For iOS (macOS only)
   npm run ios
   
   # For web
   npm run web
   ```

## 🏗 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── common/         # Basic components (Button, Card, Input)
│   ├── forms/          # Form components (VATCalculator)
│   └── charts/         # Chart components (for Phase 3)
├── constants/          # App constants (colors, theme)
├── navigation/         # Navigation configuration
├── screens/           # App screens
│   ├── Home/          # Home screen
│   ├── Calculator/    # VAT calculator screen
│   ├── Invoices/      # Invoice management (Phase 2)
│   ├── Dashboard/     # Business insights (Phase 3)
│   ├── Settings/      # App settings
│   └── AIAssistant/   # AI features (Phase 7)
├── services/          # Business logic services
├── translations/      # Language files
├── types/            # TypeScript type definitions
└── utils/            # Utility functions
```

## 🧪 Testing

### Current Phase (Phase 1)
The VAT Calculator is fully functional and ready for testing:

1. **Basic VAT Calculation**
   - Enter an amount (e.g., 1000)
   - Tap "Calculate VAT"
   - Verify VAT amount (150) and total (1150)

2. **Error Handling**
   - Try entering invalid amounts
   - Test empty input
   - Verify error messages appear

3. **Language Switching**
   - Go to Settings
   - Switch between English and Twi
   - Verify UI updates

### Testing Commands
```bash
# Run tests
npm test

# Run on specific platform
npm run android
npm run ios
npm run web
```

## 📋 Development Roadmap

### Phase 1: VAT Calculator ✅
- [x] Basic VAT calculation (15%)
- [x] Input validation
- [x] Error handling
- [x] Clean UI design
- [x] Language support (English/Twi)

### Phase 2: Invoices & Records 🔄
- [ ] Invoice generation form
- [ ] Local SQLite storage
- [ ] Invoice history view
- [ ] PDF export functionality
- [ ] Search and filter

### Phase 3: Dashboard & Insights 📊
- [ ] Sales statistics
- [ ] VAT collection tracking
- [ ] Chart visualizations
- [ ] Business insights

### Phase 4: Enhanced Language Support 🌍
- [ ] Complete Twi translations
- [ ] Language persistence
- [ ] Dynamic language switching

### Phase 5: Mobile Money Integration 💰
- [ ] MTN MoMo API integration
- [ ] AT Money integration
- [ ] Telecel Cash integration
- [ ] Payment flow

### Phase 6: GRA Compliance 📋
- [ ] GRA API integration
- [ ] VAT submission
- [ ] Compliance tracking

### Phase 7: AI Assistant 🤖
- [ ] AI chatbot integration
- [ ] Predictive analytics
- [ ] Smart reminders

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## 🙏 Acknowledgments

- Ghana Revenue Authority (GRA) for VAT guidelines
- React Native community for excellent tools
- Expo team for the amazing development platform

---

**Built with ❤️ for Ghanaian small businesses**
