import React from 'react';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  const links = [
    'Audio Description', 'Help Center', 'Gift Cards', 'Media Center',
    'Investor Relations', 'Jobs', 'Terms of Use', 'Privacy',
    'Legal Notices', 'Cookie Preferences', 'Corporate Information', 'Contact Us'
  ];

  return (
    <footer className="mt-20 border-t border-gray-800 bg-black px-4 py-12 text-gray-500 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex gap-6 text-white">
          <Facebook className="cursor-pointer hover:text-gray-300" />
          <Instagram className="cursor-pointer hover:text-gray-300" />
          <Twitter className="cursor-pointer hover:text-gray-300" />
          <Youtube className="cursor-pointer hover:text-gray-300" />
        </div>

        <div className="mb-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {links.map((link) => (
            <a key={link} href="#" className="text-sm hover:underline">
              {link}
            </a>
          ))}
        </div>

        <button className="mb-6 border border-gray-500 px-2 py-1 text-sm hover:text-white">
          Service Code
        </button>

        <p className="text-xs">© 1997-2024 Streamly, Inc.</p>
      </div>
    </footer>
  );
};

export default Footer;