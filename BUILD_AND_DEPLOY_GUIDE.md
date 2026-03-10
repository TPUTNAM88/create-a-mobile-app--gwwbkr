
# PowerSave Calculator - Build & Deploy Guide

## 🎯 Overview
This guide will help you build the Android APK and deploy to Google Play Store.

---

## ⚠️ Important Note
I cannot run terminal commands or generate the actual APK file. You'll need to do this yourself using the Expo EAS (Expo Application Services) build system.

---

## 📋 Prerequisites

1. **Expo Account**: Create a free account at https://expo.dev
2. **Google Play Console Account**: $25 one-time fee at https://play.google.com/console
3. **Node.js**: Installed on your computer
4. **EAS CLI**: Will be installed in step 1 below

---

## 🔨 Step-by-Step Build Process

### Step 1: Install EAS CLI
Open your terminal and run:
```bash
npm install -g eas-cli
```

### Step 2: Login to Expo
```bash
eas login
```
Enter your Expo account credentials.

### Step 3: Configure EAS (Already Done!)
The `eas.json` file is already configured to build an APK:
- Build type: APK (not AAB)
- Profile: production
- Platform: Android

### Step 4: Build the APK
Navigate to your project directory and run:
```bash
eas build --platform android --profile production
```

**What happens:**
- EAS uploads your code to Expo's cloud servers
- The build process takes 10-20 minutes
- You'll get a link to download the APK when complete

### Step 5: Download the APK
- Click the link provided by EAS
- Or visit https://expo.dev/accounts/[your-account]/projects/powersave-calculator/builds
- Download the `.apk` file

### Step 6: Test the APK
Before uploading to Google Play:
1. Transfer the APK to an Android device
2. Enable "Install from Unknown Sources" in device settings
3. Install and test the app thoroughly
4. Verify all features work correctly

---

## 🎨 Generate App Icon (1024x1024)

The app already has an AI icon generator built-in!

### Option 1: Use the Built-in Generator
1. Open the PowerSave Calculator app
2. Go to the "Profile" tab (second tab in bottom navigation)
3. Tap "Generate App Icon"
4. Wait 20-30 seconds for AI generation
5. Download the generated 1024x1024 icon
6. Save it as `app-icon-1024.png`

### Option 2: Manual Creation
If you prefer to create manually:
- Size: 1024x1024 pixels
- Format: PNG with transparency
- Design: Green energy theme (#10B981)
- Elements: Lightning bolt + leaf symbol
- Style: Flat, modern design

---

## 📸 Create Screenshots

You need 3-5 screenshots for Google Play Store.

### Method 1: Use Android Emulator
1. Open Android Studio
2. Start an Android emulator (Pixel 5 or similar)
3. Install and open your app
4. Take screenshots of:
   - Main calculator screen with inputs
   - Results screen showing savings
   - Premium unlock section
   - (Optional) Dark mode view

### Method 2: Use Physical Device
1. Install the APK on your Android phone
2. Navigate to each screen
3. Take screenshots using Power + Volume Down
4. Transfer screenshots to your computer

### Screenshot Requirements:
- **Minimum:** 2 screenshots
- **Recommended:** 3-5 screenshots
- **Format:** PNG or JPEG
- **Dimensions:** 
  - Minimum: 320px
  - Maximum: 3840px
  - Aspect ratio: 16:9 or 9:16

---

## 🚀 Upload to Google Play Store

### Step 1: Create App Listing
1. Go to https://play.google.com/console
2. Click "Create app"
3. Fill in:
   - App name: PowerSave Calculator
   - Default language: English (United States)
   - App or game: App
   - Free or paid: Free (with in-app purchases)

### Step 2: Store Listing
Navigate to "Store presence" > "Main store listing"

**App details:**
- Short description: (Copy from STORE_DESCRIPTIONS.txt)
- Full description: (Copy from STORE_DESCRIPTIONS.txt)

**Graphics:**
- App icon: Upload your 1024x1024 icon
- Feature graphic: Create a 1024x500 banner (required)
- Phone screenshots: Upload 3-5 screenshots
- 7-inch tablet screenshots: (Optional)
- 10-inch tablet screenshots: (Optional)

**Categorization:**
- App category: Tools
- Tags: smart home, calculator, energy, savings

**Contact details:**
- Email: your-email@example.com
- Website: (Optional)
- Privacy policy: (Required if collecting data)

### Step 3: Content Rating
1. Go to "Policy" > "App content"
2. Complete the content rating questionnaire
3. Select "Everyone" rating
4. Answer questions about content

### Step 4: Upload APK
1. Go to "Release" > "Production"
2. Click "Create new release"
3. Upload your APK file
4. Add release notes (copy from STORE_DESCRIPTIONS.txt)
5. Review and rollout

### Step 5: Pricing & Distribution
1. Go to "Grow" > "Pricing & distribution"
2. Select countries/regions
3. Confirm content guidelines
4. Save

### Step 6: Submit for Review
1. Review all sections (must have green checkmarks)
2. Click "Send for review"
3. Wait 1-7 days for Google's review
4. Respond to any feedback if needed

---

## 📝 Required Assets Checklist

- [ ] APK file built and tested
- [ ] App icon (1024x1024 PNG)
- [ ] Feature graphic (1024x500 PNG)
- [ ] 3-5 phone screenshots
- [ ] Short description (80 chars)
- [ ] Long description (4000 chars)
- [ ] Privacy policy URL (if applicable)
- [ ] Content rating completed
- [ ] Pricing configured
- [ ] Countries selected
- [ ] Release notes written

---

## 🎨 Feature Graphic Suggestions

Create a 1024x500 banner with:
- App icon on the left
- App name: "PowerSave Calculator"
- Tagline: "Save Money with Smart Home Automation"
- Background: Green gradient (#10B981 to #059669)
- Icons: Lightning bolt, leaf, dollar sign
- Clean, professional design

Tools to create:
- Canva (free templates)
- Figma (design tool)
- Adobe Photoshop
- GIMP (free alternative)

---

## ⏱️ Timeline Expectations

- **EAS Build:** 10-20 minutes
- **Testing:** 1-2 hours
- **Store Listing Setup:** 1-2 hours
- **Google Review:** 1-7 days
- **Total:** 1-2 weeks from start to published

---

## 🆘 Troubleshooting

### Build Fails
- Check eas.json configuration
- Ensure all dependencies are installed
- Review build logs in Expo dashboard

### APK Won't Install
- Enable "Install from Unknown Sources"
- Check Android version compatibility
- Verify APK isn't corrupted

### Google Play Rejection
- Review rejection reason carefully
- Common issues: privacy policy, content rating, screenshots
- Fix issues and resubmit

---

## 📞 Support Resources

- **Expo Documentation:** https://docs.expo.dev
- **EAS Build Docs:** https://docs.expo.dev/build/introduction/
- **Google Play Console Help:** https://support.google.com/googleplay/android-developer
- **Expo Forums:** https://forums.expo.dev

---

## ✅ Final Checklist Before Launch

- [ ] App thoroughly tested on multiple devices
- [ ] All features working correctly
- [ ] No crashes or critical bugs
- [ ] Premium unlock tested
- [ ] Calculator accuracy verified
- [ ] Dark mode working
- [ ] All store assets prepared
- [ ] Privacy policy created (if needed)
- [ ] Support email set up
- [ ] Marketing materials ready
- [ ] Launch announcement prepared

---

**Good luck with your launch! 🚀**

If you encounter any issues during the build process, refer to the Expo documentation or reach out to Expo support.
