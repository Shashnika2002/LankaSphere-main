'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';

const Logo = () => {
  const router = useRouter();

  return (
    <div
      onClick={() => router.push('/')}
      className="hidden md:flex items-center cursor-pointer"
    >
      <Image
        src="/images/logo-updated.png"
        alt="LankaSphere"
        width={120}
        height={48}
        className="object-contain"
        priority
      />
    </div>
  );
};

export default Logo;
