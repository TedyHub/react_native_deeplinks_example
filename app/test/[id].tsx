import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet } from 'react-native';

export default function TestPage() {
  const { id } = useLocalSearchParams();

  return (
    <ScrollView style={styles.container}>
      <ThemedView style={styles.content}>
        <ThemedText type="title" style={styles.title}>
          Test Page
        </ThemedText>
        
        <ThemedView style={styles.infoSection}>
          <ThemedText type="subtitle">Deep Link Information</ThemedText>
          <ThemedText style={styles.infoText}>Path: /test/{id}</ThemedText>
          <ThemedText style={styles.infoText}>Test ID: {id}</ThemedText>
        </ThemedView>

        <ThemedView style={styles.successSection}>
          <ThemedText type="subtitle">Status</ThemedText>
          <ThemedText style={styles.successMessage}>
            ✅ Deep link working perfectly!
          </ThemedText>
          <ThemedText style={styles.deepTapInfo}>
            🎯 Matches DeepTap configuration: /test/*
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.detailsSection}>
          <ThemedText type="subtitle">Details</ThemedText>
          <ThemedText style={styles.detailText}>
            • This page was opened via deep link
          </ThemedText>
          <ThemedText style={styles.detailText}>
            • URL: https://example.deeptap.io/test/{id}
          </ThemedText>
          <ThemedText style={styles.detailText}>
            • Path parameter: {id}
          </ThemedText>
          <ThemedText style={styles.detailText}>
            • Dynamic routing working correctly
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.configSection}>
          <ThemedText type="subtitle">Configuration</ThemedText>
          <ThemedText style={styles.configText}>Host: example.deeptap.io</ThemedText>
          <ThemedText style={styles.configText}>Bundle ID: com.deeptap.test.DeepTap-Test</ThemedText>
          <ThemedText style={styles.configText}>Team ID: R4D97RW834</ThemedText>
        </ThemedView>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  title: {
    textAlign: 'center',
    marginBottom: 30,
  },
  infoSection: {
    marginBottom: 25,
    padding: 15,
    borderRadius: 8,
    backgroundColor: 'rgba(0,0,0,0.05)',
  },
  infoText: {
    fontSize: 16,
    marginTop: 8,
    fontFamily: 'monospace',
  },
  successSection: {
    marginBottom: 25,
    padding: 15,
    borderRadius: 8,
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  successMessage: {
    color: '#4CAF50',
    fontWeight: 'bold',
    fontSize: 16,
    marginTop: 8,
  },
  deepTapInfo: {
    color: '#2196F3',
    fontWeight: 'bold',
    marginTop: 8,
    fontSize: 14,
  },
  detailsSection: {
    marginBottom: 25,
    padding: 15,
    borderRadius: 8,
    backgroundColor: 'rgba(0,0,0,0.05)',
  },
  detailText: {
    fontSize: 14,
    marginTop: 5,
    lineHeight: 20,
  },
  configSection: {
    marginBottom: 25,
    padding: 15,
    borderRadius: 8,
    backgroundColor: 'rgba(0,0,0,0.05)',
  },
  configText: {
    fontSize: 14,
    marginTop: 5,
    fontFamily: 'monospace',
  },
});
