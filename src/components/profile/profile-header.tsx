import Image from 'next/image';
import aboutImg from '@/assets/about.jpg';
import Title from '../ui/title';
import SocialLinks from './social-links';

interface ProfileHeaderProps {
  name: string;
  jobTitle: string;
  description: string;
}

const ProfileHeader = ({ name, jobTitle, description }: ProfileHeaderProps) => {
  return (
    <header className="mb-12 flex flex-col items-center gap-8 sm:flex-row sm:items-center sm:justify-between">
      <figure className="aspect-square size-32 shrink-0 overflow-hidden rounded-card bg-surface shadow-soft sm:order-last">
        <Image
          src={aboutImg}
          alt={name}
          className="h-full w-full object-cover"
          priority
          placeholder="blur"
          blurDataURL={aboutImg.blurDataURL}
        />
      </figure>

      <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
        <Title>{name}</Title>
        <p className="mb-3 text-sm font-medium text-accent-strong">
          {jobTitle}
        </p>
        <p className="leading-relaxed text-muted">{description}</p>
        <SocialLinks />
      </div>
    </header>
  );
};

export default ProfileHeader;
