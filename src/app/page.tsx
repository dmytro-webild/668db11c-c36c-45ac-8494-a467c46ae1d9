"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroSplitDualMedia from '@/components/sections/hero/HeroSplitDualMedia';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import TextAbout from '@/components/sections/about/TextAbout';
import { Award, CheckCircle, Leaf, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="smallMedium"
        sizing="largeSizeMediumTitles"
        background="noise"
        cardStyle="solid"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="solid"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Anytime Gardening"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDualMedia
      background={{
        variant: "sparkles-gradient",
      }}
      title="Bringing Your Garden Dreams to Life, Anytime."
      description="Professional landscaping and gardening services to transform your outdoor space into a lush, tranquil oasis. Reliable, expert care for every season."
      tag="Trusted Gardening Experts"
      buttons={[
        {
          text: "Book a Consultation",
          href: "#contact",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=vxut8j",
          imageAlt: "Luxurious garden transformation",
        },
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=wwn7k3",
          imageAlt: "Stone garden pathway",
        },
        {
          imageSrc: "asset://hero-extra-3",
          imageAlt: "Blooming flower beds",
        },
        {
          imageSrc: "asset://hero-extra-4",
          imageAlt: "Professional gardening team",
        },
        {
          imageSrc: "asset://hero-extra-5",
          imageAlt: "Pristine lawn landscaping",
        },
      ]}
      mediaAnimation="slide-up"
      rating={5}
      ratingText="Over 500+ happy clients"
      tagIcon={Leaf}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={true}
      tag="About Us"
      title="Professional Care for Your Green Spaces"
      buttons={[
        {
          text: "Our Story",
          href: "#",
        },
      ]}
      tagIcon={Leaf}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardThree
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      features={[
        {
          title: "Lawn Maintenance",
          description: "Precision mowing and aeration for lush, healthy grass all year round.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=ch33ck",
        },
        {
          title: "Landscape Design",
          description: "Custom designs to create the perfect outdoor environment for your lifestyle.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=31sypj",
        },
        {
          title: "Tree & Hedge Care",
          description: "Professional trimming and maintenance to keep your plants healthy and tidy.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=1ei7un",
        },
      ]}
      title="Expert Gardening Solutions"
      description="Comprehensive landscaping maintenance tailored to your needs."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          icon: CheckCircle,
          title: "Projects Completed",
          value: "1,200+",
        },
        {
          id: "m2",
          icon: Award,
          title: "Years of Experience",
          value: "15+",
        },
        {
          id: "m3",
          icon: Star,
          title: "Customer Rating",
          value: "4.9/5",
        },
      ]}
      title="Our Impact in Numbers"
      description="Dedicated to excellence in every project we undertake."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "John Doe",
          handle: "@johndoe",
          testimonial: "Anytime Gardening transformed our messy yard into a paradise. Outstanding work!",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=6yhlq8",
        },
        {
          id: "t2",
          name: "Jane Smith",
          handle: "@janesmith",
          testimonial: "Very professional and always on time. Highly recommended.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=53c9bw",
        },
        {
          id: "t3",
          name: "Alex Brown",
          handle: "@alexb",
          testimonial: "Efficient, friendly, and great results every time.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=h4z91j",
        },
        {
          id: "t4",
          name: "Sam Wilson",
          handle: "@samw",
          testimonial: "They truly care about garden health and aesthetic.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=a13os2",
        },
        {
          id: "t5",
          name: "Maria Garcia",
          handle: "@mgarcia",
          testimonial: "Absolutely thrilled with our newly designed patio landscape.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=lykvv5",
        },
      ]}
      showRating={true}
      title="Words from Our Clients"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "f1",
          title: "Do you offer seasonal contracts?",
          content: "Yes, we provide flexible seasonal maintenance plans.",
        },
        {
          id: "f2",
          title: "Are you fully insured?",
          content: "Yes, we carry comprehensive insurance for all our work.",
        },
        {
          id: "f3",
          title: "How do I get a quote?",
          content: "Simply fill out our contact form and we will get back to you shortly.",
        },
      ]}
      title="Common Questions"
      faqsAnimation="slide-up"
      description="Answers to the questions we get asked most often about our gardening and landscaping services."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Ready for a Greener Space?"
      description="Send us a message and let's start planning your dream garden."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Tell us about your project",
        required: true,
      }}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=cav28w"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Services",
              href: "#services",
            },
          ],
        },
        {
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Anytime Gardening & Landscaping Ltd"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
