export default function Home() {
  return (
    <main className="min-h-screen bg-[#1A1A2E] text-white">
      <nav className="border-b border-gray-800 px-6 py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="text-2xl font-black text-white">DONT GET GOT</div>
          <a href="#enroll" className="bg-red-600 text-white font-bold py-2 px-6 rounded-lg">Enroll Now</a>
        </div>
      </nav>
      <section className="max-w-6xl mx-auto px-6 py-24 text-center">
        <h1 className="text-6xl font-black mb-6">Dont Get Got</h1>
        <p className="text-2xl text-blue-400 italic mb-6">How to Spot Scams Before They Spot You</p>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-12">From obvious cons to sophisticated long games. A practical field guide for anyone who uses the internet.</p>
        <a href="#enroll" className="bg-red-600 text-white font-black py-4 px-12 rounded-lg text-xl inline-block">Get Protected for $15</a>
      </section>
      <section className="bg-[#16213E] py-16">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-3 gap-8 text-center">
          <div><div className="text-5xl font-black text-red-500 mb-2">$12.5B</div><div className="text-gray-400">Lost to fraud in 2024</div></div>
          <div><div className="text-5xl font-black text-yellow-500 mb-2">1 in 4</div><div className="text-gray-400">People lose money to scams</div></div>
          <div><div className="text-5xl font-black text-blue-400 mb-2">70%</div><div className="text-gray-400">Of scams start on social media</div></div>
        </div>
      </section>
      <section id="enroll" className="py-24">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-black mb-4">Ready to Get Protected?</h2>
          <div className="bg-[#0F3460] rounded-2xl p-8 mt-8">
            <div className="text-6xl font-black text-red-500 mb-2">$15</div>
            <div className="text-gray-400 mb-6">One-time payment</div>
            <button className="w-full bg-red-600 text-white font-black py-4 px-8 rounded-lg text-xl">Enroll Now for $15</button>
            <p className="text-gray-500 text-sm mt-4">Secure payment powered by Stripe</p>
          </div>
        </div>
      </section>
      <footer className="border-t border-gray-800 py-8 text-center text-gray-600 text-sm">
        <p>2026 Dont Get Got. All rights reserved.</p>
      </footer>
    </main>
  );
}