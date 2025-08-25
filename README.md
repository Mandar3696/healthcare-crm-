# CareFlow - Healthcare Management System

A comprehensive healthcare CRM built with React, TypeScript, and Supabase for managing patients, appointments, medical records, and billing.

![CareFlow](https://img.shields.io/badge/CareFlow-Healthcare%20CRM-blue)
![React](https://img.shields.io/badge/React-18.3.1-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-blue)
![Supabase](https://img.shields.io/badge/Supabase-Auth%20%26%20DB-green)

## 🚀 Features

### 🔐 Authentication
- **Simple Sign Up/Sign In** - No email confirmation required
- **Auto-login** after registration
- **Secure password management**
- **Session management**

### 👥 Patient Management
- Complete patient profiles
- Medical history tracking
- Contact information
- Emergency contacts

### 👨‍⚕️ Doctor Management
- Doctor profiles and specializations
- Consultation fee management
- Availability tracking

### 📅 Appointment System
- **Book appointments** with patients and doctors
- **Real-time scheduling**
- **Status tracking** (scheduled, completed, cancelled, no-show)
- **Revenue calculation**

### 📋 Medical Records
- Digital medical records
- Diagnosis tracking
- Prescription management
- Lab results storage

### 💰 Billing & Invoicing
- Generate professional invoices
- Payment tracking
- Revenue analytics

### ⚙️ Settings & Security
- **Change password** functionality
- **Sign out other sessions**
- **Session refresh**
- **Notification preferences**

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **UI Components**: shadcn/ui, Tailwind CSS
- **Backend**: Supabase (Auth, Database, Real-time)
- **Routing**: React Router DOM
- **State Management**: React Query
- **Icons**: Lucide React

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Mandar3696/healthcare-crm-.git
   cd healthcare-crm-
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:8080`

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign up/Login with GitHub
   - Click "New Project"
   - Import your GitHub repository

2. **Configure environment variables**
   - Add your Supabase URL and Anon Key
   - Deploy!

### Deploy to Netlify

1. **Connect to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Connect your GitHub repository
   - Set build command: `npm run build`
   - Set publish directory: `dist`

2. **Add environment variables**
   - Go to Site Settings > Environment Variables
   - Add your Supabase credentials

## 📊 Database Schema

The application uses Supabase with the following main tables:
- `profiles` - User profiles
- `patients` - Patient information
- `doctors` - Doctor profiles
- `appointments` - Appointment scheduling
- `medical_records` - Medical history
- `invoices` - Billing information

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── AppSidebar.tsx  # Main navigation sidebar
│   └── ProtectedRoute.tsx # Auth protection
├── hooks/              # Custom React hooks
├── integrations/       # External service integrations
│   └── supabase/       # Supabase client and types
├── pages/              # Application pages
│   ├── Auth.tsx        # Authentication
│   ├── Dashboard.tsx   # Main dashboard
│   ├── Appointments.tsx # Appointment management
│   └── ...             # Other pages
└── lib/                # Utility functions
```

## 🎯 Key Features Demo

### Quick Start
1. **Sign Up** with your email and password
2. **Auto-login** - You'll be redirected to dashboard immediately
3. **Add Patients** - Create patient profiles
4. **Add Doctors** - Set up doctor information
5. **Book Appointments** - Schedule patient visits
6. **Manage Records** - Track medical history

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for beautiful UI components
- [Supabase](https://supabase.com/) for backend services
- [Vite](https://vitejs.dev/) for fast development
- [Tailwind CSS](https://tailwindcss.com/) for styling

## 📞 Support

If you have any questions or need help, please open an issue on GitHub.

---

**Built with ❤️ for healthcare professionals**
