import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import BlogIndex from './BlogIndex'
import BlogPost from './BlogPost'
import './index.css'

function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-blue-900">Georgia Insurance Guide</h1>
            <p className="text-sm text-gray-500">Protecting Georgia: Your Essential Guide to Smart Insurance Choices.</p>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/blog" className="hidden sm:inline text-blue-700 font-semibold hover:text-blue-900">Blog</Link>
            <a href="tel:800-616-1418" className="hidden sm:flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg font-bold transition text-sm">
              📞 800-616-1418
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative text-white py-20 overflow-hidden" style={{minHeight: '420px'}}>
        {/* Video background */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          style={{zIndex: 0}}
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-blue-900/75" style={{zIndex: 1, pointerEvents: 'none'}}></div>
        {/* Content */}
        <div className="relative" style={{zIndex: 2}}>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Georgia Insurance Guide</h2>
          <p className="text-xl text-blue-200 mb-6">Your trusted source for Georgia insurance news, laws, and resources</p>
          <p className="text-blue-300 text-lg mb-10 max-w-2xl mx-auto">We help Georgia homeowners and drivers understand their coverage options — from hurricane and wind risks along the coast to finding affordable coverage in a growing market. Plain talk, no sales pressure.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#overview" className="bg-white/10 hover:bg-white/20 text-white border border-white/30 font-bold px-8 py-4 rounded-xl text-lg transition">
              📖 Explore the Guide
            </a>
            <a href="#tips" className="bg-white/10 hover:bg-white/20 text-white border border-white/30 font-bold px-8 py-4 rounded-xl text-lg transition">
              💡 Georgia Insurance Tips
            </a>
          </div>
        </div>
        </div>
      </section>

      {/* State Overview */}
      <section id="overview" className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-blue-900 mb-8">Georgia Insurance Overview</h2>
          <div className="prose max-w-none">
            <p className="text-gray-700 mb-4">Georgia's insurance landscape is dynamic, influenced by its diverse geography, from bustling urban centers to coastal regions and rural farmlands. This variety means residents face different risks, from severe weather events like hurricanes and tornadoes to common auto accidents and property damage. Understanding the state's specific insurance needs is crucial for comprehensive protection.</p><p className="text-gray-700 mb-4">The Georgia Office of Commissioner of Insurance and Safety Fire (OCI) regulates the insurance industry, ensuring fair practices and consumer protection. They oversee licensing, rate approvals, and handle consumer complaints. Residents need good coverage not just for legal compliance, like auto liability, but also to safeguard their financial well-being against unforeseen circumstances, whether it's a medical emergency, a home repair, or a liability claim. Being adequately insured provides peace of mind and financial security in the face of life's uncertainties.</p><p className="text-gray-700 mb-4">Navigating the options can be complex, but with the right information, Georgians can make informed decisions to secure appropriate and affordable coverage tailored to their individual or family needs. This guide aims to simplify that process.</p>
          </div>
        </div>
      </section>

      {/* Top Carriers */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-blue-900 mb-4 text-center">Top Insurance Carriers in Georgia</h2>
          <p className="text-center text-gray-600 mb-10">Leading insurance companies serving Georgia residents</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            
        <div className="bg-white rounded-xl shadow p-6 border border-gray-100">
          <h3 className="text-xl font-bold text-blue-900 mb-2">State Farm</h3>
          <p className="text-gray-600">A leading insurer in Georgia offering a wide range of products including auto, home, life, and health insurance with a strong local agent presence.</p>
        </div>
        <div className="bg-white rounded-xl shadow p-6 border border-gray-100">
          <h3 className="text-xl font-bold text-blue-900 mb-2">Allstate</h3>
          <p className="text-gray-600">Provides comprehensive auto, home, and renters insurance solutions across Georgia, emphasizing personalized coverage and customer service.</p>
        </div>
        <div className="bg-white rounded-xl shadow p-6 border border-gray-100">
          <h3 className="text-xl font-bold text-blue-900 mb-2">GEICO</h3>
          <p className="text-gray-600">Known for its competitive auto insurance rates and easy online quoting process, also offers homeowners and renters policies in Georgia.</p>
        </div>
        <div className="bg-white rounded-xl shadow p-6 border border-gray-100">
          <h3 className="text-xl font-bold text-blue-900 mb-2">Progressive</h3>
          <p className="text-gray-600">Offers various insurance products in Georgia, including auto, motorcycle, and boat insurance, often providing discounts for bundling policies.</p>
        </div>
        <div className="bg-white rounded-xl shadow p-6 border border-gray-100">
          <h3 className="text-xl font-bold text-blue-900 mb-2">Nationwide</h3>
          <p className="text-gray-600">A well-established insurer providing auto, home, life, and business insurance options throughout Georgia, focusing on tailored protection.</p>
        </div>
          </div>
        </div>
      </section>

      {/* Laws & Requirements */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-blue-900 mb-4">Georgia Insurance Laws & Requirements</h2>
          <p className="text-gray-600 mb-8">Stay compliant with Georgia's insurance regulations</p>
          <div className="space-y-6">
            
        <div className="flex gap-4">
          <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
            <span className="text-blue-700 text-xl">⚖️</span>
          </div>
          <div>
            <h4 className="font-bold text-gray-900">Mandatory Auto Liability Insurance</h4>
            <p className="text-gray-600 text-sm">Georgia law requires all registered vehicles to carry minimum liability insurance coverage for bodily injury and property damage.</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
            <span className="text-blue-700 text-xl">⚖️</span>
          </div>
          <div>
            <h4 className="font-bold text-gray-900">Uninsured Motorist Coverage (UM)</h4>
            <p className="text-gray-600 text-sm">While not mandatory, insurers must offer Uninsured Motorist coverage in Georgia, allowing policyholders to reject it in writing.</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
            <span className="text-blue-700 text-xl">⚖️</span>
          </div>
          <div>
            <h4 className="font-bold text-gray-900">Homeowner's Insurance - Wind and Hail Deductibles</h4>
            <p className="text-gray-600 text-sm">Many Georgia homeowner policies include separate, often higher, deductibles for wind and hail damage due to severe weather risks.</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
            <span className="text-blue-700 text-xl">⚖️</span>
          </div>
          <div>
            <h4 className="font-bold text-gray-900">Cancellation and Non-Renewal Rules</h4>
            <p className="text-gray-600 text-sm">Specific rules govern how and when an insurance company can cancel or non-renew a policy in Georgia, requiring proper notice.</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
            <span className="text-blue-700 text-xl">⚖️</span>
          </div>
          <div>
            <h4 className="font-bold text-gray-900">Fair Claims Settlement Practices Act</h4>
            <p className="text-gray-600 text-sm">This act outlines the standards for prompt, fair, and equitable settlement of claims by insurers in Georgia.</p>
          </div>
        </div>
          </div>
        </div>
      </section>

      {/* Recent News (Blog Preview) */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-3xl font-bold text-blue-900">Recent News & Articles</h2>
            <Link to="/blog" className="text-blue-700 font-semibold hover:text-blue-900">View all →</Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            
        <a href="/blog/georgia-auto-insurance-minimums-decoded" className="block bg-white rounded-xl shadow hover:shadow-md transition p-6 border border-gray-100">
          <p className="text-sm text-blue-600 mb-2">2024-10-22</p>
          <h3 className="text-lg font-bold text-gray-900 mb-2">Georgia Auto Insurance Minimums: What You Need to Know</h3>
          <p className="text-gray-600 text-sm">Driving legally in Georgia requires specific auto insurance coverage. Understand the minimum liability limits and what they actually protect.</p>
          <span className="inline-block mt-3 text-blue-700 font-semibold text-sm">Read more →</span>
        </a>
        <a href="/blog/hurricane-season-prep-georgia-homeowners" className="block bg-white rounded-xl shadow hover:shadow-md transition p-6 border border-gray-100">
          <p className="text-sm text-blue-600 mb-2">2024-09-05</p>
          <h3 className="text-lg font-bold text-gray-900 mb-2">Hurricane Season Prep: Essential Insurance Tips for Georgia Homeowners</h3>
          <p className="text-gray-600 text-sm">Georgia homeowners face hurricane risks. Learn how to review your policy and prepare for the storm season to protect your home and finances.</p>
          <span className="inline-block mt-3 text-blue-700 font-semibold text-sm">Read more →</span>
        </a>
        <a href="/blog/renters-insurance-georgia-why-you-need-it" className="block bg-white rounded-xl shadow hover:shadow-md transition p-6 border border-gray-100">
          <p className="text-sm text-blue-600 mb-2">2025-01-15</p>
          <h3 className="text-lg font-bold text-gray-900 mb-2">Renters Insurance in Georgia: Why Every Renter Needs It</h3>
          <p className="text-gray-600 text-sm">Think your landlord's insurance covers you? Think again. Discover why renters insurance is a crucial, affordable protection for Georgia tenants.</p>
          <span className="inline-block mt-3 text-blue-700 font-semibold text-sm">Read more →</span>
        </a>
          </div>
        </div>
      </section>

      {/* Insurance Tips */}
      <section id="tips" className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-blue-900 mb-8">Insurance Tips for Georgia Residents</h2>
          <div className="space-y-4">
            
        <div className="flex items-start gap-3">
          <span className="flex-shrink-0 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold text-sm">1</span>
          <p className="text-gray-700">Bundle your policies (auto, home, life) with the same carrier for potential multi-policy discounts.</p>
        </div>
        <div className="flex items-start gap-3">
          <span className="flex-shrink-0 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold text-sm">2</span>
          <p className="text-gray-700">Review your coverage annually, especially after major life events or property improvements, to ensure it still meets your needs.</p>
        </div>
        <div className="flex items-start gap-3">
          <span className="flex-shrink-0 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold text-sm">3</span>
          <p className="text-gray-700">Consider increasing your deductibles on auto and home policies to lower your premiums, if you can afford the out-of-pocket expense.</p>
        </div>
        <div className="flex items-start gap-3">
          <span className="flex-shrink-0 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold text-sm">4</span>
          <p className="text-gray-700">Ask about specific discounts for safe driving, home security systems, or being a member of certain professional organizations in Georgia.</p>
        </div>
        <div className="flex items-start gap-3">
          <span className="flex-shrink-0 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold text-sm">5</span>
          <p className="text-gray-700">Understand the difference between actual cash value and replacement cost coverage for your home and personal property.</p>
        </div>
          </div>
        </div>
      </section>

      {/* Quote CTA — appears after all value content */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-blue-700 text-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Still Have Questions About Your Coverage?</h2>
          <p className="text-blue-200 text-xl mb-4">If you've read through the guide and want a second opinion on your current policy — or just want to see what else is available in Georgia — our local agents are happy to help. No pressure, no obligation.</p>
          <p className="text-blue-300 mb-8">We work with 150+ carriers across the country, so we'll tell you honestly what's worth it and what's not.</p>
          <a href="https://app.usecanopy.com/c/tomlinson-and-co" target="_blank" rel="noopener noreferrer"
             className="inline-block bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-10 py-5 rounded-xl text-xl transition transform hover:scale-105 shadow-lg">
            🚀 Get a Free, No-Obligation Quote
          </a>
          <p className="mt-4 text-blue-200 text-sm">Takes 2 minutes · Local agents · 150+ carriers compared</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-white font-bold text-lg mb-3">Georgia Insurance Guide</h3>
              <p className="text-sm">Protecting Georgia: Your Essential Guide to Smart Insurance Choices.</p>
              <p className="mt-3 text-sm">📞 <a href="tel:800-616-1418" className="hover:text-white">800-616-1418</a></p>
            </div>
            <div>
              <h3 className="text-white font-bold text-lg mb-3">Also from Tomlinson & Co</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="https://tomlinsonandco.com" className="hover:text-white transition">Tomlinson & Co Insurance</a></li>
                <li><a href="https://hoinsurance.com" className="hover:text-white transition">HOInsurance.com — FL Home Specialists</a></li>
                <li><a href="https://flawc.com" className="hover:text-white transition">FLAWC.com — Florida Workers Comp</a></li>
                <li><a href="https://easycommercialinsurance.com" className="hover:text-white transition">EasyCommercialInsurance.com</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-6 text-center text-sm">
            <p>© {new Date().getFullYear()} Georgia Insurance Guide — A Tomlinson & Co Resource</p>
            <p className="mt-1 text-xs">Information provided for educational purposes only. Contact a licensed agent for personalized advice.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/blog" element={<BlogIndex />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
