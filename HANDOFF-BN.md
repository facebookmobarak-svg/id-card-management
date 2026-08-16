# ID Card Management — Developer Handoff

এই ZIP ফাইলে বর্তমান ওয়েবসাইটের সম্পূর্ণ editable source code রয়েছে।

## বর্তমান প্রযুক্তি

- Next.js 16 + React 19 + TypeScript
- Vinext/Vite
- Cloudflare Worker-compatible build
- বর্তমান রেকর্ড ও সাধারণ account data: Browser Local Storage
- ChatGPT/Sites sign-in helper অন্তর্ভুক্ত

## গুরুত্বপূর্ণ বর্তমান সীমাবদ্ধতা

1. কাজ, checklist, card এবং address-এর বেশিরভাগ data Local Storage-এ থাকে।
2. অন্য device বা browser-এ data স্বয়ংক্রিয়ভাবে sync হয় না।
3. Local registration production-grade authentication নয়।
4. Google button Sites/ChatGPT sign-in flow ব্যবহার করে; অন্য hosting-এ Google OAuth/Firebase/Supabase configuration লাগবে।
5. Browser data clear করলে locally saved data হারানোর ঝুঁকি আছে।

## Production-ready করার অগ্রাধিকার

1. Local Storage থেকে PostgreSQL/Supabase/Firebase/Cloudflare D1 database-এ migration।
2. বাস্তব Google OAuth authentication।
3. Admin/User role এবং HR member allowlist।
4. প্রতিটি record-এর server-side CRUD API।
5. Image/file upload-এর জন্য object storage।
6. Backup, restore, audit log এবং CSV/PDF export।
7. Private deployment, HTTPS এবং environment-variable configuration।

## অন্য ChatGPT/Developer-কে যে নির্দেশনা দেবেন

> এই ZIP-এর বর্তমান UI ও সব module অক্ষত রেখে এটিকে production-ready multi-user HR Operations application বানান। প্রথমে source audit করুন। এরপর Local Storage data model-কে secure cloud database-এ নিন, real Google OAuth যোগ করুন, Admin/User role, server-side CRUD, backup/restore, audit log এবং private deployment সম্পন্ন করুন। বিদ্যমান বাংলা UI, Daily Work, Month-End Checklist, ID Card, Visiting Card এবং Branch Address module-এর design পরিবর্তন করবেন না—শুধু প্রয়োজনীয় backend ও security architecture যোগ করুন।

## চালানোর সাধারণ ধাপ

1. Node.js 22.13 বা পরবর্তী version install করুন।
2. Project folder-এ terminal খুলুন।
3. `npm install`
4. `npm run dev`

Deployment platform পরিবর্তন করলে `vite.config.ts`, `worker/index.ts`, authentication এবং database integration platform অনুযায়ী পরিবর্তন করতে হবে।
