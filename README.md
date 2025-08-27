# Islip + Company CPAs Website

A modern, professional website for Islip + Company, CPAs - Sacramento's premier accounting firm with 30+ years of experience.

## Features

- 🎨 **Modern Design**: Professional dark theme with sophisticated UI/UX
- 📱 **Fully Responsive**: Mobile-first design that works on all devices
- ⚡ **Fast Performance**: Built with Next.js 15 and optimized for speed
- 🎭 **Smooth Animations**: Engaging micro-interactions and scroll animations
- 📧 **Contact Form**: Frontend contact form with validation
- 🔍 **SEO Optimized**: Proper meta tags, sitemap, and semantic HTML
- ♿ **Accessible**: Built with accessibility best practices

## Technology Stack

- **Framework**: Next.js 15
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Icons**: Lucide React
- **Animations**: CSS transitions and Framer Motion ready

## Getting Started

### Prerequisites

- Node.js (18.0 or later)
- npm or yarn

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
islip/
├── src/
│   ├── app/
│   │   ├── globals.css          # Global styles
│   │   ├── layout.tsx           # Root layout with SEO
│   │   ├── page.tsx             # Main homepage
│   │   └── sitemap.ts           # SEO sitemap
│   └── components/
│       ├── Navigation.tsx       # Fixed navigation header
│       ├── Hero.tsx             # Hero section with animations
│       ├── About.tsx            # About company section
│       ├── Services.tsx         # Services grid with details
│       ├── Industries.tsx       # Industries served
│       ├── Team.tsx             # Team member profiles
│       ├── Testimonials.tsx     # Client testimonials
│       ├── Resources.tsx        # Resources and downloads
│       ├── Contact.tsx          # Contact form and info
│       └── Footer.tsx           # Footer with links
├── public/
│   └── robots.txt              # SEO robots file
├── package.json
├── tailwind.config.ts          # Tailwind configuration
├── tsconfig.json               # TypeScript configuration
└── next.config.js              # Next.js configuration
```

## Key Sections

### 🏠 Hero Section
- Compelling headline with company tagline
- Call-to-action buttons
- Key statistics (30+ years, 500+ clients, 100% confidential)
- Smooth scroll indicator

### 📋 About Section
- Company story and values
- Why choose Islip + Company
- Professional value propositions
- Trust indicators

### 💼 Services Section
- **Tax Services**: Individual and business tax preparation, planning, and representation
- **Audit & Assurance**: Financial statement audits and assurance services
- **Bookkeeping**: Comprehensive record keeping and financial management
- **Advisory Services**: Strategic financial guidance and business consulting

### 🏢 Industries Served
- Healthcare Practices
- Legal Firms  
- Real Estate
- Non-Profits
- Professional Services
- Small Businesses

### 👥 Team Section
- Professional team member profiles
- Credentials and specializations
- Experience highlights

### ⭐ Testimonials
- Client success stories
- 5-star ratings
- Real business outcomes

### 📚 Resources
- Tax calendar and deadlines
- Financial planning guides
- Business formation resources
- Interactive calculators
- Newsletter signup

### 📞 Contact Section
- Contact form with validation
- Office location and hours
- Phone and email links
- Interactive elements

## Company Information

- **Name**: Islip + Company, Certified Public Accountants
- **Experience**: 30+ years serving businesses, individuals, and non-profits
- **Location**: 3465 American River Dr, Suite D, Sacramento, CA 95864
- **Phone**: (916) 488-1900
- **Email**: islip@islip.net
- **Tagline**: "Fearless. Passionate. Experienced."

## Design System

### Colors
- **Primary Blue**: #1e3a8a (Deep blue for trust)
- **Gold Accent**: #d4af37 (Gold for prestige)
- **Gray Scale**: Modern gray tones for text and backgrounds

### Typography
- **Font**: Inter (Clean, professional sans-serif)
- **Hierarchy**: Proper heading structure for accessibility

### Components
- Reusable button components
- Card-based layouts
- Responsive grid systems
- Form elements with validation states

## SEO Features

- Semantic HTML structure
- Meta tags and Open Graph data
- Sitemap generation
- Robots.txt file
- Proper heading hierarchy
- Alt text for images
- Schema markup ready

## Performance Optimizations

- Next.js automatic code splitting
- Optimized images and assets
- Minimal bundle size
- Fast loading animations
- Efficient CSS with Tailwind

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Customization

The website is built with modularity in mind. You can easily:

- Update content in component files
- Modify colors in `tailwind.config.ts`
- Add new sections by creating components
- Customize animations and transitions
- Integrate with backend services

## Deployment

This project can be deployed to:

- **Vercel** (recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- Any static hosting service

## License

This project is proprietary and confidential to Islip + Company, CPAs.

---

Built with ❤️ for Islip + Company, CPAs