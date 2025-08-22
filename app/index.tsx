import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { DeepTapConfig } from '@/constants/DeepTapConfig';
import * as Linking from 'expo-linking';
import { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';

interface ParsedUrl {
  host: string;
  pathname: string;
  params: Record<string, string>;
}

export default function HomeScreen() {
  const [url, setUrl] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);

  useEffect(() => {
    const getUrlAsync = async () => {
      const initialUrl = await Linking.getInitialURL();
      if (initialUrl) {
        setUrl(initialUrl);
      }
    };

    getUrlAsync();

    const subscription = Linking.addEventListener('url', (event) => {
      setUrl(event.url);
      setIsListening(true);
      // Reset listening state after 2 seconds
      setTimeout(() => setIsListening(false), 2000);
    });

    return () => {
      subscription.remove();
    };
  }, []);

  const testDeepLink = (scenario: keyof typeof DeepTapConfig.scenarios) => {
    const testUrl = DeepTapConfig.scenarios[scenario];
    Alert.alert(
      'Test Deep Link',
      `This will open: ${testUrl}`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Open', 
          onPress: () => Linking.openURL(testUrl)
        }
      ]
    );
  };

  const testCustomScheme = (scheme: keyof typeof DeepTapConfig.customSchemeUrls) => {
    const testUrl = DeepTapConfig.customSchemeUrls[scheme];
    Alert.alert(
      'Test Custom Scheme',
      `This will open: ${testUrl}`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Open', 
          onPress: () => Linking.openURL(testUrl)
        }
      ]
    );
  };

  const parseDeepLink = (url: string): ParsedUrl | null => {
    try {
      const urlObj = new URL(url);
      const params = Object.fromEntries(urlObj.searchParams.entries());
      return {
        host: urlObj.host,
        pathname: urlObj.pathname,
        params
      };
    } catch {
      return null;
    }
  };

  const parsedUrl = url ? parseDeepLink(url) : null;

  // Render content based on current path
  const renderPathContent = () => {
    if (!parsedUrl) return null;

    const path = parsedUrl.pathname;

    // Test pages (matches DeepTap configuration)
    if (path.startsWith('/test/')) {
      const testId = path.split('/')[2];
      return (
        <ThemedView style={styles.pathContent}>
          <ThemedText type="title">Test Page</ThemedText>
          <ThemedText style={styles.pathInfo}>Path: {path}</ThemedText>
          <ThemedText style={styles.pathInfo}>Test ID: {testId}</ThemedText>
          <ThemedText style={styles.successMessage}>
            ✅ Deep link working perfectly!
          </ThemedText>
          <ThemedText style={styles.deepTapInfo}>
            🎯 Matches DeepTap configuration: /test/*
          </ThemedText>
        </ThemedView>
      );
    }

    // Unknown path
    return (
      <ThemedView style={styles.pathContent}>
        <ThemedText type="title">Unknown Path</ThemedText>
        <ThemedText style={styles.pathInfo}>Path: {path}</ThemedText>
        <ThemedText style={styles.warningMessage}>
          ⚠️ This path is not configured yet
        </ThemedText>
        <ThemedText style={styles.pathInfo}>
          Supported paths: /test/*, /product/*, /user/*, /settings/*, /search/*, /dashboard/*
        </ThemedText>
      </ThemedView>
    );
  };

  return (
    <ScrollView style={styles.container}>
      <ThemedView style={styles.content}>
        <ThemedText type="title" style={styles.title}>
          DeepTap Demo
        </ThemedText>
        
        <ThemedText style={styles.subtitle}>
          This app demonstrates DeepTap deep linking service
        </ThemedText>

        <ThemedView style={styles.section}>
          <ThemedText type="subtitle">Configuration</ThemedText>
          <ThemedText>Host: {DeepTapConfig.host}</ThemedText>
          <ThemedText>Bundle ID: {DeepTapConfig.bundleIdentifier}</ThemedText>
          <ThemedText>Team ID: {DeepTapConfig.teamId}</ThemedText>
          <ThemedText>Scheme: {DeepTapConfig.appScheme}</ThemedText>
        </ThemedView>

        {/* Show current deep link content */}
        {parsedUrl && (
          <ThemedView style={styles.section}>
            <ThemedText type="subtitle">Current Deep Link</ThemedText>
            <ThemedText style={styles.urlText}>{url}</ThemedText>
            {renderPathContent()}
          </ThemedView>
        )}

        {isListening && (
          <ThemedView style={styles.listeningIndicator}>
            <ThemedText style={styles.listeningText}>🔄 Deep link received!</ThemedText>
          </ThemedView>
        )}

        <ThemedView style={styles.section}>
          <ThemedText type="subtitle">Test Deep Links (HTTPS)</ThemedText>
          <ThemedText style={styles.testInstructions}>
            Test different deep link scenarios:
          </ThemedText>
          
          <TouchableOpacity 
            style={styles.testButton} 
            onPress={() => testDeepLink('test')}
          >
            <ThemedText style={styles.buttonText}>Test Page (/test/123)</ThemedText>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.testButton} 
            onPress={() => testDeepLink('testDynamic1')}
          >
            <ThemedText style={styles.buttonText}>Dynamic Test (/test/456)</ThemedText>
          </TouchableOpacity>
        </ThemedView>

        <ThemedView style={styles.section}>
          <ThemedText type="subtitle">Test Custom Schemes</ThemedText>
          <ThemedText style={styles.testInstructions}>
            Test custom URL schemes:
          </ThemedText>
          
          <TouchableOpacity 
            style={styles.testButton} 
            onPress={() => testCustomScheme('test')}
          >
            <ThemedText style={styles.buttonText}>Custom: Test</ThemedText>
          </TouchableOpacity>
        </ThemedView>

        <ThemedView style={styles.section}>
          <ThemedText type="subtitle">QR Code Examples</ThemedText>
          <ThemedText style={styles.testInstructions}>
            These URLs can be converted to QR codes in DeepTap dashboard:
          </ThemedText>
          {DeepTapConfig.qrExamples.map((example, index) => (
            <ThemedView key={index} style={styles.qrExample}>
              <ThemedText style={styles.qrTitle}>{example.name}</ThemedText>
              <ThemedText style={styles.qrUrl}>{example.url}</ThemedText>
              <ThemedText style={styles.qrDescription}>{example.description}</ThemedText>
            </ThemedView>
          ))}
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
    marginBottom: 10,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 30,
    opacity: 0.7,
  },
  section: {
    marginBottom: 25,
    padding: 15,
    borderRadius: 8,
    backgroundColor: 'rgba(0,0,0,0.05)',
  },
  urlText: {
    fontFamily: 'monospace',
    fontSize: 14,
    backgroundColor: 'rgba(0,0,0,0.1)',
    padding: 10,
    borderRadius: 4,
    marginTop: 5,
  },
  pathContent: {
    marginTop: 15,
    padding: 15,
    backgroundColor: 'rgba(0,0,0,0.03)',
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  pathInfo: {
    fontSize: 14,
    marginTop: 5,
    fontFamily: 'monospace',
  },
  successMessage: {
    color: '#4CAF50',
    fontWeight: 'bold',
    marginTop: 10,
  },
  warningMessage: {
    color: '#FF9800',
    fontWeight: 'bold',
    marginTop: 10,
  },
  deepTapInfo: {
    color: '#2196F3',
    fontWeight: 'bold',
    marginTop: 5,
    fontSize: 12,
  },
  listeningIndicator: {
    backgroundColor: '#4CAF50',
    padding: 10,
    borderRadius: 8,
    marginBottom: 20,
    alignItems: 'center',
  },
  listeningText: {
    color: 'white',
    fontWeight: 'bold',
  },
  testInstructions: {
    marginBottom: 15,
  },
  testButton: {
    backgroundColor: '#0a7ea4',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 6,
    marginBottom: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  qrExample: {
    marginBottom: 15,
    padding: 10,
    backgroundColor: 'rgba(0,0,0,0.03)',
    borderRadius: 4,
  },
  qrTitle: {
    fontWeight: 'bold',
    marginBottom: 5,
  },
  qrUrl: {
    fontFamily: 'monospace',
    fontSize: 12,
    color: '#666',
    marginBottom: 3,
  },
  qrDescription: {
    fontSize: 12,
    opacity: 0.7,
  },
});
