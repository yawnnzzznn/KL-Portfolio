# KL Portfolio: How to Put Your Site Online

This folder is your whole website. It doesn't need any building, coding tools or settings files. You upload the folder as-is and it works.

---

## What's in this folder

```
kl-portfolio/
├── index.html          The page itself (the host opens this first)
├── README.md           This guide (safe to leave in; visitors never see it)
├── css/
│   └── style.css       All the colors, fonts, glass windows and layout
├── js/
│   ├── content.js      ALL your words, project details and image captions
│   └── app.js          Makes everything work: windows, taskbar, fish, bubbles
└── assets/             Every image on the site
    ├── background.jpg              Desktop wallpaper
    ├── kimberly.jpg                Your photo on the front page
    ├── kimberly-about.jpg          Your photo in About me
    ├── fish-*.png                  The 7 swimming fish
    ├── cursor.png, cursor@2x.png   The pixel arrow cursor
    ├── start-button.png            Bottom-left start orb
    ├── favicon.png                 Little icon in the browser tab
    ├── tiktok-*.jpg                TikTok Beauty & Lifestyle examples
    ├── brand-*.jpg                 Brand Partnerships examples
    └── meet-fresh-insights-*.jpg   Meet Fresh analytics
```

**Important:** keep the folder structure exactly like this. If you move or rename a file, the page won't be able to find it.

---

## Part 1: Put the site online for free (Netlify, about 5 minutes)

Netlify hosts simple sites like this one for free, and you can upload by dragging and dropping. No coding needed.

1. **Unzip the download.** On your computer, find `kl-portfolio.zip`, then double-click it (Mac) or right-click it and choose **Extract All** (Windows). You'll get a folder called `kl-portfolio`.
2. **Open Netlify Drop.** In your web browser, go to **https://app.netlify.com/drop**
3. **Drag the folder in.** Drag the whole `kl-portfolio` folder (the folder itself, not the files inside it) onto the box on that page. Wait for the upload to finish, which takes about 10 to 30 seconds.
4. **Claim your site.** Netlify gives you a web address ending in `.netlify.app`. Sites dropped without an account are locked behind a temporary password, so click the button to **sign up or log in**. Signing up with Google or email is free. This makes the site yours and keeps it online.
5. **Make sure it's public.** Open your project in Netlify. If it says the project is private or password-protected, open the project's settings, find **Visitor access** (or **Access & security**), and set it to public.
6. **Give it a nicer free address (optional).** In your project, go to **Project configuration**, then **Change project name**. Type something like `kimberly-liang`, and your site becomes `https://kimberly-liang.netlify.app`.
7. **Visit your site.** Open the `.netlify.app` address. You should see your Portfolio Notepad, the fish and the bubbles.

### Updating the site later
1. Make your changes to the files in your `kl-portfolio` folder.
2. In Netlify, open your project and go to **Deploys**.
3. Drag the updated `kl-portfolio` folder onto the drag-and-drop box on that page. The live site updates within a minute, at the same address.

### Easy edits you can make yourself
- **Change any wording:** open `js/content.js` in any text editor, such as Notepad on Windows or TextEdit on Mac. Your intro, jobs, projects, captions and contact details are all in plain English near the top. Only change the text **inside the quotation marks**.
- **Swap a photo:** replace the file in `assets/` with a new one that has the **exact same name**, for example a new `kimberly.jpg`.

---

## Part 2: Use your own domain (like kimberlyliang.com)

You'll need a domain you've bought from a registrar such as GoDaddy, Namecheap, Squarespace Domains, Porkbun or Cloudflare. A domain usually costs about $10 to $20 a year. Hosting on Netlify stays free.

### Step A: Tell Netlify about your domain
1. In your Netlify project, go to **Domain management**, then **Add a domain**.
2. Type your domain, for example `www.kimberlyliang.com`, and follow the prompts. Netlify adds both `www.kimberlyliang.com` and `kimberlyliang.com`.
3. Netlify will show **"Pending DNS verification"**. Click it to see the exact records Netlify wants, and keep that page open.

### Step B: Add these records at your registrar
Log in where you bought the domain, open the domain's **DNS settings** (sometimes called "DNS Records," "Manage DNS" or "Advanced DNS"), and add these two records:

| Type  | Host / Name | Value / Points to                     | TTL              |
|-------|-------------|---------------------------------------|------------------|
| A     | `@`         | `75.2.60.5`                           | Automatic / 3600 |
| CNAME | `www`       | `YOUR-SITE-NAME.netlify.app`          | Automatic / 3600 |

- Replace `YOUR-SITE-NAME.netlify.app` with your real Netlify address, for example `kimberly-liang.netlify.app`. Don't include `https://`.
- Some registrars want the Host left **blank** instead of `@`. Both mean "the main domain."
- If your registrar offers an **ALIAS**, **ANAME** or **CNAME flattening** record type for the main domain, Netlify prefers that instead of the A record: set Host `@` and Value `apex-loadbalancer.netlify.com`. If you don't see those options, the A record above works fine.
- **Delete any old records that would clash.** If there's already an `A` or `AAAA` record on `@`, or a `CNAME` on `www`, usually a "parked" or "coming soon" page from the registrar, remove it. Otherwise your domain may still show the old page.
- **Always trust the values Netlify shows you** on the "Pending DNS verification" screen if they differ from this table.

### Step C: Wait, then check
- DNS changes usually start working within an hour, but can take **up to 24 to 48 hours**.
- Once the domain connects, Netlify automatically sets up the free security certificate, so your site opens with `https://` and a lock icon. You'll see this under **Domain management**, then **HTTPS**. If it hasn't happened after a few hours, click **Verify DNS configuration** there.

---

## Prefer Vercel instead?

Vercel is another free host that also works with this folder as-is.

1. Make a free account at **https://vercel.com**, then go to **https://vercel.com/drop**
2. Drag in the `kl-portfolio` folder, give the project a name, and click **Deploy**. You'll get a `.vercel.app` address.
3. **Custom domain:** in your project, go to **Settings**, then **Domains**, and add your domain. Vercel shows records **specific to your project**, so copy exactly what it shows:

| Type  | Host / Name | Value                                                                 |
|-------|-------------|-----------------------------------------------------------------------|
| A     | `@`         | The IP Vercel shows you (often `76.76.21.21` or `216.198.79.1`)        |
| CNAME | `www`       | The target Vercel shows you (it ends in `vercel-dns...com`)            |

Delete any clashing old records, the same as in the Netlify steps above.

---

## Quick troubleshooting

| What you see | What to do |
|---|---|
| Blank page or "Page not found" | You probably dropped the files instead of the folder, or a folder inside a folder. `index.html` must sit at the top level of what you upload. |
| Site asks for a password | Claim the site (Part 1, step 4) and make it public (step 5). |
| Domain still shows the registrar's parked page | Remove the old A/AAAA/CNAME records (Step B) and wait a few more hours. |
| "Not secure" warning on your domain | Wait for the HTTPS certificate, or click **Verify DNS configuration** in Netlify. |
| Fish or photos missing | A file in `assets/` was renamed or moved. Put the original name back. |
