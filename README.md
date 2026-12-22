<div align="center">

# 🌾 Kheti Bazaar (खेती बाज़ार)

**India's Trusted Digital Agri Marketplace — Buy • Sell • Rent • Grow**

Direct farm-to-buyer marketplace connecting Indian farmers, wholesale buyers, and agricultural machinery owners with **zero middlemen**.

![Hero Banner](frontend/src/assets/hero-farmer.jpg)

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.4-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Languages](https://img.shields.io/badge/Languages-6%20Indian%20Languages-087D28)](#multilingual-support)
[![Deploy](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel)](https://vercel.com/new)
[![License](https://img.shields.io/badge/Status-Active-success)](#)

</div>

---

## ✨ Key Features

- **Direct Marketplace**: Buy & sell grains, pulses, vegetables, fruits, seeds, fertilizers, dairy, and livestock directly from farmers.
- **Farm Machinery Rentals**: Rent tractors, combine harvesters, rotavators, and irrigation kits at transparent hourly/acre rates.
- **Live Mandi Rates**: Daily crop prices and trend indicators across major Indian mandis.
- **Multilingual Support (6 Languages)**: Dynamic instant switching across **हिंदी (Hindi), English, বাংলা (Bengali), தமிழ் (Tamil), ગુજરાતી (Gujarati), తెలుగు (Telugu)**.
- **Phone + OTP Login**: Modern split-screen login & register flow with 6-digit demo OTP (`123456`), email/password login, forgot password modal, and welcome modal.
- **Full Profile Dashboard**: Sidebar-based profile with My Posts, Saved Posts, My Ads, Wallet (`50 पॉइंट`), Notifications, Language Switcher, Blocked Users, Privacy & Ads, Help Center, and Logout.
- **Admin Panel**: Dedicated Admin Login + modular Admin Dashboard (`Dashboard`, `Users & Farmers`, `Listings Approval`, `Mandi Rates`, `Reports`, `Settings`).
- **4-Step Create Post Wizard**: Category selection, product details, photo upload, location & contact, plus a **sticky Live Preview Card**.
- **Rich Product Detail View**: Image gallery with fullscreen modal, description, details grid, seller contact (`tel:` & WhatsApp), save/share, and safety tips.
- **Consistent 5-Column Footer**: Shared multilingual footer across Home, About Us, View Post, and Profile pages.

---

## 📸 Showcase

| Empowering Farmers | Fresh Grains & Pulses |
| :---: | :---: |
| ![Empowering Farmers](frontend/src/assets/empowering-farmers.jpg) | ![Grains](frontend/src/assets/grains.jpg) |

| Organic Fertilizers | Dairy & Livestock |
| :---: | :---: |
| ![Fertilizer](frontend/src/assets/fertilizer.jpg) | ![Dairy](frontend/src/assets/dairy.jpg) |

---

## 🌐 Multilingual Support

All core UI strings, navigation links, hero content, promotional cards, and footer text are managed centrally in [`frontend/src/i18n.js`](frontend/src/i18n.js):

- `hi` — हिंदी (Hindi)
- `en` — English
- `bn` — বাংলা (Bengali)
- `ta` — தமிழ் (Tamil)
- `gu` — ગુજરાતી (Gujarati)
- `te` — తెలుగు (Telugu)

---

## 📁 Project Structure

```text
KHETI/
├── app/                         # Mobile app (Expo / React Native)
├── backend/                     # Backend service
└── frontend/                    # React + Vite web application
    ├── vercel.json              # SPA routing config for Vercel
    └── src/
        ├── assets/              # Project images (hero, dairy, grains, fertilizer)
        ├── i18n.js              # 6-language translation dictionaries
        ├── pages/
        │   ├── files/           # All page components (Home, About, Category, CreatePost, ProductDetail, Profile, Login, AdminLogin, AdminPage, Footer)
        │   └── style/           # Dedicated CSS files for each page
        └── components/
            ├── About/           # AboutHero, AboutStats, AboutMission
            ├── Admin/           # AdminSidebar, AdminDashboard, AdminUsers, AdminListings, AdminMandiRates, AdminReports, AdminSettings
            ├── Category/        # CategoryHeader, CategoryFilters, CategoryProductGrid
            ├── CreatePost/      # Step1Category, Step2Details, Step3Photos, Step4LocationContact, LivePreviewCard
            ├── Home/            # HeroSection, CategoriesSection, MandiRentalsSection, TrustStoriesSection, PromoFooterSection
            ├── ProductDetail/   # ProductGallery, ProductDescriptionInfo, ProductPriceSellerCard, ProductActionsSafety
            └── Profile/         # ProfileSidebar, ProfileInfo, ProfileMyPosts, ProfileSavedPosts, ProfileAds, ProfileWallet, ProfileNotifications, ProfileLanguage, ProfileBlocked, ProfilePrivacy, ProfileHelp
```

---

## 🚀 Getting Started

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

### Demo Login

1. Click **लॉगिन / रजिस्टर** in the navbar.
2. Enter any 10-digit mobile number and click **Send OTP**.
3. Enter demo OTP **`123456`** and click **Sign In to Kheti Bazaar →**.
4. Click **Explore Marketplace →** to access your Profile dropdown (`MV Madhaw ⌄`).

---

## ☁️ Deploy on Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and import `Madhawverma/khetibazaar`.
2. Set **Root Directory** to `frontend`.
3. Framework Preset: **Vite** | Build Command: `npm run build` | Output Directory: `dist`.
4. Click **Deploy**.

---

<div align="center">

**© 2026 खेती बाज़ार (Kheti Bazaar)** • Made in India, for Farmers 🇮🇳

</div>
