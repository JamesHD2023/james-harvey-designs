import { Link, useLocation } from 'react-router-dom'
import signatureLogo from '../assets/JHSignature1.png'

export default function Layout({ children }) {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link to="/" className="flex items-center space-x-3">
              <img src={signatureLogo} alt="James Harvey Designs" className="h-8 w-auto" />
              <span className="text-xl font-semibold text-slate-800">James Harvey Designs</span>
            </Link>
            <div className="hidden md:flex space-x-8">
              <Link 
                to="/#about" 
                className={`text-slate-600 hover:text-slate-900 transition-colors ${
                  location.pathname === '/' ? 'text-slate-900' : ''
                }`}
              >
                About
              </Link>
              <Link 
                to="/#apps" 
                className={`text-slate-600 hover:text-slate-900 transition-colors ${
                  location.pathname === '/' ? 'text-slate-900' : ''
                }`}
              >
                Apps
              </Link>
              <Link 
                to="/gallery" 
                className={`text-slate-600 hover:text-slate-900 transition-colors ${
                  location.pathname === '/gallery' ? 'text-slate-900' : ''
                }`}
              >
                Digital Art
              </Link>
              <Link 
                to="/contact" 
                className={`text-slate-600 hover:text-slate-900 transition-colors ${
                  location.pathname === '/contact' ? 'text-slate-900' : ''
                }`}
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <img src={signatureLogo} alt="James Harvey Designs" className="h-8 w-auto opacity-80" />
                <span className="text-xl font-semibold">James Harvey Designs</span>
              </div>
              <p className="text-slate-300 mb-4 leading-relaxed">
                Transforming health and longevity through innovative AI-powered technology solutions 
                and beautiful digital art for modern living spaces.
              </p>
              <p className="text-slate-400 text-sm">
                Founded by retired engineer James Harvey, dedicated to creating accessible 
                technology that makes a meaningful impact on people's lives.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <Link to="/" className="text-slate-300 hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/gallery" className="text-slate-300 hover:text-white transition-colors">
                    Digital Art Gallery
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-slate-300 hover:text-white transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Legal</h3>
              <ul className="space-y-2">
                <li>
                  <Link to="/privacy" className="text-slate-300 hover:text-white transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="text-slate-300 hover:text-white transition-colors">
                    Terms & Conditions
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-slate-700 mt-8 pt-8 text-center">
            <p className="text-slate-400">
              &copy; 2024 James Harvey Designs. All rights reserved.
            </p>
            <p className="text-slate-500 mt-2 text-sm">
              Transforming health and longevity through innovative technology.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

