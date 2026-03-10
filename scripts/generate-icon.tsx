
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import Constants from 'expo-constants';

const BACKEND_URL =
  (Constants.expoConfig?.extra?.backendUrl as string) ||
  'https://22ycgxc3d7uxvhhhqc78x8v8frsppeek.app.specular.dev';

const ICON_PROMPT =
  'A simple, modern mobile app icon featuring a green lightning bolt merged with a leaf symbol, representing eco-friendly electricity savings. Flat design, minimalist style, green (#10B981) and white color scheme, clean lines, 1024x1024px, suitable for iOS and Android app icon';

export default function IconGenerator() {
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
      console.log('[API] POST /api/generate-icon - generating PowerSave app icon');
      const response = await fetch(`${BACKEND_URL}/api/generate-icon`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: ICON_PROMPT,
          size: '1024x1024',
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error || `Request failed with status ${response.status}`);
      }

      console.log('[API] Icon generated successfully:', data.filename);
      setIconUrl(data.url);
      setFilename(data.filename);
    } catch (err: any) {
      console.error('[API] Error generating icon:', err);
      setError(err?.message || 'Failed to generate icon. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>PowerSave Calculator Icon Generator</Text>
      <Text style={styles.description}>
        Generate a green energy-themed app icon with a lightning bolt and leaf symbol using AI.
      </Text>

      <View style={styles.promptBox}>
        <Text style={styles.promptLabel}>Prompt:</Text>
        <Text style={styles.promptText}>{ICON_PROMPT}</Text>
      </View>

      <TouchableOpacity
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={generateIcon}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.buttonText}>Generate Icon</Text>
        )}
      </TouchableOpacity>

      {loading && (
        <Text style={styles.loadingText}>
          Generating your icon… this may take up to 30 seconds.
        </Text>
      )}

      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {iconUrl && (
        <View style={styles.previewContainer}>
          <Text style={styles.previewTitle}>✅ Icon Generated!</Text>
          <Image
            source={{ uri: iconUrl }}
            style={styles.iconPreview}
            resizeMode="contain"
          />
          {filename && (
            <Text style={styles.filenameText}>Filename: {filename}</Text>
          )}
          <Text style={styles.instructionText}>
            Save this image as: assets/images/app-icon-powersave.png
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 24,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 12,
    textAlign: 'center',
    marginTop: 40,
  },
  description: {
    fontSize: 16,
    color: '#64748B',
    marginBottom: 24,
    textAlign: 'center',
    paddingHorizontal: 20,
    lineHeight: 22,
  },
  promptBox: {
    backgroundColor: '#ECFDF5',
    borderRadius: 12,
    padding: 16,
    marginBottom: 32,
    width: '100%',
    borderLeftWidth: 4,
    borderLeftColor: '#10B981',
  },
  promptLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#10B981',
    marginBottom: 6,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  promptText: {
    fontSize: 13,
    color: '#1E293B',
    lineHeight: 20,
  },
  button: {
    backgroundColor: '#10B981',
    borderRadius: 12,
    padding: 18,
    paddingHorizontal: 48,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 220,
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  errorContainer: {
    marginTop: 20,
    padding: 16,
    backgroundColor: '#FEE2E2',
    borderRadius: 12,
    width: '100%',
    borderLeftWidth: 4,
    borderLeftColor: '#EF4444',
  },
  errorText: {
    color: '#DC2626',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  previewContainer: {
    marginTop: 32,
    alignItems: 'center',
    width: '100%',
  },
  previewTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 20,
  },
  iconPreview: {
    width: 256,
    height: 256,
    borderRadius: 32,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  filenameText: {
    marginTop: 12,
    fontSize: 13,
    color: '#10B981',
    fontWeight: '600',
  },
  instructionText: {
    marginTop: 8,
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    fontStyle: 'italic',
    paddingHorizontal: 20,
  },
});
