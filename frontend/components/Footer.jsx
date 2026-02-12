import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-4">
          
          {/* Brand */}
          <div>
            <h3 className="mb-4 text-2xl font-bold text-white">
              Serendib Guide
            </h3>
            <p className="text-sm text-gray-400">
              A trusted digital marketplace connecting travelers with verified
              local guides and drivers across Sri Lanka.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h4 className="mb-4 font-semibold text-white">Explore</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/guides" className="hover:text-yellow-400">Tour Guides</Link></li>
              <li><Link href="/drivers" className="hover:text-yellow-400">Drivers</Link></li>
              <li><Link href="/adventure" className="hover:text-yellow-400">Adventure Tours</Link></li>
              <li><Link href="/culture" className="hover:text-yellow-400">Cultural Experts</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="mb-4 font-semibold text-white">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-yellow-400">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-yellow-400">Contact</Link></li>
              <li><Link href="/privacy" className="hover:text-yellow-400">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-yellow-400">Terms & Conditions</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 font-semibold text-white">Contact</h4>
            <p className="text-sm text-gray-400">
              Email: support@serendibguide.lk
            </p>
            <p className="mt-2 text-sm text-gray-400">
              Sri Lanka
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Serendib Guide. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
