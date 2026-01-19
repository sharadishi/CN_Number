import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';

export default function CompanyStory() {
  return (
    <section className="bg-[#F5F5F5] py-16 md:py-24">
      <div className="container mx-auto px-6 md:px-10 ">
        {/* Header Section */}
        <div className="text-center mb-12 md:mb-16">
          <h3 className="text-[#1FBC6E] font-bold text-xl md:text-2xl mb-4">
            Our Story
          </h3>
          <h2 className="text-[#1A1A1A] font-bold text-3xl md:text-5xl leading-tight">
            The Birth of Capital Numbers
          </h2>
        </div>

        {/* Content Two-Column Grid */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-x-16 max-w-[1100px] mx-auto mb-12 md:mb-16">
          {/* Column 1 */}
          <div className="space-y-6 text-[#1A1A1A] leading-relaxed text-[16px]">
            <p>
              In 2012, the digital universe was buzzing. Everyone wanted a slice of
              the online world, but there was a catch – not everyone knew how to
              get it. This gap between dreams and know-how is where Capital
              Numbers found its purpose.
            </p>
            <p>
              We noticed many businesses were eager to jump online but felt lost
              amidst tech jargon and complex platforms like WordPress and Magento.
              That's when we had our lightbulb moment: Why not be the guide that
              helps them navigate these digital waters?
            </p>
          </div>

          {/* Column 2 */}
          <div className="space-y-6 text-[#1A1A1A] leading-relaxed text-[16px]">
            <p>
              Capital Numbers was created to simplify the web for businesses,
              making tech easy to use and helping them shine online. Our mission
              was clear – to make the digital leap easier and empower businesses
              to thrive in the online space.
            </p>
            <p>
              And so, our story began. It's a tale of turning challenges into
              opportunities and helping businesses find their place in the
              digital world. Welcome to Capital Numbers, where your digital
              journey is our mission
            </p>
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <Button
            // href="#"
            variant='solid' size="lg" iconPosition="right"  bgColor="primary"
          >
            Discover Our Story
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  );
}