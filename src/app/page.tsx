import ExperienceSection from '@/components/landing/ExperienceSection';
import Hero from '@/components/landing/Hero';
import ShippedSystems from '@/components/landing/ShippedSystems';
import React from 'react';

export const revalidate = 3600;

export default function HomePage() {
  return (
    <main>
      <Hero />
      <ShippedSystems />
      <ExperienceSection />
    </main>
  );
}
