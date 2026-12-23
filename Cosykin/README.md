# Cosykin, the iPhone app

Made with Expo (SDK 58), React Native and TypeScript. It opens in the free Expo Go app.

## Open it on an iPhone

You need Node 22.13 or newer on the Mac, and Expo Go on the phone, signed in to the same Expo account.

1. In Terminal, go into this folder.
2. `npm install`
3. `npx expo login`
4. `npx expo start --go`, then scan the QR code with the iPhone camera.

If the phone can't connect: `npx expo start --go --tunnel`

## What is where

- `App.tsx` puts the room, the screens and the moves between them together.
- `src/pet/` is the three friends: `art.ts` their separate parts, `engine.ts` how they move, `Pet.tsx` how they are drawn.
- `src/Room.tsx` is the room and how it fills up. `src/art/` holds the drawings from the design.
- `src/screens/` has every screen. `src/words.ts` has the wording and the sample chats.
- `src/anim.ts` has every animation and its timing. `src/theme.ts` has the colours.
- `src/store.ts` remembers everything, and saves it on the phone only.

## Mockups

Sign-in, the price page and the phone and message buttons are pictures of how they will work. Nothing charges money, makes an account or sends anything anywhere. The friends' answers and the diary are samples.
