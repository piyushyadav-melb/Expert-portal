# Expert Portal - Simple Guide

## What is this?
A modern web application built for **Experts** (consultants, therapists, coaches) to manage their professional practice, connect with customers, and conduct video consultations.

## Main Features

### 🔐 **Authentication & Onboarding**
- **Secure login/registration** with email verification
- **Multi-step onboarding** process for new experts
- **Profile completion** with personal and professional details
- **Identity verification** system

### 📊 **Dashboard & Analytics**
- **Real-time dashboard** with key metrics and statistics
- **Revenue tracking** and booking analytics
- **Performance insights** and customer feedback
- **Quick access** to recent activities

### 📅 **Schedule Management**
- **Calendar integration** with FullCalendar
- **Availability management** - set working hours
- **Time zone support** for global experts
- **Recurring schedule** patterns
- **Unavailable dates** marking

### 📋 **Booking Management**
- **View all bookings** in organized tables
- **Booking status** management (pending, confirmed, completed)
- **Customer information** and booking details
- **Booking history** and analytics
- **Conflict prevention** system

### 💬 **Real-time Chat**
- **Instant messaging** with customers
- **File sharing** capabilities (images, documents)
- **Emoji support** and rich text formatting
- **Read receipts** and typing indicators
- **Chat history** and search

### 📹 **Video Meetings**
- **VideoSDK integration** for high-quality video calls
- **Meeting room** creation and management
- **Screen sharing** and collaboration tools
- **Meeting recordings** (if enabled)
- **Secure access** controls

### 📁 **File Management**
- **File upload/download** system
- **Document organization** and categorization
- **File sharing** with customers
- **Storage management** and cleanup

### 🔔 **Notification System**
- **Real-time notifications** via WebSocket
- **Email notifications** for important events
- **In-app notification** bell and dropdown
- **Notification preferences** and settings

### 👤 **Profile Management**
- **Professional profile** with photos and bio
- **Service categories** and specializations
- **Pricing and availability** settings
- **Verification status** and credentials

## Technology Stack

### **Frontend Framework**
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Accessible component library

### **State Management**
- **Redux Toolkit** - Global state management
- **React Query** - Server state management
- **Zustand** - Lightweight state management

### **UI Components**
- **Radix UI** - Headless UI components
- **Lucide React** - Icon library
- **Framer Motion** - Animation library
- **React Hook Form** - Form management

### **Real-time Features**
- **Socket.io** - WebSocket communication
- **VideoSDK** - Video calling integration

### **Calendar & Scheduling**
- **FullCalendar** - Calendar component
- **React Day Picker** - Date selection
- **Date-fns** - Date manipulation

### **Data Visualization**
- **Chart.js** - Charts and graphs
- **Recharts** - React chart library

## Project Structure

```
expert-portal/
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Authentication pages
│   ├── (dashboard)/       # Main dashboard pages
│   ├── onboarding/        # Expert onboarding flow
│   └── meeting/           # Video meeting pages
├── components/            # Reusable UI components
│   ├── auth/              # Authentication components
│   ├── chat/              # Chat system components
│   ├── dashboard/         # Dashboard components
│   ├── ui/                # Base UI components
│   └── partials/          # Layout partials
├── config/                # Configuration files
├── hooks/                 # Custom React hooks
├── lib/                   # Utility libraries
├── redux/                 # Redux store and slices
├── service/               # API service functions
└── utils/                 # Helper utilities
```

## How to Set Up

### **Requirements**
- Node.js 18+
- npm or yarn package manager
- Backend API running (expert-customer-backend)

### **Quick Start**
1. **Install dependencies**: `npm install`
2. **Environment setup**: Create `.env.local` file with required variables
3. **Start development server**: `npm run dev`
4. **Open browser**: Navigate to `http://localhost:3000`

### **Environment Variables**
```env
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_SOCKET_URL=http://localhost:3000
NEXT_PUBLIC_VIDEOSDK_API_KEY=your_videosdk_key
```

## Key Pages & Routes

### **Authentication**
- `/` - Landing page
- `/login` - Expert login
- `/register` - Expert registration
- `/forgot-password` - Password reset

### **Onboarding**
- `/onboarding` - Multi-step expert setup
- Step 1: Personal Information
- Step 2: Professional Details
- Step 3: Identity Verification

### **Dashboard**
- `/dashboard` - Main dashboard with analytics
- `/schedule` - Calendar and availability management
- `/bookings` - Booking management and history
- `/meetings` - Video meeting management
- `/chat` - Customer chat interface
- `/profile` - Expert profile management

## Main Components

### **Layout Components**
- `DashboardLayout` - Main app layout with sidebar
- `Sidebar` - Navigation sidebar
- `Header` - Top navigation bar
- `Footer` - Page footer

### **Feature Components**
- `ChatInterface` - Real-time chat system
- `CalendarView` - Schedule management
- `BookingTable` - Booking management
- `VideoMeeting` - Video call interface
- `FileUpload` - File management
- `NotificationBell` - Notification system

### **UI Components**
- `Button` - Custom button component
- `Input` - Form input components
- `Modal` - Dialog and modal components
- `Table` - Data table components
- `Card` - Content card components

## State Management

### **Redux Slices**
- `authSlice` - Authentication state
- `profileSlice` - Expert profile data
- `bookingSlice` - Booking management
- `chatSlice` - Chat system state
- `notificationSlice` - Notification state

### **React Query**
- Server state caching
- Background refetching
- Optimistic updates
- Error handling

## API Integration

### **Service Functions**
- `auth.service.ts` - Authentication API calls
- `profile.service.ts` - Profile management
- `bookings.service.ts` - Booking operations
- `chat.service.ts` - Chat functionality
- `meetings.service.ts` - Video meeting management

### **HTTP Client**
- Axios-based HTTP client
- Request/response interceptors
- Error handling
- Authentication headers

## Security Features
- **JWT token** authentication
- **Protected routes** with middleware
- **Input validation** with Zod schemas
- **CSRF protection** built-in
- **Secure file uploads**

## Performance Features
- **Server-side rendering** (SSR)
- **Static generation** where possible
- **Image optimization** with Next.js
- **Code splitting** and lazy loading
- **Caching** with React Query

## Common Use Cases

### **For New Experts**
1. **Register Account** → Create expert profile
2. **Complete Onboarding** → Fill professional details
3. **Set Schedule** → Define availability
4. **Upload Documents** → Add credentials
5. **Start Accepting Bookings** → Begin consultations

### **For Active Experts**
1. **Check Dashboard** → View daily metrics
2. **Manage Schedule** → Update availability
3. **Handle Bookings** → Accept/decline appointments
4. **Chat with Customers** → Provide support
5. **Conduct Meetings** → Video consultations
6. **Update Profile** → Maintain professional info

## Troubleshooting Tips

### **Common Issues**
- **Build errors** - Check TypeScript types and imports
- **API connection** - Verify backend is running and URLs are correct
- **Authentication** - Check JWT token storage and expiration
- **Socket connection** - Ensure WebSocket server is running
- **Video calls** - Verify VideoSDK API key and configuration

### **Development Tips**
- Use `npm run dev` for development with hot reload
- Check browser console for client-side errors
- Use Redux DevTools for state debugging
- Use React Query DevTools for API debugging
- Test on different screen sizes for responsive design

### **Performance Tips**
- Use Next.js Image component for optimized images
- Implement proper loading states
- Use React.memo for expensive components
- Optimize bundle size with dynamic imports
- Monitor Core Web Vitals

---

**Note**: This is a simplified overview. For detailed technical information and API documentation, refer to the backend documentation and individual component files.
