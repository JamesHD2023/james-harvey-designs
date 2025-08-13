import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Smartphone, Heart, Brain, Palette, Mail, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import signatureLogo from '../assets/JHSignature1.png'
import portraitImage from '../assets/James-Harveycopy500sq.jpg'

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-200">
                AI-Powered Innovation
              </Badge>
              <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 mb-6">
                Transforming Health & Longevity Through 
                <span className="text-blue-600"> Technology</span>
              </h1>
              <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                Founded by retired engineer James Harvey, we create affordable, cutting-edge health apps 
                and digital solutions that enhance well-being and promote longer, healthier lives.
              </p>
            </div>
            <div className="flex justify-center">
              <img 
                src={portraitImage} 
                alt="James Harvey" 
                className="rounded-2xl shadow-2xl max-w-md w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              About James Harvey Designs
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Leveraging years of engineering expertise and a passion for AI innovation 
              to create accessible technology solutions.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <Brain className="h-12 w-12 text-blue-600 mb-4" />
                <CardTitle>AI-Powered Innovation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  Embracing the AI revolution to create intuitive, transformative digital products 
                  that meet current demands and pave the way for a healthier future.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <Heart className="h-12 w-12 text-red-500 mb-4" />
                <CardTitle>Health & Longevity Focus</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  Developing health-related apps that improve well-being, track vital metrics, 
                  and promote longer, healthier lives through wise use of technology.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <ExternalLink className="h-12 w-12 text-green-600 mb-4" />
                <CardTitle>Cost-Effective Solutions</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  Committed to providing technologically advanced solutions that don't break the bank. 
                  Cutting-edge technology should be accessible to everyone.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Apps Section - Primary Focus */}
      <section id="apps" className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-200">
              Primary Focus
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Health & Longevity Applications
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Our flagship products focus on improving well-being and promoting longevity 
              through innovative, user-centric mobile and web applications.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <Smartphone className="h-8 w-8 text-blue-600" />
                  <CardTitle className="text-xl">Health Tracking Apps</CardTitle>
                </div>
                <CardDescription>
                  Comprehensive health monitoring and wellness tracking solutions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-slate-600">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                    Vital health metrics monitoring
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                    AI-powered health insights
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                    Personalized wellness recommendations
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                    Long-term health trend analysis
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <Heart className="h-8 w-8 text-red-500" />
                  <CardTitle className="text-xl">Longevity Solutions</CardTitle>
                </div>
                <CardDescription>
                  Advanced applications focused on extending healthy lifespan
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-slate-600">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                    Lifestyle optimization tools
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                    Nutrition and exercise guidance
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                    Sleep and recovery tracking
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                    Preventive health strategies
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 text-center">
            <p className="text-slate-600">
              Our apps are designed with users in mind, providing innovative and intuitive tools 
              that make a meaningful impact on people's lives.
            </p>
          </div>
        </div>
      </section>

      {/* Digital Art Section - Secondary */}
      <section id="art" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Digital Art for TV Displays
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Transform your unused TV screen into a beautiful display with our curated 
              collection of digital art and ambient visuals.
            </p>
          </div>

          <Card className="border-0 shadow-xl max-w-4xl mx-auto">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <Palette className="h-12 w-12 text-purple-600" />
              </div>
              <CardTitle className="text-2xl">Ambient Display Art</CardTitle>
              <CardDescription className="text-lg">
                Curated digital artwork designed to enhance your living space
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold text-slate-900 mb-3">Features:</h4>
                  <ul className="space-y-2 text-slate-600">
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-purple-600 rounded-full mr-3"></div>
                      High-resolution artwork optimized for large screens
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-purple-600 rounded-full mr-3"></div>
                      Rotating collections and seasonal themes
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-purple-600 rounded-full mr-3"></div>
                      Customizable display settings and timing
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 mb-3">Perfect for:</h4>
                  <ul className="space-y-2 text-slate-600">
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-purple-600 rounded-full mr-3"></div>
                      Living rooms and entertainment areas
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-purple-600 rounded-full mr-3"></div>
                      Offices and waiting areas
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-purple-600 rounded-full mr-3"></div>
                      Hotels and hospitality venues
                    </li>
                  </ul>
                </div>
              </div>
              <div className="mt-8 text-center">
                <Button className="bg-purple-600 hover:bg-purple-700" asChild>
                  <Link to="/gallery">Explore Digital Art Collection</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  )
}

