# 🎨 DreamCanvas – AI Image Generation Platform

DreamCanvas is a full-stack AI-powered platform that allows users to generate high-quality images, train custom AI models, and manage subscriptions using Stripe.

---

## 🚀 Features

- 🧠 **AI Image Generation**

  - Generate images using advanced models (Flux Dev, Flux Schnell, custom models)
  - Adjustable parameters (guidance, steps, aspect ratio, quality)

- 🧩 **Custom Model Integration**

  - Train and use personalized AI models
  - Dynamic prompt enhancement based on selected model

- 💳 **Stripe Payment Integration**

  - Subscription-based and one-time payments
  - Customer portal & billing management
  - Credit-based system for usage

- 🔐 **Authentication System**

  - Login / Signup / Password Reset
  - Supabase authentication

- 📊 **User Credit System**

  - Image generation credits
  - Model training credits
  - Auto-update after successful payments

- 🎛️ **Advanced UI Controls**

  - Sliders (guidance, steps, quality)
  - Dynamic form validation with Zod
  - Responsive UI with TailwindCSS

---

## 🛠️ Tech Stack

### Frontend

- Next.js (App Router)
- React
- TypeScript
- TailwindCSS
- ShadCN UI

### Backend

- Supabase (Auth + Database)
- Stripe (Payments & Subscriptions)
- Replicate API (AI models)

### Validation & State

- React Hook Form
- Zod
- Zustand (state management)

---

## 📂 Project Structure

```
/app                 → Next.js pages (routing)
/components          → UI components (forms, sliders, etc.)
/lib                 → utilities (Stripe, Supabase, helpers)
/store               → Zustand state management
/types               → TypeScript types
/public              → Static assets
```

---

## ⚙️ Environment Variables

Create a `.env.local` file and add:

```env
NEXT_PUBLIC_REPLICATE_USER_NAME=your_replicate_username
STRIPE_SECRET_KEY=your_stripe_secret
STRIPE_SECRET_KEY_LIVE=your_live_key
SUPABASE_URL=your_supabase_url
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

---

## ▶️ Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

App will be available at:

```
http://localhost:3000
```

---

## 💳 Stripe Integration

- Checkout sessions for subscriptions & payments
- Webhook handling for:

  - Subscription updates
  - Payment success

- Billing portal support

---

## 🧠 AI Generation Flow

1. User selects model
2. Inputs prompt & parameters
3. Request sent to backend
4. Image generated via Replicate API
5. Result stored & displayed

---

## 🔄 Credits System

- Credits assigned via Stripe metadata:

  - `image_generation_count`
  - `model_training_count`

- Stored in Supabase
- Updated after successful payments

---

## 🧪 Validation

All forms are validated using **Zod**:

- Required fields
- Min/max constraints
- Type safety across frontend & backend

---

## 📸 Screenshots (optional)

_Add screenshots of your UI here_

---

## 📌 Future Improvements

- Image history & gallery
- Download/share features
- Model marketplace
- Performance optimization
- Role-based access

---

## 👨‍💻 Author

**Abdelrahman Ibrahim Foad**
Network Engineer & Software Developer

---

## 📄 License

This project is for educational and personal use.
