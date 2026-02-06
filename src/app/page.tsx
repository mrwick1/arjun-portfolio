import { Metadata } from "next";
import { EducationEntry } from "@/components/education-entry";
import { educationData } from "@/data/education";
import { ProfileSection } from "@/components/profile-section";
import { aboutMe } from "@/data/aboutme";
import { CertificationEntry } from "@/components/certification-entry";
import { certificationData } from "@/data/certification";
import { ExperienceEntry } from "@/components/experience-entry";
import { experienceData } from "@/data/experience";
import { PortfolioEntry } from "@/components/portfolio-entry";
import { portfolioData } from "@/data/portfolio";
import { sectionOrder, Section } from "@/data/section-order";
import { customMetadata } from "@/data/title-description";
import { AnimatedSection } from "@/components/animated-section";
import { AnimatedStagger, AnimatedStaggerItem } from "@/components/animated-stagger";

// Add metadata for better SEO
export const metadata: Metadata = {
  title: customMetadata.title,
  description: customMetadata.description,
  openGraph: {
    title: customMetadata.title,
    description: customMetadata.description,
    type: 'website',
  },
};

// Force static generation
export const dynamic = 'force-static';
export const revalidate = false;

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-screen-lg mx-auto px-8 py-24">
        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-2">
          {/* Left Column - Fixed Info */}
          <div className="col-span-12 md:col-span-4 space-y-12 mb-8 md:mb-0">
            <div className="md:sticky top-12 space-y-8">
              <ProfileSection aboutMe={aboutMe} />
            </div>
          </div>

          {/* Right Column - Scrolling Content */}
          <div className="col-span-12 md:col-span-7 md:col-start-6 space-y-28">
            {/* About section */}
            {aboutMe.description && (
              <AnimatedSection>
                <section>
                  <p
                    className="font-serif text-sm leading-relaxed text-foreground/80 [&_a]:underline [&_a]:text-foreground [&_a:hover]:text-muted-foreground"
                    dangerouslySetInnerHTML={{ __html: aboutMe.description }}
                  />
                </section>
              </AnimatedSection>
            )}

            {/* Map through sectionOrder to render sections in correct order */}
            {sectionOrder.map((sectionName) => {
              switch (sectionName) {
                case Section.Certification:
                  return (
                    certificationData.length > 0 && (
                      <section key={sectionName}>
                        <AnimatedSection>
                          <h2 className="font-serif text-sm tracking-[0.2em] uppercase text-muted-foreground mb-12">
                            Certifications
                          </h2>
                        </AnimatedSection>
                        <AnimatedStagger className="space-y-12">
                          {certificationData.map((certification, index) => (
                            <AnimatedStaggerItem key={index}>
                              <CertificationEntry certification={certification} />
                            </AnimatedStaggerItem>
                          ))}
                        </AnimatedStagger>
                      </section>
                    )
                  );
                case Section.Education:
                  return (
                    educationData.length > 0 && (
                      <section key={sectionName}>
                        <AnimatedSection>
                          <h2 className="font-serif text-sm tracking-[0.2em] uppercase text-muted-foreground mb-12">
                            Education
                          </h2>
                        </AnimatedSection>
                        <AnimatedStagger className="space-y-12">
                          {educationData.map((education, index) => (
                            <AnimatedStaggerItem key={index}>
                              <EducationEntry education={education} />
                            </AnimatedStaggerItem>
                          ))}
                        </AnimatedStagger>
                      </section>
                    )
                  );
                case Section.Experience:
                  return (
                    experienceData.length > 0 && (
                      <section key={sectionName}>
                        <AnimatedSection>
                          <h2 className="font-serif text-sm tracking-[0.2em] uppercase text-muted-foreground mb-12">
                            Experience
                          </h2>
                        </AnimatedSection>
                        <AnimatedStagger className="space-y-12">
                          {experienceData.map((experience, index) => (
                            <AnimatedStaggerItem key={index}>
                              <ExperienceEntry experience={experience} />
                            </AnimatedStaggerItem>
                          ))}
                        </AnimatedStagger>
                      </section>
                    )
                  );
                case Section.Portfolio:
                  return (
                    portfolioData.length > 0 && (
                      <section key={sectionName}>
                        <AnimatedSection>
                          <h2 className="font-serif text-sm tracking-[0.2em] uppercase text-muted-foreground mb-12">
                            Portfolio
                          </h2>
                        </AnimatedSection>
                        <AnimatedStagger className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                          {portfolioData.map((portfolio, index) => (
                            <AnimatedStaggerItem key={index}>
                              <PortfolioEntry portfolio={portfolio} />
                            </AnimatedStaggerItem>
                          ))}
                        </AnimatedStagger>
                      </section>
                    )
                  );
                default:
                  return null;
              }
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
