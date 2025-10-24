import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useLocation } from "wouter";

export default function Home() {
  const [email, setEmail] = useState("");
  const [, setLocation] = useLocation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      localStorage.setItem("affitorEmail", email);
      setLocation(`/form?email=${encodeURIComponent(email)}`);
    }
  };

  const handleApplyNowClick = () => {
    setLocation("/form");
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="py-12 px-8 border-b border-gray-200">
        <div className="max-w-[680px] mx-auto flex justify-between items-center">
          <div className="text-3xl font-bold text-blue-600 tracking-tight">Affitor</div>
          <button
            onClick={handleApplyNowClick}
            className="text-blue-600 font-semibold border-b-2 border-blue-600 hover:opacity-70 transition-opacity"
          >
            Apply Now
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-16 px-8">
        <div className="max-w-[680px] mx-auto">
          {/* Hero Section */}
          <h1 className="text-[42px] font-semibold leading-tight mb-8 text-black">
            The Affiliate Engine Behind Your Next 1 To 100
          </h1>

          <p className="text-lg text-gray-900 mb-5 leading-relaxed">
            Most AI startups die quietly. Not because the tech isn't good. But because no one discovers them.
          </p>

          <p className="text-lg text-gray-900 mb-5 leading-relaxed">
            You built something valuable. But in a noisy world, ads are expensive, attention is fragmented, and creators don't trust new tools. A lot of innovative startups falter not due to product quality, but the inability to reach their global audience efficiently.
          </p>

          <p className="text-lg text-gray-900 mb-5 leading-relaxed">
            <strong className="font-semibold text-black">This is the last mile we solve.</strong>
          </p>

          <hr className="my-10 border-gray-200" />

          {/* Unfair Advantage Section */}
          <h2 className="text-3xl font-semibold mb-5 text-black">
            Your (Un)fair Advantage In A Saturated Market
          </h2>

          <p className="text-lg text-gray-900 mb-8 leading-relaxed">
            Affitor will be your engine for affiliate growth, and we are confident in our ability.
          </p>

          <div className="grid grid-cols-3 gap-5 mb-8">
            <div className="p-7 bg-white border border-gray-200 rounded-xl">
              <h3 className="text-xl font-semibold text-black">No upfront costs.</h3>
            </div>
            <div className="p-7 bg-white border border-gray-200 rounded-xl">
              <h3 className="text-xl font-semibold text-black">No bloated marketing budgets.</h3>
            </div>
            <div className="p-7 bg-white border border-gray-200 rounded-xl">
              <h3 className="text-xl font-semibold text-black">No wasted spending</h3>
            </div>
          </div>

          <p className="text-2xl font-semibold my-8 text-black">Just one thing: results.</p>

          <p className="text-lg text-gray-900 mb-5 leading-relaxed">
            We've been in both chairs: as founders building products and as affiliate operators scaling growth. We learned from our mistakes, tested our own infrastructure, and refined the formula. So you don't have to do all the guesswork or wait for some growth miracles to happen.
          </p>
          
          {/* Who Are We? Section */}
          <h2 className="text-3xl font-semibold mt-10 mb-5 text-black">Who Are We?</h2>

          <p className="text-lg text-gray-900 mb-5 leading-relaxed">
            Affitor is an AI marketplace platform that connects startups and SMEs with the right partners, including affiliates, creators, influencers, and agencies. With us, growth needles get unstuck and start moving fast in real time, solving the last mile of distribution.
          </p>

          <p className="text-lg text-gray-900 mb-5 leading-relaxed">
            By aligning incentives and performance, we can help reduce your CAC by 5–10x. Some of the things we offer:
          </p>
          
          <div className="grid grid-cols-2 gap-x-10 gap-y-5 my-8">
            <div>
              <h3 className="text-xl font-semibold text-black mb-2">Strategy</h3>
              <p className="text-lg text-gray-900">1:1 advisory to design your affiliate program for maximum pull.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-black mb-2">Access</h3>
              <p className="text-lg text-gray-900">Connect to our network of 100,000+ affiliates, creators, and agencies.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-black mb-2">Execution</h3>
              <p className="text-lg text-gray-900">We help you recruit, onboard, and train partners to sell your product.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-black mb-2">Scale</h3>
              <p className="text-lg text-gray-900">Go global without hiring thousands of salespeople — pay only when they perform.</p>
            </div>
          </div>

          <p className="text-lg text-gray-900 mb-5 leading-relaxed">
            Our team brings over 10 years of experience in affiliate marketing and has built creator communities of more than 240K subscribers. We know exactly what makes creators care and what drives customers to take action. Now we're excited to share and help you scale your product from 1 to 100.
          </p>
          
          {/* Who Are Welcomed? Section */}
          <h2 className="text-3xl font-semibold mt-10 mb-5 text-black">Who Are Welcomed?</h2>

          <p className="text-lg text-gray-900 mb-5 leading-relaxed">
            Affitor is not a mass-market platform; we are building a growing curated network of exceptional AI/SaaS companies. That being said, as long as you're an ambitious founder with a real, market-ready product, a clear pricing model, and the drive to scale globally, we'd love to hear from you. We especially love underdogs who are ready to make noise.
          </p>

          <p className="text-lg font-semibold mt-8 mb-5 text-black">
            Some of the company verticals we love to talk with are B2C AI/SaaS companies in growth mode, including but not limited to:
          </p>
          
          <ul className="list-disc list-inside space-y-2 ml-4 text-lg text-gray-900 mb-10">
            <li><strong className="font-semibold text-black">AI Marketing:</strong> tools for content creation, short-form video, or viral ads</li>
            <li><strong className="font-semibold text-black">AI Content:</strong> generative image, video, or audio tools, or editing platforms</li>
            <li><strong className="font-semibold text-black">AI Productivity:</strong> AI chat, slides, workflow, or design tools</li>
            <li><strong className="font-semibold text-black">AI Tools for creators, marketers, or product teams</strong></li>
          </ul>

          <p className="text-lg text-gray-900 mb-10 leading-relaxed">
            If you're unsure whether this is the right fit, just reach out. We love to have a conversation with any company about growth problems.
          </p>

          {/* How to Join Section */}
          <h2 className="text-3xl font-semibold mt-10 mb-5 text-black">So How Can I Join?</h2>

          <div className="my-8 space-y-6">
            <div className="flex gap-3">
              <div className="text-lg font-bold text-black flex-shrink-0">1.</div>
              <div className="text-lg text-gray-900">Fill out the application form below</div>
            </div>
            <div className="flex gap-3">
              <div className="text-lg font-bold text-black flex-shrink-0">2.</div>
              <div className="text-lg text-gray-900">We'll review your application quickly and get back to you (usually within 5-7 business days)</div>
            </div>
            <div className="flex gap-3">
              <div className="text-lg font-bold text-black flex-shrink-0">3.</div>
              <div className="text-lg text-gray-900">If selected, we'll guide you through the next steps, connect you with the right partners, and help design your affiliate growth program.</div>
            </div>
          </div>
          <p className="text-lg text-gray-900 mb-10 leading-relaxed">
            The process is simple, risk-free, and designed to get your product scaling fast.
          </p>

          {/* Email Form Section */}
          <div className="bg-gray-100 rounded-xl p-12 my-12 text-center">
            <h3 className="text-2xl font-semibold text-black mb-8">Ready to solve your distribution problem?</h3>
            <form onSubmit={handleSubmit} className="max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="mb-5 h-12 text-base bg-white border-gray-300"
              />
              <Button type="submit" className="w-full h-12 text-lg font-semibold bg-blue-600 hover:bg-blue-700">
                Apply Now
              </Button>
            </form>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-16 px-8 border-t border-gray-200">
        <div className="max-w-[680px] mx-auto">
          <div className="text-2xl font-bold text-blue-600">Affitor</div>
        </div>
      </footer>
    </div>
  );
}
