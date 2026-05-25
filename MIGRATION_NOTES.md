# TaskManager Expo Migration Notes

The React Native CLI app was migrated into this Expo SDK 56 project while keeping React Navigation, the existing screen flow, services, hooks, Zustand store, forms, assets, and API behavior.

## Replaced libraries

| React Native CLI library | Expo-compatible replacement | Why |
| --- | --- | --- |
| `react-native-config` | `expo-constants` plus `EXPO_PUBLIC_*` env support in `src/config/env.ts` | Expo reads public env variables at bundle time and app config through `Constants`; no native config package is needed. |
| `react-native-device-info` | `expo-application` plus `expo-constants` fallback | Keeps the `device-id` request header without a CLI-only native module. |
| `react-native-mmkv` | `expo-secure-store` for auth token and `@react-native-async-storage/async-storage` for Zustand persistence | MMKV needs native installation; SecureStore is safer for tokens and AsyncStorage is supported by Expo. |
| `react-native-image-picker` | `expo-image-picker` | Expo-supported camera/library permissions and media selection. |
| `@react-native-community/geolocation` | `expo-location` | Expo-managed foreground location permission and current-position APIs. |
| `react-native-keyboard-controller` | React Native `ScrollView` with `keyboardShouldPersistTaps` | Avoids custom native keyboard controller dependency while keeping forms usable. |
| `react-native-shake` | `expo-sensors` accelerometer shake detection | Preserves shake-to-create-task behavior with an Expo module. |
| `react-native-share` | React Native built-in `Share` | Shares dashboard progress text without adding native share dependencies. |
| `react-native-view-shot` | Removed from active flow | Dashboard sharing now uses text because view capture requires native support outside standard Expo Go. |
| `react-native-vector-icons` | `@expo/vector-icons` | Same icon families through Expo-compatible packaging. |
| Expo Router starter entry | `index.js` + `App.tsx` with React Navigation | The original app already had a working React Navigation stack/tabs flow, so Expo Router was not necessary. |

## Run

```bash
yarn
yarn android
```

`yarn android` runs `expo start --android`.
