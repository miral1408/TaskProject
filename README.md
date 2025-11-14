

## Setup (React Native CLI)


1. Clone or copy the project files into a folder.
2. Run `yarn` or `npm install` to install dependencies.
3. For iOS: `cd ios && pod install` then `cd ..`.
4. Start Metro: `npx react-native start`.
5. Run on device/emulator: `npx react-native run-android` or `npx react-native run-ios`.


## Notes
- Uses AsyncStorage to persist archived items between app restarts.
- API: https://newsapi.org/v2/top-headlines with provided apiKey.
- Use React Native CLI (not Expo).


Screens to show in screen recording:
- Fetching + displaying list
- Swiping left -> Archive
- Viewing archived items and Restore
- Navigation between screens