# Tree Species Selector App 🌳

Hey! Thanks for taking the time to review my project. 

This is a React Native application I built using Expo. It displays a list of various tree species, lets you filter them by categories (like Fruit, Medicinal, or Timber), and search for specific ones dynamically. Tapping on any tree will open up a detailed view with more information like climate needs and benefits.

I've kept the UI clean, modern, and easy to navigate.

## Getting Started

I built this with Expo so it's super easy for you to run locally. Just follow these quick steps:

1. Open your terminal in this project folder and install the dependencies:
   ```bash
   npm install
   ```

2. Start the Expo server:
   ```bash
   npx expo start
   ```

3. From the terminal, you can:
   - Press `i` to open it in an iOS simulator
   - Press `a` to open it in an Android emulator
   - Or just scan the QR code with the Expo Go app on your physical phone!

*(Note: I made sure to configure the project to use Expo SDK 54 so it should work smoothly with your setup right out of the box without any weird version mismatches).*

## Project Structure

If you want to take a peek at the code, here's where everything lives:
- `screens/`: Contains the `HomeScreen` and `DetailScreen`.
- `components/`: Reusable pieces like the `TreeCard` you see in the list.
- `navigation/`: The stack navigator setup.
- `data/`: A mock local JSON file (`trees.js`) that powers the app so you don't have to worry about setting up a backend.

Hope you like it! Let me know if you run into any issues running it.
