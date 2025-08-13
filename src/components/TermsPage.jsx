import { Card, CardContent } from '@/components/ui/card.jsx'

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-50 py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Terms & Conditions
          </h1>
          <p className="text-lg text-slate-600">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>

        <Card className="border-0 shadow-xl">
          <CardContent className="p-8 lg:p-12 prose prose-slate max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-slate-900 mb-4">Agreement to Terms</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                By accessing and using the James Harvey Designs website and services, you accept and agree 
                to be bound by the terms and provision of this agreement. If you do not agree to abide by 
                the above, please do not use this service.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-slate-900 mb-4">Use License</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                Permission is granted to temporarily download one copy of the materials on James Harvey Designs' 
                website for personal, non-commercial transitory viewing only. This is the grant of a license, 
                not a transfer of title, and under this license you may not:
              </p>
              <ul className="list-disc list-inside text-slate-600 mb-4 space-y-2">
                <li>Modify or copy the materials</li>
                <li>Use the materials for any commercial purpose or for any public display</li>
                <li>Attempt to reverse engineer any software contained on the website</li>
                <li>Remove any copyright or other proprietary notations from the materials</li>
              </ul>
              <p className="text-slate-600 leading-relaxed mb-4">
                This license shall automatically terminate if you violate any of these restrictions and 
                may be terminated by James Harvey Designs at any time.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-slate-900 mb-4">Digital Products and Services</h2>
              <h3 className="text-xl font-medium text-slate-800 mb-3">Health and Longevity Apps</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                Our health and longevity applications are designed to provide general wellness information 
                and tracking capabilities. These apps are not intended to diagnose, treat, cure, or prevent 
                any disease. Always consult with a healthcare professional before making any health-related decisions.
              </p>
              
              <h3 className="text-xl font-medium text-slate-800 mb-3">Digital Art</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                Digital art purchases include a license for personal use, including display on personal 
                devices and printing for personal decoration. Commercial use requires a separate license agreement.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-slate-900 mb-4">Disclaimer</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                The materials on James Harvey Designs' website are provided on an 'as is' basis. 
                James Harvey Designs makes no warranties, expressed or implied, and hereby disclaims 
                and negates all other warranties including without limitation, implied warranties or 
                conditions of merchantability, fitness for a particular purpose, or non-infringement 
                of intellectual property or other violation of rights.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-slate-900 mb-4">Limitations</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                In no event shall James Harvey Designs or its suppliers be liable for any damages 
                (including, without limitation, damages for loss of data or profit, or due to business 
                interruption) arising out of the use or inability to use the materials on James Harvey Designs' 
                website, even if James Harvey Designs or an authorized representative has been notified 
                orally or in writing of the possibility of such damage.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-slate-900 mb-4">Accuracy of Materials</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                The materials appearing on James Harvey Designs' website could include technical, 
                typographical, or photographic errors. James Harvey Designs does not warrant that 
                any of the materials on its website are accurate, complete, or current.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibent text-slate-900 mb-4">Links</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                James Harvey Designs has not reviewed all of the sites linked to our website and is 
                not responsible for the contents of any such linked site. The inclusion of any link 
                does not imply endorsement by James Harvey Designs of the site.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-slate-900 mb-4">Modifications</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                James Harvey Designs may revise these terms of service for its website at any time 
                without notice. By using this website, you are agreeing to be bound by the then 
                current version of these terms of service.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-slate-900 mb-4">Governing Law</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                These terms and conditions are governed by and construed in accordance with the laws 
                and you irrevocably submit to the exclusive jurisdiction of the courts in that state or location.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-slate-900 mb-4">Intellectual Property</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                All content, features, and functionality on this website, including but not limited to 
                text, graphics, logos, images, and software, are the exclusive property of James Harvey Designs 
                and are protected by copyright, trademark, and other intellectual property laws.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-slate-900 mb-4">Contact Information</h2>
              <p className="text-slate-600 leading-relaxed">
                If you have any questions about these Terms & Conditions, please contact us at:
                <br />
                Email: legal@jamesharveydesigns.com
                <br />
                Website: jamesharveydesigns.com
              </p>
            </section>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

