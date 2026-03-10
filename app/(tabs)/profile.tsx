
import React, { useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  ScrollView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "@/styles/commonStyles";
import { IconSymbol } from "@/components/IconSymbol";
import Constants from "expo-constants";

const BACKEND_URL =
  (Constants.expoConfig?.extra?.backendUrl as string) ||
  "https://22ycgxc3d7uxvhhhqc78x8v8frsppeek.app.specular.dev";

const ICON_PROMPT =
  "A simple, modern mobile app icon featuring a green lightning bolt merged with a leaf symbol, representing eco-friendly electricity savings. Flat design, minimalist style, green (#10B981) and white color scheme, clean lines, 1024x1024px, suitable for iOS and Android app icon";

export default function ProfileScreen() {
  const [loading, setLoading] = useState(false);
  const [iconUrl, setIconUrl] = useState<string | null>(null);
  const [filename, setFilename] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const generateIcon = async () => {
    setLoading(true);
    setError(null);
    setIconUrl(null);
    setFilename(null);

    try {
      console.log("[API] POST /api/generate-icon - generating PowerSave app icon");
      const response = await fetch(`${BACKEND_URL}/api/generate-icon`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: ICON_PROMPT,
          size: "1024x1024",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error || `Request failed with status ${response.status}`);
      }

      console.log("[API] Icon generated successfully:", data.filename);
      setIconUrl(data.url);
      setFilename(data.filename);
    } catch (err: any) {
      console.error("[API] Error generating icon:", err);
      setError(err?.message || "Failed to generate icon. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>App Settings</Text>
          <Text style={styles.subtitle}>Manage your PowerSave Calculator</Text>
        </View>

        {/* Icon Generator Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.cardIconContainer}>
              <IconSymbol
                ios_icon_name="wand.and.stars"
                android_material_icon_name="auto-fix-high"
                size={24}
                color={colors.primary}
              />
            </View>
            <View style={styles.cardHeaderText}>
              <Text style={styles.cardTitle}>AI App Icon Generator</Text>
              <Text style={styles.cardSubtitle}>
                Generate a green energy-themed icon using AI
              </Text>
            </View>
          </View>

          <View style={styles.promptBox}>
            <Text style={styles.promptLabel}>Icon Description</Text>
            <Text style={styles.promptText}>{ICON_PROMPT}</Text>
          </View>

          <TouchableOpacity
            style={[styles.generateButton, loading && styles.buttonDisabled]}
            onPress={generateIcon}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" size="small" />
            ) : (
              <IconSymbol
                ios_icon_name="sparkles"
                android_material_icon_name="auto-awesome"
                size={20}
                color="#FFFFFF"
              />
            )}
            <Text style={styles.generateButtonText}>
              {loading ? "Generating…" : "Generate Icon"}
            </Text>
          </TouchableOpacity>

          {loading && (
            <Text style={styles.loadingText}>
              This may take up to 30 seconds…
            </Text>
          )}

          {error && (
            <View style={styles.errorContainer}>
              <IconSymbol
                ios_icon_name="exclamationmark.triangle.fill"
                android_material_icon_name="warning"
                size={18}
                color={colors.error}
              />
              <Text style={styles.errorText}>{error}</Text>
            </View>
          )}

          {iconUrl && (
            <View style={styles.previewContainer}>
              <View style={styles.successBadge}>
                <IconSymbol
                  ios_icon_name="checkmark.circle.fill"
                  android_material_icon_name="check-circle"
                  size={18}
                  color={colors.primary}
                />
                <Text style={styles.successText}>Icon Generated!</Text>
              </View>
              <Image
                source={{ uri: iconUrl }}
                style={styles.iconPreview}
                resizeMode="contain"
              />
              {filename && (
                <Text style={styles.filenameText}>{filename}</Text>
              )}
              <Text style={styles.instructionText}>
                Save this image as: assets/images/app-icon-powersave.png
              </Text>
            </View>
          )}
        </View>

        {/* App Info Card */}
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>App Name</Text>
            <Text style={styles.infoValue}>PowerSave Calculator</Text>
          </View>
          <View style={styles.infoDivider} />
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Version</Text>
            <Text style={styles.infoValue}>1.0.0</Text>
          </View>
          <View style={styles.infoDivider} />
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Platform</Text>
            <Text style={styles.infoValue}>{Platform.OS === "ios" ? "iOS" : "Android"}</Text>
          </View>
        </View>
      </ScrollView>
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
    paddingTop: Platform.OS === "android" ? 48 : 20,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: colors.text,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 15,
    color: colors.textSecondary,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  cardIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.highlight,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  cardHeaderText: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 2,
  },
  cardSubtitle: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  promptBox: {
    backgroundColor: colors.highlight,
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    borderLeftWidth: 3,
    borderLeftColor: colors.primary,
  },
  promptLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: colors.primary,
    marginBottom: 6,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  promptText: {
    fontSize: 12,
    color: colors.text,
    lineHeight: 18,
  },
  generateButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  generateButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    marginLeft: 8,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: "center",
    fontStyle: "italic",
  },
  errorContainer: {
    marginTop: 14,
    padding: 14,
    backgroundColor: "#FEE2E2",
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
  },
  errorText: {
    flex: 1,
    color: colors.error,
    fontSize: 13,
    lineHeight: 18,
    marginLeft: 8,
  },
  previewContainer: {
    marginTop: 20,
    alignItems: "center",
  },
  successBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.highlight,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 16,
    gap: 6,
  },
  successText: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.primary,
    marginLeft: 6,
  },
  iconPreview: {
    width: 200,
    height: 200,
    borderRadius: 24,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  filenameText: {
    marginTop: 10,
    fontSize: 12,
    color: colors.primary,
    fontWeight: "600",
  },
  instructionText: {
    marginTop: 6,
    fontSize: 12,
    color: colors.textSecondary,
    textAlign: "center",
    fontStyle: "italic",
    paddingHorizontal: 20,
  },
  infoCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 4,
  },
  infoLabel: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.text,
  },
  infoDivider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 10,
  },
});
