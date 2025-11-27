import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, MapPin, Coffee, Calendar, TreePine, Leaf, Shield, Dumbbell, Newspaper } from "lucide-react";

// Placeholder video - replace with your video URL or local file path
const heroVideo = "https://videos.pexels.com/video-files/3045163/3045163-uhd_2560_1440_25fps.mp4"; // Placeholder video from Pexels
const heroVideoFallback = "https://images.unsplash.com/photo-1529429617124-aee89452edbc?q=80&w=1600&auto=format";
// Image for Step Inside section - place your image in public folder or use a URL
const stepInsideImage = "/hoonest_image_2.jpg"; // Step Inside section image

// Second design section images (section2) - 2 pictures
const designImage4 = "/304.Helsinki.jpg"; // Left smaller image
const designImage5 = "/eedu-2.jpeg"; // Right larger image
const designImage6 = "/Indoor.jpg"; // Large image underneath - first big picture

// Third design section images (section3) - 4 pictures in 2x2
const designImage7 = "/N2.jpeg"; // Image 1 - North View
const designImage8 = "/East.jpeg"; // Image 2 - East View
const designImage8b = "/E2.jpeg"; // Image 3 - West View
const designImage8c = "/S2.jpeg"; // Image 4 - South View
const designImage9 = "/Old town view.jpg"; // Large image underneath - second big picture
// Amenities images for carousel
const amenityImageUrls = [
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1600&auto=format", // Gym
  "/5dbeb85e8b8f4a977d8a79f417d3e5ee.jpeg", // Parking
  "/Lounge.webp", // Lounge
  "/Cam_0090000.webp", // Terrace
  "/Smart house.avif", // Smart House
];
const amenityLeed = "https://images.unsplash.com/photo-1543396675-7dfb8a92d0eb?q=80&w=1200&auto=format";
const amenityLifestyle = "https://images.unsplash.com/photo-1554995207-c18c203602cb?q=80&w=1200&auto=format";
const amenityParking = "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1200&auto=format";
const amenityBooking = "https://images.unsplash.com/photo-1449049607083-e297f3f1f065?q=80&w=1200&auto=format";
const amenitySports = "https://images.unsplash.com/photo-1552196563-55cd4e45efb3?q=80&w=1200&auto=format";
const amenityRoof = "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format";
import { apartments } from "@/data/apartments";

const Home = () => {
  const { t } = useTranslation();
  const featuredApartments = apartments.filter(apt => apt.status === "available").slice(0, 4);
  const [selectedAmenityIndex, setSelectedAmenityIndex] = useState(0);

  const amenityNames = [
    t("building.features.gym"),
    t("building.features.parking"),
    t("building.features.lounge"),
    t("building.features.terrace"),
    t("building.features.smarthouse"),
  ];

  const getAdjacentImages = (index: number) => {
    const prev = index === 0 ? amenityImageUrls.length - 1 : index - 1;
    const next = index === amenityImageUrls.length - 1 ? 0 : index + 1;
    return { prev, current: index, next };
  };

  const { prev, current, next } = getAdjacentImages(selectedAmenityIndex);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
            poster={heroVideoFallback}
          >
            <source src={heroVideo} type="video/mp4" />
            {/* Fallback image if video doesn't load */}
            <img
              src={heroVideoFallback}
              alt={t("home.hero.imageAlt")}
              className="w-full h-full object-cover"
            />
          </video>
          {/* Subtle overlay for text readability */}
          <div className="absolute inset-0 bg-black/20"></div>
        </div>
        
        {/* Main Content - Centered */}
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-light tracking-tight mb-6 text-balance uppercase">
            {t("home.hero.title")}
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto font-light">
            {t("home.hero.subtitle")}
          </p>
        </div>

        {/* Bottom Left - Navigation Dots */}
        <div className="absolute bottom-8 left-8 z-20 flex flex-col items-start gap-2">
          <div className="flex gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-white/40"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-white/40"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-white/40"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-white/40"></div>
          </div>
          <p className="text-xs text-white/80 uppercase tracking-wider font-light">
            {t("home.views360.title")}
          </p>
        </div>

        {/* Bottom Right - CTA Button */}
        <div className="absolute bottom-8 right-8 z-20">
          <Button
            variant="premium"
            size="lg"
            asChild
            className="bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20"
          >
            <Link to="/contact">
              {t("home.cta.schedule")}
            </Link>
          </Button>
        </div>
      </section>

      {/* 360 Views CTAs */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-4">
              {t("home.views360.title")}
            </h2>
            <p className="text-lg text-muted-foreground font-light">
              {t("home.views360.subtitle")}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-8 hover:shadow-lg transition-all duration-300 cursor-pointer hover:scale-105">
              <div className="text-center space-y-3">
                <div className="text-5xl font-light text-primary">7</div>
                <p className="font-medium">{t("home.views360.floor7")}</p>
              </div>
            </Card>
            <Card className="p-8 hover:shadow-lg transition-all duration-300 cursor-pointer hover:scale-105">
              <div className="text-center space-y-3">
                <div className="text-5xl font-light text-primary">14</div>
                <p className="font-medium">{t("home.views360.floor14")}</p>
              </div>
            </Card>
            <Card className="p-8 hover:shadow-lg transition-all duration-300 cursor-pointer hover:scale-105">
              <div className="text-center space-y-3">
                <div className="text-5xl font-light text-primary">21</div>
                <p className="font-medium">{t("home.views360.floor21")}</p>
              </div>
            </Card>
            <Card className="p-8 hover:shadow-lg transition-all duration-300 cursor-pointer hover:scale-105">
              <div className="text-center space-y-3">
                <div className="text-5xl font-light text-primary">28</div>
                <p className="font-medium">{t("home.views360.floor28")}</p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Step Inside - Full Screen Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={stepInsideImage}
            alt="Building interior"
            className="w-full h-full object-cover"
            onError={(e) => {
              // Fallback to placeholder if image doesn't load
              (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1543396675-7dfb8a92d0eb?q=80&w=1600&auto=format";
            }}
          />
          {/* Subtle overlay for text readability */}
          <div className="absolute inset-0 bg-black/30"></div>
        </div>
        
        {/* Main Content - Centered */}
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-light italic tracking-wide text-balance uppercase" style={{ fontFamily: "'Simple California', 'Helvetica Neue', 'Arial', sans-serif" }}>
            {t("home.stepInside.title")}
          </h2>
        </div>
      </section>

      {/* Landmark Building Reborn Section */}
     

      {/* Design Section 2 */}
      <section className="py-8 md:py-12 lg:py-16 bg-background">
        <div className="container mx-auto px-4">
          {/* Text Content */}
          <div className="text-center mb-8 md:mb-12 max-w-3xl mx-auto">
            <p className="text-[15px] md:text-[16px] text-muted-foreground uppercase tracking-widest font-light italic mb-4" style={{ fontFamily: "'Playfair Display', 'Georgia', serif", fontStyle: 'italic' }}>
              {t("home.design.section2.tagline")}
            </p>
            <p className="text-[16px] md:text-[18px] text-muted-foreground font-light leading-relaxed">
              {t("home.design.section2.description")}
            </p>
          </div>
          
          <div className="px-0">
            <div className="flex md:flex-row flex-col items-center justify-center gap-6 md:gap-9">
            {/* Left Column - Smaller */}
            <div className="flex flex-col items-center justify-center">
              {/* Smaller Square Image - Centered */}
              <div className="aspect-square max-w-xs overflow-hidden">
                <img
                  src={designImage4}
                  alt="Interior design"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right Column - Larger */}
            <div className="flex flex-col items-center justify-center">
              {/* Larger Square Image - Centered */}
              <div className="aspect-square max-w-md overflow-hidden">
                <img
                  src={designImage5}
                  alt="Architectural detail"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
          </div>
        </div>
        
        {/* Large Image Underneath - Full Screen Width */}
        <div className="mt-12 md:mt-16 lg:mt-20 w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]">
          <div className="w-full aspect-[21/9] overflow-hidden">
            <img
              src={designImage6}
              alt="Design showcase"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Design Section 3 */}
      <section className="py-8 md:py-12 lg:py-16 bg-background">
        <div className="container mx-auto px-4">
          {/* Text Content */}
          <div className="text-center mb-8 md:mb-12 max-w-3xl mx-auto">
            <p className="text-[15px] md:text-[16px] text-muted-foreground uppercase tracking-widest font-light italic mb-4" style={{ fontFamily: "'Playfair Display', 'Georgia', serif", fontStyle: 'italic' }}>
              {t("home.design.section3.tagline")}
            </p>
            <p className="text-sm md:text-base text-muted-foreground font-light leading-relaxed">
              {t("home.design.section3.description")}
            </p>
          </div>
          
          <div className="px-0">
            <div className="grid grid-cols-2 gap-4 md:gap-6 items-stretch max-w-[90vw] mx-auto">
              {/* Image 1 - Top Left - East */}
              <div className="w-full overflow-hidden relative group aspect-[4/3]">
                <img
                  src={designImage8}
                  alt="East view"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-center py-2 px-4">
                  <p className="text-sm font-light uppercase tracking-wider">East View</p>
                </div>
              </div>
              
              {/* Image 2 - Top Right - West */}
              <div className="w-full overflow-hidden relative group aspect-[4/3]">
                <img
                  src={designImage8b}
                  alt="West view"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-center py-2 px-4">
                  <p className="text-sm font-light uppercase tracking-wider">West View</p>
                </div>
              </div>
              
              {/* Image 3 - Bottom Left - South */}
              <div className="w-full overflow-hidden relative group aspect-[4/3]">
                <img
                  src={designImage8c}
                  alt="South view"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-center py-2 px-4">
                  <p className="text-sm font-light uppercase tracking-wider">South View</p>
                </div>
              </div>
              
              {/* Image 4 - Bottom Right - North */}
              <div className="w-full overflow-hidden relative group aspect-[4/3]">
                <img
                  src={designImage7}
                  alt="North view"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-center py-2 px-4">
                  <p className="text-sm font-light uppercase tracking-wider">North View</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Large Image Underneath - Full Screen Width */}
        <div className="mt-12 md:mt-16 lg:mt-20 w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]">
          <div className="w-full aspect-[21/9] overflow-hidden">
            <img
              src={designImage9}
              alt="Design showcase"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Building & Amenities */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          {/* Amenities Title */}
          <div className="text-center mb-12 md:mb-16">
            <p className="text-lg text-muted-foreground font-light italic mb-6" style={{ fontFamily: "'Playfair Display', 'Georgia', serif", fontStyle: 'italic' }}>{t("home.amenities.subtitle")}</p>
            <h2 className="text-3xl md:text-4xl font-light tracking-tight text-muted-foreground/80" style={{ fontFamily: "'Helvetica Neue', 'Arial', sans-serif" }}>{t("home.amenities.title")}</h2>
          </div>

          {/* Interactive Carousel */}
          <div className="relative max-w-7xl mx-auto">
            <div className="flex gap-12 items-center h-[80vh]">
              {/* Left Panel - Only show right edge of image */}
              <div 
                className="relative h-[70vh] w-[20%] cursor-pointer group transition-all duration-500 overflow-hidden"
                onClick={() => setSelectedAmenityIndex(prev)}
              >
                <div className="absolute inset-0">
                  <img
                    src={amenityImageUrls[prev]}
                    alt={amenityNames[prev]}
                    className="h-full w-[200%] object-cover opacity-50 group-hover:opacity-60 transition-opacity duration-300"
                    style={{ objectPosition: 'right center' }}
                  />
                </div>
                <div className="absolute inset-0 bg-black/5"></div>
              </div>

              {/* Center Panel - Main Large Clear Image (60% width, 80% screen height, highlighted) */}
              <div className="relative h-[80vh] w-[60%] z-20">
                <img
                  src={amenityImageUrls[current]}
                  alt={amenityNames[current]}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-center py-4 px-6">
                  <p className="text-lg font-light uppercase tracking-wider">{amenityNames[current]}</p>
                </div>
              </div>

              {/* Right Panel - Only show left edge of image */}
              <div 
                className="relative h-[70vh] w-[20%] cursor-pointer group transition-all duration-500 overflow-hidden"
                onClick={() => setSelectedAmenityIndex(next)}
              >
                <div className="absolute inset-0">
                  <img
                    src={amenityImageUrls[next]}
                    alt={amenityNames[next]}
                    className="h-full w-[200%] object-cover opacity-50 group-hover:opacity-60 transition-opacity duration-300"
                    style={{ objectPosition: 'left center' }}
                  />
                </div>
                <div className="absolute inset-0 bg-black/5"></div>
              </div>
            </div>

            {/* Pagination Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {amenityImageUrls.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedAmenityIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    idx === current ? 'bg-black' : 'bg-black/40 hover:bg-black/60'
                  }`}
                  aria-label={`Go to ${amenityNames[idx]}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Most Viewed Apartments */}
      <section className="py-16 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-3 text-muted-foreground/70">
              {t("home.apartments.title")}
            </h2>
            <p className="text-base text-muted-foreground/60 font-light">
              {t("home.apartments.subtitle")}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredApartments.map((apt) => (
              <Link key={apt.id} to={`/apartments/${apt.id}`}>
                <Card className="h-full hover:shadow-md transition-shadow duration-300 group bg-background/50 border-muted">
                  <CardContent className="p-5 space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="text-xl font-light mb-1 text-muted-foreground/80">
                          {t("apartments.card.floor", { floor: apt.floor })}, apt {apt.id.split('-')[1].slice(-2)}
                        </div>
                        <div className="text-xs text-muted-foreground/60">
                          {t("apartments.card.bedrooms", { count: apt.bedrooms })}
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground/60">{t("apartmentDetail.net")}</span>
                        <span className="font-medium text-muted-foreground/70">{apt.size_m2_net} m²</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground/60">{t("apartmentDetail.balcony")}</span>
                        <span className="font-medium text-muted-foreground/70">{apt.balcony_m2} m²</span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-muted/30">
                      {apt.price_visible ? (
                        <div className="text-xl font-light text-muted-foreground/80">
                          €{apt.price.toLocaleString()}
                        </div>
                      ) : (
                        <div className="text-base font-light text-muted-foreground/60">
                          {t("apartmentDetail.priceOnRequest")}
                        </div>
                      )}
                    </div>

                    <div className="text-xs text-muted-foreground/60 group-hover:text-muted-foreground/80 flex items-center">
                      {t("apartments.card.viewDetails")}
                      <ArrowRight className="ml-1 w-3 h-3" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button 
              variant="default" 
              size="lg" 
              asChild 
              className="!bg-[#F5E6D3] hover:!bg-[#E8DDD4] !text-[#3A3A3A] font-light tracking-wide shadow-md hover:shadow-lg transition-all duration-300 border border-[#E5D5C3]/40 px-10 py-6 rounded-sm"
            >
              <Link to="/apartments">{t("home.apartments.viewAll")}</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Apartments - Text & Image Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Image with Text Overlay */}
            <div className="relative h-[500px] md:h-[700px] overflow-hidden rounded-lg">
              <img
                src="/301.Helsinki.jpg"
                alt="Luxury apartment interior"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format";
                }}
              />
              
              {/* Text at Top */}
              <div className="absolute top-0 left-0 right-0 p-8 md:p-12">
                <div className="space-y-4">
                  <h2 className="text-4xl md:text-5xl font-light tracking-tight text-white">
                    {t("home.apartments.liveLuxuriously")}
                  </h2>
                  <p className="text-xl md:text-2xl text-white/90 font-light leading-relaxed">
                    {t("home.apartments.subtitle")}
                  </p>
                </div>
              </div>

              {/* Button at Bottom */}
              <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
                <Button 
                  variant="default" 
                  size="lg" 
                  asChild 
                  className="!bg-[#F5E6D3] hover:!bg-[#E8DDD4] !text-[#3A3A3A] font-light tracking-wide shadow-md hover:shadow-lg transition-all duration-300 border border-[#E5D5C3]/40 px-12 py-7 rounded-sm text-lg"
                >
                  <Link to="/apartments">{t("home.apartments.viewAll")}</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center justify-center space-x-3 mb-12">
              <Newspaper className="w-10 h-10 text-primary" />
              <h2 className="text-3xl md:text-5xl font-light tracking-tight">
                {t("vision.news.title")}
              </h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="hover:shadow-lg transition-shadow duration-300 cursor-pointer group">
                <CardContent className="p-6">
                  <div className="flex items-center text-sm text-muted-foreground mb-3">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>{t("vision.news.item1.date")}</span>
                  </div>
                  <h3 className="text-xl font-light mb-3 group-hover:text-primary transition-colors">
                    {t("vision.news.item1.title")}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {t("vision.news.item1.excerpt")}
                  </p>
                  <div className="flex items-center text-primary text-sm font-medium">
                    {t("vision.news.readMore")}
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow duration-300 cursor-pointer group">
                <CardContent className="p-6">
                  <div className="flex items-center text-sm text-muted-foreground mb-3">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>{t("vision.news.item2.date")}</span>
                  </div>
                  <h3 className="text-xl font-light mb-3 group-hover:text-primary transition-colors">
                    {t("vision.news.item2.title")}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {t("vision.news.item2.excerpt")}
                  </p>
                  <div className="flex items-center text-primary text-sm font-medium">
                    {t("vision.news.readMore")}
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow duration-300 cursor-pointer group">
                <CardContent className="p-6">
                  <div className="flex items-center text-sm text-muted-foreground mb-3">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>{t("vision.news.item3.date")}</span>
                  </div>
                  <h3 className="text-xl font-light mb-3 group-hover:text-primary transition-colors">
                    {t("vision.news.item3.title")}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {t("vision.news.item3.excerpt")}
                  </p>
                  <div className="flex items-center text-primary text-sm font-medium">
                    {t("vision.news.readMore")}
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow duration-300 cursor-pointer group">
                <CardContent className="p-6">
                  <div className="flex items-center text-sm text-muted-foreground mb-3">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>{t("vision.news.item4.date")}</span>
                  </div>
                  <h3 className="text-xl font-light mb-3 group-hover:text-primary transition-colors">
                    {t("vision.news.item4.title")}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {t("vision.news.item4.excerpt")}
                  </p>
                  <div className="flex items-center text-primary text-sm font-medium">
                    {t("vision.news.readMore")}
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Prime Location with Map */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-4">
              {t("home.location.title")}
            </h2>
            <p className="text-lg text-muted-foreground font-light">
              {t("home.location.subtitle")}
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="p-8 text-center hover:shadow-lg transition-shadow">
              <MapPin className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h3 className="text-xl font-medium mb-2">{t("home.location.stockmann")}</h3>
              <p className="text-muted-foreground">200 {t("home.location.walkingDistance")}</p>
            </Card>
            <Card className="p-8 text-center hover:shadow-lg transition-shadow">
              <MapPin className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h3 className="text-xl font-medium mb-2">{t("home.location.theatre")}</h3>
              <p className="text-muted-foreground">500 {t("home.location.walkingDistance")}</p>
            </Card>
            <Card className="p-8 text-center hover:shadow-lg transition-shadow">
              <MapPin className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h3 className="text-xl font-medium mb-2">{t("home.location.rotermann")}</h3>
              <p className="text-muted-foreground">800 {t("home.location.walkingDistance")}</p>
            </Card>
          </div>

          <div className="rounded-lg overflow-hidden shadow-2xl h-[500px]">
            <iframe
              src="https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=Lennuki+4,Tallinn,Estonia&zoom=15&maptype=roadmap"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="EEDU Apartments at Lennuki 4, Tallinn"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-foreground text-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-6">
            {t("home.cta.title")}
          </h2>
          <p className="text-lg text-background/80 font-light mb-12 max-w-2xl mx-auto">
            {t("home.cta.subtitle")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="default" size="lg" asChild className="bg-background text-foreground hover:bg-background/90">
              <Link to="/contact">{t("home.cta.schedule")}</Link>
            </Button>
            <Button variant="premium-outline" size="lg" asChild className="border-background text-background hover:bg-background hover:text-foreground">
              <Link to="/apartments">{t("home.cta.viewApartments")}</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;