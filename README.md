# Live Stream Page Project

This project is a React-based live streaming page featuring a modern, Pixelgasm neon/dark theme UI. It includes a video player, tip controls, chat system, token wallet, streamer profile, and customizable header banner for premium creators.

---

## Features

- **Header Banner**: Displays streamer avatar, name, live viewer count, announcements, and social media links. Supports premium customization with background colors, GIFs, fonts, and overlays.
- **Video Player**: Main streaming video with viewer count.
- **Tip Controls**: Sticky tip buttons with quick tip amounts and custom tip menu.
- **Goal Progress**: Shows token goal progress with description and percentage.
- **Chat System**: Real-time chat with filters and input.
- **Token Wallet**: Displays user token balance and purchase modal.
- **Streamer Profile**: Shows streamer info, tags, bio toggle, follow and notification buttons, private show rate, and quick stats.
- **Modals**: Token purchase, private show request, tip menu editor, and tip menu popup.
- **Responsive Design**: Layout adapts for desktop and mobile devices.
- **Clean, Accessible UI**: Consistent styling and usability.

---

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd <repository-folder>
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to:
   ```
   http://localhost:5174/
   ```

---

## Usage

- Use the tip controls below the video to send tips to the streamer.
- View the current token goal progress.
- Participate in chat using the chat sidebar.
- Purchase tokens via the token wallet.
- Customize the header banner if you are a premium creator.
- Access modals for private shows and tip menu editing.

---

## Project Structure

- `src/components/LiveStreamPage.tsx`: Main page component.
- `src/components/liveStream/HeaderBanner.tsx`: Header banner component.
- `src/components/liveStream/TipControls.tsx`: Tip controls component.
- `src/components/liveStream/GoalProgress.tsx`: Goal progress bar.
- `src/components/ChatSystem.tsx`: Chat system.
- `src/components/TokenWallet.tsx`: Token wallet and purchase.
- `src/components/StreamerProfile.tsx`: Streamer profile info.
- `src/components/liveStream/PrivateShowModal.tsx`: Private show modal.
- `src/components/liveStream/TipMenuEditor.tsx`: Tip menu editor modal.
- `src/components/liveStream/TipMenuPopup.tsx`: Tip menu popup modal.

---

## Contributing

Contributions are welcome! Please fork the repository and submit pull requests.

---

## License

This project is licensed under the MIT License.

---

## Contact

For questions or support, please contact the project maintainer.
