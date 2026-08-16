# GitHub Pages-এ প্রকাশ করার নিয়ম

## ১. GitHub Repository তৈরি

1. GitHub-এ নতুন একটি repository তৈরি করুন।
2. এই ZIP extract করে ভেতরের সব file repository-র root-এ upload করুন।
3. Commit করুন। Default branch-এর নাম `main` রাখুন।

## ২. GitHub Pages চালু

1. Repository-এর **Settings** খুলুন।
2. বাম পাশ থেকে **Pages** নির্বাচন করুন।
3. **Build and deployment → Source** থেকে **GitHub Actions** নির্বাচন করুন।
4. Repository-এর **Actions** tab খুলুন।
5. `Deploy to GitHub Pages` workflow শেষ হওয়া পর্যন্ত অপেক্ষা করুন।
6. সফল হলে Pages section-এ live website link পাওয়া যাবে।

পরেরবার code পরিবর্তন করে `main` branch-এ commit করলেই site স্বয়ংক্রিয়ভাবে আবার publish হবে।

## গুরুত্বপূর্ণ তথ্য

- বর্তমান design ও layout অপরিবর্তিত আছে।
- তথ্য browser-এর Local Storage-এ save হয়। একই browser-এ reload করলে থাকবে।
- অন্য device/browser-এ একই data পাওয়া যাবে না। Browser site-data মুছে দিলে data হারাবে।
- GitHub Pages static hosting হওয়ায় secure cloud database বা server-side authentication দেয় না।
- Local email registration/login ব্যবহার করা যাবে, কিন্তু এটি production-grade security নয়।
- `Google দিয়ে লগইন করুন` বাটনের design রাখা হয়েছে। প্রকৃত Google login চালাতে Firebase Authentication বা Supabase Auth সংযোগ করতে হবে।

## Local computer-এ চালানো

Node.js 22 install করে project folder-এ terminal খুলে চালান:

```bash
npm install
npm run dev
```

তারপর browser-এ `http://localhost:3000` খুলুন।
