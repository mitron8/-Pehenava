import React from "react";

import SmoothScroll from "./Components/SmoothScroll";

import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import FeaturedCollections from "./Components/FeaturedCollections";
import CategorySection from "./Components/CategorySection";
import WeddingExperience from "./Components/WeddingExperience";
import SaleBanner from "./Components/SaleBanner";
import ProductListing from "./Components/ProductListing";
import BrandStory from "./Components/BrandStory";
import ClientMoments from "./Components/ClientMoments";
import EditorialGallery from "./Components/EditorialGaller";
import Footer from "./Components/Footer";

const page = () => {
  return (
    
      <div className="bg-white overflow-hidden">
        <SmoothScroll>
        <Navbar />

        
        <FeaturedCollections />

        <CategorySection />

        <SaleBanner />

        <WeddingExperience />

        <ProductListing />
        <Hero />
       


        <EditorialGallery />

        <BrandStory />

        <ClientMoments />

        <Footer />
         </SmoothScroll>
      </div>
    
  );
};

export default page;