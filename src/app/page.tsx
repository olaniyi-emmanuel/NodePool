import React from 'react';
import Hero from '@/components/Hero';
import RecentJobs from '@/components/RecentJobs';
import Categories from '@/components/Categories';
import InfoBlock from '@/components/InfoBlock';
import Banner from '@/components/Banner';
import Testimonials from '@/components/Testimonials';
import Blog from '@/components/Blog';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between w-full bg-white">
      <Hero />
      <RecentJobs />
      <Categories />
      <InfoBlock />
      <Banner />
      <Testimonials />
      <Blog />
      <Footer />
    </main>
  );
}
