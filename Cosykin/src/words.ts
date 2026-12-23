import type { Kind } from './theme';

export const NAMES_LIST: Kind[] = ['capling', 'dozzo', 'woolby'];
export const FRIEND: Record<Kind, string> = { capling: 'Capling', dozzo: 'Dozzo', woolby: 'Woolby' };
export const TAGLINE: Record<Kind, string> = { capling: 'Good with tea, long stories and small brave steps.', dozzo: 'Stays up with you when you can’t sleep.', woolby: 'Helps when your thoughts are in a tangle.' };
export const STORY: Record<Kind, [string, string]> = {
  capling: ['Grew up under an old oak', 'Learned to wait out the rain, so it’s never in a hurry. Likes ginger tea, and hearing how things turned out.'],
  dozzo: ['Stays up so you can rest', 'Used to light the way home for the night bus. Likes blankets, quiet questions and the hour before sleep.'],
  woolby: ['Was nearly a very long jumper', 'Knows most knots come loose if you’re patient. Likes lists, silly jokes and finding the first thread.'] };
export const TRAITS: Record<Kind, number[]> = { capling: [84, 60, 90, 72, 66], dozzo: [50, 94, 58, 90, 46], woolby: [76, 58, 62, 70, 94] };
export const WAKE_LINE: Record<Kind, string> = { capling: 'Hello! Tea’s on.', dozzo: 'Oh, hi. I was just resting my eyes.', woolby: 'You found me!' };

export type Q = 'q1' | 'q2' | 'q3';
export const QUESTIONS: Q[] = ['q1', 'q2', 'q3'];
export const ASK: Record<Q, { n: number; back: 'about' | 'q1' | 'q2'; next: 'q2' | 'q3' | 'portrait'; title: string; options: string[]; button: string; chip: string }> = {
  q1: { n: 3, back: 'about', next: 'q2', title: 'It’s a free evening. What sounds good?', options: ['A long walk', 'Blanket and a film', 'Seeing people', 'Making something'], button: 'Hang the wallpaper', chip: 'There’s a window' },
  q2: { n: 4, back: 'q1', next: 'q3', title: 'After a hard day, what helps you most?', options: ['Talking it out', 'Quiet company', 'A good laugh', 'A small plan'], button: 'Put up a shelf', chip: 'The wallpaper is up' },
  q3: { n: 5, back: 'q2', next: 'portrait', title: 'What would you like a bit more of?', options: ['Calm', 'Energy', 'A clear head', 'Company'], button: 'Roll out the rug', chip: 'Books on the shelf' } };
export const FIT: Record<Q, string> = { q1: 'cdcw', q2: 'cdww', q3: 'dcwc' };
export const KIND_OF: Record<string, Kind> = { c: 'capling', d: 'dozzo', w: 'woolby' };
export const P1 = ['A long walk clears your head', 'You recharge under a blanket', 'You feel better around people', 'You feel better with busy hands'];
export const P2 = ['on a hard day it helps to talk', 'on a hard day you like quiet company', 'on a hard day a good laugh helps', 'on a hard day a small plan helps'];
export const P3 = ['a bit more calm', 'a bit more energy', 'a clearer head', 'a bit more company'];
export const HEAD = ['Someone who needs to talk it through', 'Someone who likes a soft landing', 'Someone who finds the funny side', 'Someone who works it out'];

export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const DAYS_IN = (m: number, y: number) => new Date(y, m + 1, 0).getDate();
export const WHEEL = { bd: Array.from({ length: 31 }, (_, i) => String(i + 1)), bm: MONTHS, by: Array.from({ length: 77 }, (_, i) => String(2016 - i)) };

// The sample conversation, notes and diary from the design. There is no real AI behind the friends yet.
export const YOU = ['It went okay. I was really nervous at the start.', 'The part about the school project. I forgot to worry.', 'I think I’ll tell my sister tonight.'];
export const PET = ['Hi {n}. How did the interview go?', 'Nervous, and you still walked in. Which part felt best?', 'You forgot to worry. I’m writing that one down.', 'Good idea. I’d love to hear what she says.'];
export const REPLY = ['That sounds like a lot. What part of it is loudest right now?', 'Okay. Let’s take just that one bit. What would make it a little lighter?', 'I’ll remember that. Thank you for telling me.', 'No rush. I’m still reading.'];
export const OLD = ['The sun came out at lunch.', 'Soup. Really good soup.', 'My sister laughed so hard she snorted.', 'I finished the book.'];
export type Page = { day: string; title: string; t: string; good: string; from: string };
export const PAGES: Page[] = [
  { day: 'Today', title: 'The interview', t: 'You were nervous, and you walked in anyway. The school project was the best part. You forgot to worry.', good: 'The bus driver waited for you.', from: 'From a call this evening.' },
  { day: 'Yesterday', title: 'You practised anyway', t: 'You didn’t feel like it, but you said your answers out loud to me three times. The third one sounded like you.', good: 'The kitchen smelled of toast.', from: 'From a call, and two notes.' },
  { day: 'Monday', title: 'Soup and a long film', t: 'A slow day. You said you needed one, and you didn’t say sorry for it.', good: 'Really good soup.', from: 'From the notebook.' },
  { day: 'Sunday', title: 'Your sister rang', t: 'You talked for an hour and mostly laughed. You said you should do that more.', good: 'She laughed so hard she snorted.', from: 'From a call.' },
  { day: 'Saturday', title: 'A walk in the rain', t: 'You left your umbrella at home on purpose. You said the park was nicer empty.', good: 'A dog said hello.', from: 'From the notebook.' }];
export const MEMORIES = ['Your sister makes you laugh', 'You had an interview on Wednesday', 'Mornings are hard for you', 'You like walking in the rain', 'You’re learning to cook'];
