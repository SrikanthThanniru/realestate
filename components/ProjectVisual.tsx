import Image from 'next/image';
import { projectMedia } from './data';

/** Real project photo if we have one; otherwise the project's own logo on a clean plate. */
export default function ProjectVisual({ name, sizes, className = '' }: { name: string; sizes: string; className?: string }) {
  const m = projectMedia(name);
  const photo = m.find((x) => x.kind === 'photo');
  const logo = m.find((x) => x.kind === 'logo');
  if (photo) {
    return <Image src={photo.src} alt={name} fill sizes={sizes} className={`object-cover ${className}`} />;
  }
  return (
    <div className="absolute inset-0 bg-ivory">
      {logo && <Image src={logo.src} alt={`${name} logo`} fill sizes={sizes} className={`object-contain p-[7%] ${className}`} />}
    </div>
  );
}
