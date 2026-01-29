import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
      <div className="max-w-4xl w-full bg-white rounded-xl shadow-lg p-10">
        
        {/* Header */}
        <h1 className="text-4xl font-bold text-gray-900 mb-4">🛍️ NextShop</h1>

        <p className="text-gray-600 text-lg mb-8">
          A modern e-commerce UI built with <span className="font-semibold">Next.js</span> & Tailwind CSS.
          Browse products, view details, and manage your cart effortlessly.
        </p>

        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          <div className="border rounded-lg p-5 text-center hover:shadow transition">
            <h3 className="font-semibold mb-2 text-black">⚡ Fast</h3>
            <p className="text-sm text-gray-500">Optimized performance with modern React and Next.js architecture.</p>
          </div>

          <div className="border rounded-lg p-5 text-center hover:shadow transition">
            <h3 className="font-semibold mb-2 text-black">📦 Real Data</h3>
            <p className="text-sm text-gray-500">Products fetched from live API with proper loading states.</p>
          </div>

          <div className="border rounded-lg p-5 text-center hover:shadow transition">
            <h3 className="font-semibold mb-2 text-black">🛒 Cart Ready</h3>
            <p className="text-sm text-gray-500">Global cart management using Context API.</p>
          </div>
        </div>

        {/* CTA */}
        <div className="flex justify-center">
          <Link href="/products" className="bg-black text-white px-8 py-3 rounded-full text-lg hover:bg-gray-800 transition">
            Explore Products →
          </Link>
        </div>

      </div>
    </main>
  );
}
