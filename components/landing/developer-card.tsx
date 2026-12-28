'use client';

import { useState } from 'react';
import Image from 'next/image';
import { GitHubIcon, LinkedInIcon } from './icons';

const GITHUB_URL = 'https://github.com/Rutetid/mockit';
const LINKEDIN_URL = 'https://www.linkedin.com/in/abhishek-anand-094799251/';

export function DeveloperCard() {
  const [avatarOk, setAvatarOk] = useState(true);

  return (
    <div className="flex items-center gap-4">
      {avatarOk ? (
        <Image
          src="/avatar.jpg"
          alt="Abhishek"
          width={44}
          height={44}
          className="size-11 rounded-full border border-white/10 object-cover"
          onError={() => setAvatarOk(false)}
        />
      ) : (
        <div className="grid size-11 place-items-center rounded-full border border-white/10 bg-gradient-to-br from-orange-500/30 to-transparent text-base font-semibold text-orange-200">
          A
        </div>
      )}
      <div className="text-sm">
        <p className="text-zinc-500">Built by</p>
        <p className="font-medium text-white">Abhishek</p>
      </div>
      <div className="ml-2 flex gap-1">
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub repository"
          className="grid size-9 place-items-center rounded-full text-zinc-500 transition-colors hover:bg-white/5 hover:text-white"
        >
          <GitHubIcon className="size-4" />
        </a>
        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
          className="grid size-9 place-items-center rounded-full text-zinc-500 transition-colors hover:bg-white/5 hover:text-white"
        >
          <LinkedInIcon className="size-4" />
        </a>
      </div>
    </div>
  );
}
