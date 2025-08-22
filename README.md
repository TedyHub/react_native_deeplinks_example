# DeepTap Demo App

This is a comprehensive demo app that demonstrates the DeepTap deep linking service integration with React Native and Expo.

## Features

- **Single Screen Demo**: Clean, focused interface for testing deep links
- **Multiple Test Scenarios**: Various deep link configurations for different use cases
- **Real-time Deep Link Detection**: Shows incoming deep links with parsed parameters
- **Custom URL Schemes**: Support for both HTTPS and custom scheme URLs
- **QR Code Examples**: Ready-to-use URLs for QR code generation
- **Cross-platform Support**: Works on iOS, Android, and Web

## DeepTap Configuration

The app is configured to work with DeepTap using:
- **Host**: `example.deeptap.io`
- **App Scheme**: `deeptapexpoexample`
- **iOS Associated Domains**: `applinks:example.deeptap.io`
- **Android Intent Filters**: Configured for `https://example.deeptap.io`

## Test Scenarios

### HTTPS Deep Links
- **Test Page**: `https://example.deeptap.io/test/123` (matches DeepTap config)
- **Dynamic Test**: `https://example.deeptap.io/test/456` (any ID works)

### Custom URL Schemes
- **Test**: `deeptapexpoexample://test/123`
- **Product**: `deeptapexpoexample://product/123`
- **User**: `deeptapexpoexample://user/456`

### QR Code Examples
The app includes example URLs that can be converted to QR codes in the DeepTap dashboard:
- Test page deep links
- Product page deep links
- User profile deep links
- Settings deep links

## Getting Started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the development server

   ```bash
   npx expo start
   ```

3. Open the app on your device or simulator

## Testing Deep Links

### Method 1: Using the App
- Use the test buttons in the app to trigger different deep link scenarios
- The app will show a confirmation dialog before opening each link

### Method 2: Manual Testing
- Open any of the configured URLs in a browser or messaging app
- Examples:
  - `https://example.deeptap.io/test/123`
  - `deeptapexpoexample://test/123`

### Method 3: QR Codes
- Use the example URLs in the DeepTap dashboard to generate QR codes
- Scan the QR codes with your device camera

### Method 4: Expo CLI
```bash
npx expo start --tunnel
```
Then use the provided URL to test deep links.

## Project Structure

```
├── app/
│   ├── index.tsx          # Main demo screen
│   ├── _layout.tsx        # Root layout configuration
│   ├── +not-found.tsx     # 404 screen
│   └── test/
│       └── [id].tsx       # Dynamic test page
├── components/
│   ├── ThemedText.tsx     # Styled text component
│   └── ThemedView.tsx     # Styled view component
├── constants/
│   ├── Colors.ts          # Color definitions
│   └── DeepTapConfig.ts   # DeepTap configuration
├── hooks/
│   └── useColorScheme.ts  # Theme hook
└── app.json              # Expo configuration
```

## DeepTap Integration

### Configuration Files
- `app.json`: Contains the deep link configuration for iOS and Android
- `constants/DeepTapConfig.ts`: Contains example scenarios and URLs

### Key Configuration Points
1. **iOS Associated Domains**: Configured in `app.json` for Universal Links
2. **Android Intent Filters**: Set up for App Links verification
3. **URL Scheme**: Custom scheme for direct app opening
4. **Host Configuration**: Points to `example.deeptap.io`

## Development

### Adding New Test Scenarios
1. Add new scenarios to `constants/DeepTapConfig.ts`
2. Add corresponding test buttons in `app/index.tsx`
3. Update the UI to handle new parameters

### Customizing the Host
1. Update `DeepTapConfig.host` in `constants/DeepTapConfig.ts`
2. Update `app.json` iOS associated domains
3. Update `app.json` Android intent filters
4. Update all example URLs in the configuration

## Learn More

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals and advanced topics
- [Expo Router documentation](https://docs.expo.dev/router/introduction/): File-based routing
- [Deep linking guide](https://docs.expo.dev/guides/linking/): Deep linking in Expo apps
- [DeepTap documentation](https://deeptap.io/docs): DeepTap service documentation

## Support

For issues related to:
- **Expo/React Native**: Check the [Expo documentation](https://docs.expo.dev/)
- **DeepTap Service**: Contact DeepTap support or check their documentation
- **This Demo**: Open an issue in the project repository
