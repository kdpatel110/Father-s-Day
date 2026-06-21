# Happy Father's Day site, for Miteshbhai 🎞️

Hey Dhruvi! Here's how to make this fully yours and get it live in a few minutes.

## 1. Add your real photos

Go to the `images` folder. You'll see 5 placeholder files:

```
photo1.jpg
photo2.jpg
photo3.jpg
photo4.jpg
photo5.jpg
```

Just replace each one with your own photo, but keep the exact same file name (`photo1.jpg`, `photo2.jpg`, etc). Any photo works, portrait shaped ones (taller than wide) look the best since they fit the polaroid frame nicely. If your photo isn't a jpg, rename the extension to match (like change `photo1.jpg` to `photo1.png` AND update that same change inside `index.html`, search for `photo1.jpg` and edit it there too).

## 2. Edit the captions (optional)

Open `index.html` in any text editor (Notepad, TextEdit, VS Code, anything). Search for these lines and change them to whatever you like:

- The 5 short captions under each photo (`frame-caption`)
- The 5 longer notes that show up when you tap/flip a photo (`polaroid-back`)
- The final letter to Papa (`letter-body`), it already has a message written in Gujarati, edit freely
- The eyebrow text "મિતેષભાઈ માટે · ધ્રુવિ તરફથી" at the very top, in case you want to change it

## 3. How the site works

- It opens with a "Happy Father's Day" popup with a Click Here button
- Tapping it reveals a wall of polaroid photos that drop in as you scroll
- Tap any photo and it flips over to show a handwritten-style note
- It ends with your letter to Papa and a footer line

Everything is plain HTML, CSS and JS. No build step, no installs needed.

## 4. Get a live link (takes about a minute)

The easiest way, no signup needed:

1. Go to **https://app.netlify.com/drop** on your laptop
2. Drag the whole `fathers-day-website` folder into that page
3. It'll instantly give you a live link like `https://something-random.netlify.app`
4. Send that link to your dad 🎉

Other options if you want a permanent link tied to your name:
- **Netlify** (free account) or **Vercel** (free account): sign up, drag and drop the same folder
- **GitHub Pages**: push this folder to a GitHub repo and turn on Pages in repo settings

## 5. Before you send it

Open `index.html` by double-clicking it (it'll open in your browser) to preview everything on your own laptop or phone first, just to make sure your photos and captions look right.

Happy Father's Day to Miteshbhai! ❤️
