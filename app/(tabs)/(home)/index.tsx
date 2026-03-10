
import React, { useState } from "react";
import { 
  StyleSheet, 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  ScrollView,
  Modal,
  Platform
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { IconSymbol } from "@/components/IconSymbol";
import { colors, commonStyles } from "@/styles/commonStyles";
import { Stack } from "expo-router";

export default function HomeScreen() {
  const [electricityPrice, setElectricityPrice] = useState("");
  const [numberOfDevices, setNumberOfDevices] = useState("");
  const [hoursPerDay, setHoursPerDay] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [showPaywall, setShowPaywall] = useState(false);
  const [isPremium, setIsPremium] = useState(false);

  // Calculation logic
  const calculateSavings = () => {
    const price = parseFloat(electricityPrice);
    const devices = parseFloat(numberOfDevices);
    const hours = parseFloat(hoursPerDay);

    if (isNaN(price) || isNaN(devices) || isNaN(hours)) {
      return null;
    }

    // Assuming average device wattage of 60W (typical LED bulb)
    const wattagePerDevice = 60;
    const totalWattage = devices * wattagePerDevice;
    const kWhPerDay = (totalWattage * hours) / 1000;
    const kWhPerMonth = kWhPerDay * 30;
    
    const monthlyCost = kWhPerMonth * price;
    const monthlySavings = monthlyCost * 0.20; // 20% savings with automation
    const yearlySavings = monthlySavings * 12;

    return {
      monthlyCost: monthlyCost.toFixed(2),
      monthlySavings: monthlySavings.toFixed(2),
      yearlySavings: yearlySavings.toFixed(2),
      kWhPerMonth: kWhPerMonth.toFixed(1),
    };
  };

  const handleCalculate = () => {
    console.log("User tapped Calculate button", { electricityPrice, numberOfDevices, hoursPerDay });
    const results = calculateSavings();
    if (results) {
      setShowResults(true);
    }
  };

  const handleReset = () => {
    console.log("User tapped Reset button");
    setElectricityPrice("");
    setNumberOfDevices("");
    setHoursPerDay("");
    setShowResults(false);
  };

  const handleViewYearlySavings = () => {
    console.log("User tapped View Yearly Savings");
    if (isPremium) {
      // Show yearly savings (already visible in results)
      return;
    } else {
      setShowPaywall(true);
    }
  };

  const handleUnlockPremium = () => {
    console.log("User unlocked premium");
    setIsPremium(true);
    setShowPaywall(false);
  };

  const results = calculateSavings();
  const monthlyCostDisplay = results?.monthlyCost || "0.00";
  const monthlySavingsDisplay = results?.monthlySavings || "0.00";
  const yearlySavingsDisplay = results?.yearlySavings || "0.00";
  const kWhDisplay = results?.kWhPerMonth || "0.0";

  const isFormValid = electricityPrice && numberOfDevices && hoursPerDay;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <IconSymbol 
              ios_icon_name="bolt.fill" 
              android_material_icon_name="flash-on" 
              size={32} 
              color={colors.primary} 
            />
          </View>
          <Text style={styles.title}>PowerSave Calculator</Text>
          <Text style={styles.subtitle}>
            Estimate your electricity savings from smart home automation
          </Text>
        </View>

        {/* Input Form */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Enter Your Details</Text>
          
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Electricity Price (per kWh)</Text>
            <View style={styles.inputWrapper}>
              <Text style={styles.inputPrefix}>$</Text>
              <TextInput
                style={styles.input}
                value={electricityPrice}
                onChangeText={setElectricityPrice}
                placeholder="0.12"
                keyboardType="decimal-pad"
                placeholderTextColor={colors.textSecondary}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Number of Lights/Devices</Text>
            <TextInput
              style={styles.input}
              value={numberOfDevices}
              onChangeText={setNumberOfDevices}
              placeholder="10"
              keyboardType="number-pad"
              placeholderTextColor={colors.textSecondary}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Hours Used Per Day</Text>
            <TextInput
              style={styles.input}
              value={hoursPerDay}
              onChangeText={setHoursPerDay}
              placeholder="8"
              keyboardType="decimal-pad"
              placeholderTextColor={colors.textSecondary}
            />
          </View>

          {/* Extra spacing before buttons */}
          <View style={styles.buttonSpacing} />

          <TouchableOpacity 
            style={[styles.calculateButton, !isFormValid && styles.buttonDisabled]}
            onPress={handleCalculate}
            disabled={!isFormValid}
          >
            <IconSymbol 
              ios_icon_name="chart.bar.fill" 
              android_material_icon_name="bar-chart" 
              size={20} 
              color="#FFFFFF" 
            />
            <Text style={styles.calculateButtonText}>Calculate Savings</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.resetButton}
            onPress={handleReset}
          >
            <IconSymbol 
              ios_icon_name="arrow.counterclockwise" 
              android_material_icon_name="refresh" 
              size={20} 
              color={colors.text} 
            />
            <Text style={styles.resetButtonText}>Reset</Text>
          </TouchableOpacity>
        </View>

        {/* Results */}
        {showResults && results && (
          <View style={styles.resultsContainer}>
            <Text style={styles.resultsTitle}>Your Savings Estimate</Text>
            
            {/* Monthly Cost */}
            <View style={styles.resultCard}>
              <View style={styles.resultIconContainer}>
                <IconSymbol 
                  ios_icon_name="calendar" 
                  android_material_icon_name="calendar-today" 
                  size={24} 
                  color={colors.secondary} 
                />
              </View>
              <View style={styles.resultContent}>
                <Text style={styles.resultLabel}>Monthly Electricity Cost</Text>
                <Text style={styles.resultValue}>${monthlyCostDisplay}</Text>
                <Text style={styles.resultSubtext}>{kWhDisplay} kWh per month</Text>
              </View>
            </View>

            {/* Monthly Savings */}
            <View style={[styles.resultCard, styles.savingsCard]}>
              <View style={styles.resultIconContainer}>
                <IconSymbol 
                  ios_icon_name="leaf.fill" 
                  android_material_icon_name="eco" 
                  size={24} 
                  color={colors.primary} 
                />
              </View>
              <View style={styles.resultContent}>
                <Text style={styles.resultLabel}>Monthly Savings (20% reduction)</Text>
                <Text style={[styles.resultValue, styles.savingsValue]}>
                  ${monthlySavingsDisplay}
                </Text>
                <Text style={styles.resultSubtext}>With smart automation</Text>
              </View>
            </View>

            {/* Yearly Savings - Premium Feature */}
            {isPremium ? (
              <View style={[styles.resultCard, styles.premiumCard]}>
                <View style={styles.resultIconContainer}>
                  <IconSymbol 
                    ios_icon_name="star.fill" 
                    android_material_icon_name="star" 
                    size={24} 
                    color={colors.accent} 
                  />
                </View>
                <View style={styles.resultContent}>
                  <Text style={styles.resultLabel}>Yearly Savings</Text>
                  <Text style={[styles.resultValue, styles.premiumValue]}>
                    ${yearlySavingsDisplay}
                  </Text>
                  <Text style={styles.resultSubtext}>Annual projection</Text>
                </View>
              </View>
            ) : (
              <TouchableOpacity 
                style={styles.premiumLockedCard}
                onPress={handleViewYearlySavings}
              >
                <View style={styles.premiumLockedContent}>
                  <IconSymbol 
                    ios_icon_name="lock.fill" 
                    android_material_icon_name="lock" 
                    size={32} 
                    color={colors.accent} 
                  />
                  <Text style={styles.premiumLockedTitle}>Unlock Premium Features</Text>
                  <Text style={styles.premiumLockedSubtext}>
                    Unlock yearly savings projections and smart home automation recommendations
                  </Text>
                  <View style={styles.premiumBadge}>
                    <IconSymbol 
                      ios_icon_name="star.fill" 
                      android_material_icon_name="star" 
                      size={16} 
                      color="#FFFFFF" 
                    />
                    <Text style={styles.premiumBadgeText}>Premium</Text>
                  </View>
                </View>
              </TouchableOpacity>
            )}
          </View>
        )}

        {/* Info Section */}
        <View style={styles.infoCard}>
          <IconSymbol 
            ios_icon_name="info.circle.fill" 
            android_material_icon_name="info" 
            size={20} 
            color={colors.secondary} 
          />
          <Text style={styles.infoText}>
            Calculations assume 60W per device and 20% energy reduction with smart automation.
          </Text>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Estimates are based on average device wattage and typical automation savings. Actual results may vary.
          </Text>
        </View>
      </ScrollView>

      {/* Premium Paywall Modal */}
      <Modal
        visible={showPaywall}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowPaywall(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <TouchableOpacity 
              style={styles.modalClose}
              onPress={() => setShowPaywall(false)}
            >
              <IconSymbol 
                ios_icon_name="xmark" 
                android_material_icon_name="close" 
                size={24} 
                color={colors.text} 
              />
            </TouchableOpacity>

            <View style={styles.modalHeader}>
              <View style={styles.modalIconContainer}>
                <IconSymbol 
                  ios_icon_name="star.fill" 
                  android_material_icon_name="star" 
                  size={48} 
                  color={colors.accent} 
                />
              </View>
              <Text style={styles.modalTitle}>Unlock Premium</Text>
              <Text style={styles.modalSubtitle}>
                Unlock yearly savings projections and smart home automation recommendations
              </Text>
            </View>

            <View style={styles.featuresList}>
              <View style={styles.featureItem}>
                <IconSymbol 
                  ios_icon_name="checkmark.circle.fill" 
                  android_material_icon_name="check-circle" 
                  size={24} 
                  color={colors.primary} 
                />
                <Text style={styles.featureText}>Yearly savings projections</Text>
              </View>
              <View style={styles.featureItem}>
                <IconSymbol 
                  ios_icon_name="checkmark.circle.fill" 
                  android_material_icon_name="check-circle" 
                  size={24} 
                  color={colors.primary} 
                />
                <Text style={styles.featureText}>Smart home automation recommendations</Text>
              </View>
              <View style={styles.featureItem}>
                <IconSymbol 
                  ios_icon_name="checkmark.circle.fill" 
                  android_material_icon_name="check-circle" 
                  size={24} 
                  color={colors.primary} 
                />
                <Text style={styles.featureText}>Save calculation history</Text>
              </View>
            </View>

            <TouchableOpacity 
              style={styles.unlockButton}
              onPress={handleUnlockPremium}
            >
              <Text style={styles.unlockButtonText}>Unlock Premium</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.restoreButton}
              onPress={() => setShowPaywall(false)}
            >
              <Text style={styles.restoreButtonText}>Maybe Later</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingTop: Platform.OS === 'android' ? 48 : 20,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.highlight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 16,
  },
  inputPrefix: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginRight: 8,
  },
  input: {
    flex: 1,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: colors.text,
  },
  buttonSpacing: {
    height: 16,
  },
  calculateButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  calculateButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    marginLeft: 8,
  },
  resetButton: {
    backgroundColor: colors.background,
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  resetButtonText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  resultsContainer: {
    marginBottom: 24,
  },
  resultsTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 16,
  },
  resultCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  savingsCard: {
    backgroundColor: colors.highlight,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  premiumCard: {
    backgroundColor: '#FEF3C7',
    borderWidth: 2,
    borderColor: colors.accent,
  },
  resultIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  resultContent: {
    flex: 1,
  },
  resultLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  resultValue: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 2,
  },
  savingsValue: {
    color: colors.primary,
  },
  premiumValue: {
    color: colors.accent,
  },
  resultSubtext: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  premiumLockedCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 32,
    marginBottom: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.accent,
    borderStyle: 'dashed',
  },
  premiumLockedContent: {
    alignItems: 'center',
  },
  premiumLockedTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  premiumLockedSubtext: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 16,
    paddingHorizontal: 10,
  },
  premiumBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.accent,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  premiumBadgeText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    marginLeft: 6,
  },
  infoCard: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    color: colors.textSecondary,
    marginLeft: 12,
    lineHeight: 18,
  },
  footer: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 32,
    borderLeftWidth: 4,
    borderLeftColor: colors.secondary,
  },
  footerText: {
    fontSize: 12,
    color: colors.textSecondary,
    lineHeight: 18,
    fontStyle: 'italic',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: colors.card,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
  },
  modalClose: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  modalHeader: {
    alignItems: 'center',
    marginBottom: 32,
  },
  modalIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FEF3C7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
  },
  modalSubtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  featuresList: {
    marginBottom: 32,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  featureText: {
    fontSize: 16,
    color: colors.text,
    marginLeft: 12,
  },
  unlockButton: {
    backgroundColor: colors.accent,
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    marginBottom: 12,
  },
  unlockButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  restoreButton: {
    padding: 12,
    alignItems: 'center',
  },
  restoreButtonText: {
    color: colors.textSecondary,
    fontSize: 14,
  },
});
