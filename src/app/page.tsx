 // src/app/page.tsx
export default function Home() {
  return (
    <main className="bg-gradient-to-b from-blue-50 to-green-100 text-gray-800 relative overflow-hidden">
      {/* Floating Icons */}
      <div className="fixed top-1/3 left-4 animate-bounce z-50">
        <a href="#home" className="bg-blue-600 text-white p-3 rounded-full shadow-lg hover:opacity-80">🏠</a>
      </div>
      <div className="fixed top-1/2 right-4 animate-pulse z-50">
        <a href="#contact" className="bg-green-600 text-white p-3 rounded-full shadow-lg hover:opacity-80">📞</a>
      </div>
      <div className="fixed bottom-1/3 right-4 animate-bounce z-50">
        <a href="#about" className="bg-blue-600 text-white p-3 rounded-full shadow-lg hover:opacity-80">🎣</a>
      </div>

      {/* Hero Section */}
      <section
        id="home"
        className="h-screen flex flex-col items-center justify-center text-center px-6 bg-gradient-to-r from-blue-500 to-green-500 text-white"
      >
        <h1 className="text-5xl font-extrabold mb-4">Fishing Adventure 🎣</h1>
        <p className="text-lg max-w-2xl mb-6">
          Explore the best fishing spots, gear, and tips to make your fishing experience unforgettable.
        </p>
        <a
          href="#services"
          className="bg-white text-blue-600 px-6 py-3 rounded-full font-semibold shadow hover:bg-gray-200 transition"
        >
          Start Exploring
        </a>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Our Fishing Services</h2>
          <p className="text-gray-500 mb-12">We provide everything you need for a successful fishing trip.</p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-blue-50 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🛶 Boat Rentals</h3>
              <p>Get the best boats for lake, river, or sea fishing adventures.</p>
            </div>
            <div className="p-6 bg-green-50 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🎣 Fishing Gear</h3>
              <p>Top-quality rods, reels, and bait for every fishing style.</p>
            </div>
            <div className="p-6 bg-blue-50 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🌍 Guided Tours</h3>
              <p>Join professional fishing tours and discover hidden spots.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-gradient-to-r from-green-100 to-blue-100">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">About Us</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            We are passionate anglers who aim to provide the best fishing experiences through quality
            gear, expert guidance, and amazing locations.
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Fishing Moments</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-4 bg-blue-50 rounded-lg shadow">🐟 Big Catch</div>
            <div className="p-4 bg-green-50 rounded-lg shadow">🛶 River Fishing</div>
            <div className="p-4 bg-blue-50 rounded-lg shadow">🌊 Sea Adventure</div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-green-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
          <p className="mb-8 text-gray-600">Plan your next fishing trip with us today!</p>

          {/* Contact Info */}
          <div className="mb-10 space-y-2">
            <p className="text-lg">📧 Email: <a href="mailto:info@fishinghub.com" className="text-blue-600">info@fishinghub.com</a></p>
            <p className="text-lg">📱 Phone: <a href="tel:+1234567890" className="text-blue-600">+1 234 567 890</a></p>
          </div>

          {/* Contact Form */}
          <form className="grid gap-4 max-w-xl mx-auto">
            <input type="text" placeholder="Your Name" className="border border-gray-400 p-3 rounded-lg w-full" />
            <input type="email" placeholder="Your Email" className="border border-gray-400 p-3 rounded-lg w-full" />
            <textarea placeholder="Your Message" rows={4} className="border border-gray-400 p-3 rounded-lg w-full"></textarea>
            <button type="submit" className="bg-blue-600 text-white py-3 px-6 rounded-full hover:bg-blue-700 transition">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-600 text-white py-6 text-center space-y-2">
        <p>© {new Date().getFullYear()} Fishing Adventure. All rights reserved.</p>
        <p>📧 info@fishinghub.com | 📱 +1 234 567 890</p>
      </footer>
    </main>
  );
}
