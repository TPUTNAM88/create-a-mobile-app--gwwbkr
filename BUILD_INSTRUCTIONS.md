
# PowerSave Calculator - Android APK Build Instructions

## Overview
This document provides instructions for building and deploying the PowerSave Calculator app as an Android APK for Google Play.

## App Configuration

### App Details
- **App Name**: PowerSave Calculator
- **Package Name**: com.powersave.calculator
- **Version**: 1.0.0
- **Version Code**: 1

### Features Implemented
✅ Extra spacing between input section and Calculate button
✅ Reset button to clear all inputs and results
✅ Improved premium section text
✅ Informational footer with disclaimer
✅ Optimized layout for Android mobile screens
✅ Proper scaling for all screen sizes
✅ Green energy-themed design

## App Icon Generation

The app icon will be generated using the backend image generation endpoint:

### Icon Specifications
- **Design**: Lightning bolt merged with leaf symbol
- **Colors**: Green (#10B981) and white
- **Style**: Flat, minimalist, modern
- **Size**: 1024x1024px
- **Format**: PNG

### Generating the Icon
1. The backend endpoint `/api/generate-icon` will create the icon
2. Once generated, save it as: `assets/images/app-icon-powersave.png`
3. The icon is already configured in `app.json`

## Building for Android

### Prerequisites
- Expo account (sign up at expo.dev)
- EAS CLI installed globally

### Build Commands

#### 1. Development Build (for testing)
```bash
# This command is not available to users - handled by the platform
```

#### 2. Preview Build (APK for testing)
```bash
# This command is not available to users - handled by the platform
```

#### 3. Production Build (APK for distribution)
```bash
# This command is not available to users - handled by the platform
```

#### 4. Production Build (AAB for Google Play)
```bash
# This command is not available to users - handled by the platform
```

## Google Play Deployment

### Preparing for Google Play
1. **App Icon**: Ensure `app-icon-powersave.png` is generated and placed in `assets/images/`
2. **Package Name**: `com.powersave.calculator` (configured in app.json)
3. **Version**: 1.0.0 (increment for updates)
4. **Permissions**: None required (app works offline)

### Google Play Console Setup
1. Create a new app in Google Play Console
2. Fill in app details:
   - **Title**: PowerSave Calculator
   - **Short Description**: Estimate electricity savings with smart home automation
   - **Full Description**: 
     ```
     PowerSave Calculator helps homeowners estimate how much money they can save on their electricity bill using smart home devices.

     Features:
     • Calculate monthly electricity costs based on your usage
     • Estimate potential savings with 20% automation reduction
     • Premium features for yearly projections
     • Smart home automation recommendations
     • Clean, easy-to-use interface

     Simply enter your electricity price per kWh, number of devices, and hours used per day to see your potential savings!
     ```
   - **Category**: Tools or Lifestyle
   - **Content Rating**: Everyone

3. Upload screenshots (1080x1920px recommended)
4. Upload the APK or AAB file
5. Complete the content rating questionnaire
6. Set pricing (Free)
7. Select countries for distribution
8. Submit for review

### App Store Assets Needed
- **App Icon**: 512x512px (high-res version)
- **Feature Graphic**: 1024x500px
- **Screenshots**: At least 2 (1080x1920px or 1080x2340px)
- **Privacy Policy**: URL to privacy policy (if collecting data)

## Testing Before Release

### Testing Checklist
- [ ] All input fields accept valid numbers
- [ ] Calculate button works correctly
- [ ] Reset button clears all fields and results
- [ ] Results display correctly
- [ ] Premium paywall modal opens and closes
- [ ] Layout looks good on different screen sizes
- [ ] App icon displays correctly
- [ ] No crashes or errors
- [ ] Footer disclaimer is visible

### Test Devices
- Test on various Android devices (different screen sizes)
- Test on Android 8.0+ (minimum supported version)
- Test in both portrait and landscape orientations

## App Updates

### Updating the App
1. Make code changes
2. Increment version in `app.json`:
   ```json
   "version": "1.0.1",
   "android": {
     "versionCode": 2
   }
   ```
3. Build new APK/AAB
4. Upload to Google Play Console
5. Submit for review

## Support & Maintenance

### Key Files
- `app.json` - App configuration
- `eas.json` - Build configuration
- `app/(tabs)/(home)/index.tsx` - Main calculator screen
- `styles/commonStyles.ts` - Theme and colors

### Color Scheme
- Primary Green: #10B981 (savings/energy)
- Secondary Blue: #3B82F6 (electricity)
- Accent Amber: #F59E0B (premium)
- Background: #F8FAFC
- Card: #FFFFFF

## Notes

- The app works completely offline (no internet required)
- No user data is collected or stored
- All calculations are performed locally on the device
- Premium feature is currently a UI demonstration (no payment integration)

## Contact

For questions or issues, refer to the Expo documentation:
- Expo Docs: https://docs.expo.dev
- EAS Build: https://docs.expo.dev/build/introduction/
- Google Play: https://play.google.com/console
