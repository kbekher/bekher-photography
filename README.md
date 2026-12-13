# Kristina Bekher | Film Photo Gallery | Portfolio Website

> A minimalistic portfolio site showcasing my film photography 🎞️

## 📸 Preview

[www.kristinabekher.com](https://www.kristinabekher.com/)

![image](https://github.com/user-attachments/assets/dac13ba6-22a3-434b-a261-6371dba3eb63)
---

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animation**: [Framer Motion](https://www.framer.com/motion/)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (for maintainability as project grows)
- **Hosting**: [Vercel](https://vercel.com/)
- **Image Delivery**: [AWS CloudFront](https://aws.amazon.com/cloudfront/) (for fast and efficient image serving)

---

## 🚀 Getting Started (Local Development)

```bash
git clone https://github.com/kbekher/bekher-photography.git
cd bekher-photography
pnpm install   # or npm / yarn
npm run dev       # Starts development server on http://localhost:3000
```

---

## 🧩 Features

- Smooth page transitions and image animations  
- Responsive layout optimized for all devices  
- Lazy-loaded and CDN-served high-resolution images  
- Clean codebase for easy customization and future growth  

---

## Contact form

The About page has a work-inquiry form (server action in `src/app/about/actions.ts`, sent with nodemailer over SMTP). It sends through Gmail SMTP (`smtp.gmail.com:465`) and delivers to the same mailbox; `EMAIL_PASS` is a Google App Password. Copy `.env.example` to `.env.local` and set `EMAIL_USER` and `EMAIL_PASS` (also in Vercel). Spam protection is a hidden honeypot field plus a minimum fill time of about 3 seconds.

---

## 📝 License

MIT — Feel free to use and modify.
