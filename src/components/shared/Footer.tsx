// src/components/Footer.tsx
import Link from 'next/link';
// Import Next.js Image component
import Image from 'next/image'; 
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

export default function Footer() {
  return (
    // Updated background to dark maroon and primary text to white
    <footer className="bg-[#800020] text-white py-12">
      <hr className='my-4 mx-24'/>
      <div className="max-w-7xl mx-auto px-6">
        {/* Updated border color to a lighter maroon shade */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-8">
          
          {/* Section 1: Brand Info - Logo added here */}
          <div>
            {/* Replaced <h3> with Image component for the logo.
              The 'src' path is relative to the 'public' directory.
              Adjust width/height and classes as needed for your specific SVG size.
            */}
            <div className="mb-3">
              <Image 
                src="/logoTastico.svg" 
                alt="TOSTICO"
                width={150} // Adjust width as necessary
                height={40} // Adjust height as necessary
                className="h-10 w-auto" // Optional: Tailwind classes for sizing
              />
            </div>
            <p className="text-sm text-amber-200">
              The platform for Chef Booking, Staff, and Ingredient Delivery.
            </p>
          </div>

          {/* Section 2: Quick Links */}
          <div>
            {/* Accent color for section title border */}
            <h4 className="text-lg font-semibold mb-4 border-b border-white w-fit">Quick Links</h4>
            <ul className="space-y-2 text-amber-200">
              {/* Updated hover color for contrast */}
              <li><Link href="/about" className="hover:text-amber-400 transition">About Us</Link></li>
              <li><Link href="/chefs" className="hover:text-amber-400 transition">Our Chefs</Link></li>
              <li><Link href="/auth/login" className="hover:text-amber-400 transition">Login / Register</Link></li>
              <li><Link href="/partner" className="hover:text-amber-400 transition">Become a Partner</Link></li>
            </ul>
          </div>

          {/* Section 3: Support */}
          <div>
            {/* Accent color for section title border */}
            <h4 className="text-lg font-semibold mb-4 border-b border-white w-fit">Support</h4>
            <ul className="space-y-2 text-amber-200">
              {/* Updated hover color for contrast */}
              <li><Link href="/contact" className="hover:text-amber-400 transition">Contact Us</Link></li>
              <li><Link href="/policy" className="hover:text-amber-400 transition">Policies</Link></li>
              <li><Link href="/faq" className="hover:text-amber-400 transition">FAQ</Link></li>
            </ul>
          </div>

          {/* Section 4: Social Media */}
          <div>
            {/* Accent color for section title border */}
            <h4 className="text-lg font-semibold mb-4 border-b border-white w-fit">Follow Us</h4>
            {/* Icons are white, hover uses the contrasting amber color */}
            <div className="flex space-x-4 text-2xl">
              <a href="#" aria-label="Facebook" className="text-white hover:text-amber-400 transition"><FaFacebook /></a>
              <a href="#" aria-label="Instagram" className="text-white hover:text-amber-400 transition"><FaInstagram /></a>
              <a href="#" aria-label="Twitter" className="text-white hover:text-amber-400 transition"><FaTwitter /></a>
            </div>
          </div>
        </div>

        <hr className='my-4'/>

        {/* Updated copyright text color */}
        <div className="mt-8 text-center text-amber-200 text-sm">
          &copy; {new Date().getFullYear()} TOSTIFIY. All rights reserved.
        </div>
      </div>
    </footer>
  );
}