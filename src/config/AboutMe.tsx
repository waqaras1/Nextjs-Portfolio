import Mail from '@/components/svgs/Mail';
import React from 'react';

export interface AboutMeItem {
  title: string;
  description: string;
  href: string;
  icon: React.ReactNode;
  external?: boolean;
}

export const aboutMeItems: AboutMeItem[] = [
  {
    title: 'Get in Touch',
    description: "Have a project or opportunity? Let's talk.",
    href: '/contact',
    icon: <Mail className="size-4" />,
  },
];
