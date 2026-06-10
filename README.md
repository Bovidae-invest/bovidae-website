# 🐄 Bovidae Investments — Website

A complete multi-page website for **Bovidae Investments**, a Zimbabwean
agribusiness offering livestock, butchery and grocery services.

---

## 📄 Pages

| File | Page |
|---|---|
| `index.html` | Home — hero, about, services, why us |
| `livestock.html` | Livestock — goats, sheep, chickens, cattle |
| `butchery.html` | Butchery — all meat cuts with prices |
| `grocery.html` | Grocery — filterable product grid |
| `catalog.html` | Full catalog — all 3 departments, tabbed |
| `contact.html` | Contact — form, phone, WhatsApp, email |

---

## 📁 Folder Structure

```
bovidae-website/
├── index.html
├── livestock.html
├── butchery.html
├── grocery.html
├── catalog.html
├── contact.html
├── README.md
└── assets/
    ├── css/
    │   └── style.css          ← All styles
    ├── js/
    │   ├── cart.js            ← Cart system (localStorage)
    │   └── main.js            ← Nav, footer, shared functions
    └── images/
        ├── bovidae_logo.png   ← Your logo
        ├── about_farm.jpg
        ├── slide_goats.jpg
        ├── slide_butchery.jpg
        ├── slide_grocery.jpg
        ├── slide_sheep.jpg
        ├── service_livestock.jpg
        ├── service_butchery.jpg
        ├── service_grocery.jpg
        ├── why_fresh.jpg
        ├── why_pricing.jpg
        ├── why_trusted.jpg
        ├── why_oneroof.jpg
        ├── why_bulk.jpg
        ├── why_quality.jpg
        └── catalog/
            ├── cat_boer_goat_adult.jpg
            ├── cat_boer_goat_kid.jpg
            ├── cat_dorper_ewe.jpg
            ├── cat_dorper_ram.jpg
            ├── cat_chicken_adult.jpg
            ├── cat_day_old_chicks.jpg
            ├── cat_beef_steer.jpg
            ├── cat_breeding_cow.jpg
            ├── cat_beef_rump.jpg
            ├── cat_beef_brisket.jpg
            ├── cat_beef_mince.jpg
            ├── cat_boerewors.jpg
            ├── cat_chicken_braai.jpg
            ├── cat_chicken_fillet.jpg
            ├── cat_goat_chops.jpg
            ├── cat_mutton_leg.jpg
            ├── cat_offal.jpg
            ├── cat_sweet_potatoes.jpg
            ├── cat_red_onions.jpg
            ├── cat_farm_eggs.jpg
            ├── cat_roller_meal.jpg
            ├── cat_cooking_oil.jpg
            ├── cat_white_sugar.jpg
            ├── cat_tomatoes.jpg
            └── cat_cold_drinks.jpg
```

---

## 🛒 Cart System

The cart persists across all pages using `localStorage`:

- **SELECT** a product on any page → it's added to the cart
- **SUBMIT ORDER** floating button appears once items are selected
- Cart survives page navigation
- Order summary + enquiry form on submission
- Cart clears after order is submitted

---

## 🚀 Going Live (Free)

### Step 1 — Install Git
Download from **git-scm.com** and install.

### Step 2 — Create GitHub repo
Go to **github.com** → New repository → `bovidae-website` → Public

### Step 3 — Push to GitHub
```bash
cd bovidae-website
git init
git add .
git commit -m "Initial website"
git branch -M main
git remote add origin https://github.com/YOURUSERNAME/bovidae-website.git
git push -u origin main
```

### Step 4 — Deploy on Netlify (free)
1. Go to **netlify.com** → Sign up with GitHub
2. **Add new site** → Import from Git → GitHub → `bovidae-website`
3. Click **Deploy** — live in 30 seconds!

### Step 5 — Update the website anytime
```bash
# Make changes in VS Code, then:
git add .
git commit -m "Updated prices"
git push
# Netlify auto-deploys in ~30 seconds ✅
```

---

## ✏️ What to Update Before Going Live

Open each file in VS Code and update:

| Item | Where to find it |
|---|---|
| Phone number | Search `+263 XXX XXX XXX` in all files |
| Email address | Search `info@bovidaeinvestments.co.zw` |
| WhatsApp link | Search `263000000000` in contact.html |
| Physical address | In `contact.html` |
| Prices | In the relevant HTML page |
| Social links | Search `href="#"` near the social buttons |

---

## 👨‍💻 Designer

**Thuthukani Arnold Hanana** — credited in the footer of every page.

---

*Bovidae Investments — From Our Farm To Your Table 🇿🇼*
