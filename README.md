# James Harvey Designs

A professional website showcasing health & longevity applications and digital art for TV displays.

## 🌟 About

James Harvey Designs creates innovative AI-powered health applications and beautiful digital art designed to transform unused TV screens into stunning displays. Founded by retired engineer James Harvey, we focus on accessible technology solutions that enhance well-being and promote longer, healthier lives.

## 🚀 Features

- **Health & Longevity Apps** - Primary focus on innovative health tracking and wellness applications
- **Digital Art Gallery** - Curated collection of high-resolution artwork for TV displays
- **Responsive Design** - Optimized for all devices and screen sizes
- **Professional Contact Forms** - Ready for SendGrid integration
- **Legal Pages** - Complete Privacy Policy and Terms & Conditions

## 🛠️ Technology Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **UI Components**: Custom component library
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **Deployment**: Netlify

## 📦 Installation & Development

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) or npm

### Setup
```bash
# Clone the repository
git clone https://github.com/[username]/james-harvey-designs.git
cd james-harvey-designs

# Install dependencies
pnpm install

# Start development server
pnpm run dev

# Build for production
pnpm run build

# Preview production build
pnpm run preview
```

## 🌐 Deployment

### Netlify Deployment

This project is configured for automatic deployment on Netlify:

1. **Build Command**: `pnpm run build`
2. **Publish Directory**: `dist`
3. **Node Version**: 18+

### Environment Variables

For contact form functionality, add these to Netlify:
```
SENDGRID_API_KEY=your_sendgrid_api_key
```

## 📁 Project Structure

```
james-harvey-designs/
├── src/
│   ├── components/          # React components
│   │   ├── HomePage.jsx     # Main landing page
│   │   ├── GalleryPage.jsx  # Digital art gallery
│   │   ├── ContactPage.jsx  # Contact form
│   │   ├── PrivacyPage.jsx  # Privacy policy
│   │   ├── TermsPage.jsx    # Terms & conditions
│   │   └── Layout.jsx       # Main layout wrapper
│   ├── assets/              # Images and static files
│   ├── App.jsx              # Main app component
│   └── main.jsx             # Entry point
├── public/                  # Public assets
├── dist/                    # Production build (generated)
└── package.json             # Dependencies and scripts
```

## 🎨 Digital Art Collection

The gallery features 6 stunning digital artworks:
- **Fluid Illusions** - Abstract flowing patterns
- **Ladies and Shadows** - Elegant portrait silhouettes  
- **Abstract Balance** - Geometric harmony
- **Country Scents** - Romantic countryside scene
- **Pan and Ink** - Artistic interpretation blend
- **New Ladies** - Contemporary vintage portraiture

All artworks are optimized for 4K displays and available in high resolution.

## 📱 Responsive Design

The website is fully responsive and optimized for:
- Desktop computers
- Tablets
- Mobile phones
- Large TV displays

## 🔧 Customization

### Adding New Artworks
1. Add image files to `src/assets/`
2. Update the `artworks` array in `GalleryPage.jsx`
3. Import the new images at the top of the file

### Modifying Content
- **Homepage content**: Edit `src/components/HomePage.jsx`
- **About information**: Update the About section in HomePage
- **Contact details**: Modify `src/components/ContactPage.jsx`

### Styling Changes
- Global styles: `src/index.css`
- Component-specific: Tailwind classes in JSX files
- Custom components: `src/components/ui/`

## 📧 Contact Form Integration

The contact form is ready for SendGrid integration. To enable:

1. Set up SendGrid account and get API key
2. Create Netlify function for form handling
3. Add environment variables to Netlify
4. Update form action in ContactPage.jsx

## 🔒 Security & Privacy

- SSL certificate automatically provisioned by Netlify
- Privacy Policy and Terms & Conditions included
- No tracking or analytics by default
- Contact form data handled securely

## 📈 Performance

- Optimized images and assets
- Code splitting with Vite
- Lazy loading for better performance
- CDN delivery via Netlify

## 🤝 Contributing

This is a private project for James Harvey Designs. For updates or modifications, please contact the development team.

## 📄 License

© 2024 James Harvey Designs. All rights reserved.

## 🌐 Live Website

Visit the live website at: [jamesharveydesigns.com](https://jamesharveydesigns.com)

---

**Built with ❤️ for health, longevity, and beautiful digital art.**

