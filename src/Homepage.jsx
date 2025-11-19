import React from 'react';
import Navbar from './Navbar';
import Banner from './Banner';
import Services from './Services';
import Footer from './Footer';
import ContactSection from './ContactSection';
import BlogSection from './BlogSection';
import PartnerSection from './PartnerSection';
import CustomerFeedback from './CustomerFeedback';
import Skills from './Skills';
import PortfolioSection from './PortfolioSection';
import About from './About';

const Homepage = () => {
    return (
        <div className=''>
            <Navbar></Navbar>
            <Banner></Banner>
            <Services></Services>
            <Skills></Skills>
            <CustomerFeedback></CustomerFeedback>
            <About></About>
            <PortfolioSection></PortfolioSection>
            <PartnerSection></PartnerSection>
            <BlogSection></BlogSection>
            <ContactSection></ContactSection>
            <Footer></Footer>
            
        </div>
    );
};

export default Homepage;