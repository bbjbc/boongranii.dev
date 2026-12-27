import { CiMail } from 'react-icons/ci';
import { FaLinkedin } from 'react-icons/fa';
import { VscGithubAlt } from 'react-icons/vsc';

import { GITHUB_URL, GMAIL_URL, LINKEDIN_URL } from '@/constants/path';

const socialLinks = [
  { href: GITHUB_URL, label: 'GitHub', icon: VscGithubAlt, external: true },
  { href: LINKEDIN_URL, label: 'LinkedIn', icon: FaLinkedin, external: true },
  { href: GMAIL_URL, label: 'Mail', icon: CiMail, external: false },
];

const Footer = () => {
  return (
    <footer className="container py-14">
      <div className="mb-6 h-px bg-linear-to-r from-transparent via-subtle/70 to-transparent dark:via-muted" />

      <div className="mb-6 flex flex-col gap-1">
        <h3 className="font-semibold text-strong">Boongranii</h3>
        <p className="text-xs text-muted">Gotta do what you gotta do.</p>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          {socialLinks.map(({ href, label, icon: Icon, external }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="text-muted transition-colors duration-200 hover:text-strong"
              {...(external && {
                target: '_blank',
                rel: 'noopener noreferrer',
              })}
            >
              <Icon size={20} />
            </a>
          ))}
        </div>

        <p className="text-xs text-subtle">
          &copy; {new Date().getFullYear()} Boongranii. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
