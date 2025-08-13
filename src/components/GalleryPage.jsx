import { Card, CardContent } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Download, Eye, Palette } from 'lucide-react'

// Import digital art images
import fluidIllusions from '../assets/1JPG1SIGPRINTFILESFluidIllusions(2)samsungsamsung.jpg'
import ladiesAndShadows from '../assets/4JPG4SIGPRINTFILESLadiesandShadows(13)samsungsamsung.jpg'
import abstractBalance from '../assets/31JPGsamsung(31)samsung.jpg'
import countryScents from '../assets/2JPG2SIGPRINTFILESCountryScents(10)samsungsamsung.jpg'
import panAndInk from '../assets/13SIGPRINTFILESPanandInk(20).jpg'
import newLadies from '../assets/19SIGFILESNEWLADIES(26).jpg'

const artworks = [
  {
    id: 1,
    title: "Fluid Illusions",
    description: "A mesmerizing blend of flowing patterns and vibrant colors that create an optical illusion of movement.",
    image: fluidIllusions,
    category: "Abstract",
    dimensions: "4K Ultra HD"
  },
  {
    id: 2,
    title: "Ladies and Shadows",
    description: "Elegant silhouettes captured in a moment of contemplation, perfect for sophisticated spaces.",
    image: ladiesAndShadows,
    category: "Portrait",
    dimensions: "4K Ultra HD"
  },
  {
    id: 3,
    title: "Abstract Balance",
    description: "A harmonious composition of geometric forms and natural elements in perfect equilibrium.",
    image: abstractBalance,
    category: "Abstract",
    dimensions: "4K Ultra HD"
  },
  {
    id: 4,
    title: "Country Scents",
    description: "A romantic countryside scene that brings the beauty of nature into your living space.",
    image: countryScents,
    category: "Landscape",
    dimensions: "4K Ultra HD"
  },
  {
    id: 5,
    title: "Pan and Ink",
    description: "A striking artistic interpretation blending traditional and modern design elements.",
    image: panAndInk,
    category: "Artistic",
    dimensions: "4K Ultra HD"
  },
  {
    id: 6,
    title: "New Ladies",
    description: "Contemporary portraiture with a vintage flair, showcasing timeless elegance.",
    image: newLadies,
    category: "Portrait",
    dimensions: "4K Ultra HD"
  }
]

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-purple-100 text-purple-800 hover:bg-purple-200">
            Digital Art Collection
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Transform Your TV Into Art
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Discover our curated collection of high-resolution digital artwork designed specifically 
            for large screen displays. Each piece is optimized for TV screens and available as 
            wall art printables.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {artworks.map((artwork) => (
            <Card key={artwork.id} className="group border-0 shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300">
              <div className="relative overflow-hidden">
                <img 
                  src={artwork.image} 
                  alt={artwork.title}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300"
                  style={{ aspectRatio: 'auto', maxHeight: '400px' }}
                />
              </div>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-semibold text-slate-900">{artwork.title}</h3>
                  <Badge variant="outline" className="text-xs">
                    {artwork.category}
                  </Badge>
                </div>
                <p className="text-slate-600 mb-4 leading-relaxed">
                  {artwork.description}
                </p>
                <div className="flex items-center justify-center">
                  <span className="text-sm text-slate-500">{artwork.dimensions}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Features Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
          <div className="text-center mb-12">
            <Palette className="h-12 w-12 text-purple-600 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              About Our Digital Art
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Professional quality artwork designed specifically for digital displays and home decoration.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Eye className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">4K Ultra HD Quality</h3>
              <p className="text-slate-600">
                Every artwork is created and optimized in 4K resolution for crystal-clear display 
                on large screens and high-quality printing.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Palette className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Curated Collection</h3>
              <p className="text-slate-600">
                Hand-selected artworks that complement modern living spaces and create 
                the perfect ambiance for any room.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Download className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Digital Display Ready</h3>
              <p className="text-slate-600">
                Optimized for both digital TV displays and traditional printing, 
                perfect for transforming any space into an art gallery.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

