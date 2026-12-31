import Link from 'next/link';
import React from 'react';
import Image from 'next/image';
import styles from './footer.module.css';


interface FooterLink {
  id: number;
  label: string;
  href?: string;
  path?: string;
}

const legalitems: FooterLink[] = [
  { id: 5, label: 'Terms of Service', path: '/terms' },
  { id: 6, label: 'Privacy', path: '/privacy' },

];

const Footer = (): React.JSX.Element => {
  return (
    <footer>
      <p>FOLLOW US</p>
      <br />

      {/* Visible in light mode */}
      <Image src="/socialicons_clear.png"
        alt="Social Media Icons"
        width={135}
        height={35}
        className="lightimage"
        priority
      />

      {/* Visible in dark mode */}
      <Image src="/socialicons_dkclear.png"
        alt="Social Media Icons"
        width={135}
        height={35}
        className="darkimage"
      />

      <map name="Map">
        <area shape="rect" coords="5,5,43,29" href="https://www.instagram.com" target="_blank" alt="Instagram" rel="noopener noreferrer" />
        <area shape="rect" coords="44,4,68,32" href="https://www.facebook.com" target="_blank" alt="Facebook" rel="noopener noreferrer" />
        <area shape="rect" coords="70,3,97,31" href="http://www.x.com" target="_blank" alt="X" rel="noopener noreferrer" />
        <area shape="rect" coords="100,4,134,30" href="http://www.linkedin.com" target="_blank" alt="LinkedIn" rel="noopener noreferrer" />
      </map>

      <ul>
        {legalitems.map((item: FooterLink) => (
          <li key={item.id}>
            {item.path ? (
              <Link href={item.path}>{item.label}</Link>
            ) : (
              <span>{item.label}</span>
            )}
          </li>
        ))}
      </ul>
      <span className="text-sm text-gray-500">&copy; 2026 SaaSy Solutions. All rights reserved.</span>

    </footer>
  );
};

export default Footer;