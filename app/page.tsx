import { BenefitsSection } from '@/components/HomeOther/BenefitsSection';
import { ContactSection } from '@/components/HomeOther/ContactSection';
import { FaqSection } from '@/components/HomeOther/FaqSection';
import { FeaturedCourseSection } from '@/components/HomeOther/FeaturedCourseSection';
import { HeroSection } from '@/components/HomeOther/HeroSection';
import { MediaGridSection } from '@/components/HomeOther/MediaGridSection';
// import { ServiceRequestModal } from '@/components/HomeOther/ServiceRequestModal';
import { ShopBannerSection } from '@/components/HomeOther/ShopBannerSection';
import { SpecialitiesSection } from '@/components/HomeOther/SpecialitiesSection';
import { StatsSection } from '@/components/HomeOther/StatsSection';
import { WhyCourseSection } from '@/components/HomeOther/WhyCourseSection';
import { SiteFooter } from '@/layout/Footer/SiteFooter';
import { SiteHeader } from '@/layout/Header/SiteHeader';
import { STUDENT_SUCCESS_VIDEOS, WORKSHOP_GALLERY_IMAGES } from '@/json/academyData';

export default function HomePage() {
  return (
    <div className="landing-shell">
      <SiteHeader variant="landing" />

      <main>
        <HeroSection />
        <StatsSection />

        <section id="courses">
          <div className="wrap">
            <h3 className="sec">Our Course</h3>
            <FeaturedCourseSection />
            <BenefitsSection />
            <WhyCourseSection />

            <MediaGridSection
              eyebrow="WORDS FROM THE EXPERT"
              heading="Listen from our Master"
              placeholderLabel="Video"
              count={3}
              type="video"
            />

            <MediaGridSection
              heading="Workshop Gallery"
              placeholderLabel="Photo"
              count={3}
              items={WORKSHOP_GALLERY_IMAGES}
              type="image"
            />

            <SpecialitiesSection />

            <MediaGridSection
              id="success-slider"
              heading="Student Success Stories"
              placeholderLabel="Testimonial video"
              count={3}
              items={STUDENT_SUCCESS_VIDEOS}
              type="video"
            />

            <FaqSection />
          </div>
        </section>

        <ContactSection />
        <ShopBannerSection />
      </main>

      <SiteFooter />
      {/* <ServiceRequestModal /> */}
    </div>
  );
}
