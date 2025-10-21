export default function KennitoFurnitures() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 text-gray-800">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
          <h1 className="text-3xl font-extrabold text-blue-700 tracking-wide">Kennito Furnitures</h1>
          <nav className="space-x-6 text-lg">
            <a href="#home" className="hover:text-blue-600 transition-colors">Home</a>
            <a href="#products" className="hover:text-blue-600 transition-colors">Products</a>
            <a href="#services" className="hover:text-blue-600 transition-colors">Services</a>
            <a href="#contact" className="hover:text-blue-600 transition-colors">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative h-[80vh] flex flex-col justify-center items-center text-white overflow-hidden">
        <img src="https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1500&q=80" alt="Furniture showroom" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10 text-center px-6">
          <h2 className="text-5xl font-extrabold mb-4">Transform Your Home with Elegance</h2>
          <p className="text-xl mb-6">Quality furniture and gypsum designs crafted for style and comfort.</p>
          <a href="#products" className="bg-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-700 transition">Shop Now</a>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="max-w-7xl mx-auto py-20 px-6">
        <h3 className="text-4xl font-bold text-center mb-14 text-blue-700">Our Featured Products</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Product 1 */}
          <div className="bg-white shadow-lg rounded-3xl overflow-hidden hover:scale-105 transition-transform">
            <img src="https://images.unsplash.com/photo-1616628182505-dc4f4c89b5c2?auto=format&fit=crop&w=800&q=80" alt="TV Stand" className="w-full h-64 object-cover" />
            <div className="p-6">
              <h4 className="text-2xl font-semibold mb-2">TV Stands</h4>
              <p className="text-gray-600">Modern and sleek TV stands built for durability and aesthetics.</p>
            </div>
          </div>

          {/* Product 2 */}
          <div className="bg-white shadow-lg rounded-3xl overflow-hidden hover:scale-105 transition-transform">
            <img src="https://images.unsplash.com/photo-1600573472591-ee6c8a2d6ca0?auto=format&fit=crop&w=800&q=80" alt="Chester Bed" className="w-full h-64 object-cover" />
            <div className="p-6">
              <h4 className="text-2xl font-semibold mb-2">Chester Beds</h4>
              <p className="text-gray-600">Elegant chester beds offering a blend of luxury and comfort for your bedroom.</p>
            </div>
          </div>

          {/* Product 3 */}
          <div className="bg-white shadow-lg rounded-3xl overflow-hidden hover:scale-105 transition-transform">
            <img src="https://images.unsplash.com/photo-1621920668512-b5dfbfc7f1c5?auto=format&fit=crop&w=800&q=80" alt="Wall Unit" className="w-full h-64 object-cover" />
            <div className="p-6">
              <h4 className="text-2xl font-semibold mb-2">Wall Units</h4>
              <p className="text-gray-600">Custom-made wall units designed to enhance your living space.</p>
            </div>
          </div>

          {/* Product 4 */}
          <div className="bg-white shadow-lg rounded-3xl overflow-hidden hover:scale-105 transition-transform">
            <img src="https://images.unsplash.com/photo-1621315256320-2a7c01a22c7d?auto=format&fit=crop&w=800&q=80" alt="Dining Set" className="w-full h-64 object-cover" />
            <div className="p-6">
              <h4 className="text-2xl font-semibold mb-2">Dining Sets</h4>
              <p className="text-gray-600">Sophisticated dining tables and chairs perfect for family gatherings.</p>
            </div>
          </div>

          {/* Product 5 */}
          <div className="bg-white shadow-lg rounded-3xl overflow-hidden hover:scale-105 transition-transform">
            <img src="https://images.unsplash.com/photo-1598300053441-98bba3b79809?auto=format&fit=crop&w=800&q=80" alt="Office Desk" className="w-full h-64 object-cover" />
            <div className="p-6">
              <h4 className="text-2xl font-semibold mb-2">Office Desks</h4>
              <p className="text-gray-600">Functional and stylish office furniture for productive workspaces.</p>
            </div>
          </div>

          {/* Product 6 */}
          <div className="bg-white shadow-lg rounded-3xl overflow-hidden hover:scale-105 transition-transform">
            <img src="https://images.unsplash.com/photo-1631730486592-3b53722c8b6c?auto=format&fit=crop&w=800&q=80" alt="Sofa Set" className="w-full h-64 object-cover" />
            <div className="p-6">
              <h4 className="text-2xl font-semibold mb-2">Sofa Sets</h4>
              <p className="text-gray-600">Premium sofa sets that bring both comfort and style to your home.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="bg-blue-50 py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-4xl font-bold text-blue-700 mb-8">Our Services</h3>
          <p className="text-lg mb-10 text-gray-700 max-w-3xl mx-auto">Beyond furniture, we provide expert gypsum installation services for elegant ceiling and wall finishes that redefine your interiors.</p>
          <div className="grid md:grid-cols-2 gap-8">
            <img src="https://images.unsplash.com/photo-1615874959474-d60984f3c97f?auto=format&fit=crop&w=1000&q=80" alt="Gypsum Ceiling" className="rounded-3xl shadow-lg object-cover w-full h-80" />
            <img src="https://images.unsplash.com/photo-1630081073481-1f3b224cf7a0?auto=format&fit=crop&w=1000&q=80" alt="Interior Design" className="rounded-3xl shadow-lg object-cover w-full h-80" />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-4xl font-bold text-blue-700 mb-6">Get in Touch</h3>
          <p className="text-lg mb-4">Visit us at <span className="font-semibold">Zimmerman Base Road, Nairobi</span>.</p>
          <p className="text-lg mb-4">Call or WhatsApp: <span className="font-semibold">0759555239</span></p>
          <p className="text-lg mb-8">We’re here to bring comfort, beauty, and style into your home.</p>
          <a href="tel:0759555239" className="bg-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-700 transition">Call Now</a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-700 text-white py-6 text-center">
        <p>&copy; {new Date().getFullYear()} Kennito Furnitures. All rights reserved.</p>
      </footer>
    </div>
  );
}