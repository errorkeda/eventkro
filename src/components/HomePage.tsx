'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { getServicesByCategory } from '../app/data/servicesData';
import Header from './Header';
import Footer from './Footer';

const balloonServices = getServicesByCategory('balloon');

const heroH1 =
  'Best Event Planner in Agra, Mathura, Firozabad & Shikohabad';
const heroSubheadline =
  'Creating unforgettable weddings, corporate functions, and traditional celebrations with stress-free management.';

const heroSlides = [
  {
    id: 1,
    image: '/images/home/eventkro-luxury-wedding-decoration.webp',
    alt: 'Luxury wedding decoration by Eventkro',
    cta: 'Plan Your Wedding',
    href: '/events/agra-wedding-events',
  },
  {
    id: 2,
    image: '/images/home/eventkro-event-planning-decoration.webp',
    alt: 'Eventkro event planning and decoration services',
    cta: 'Book a Corporate Event',
    href: '/events/agra-corporate-events',
  },
  {
    id: 3,
    image: '/images/home/eventkro-birthday-decoration.webp',
    alt: 'Birthday decoration services by Eventkro',
    cta: 'Plan a Traditional Celebration',
    href: '/events/agra-rituals-events',
  },
];

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  return (
    <main>
      <Header />

      {/* Hero Carousel Section */}
      <section className="relative h-[80vh] overflow-hidden" aria-label="Event planning services">
        {/* Slides */}
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            aria-hidden={index !== currentSlide}
            className={`absolute inset-0 transition-transform duration-1000 ease-in-out ${index === currentSlide ? 'translate-x-0' :
              index < currentSlide ? '-translate-x-full' : 'translate-x-full'
              }`}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={index === 0}
              className="object-cover object-center"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-black/50 z-10"></div>

          </div>
        ))}
        <div className="container mx-auto px-4 relative z-20 h-full flex items-center pointer-events-none">
          <div className="text-center text-white max-w-4xl mx-auto pointer-events-auto">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-fade-in leading-tight">
              {heroH1}
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl mb-8 animate-fade-in-delay text-white/95">
              {heroSubheadline}
            </p>
            <Link
              href={heroSlides[currentSlide].href}
              className="btn-primary text-lg animate-fade-in-delay-2"
            >
              {heroSlides[currentSlide].cta}
            </Link>
          </div>
        </div>
        {/* Navigation Arrows */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-all duration-300"
        >
          <FaChevronLeft className="text-xl" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-all duration-300"
        >
          <FaChevronRight className="text-xl" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex space-x-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentSlide ? 'bg-white' : 'bg-white/50'
                }`}
            />
          ))}
        </div>
      </section>

      {/* SEO intro — targets GSC queries */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <p className="text-gray-700 text-lg leading-relaxed">
            Eventkro is among the trusted <strong>event planners in Agra</strong> for weddings,
            corporate functions, and family celebrations. As experienced{' '}
            <strong>wedding planners in Agra</strong>, we offer venue decoration,{' '}
            <strong>catering services in Agra</strong>, photography, and complete on-day
            coordination across Agra, Mathura, and Firozabad.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              href="/events/agra-wedding-events"
              className="text-[#ff5722] font-semibold hover:underline"
            >
              Wedding planners in Agra →
            </Link>
            <Link href="/contact" className="text-[#ff5722] font-semibold hover:underline">
              Get a free quote →
            </Link>
          </div>
        </div>
      </section>

      {/* Event Cards (updated) */}

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="section-title">Our Event Planning Services in Agra</h2>
          <p className="section-subtitle">
            Our experienced team in Agra handles everything from decoration, catering,
            and photography to managing the entire event, ensuring it’s stress-free
            and magical.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {[
              { title: 'Wedding Events', slug: 'agra-wedding-events', img: '/images/haldi.jpg', desc: 'Best Wedding Event Planners in Agra for unforgettable celebrations.' },
              { title: 'Engagement', slug: 'agra-engagement-ceremony', img: '/images/engegment.jpg', desc: 'Professional Engagement Ceremony Planners in Agra.' },
              { title: 'Birthday', slug: 'agra-birthday-party', img: '/images/birthday.jpg', desc: 'Creative Birthday Party Planners in Agra for memorable events.' },
              { title: 'Anniversary', slug: 'agra-anniversary-event', img: '/images/anniversary.jpg', desc: 'Celebrate love with our Anniversary Event Planners in Agra.' },
              { title: 'Corporate Events', slug: 'agra-corporate-events', img: '/images/corporate.jpg', desc: 'Best Corporate Event Planners in Agra for meetings & conferences.' },
              { title: 'House Warming Ceremony', slug: 'agra-housewarming-ceremony', img: '/images/housewarming.jpeg', desc: 'Best Housewarming Event Planners in Agra.' },
              { title: 'Baby Shower', slug: 'agra-baby-shower', img: '/images/babyshower.jpeg', desc: 'Creative Baby Shower Event Planners in Agra.' },
              { title: 'Rituals Events', slug: 'agra-rituals-events', img: '/images/rituals.jpeg', desc: 'Best Ritual Event Planners in Agra for traditional functions.' },
            ].map((event) => (
              <div key={event.slug} className="bg-white rounded-lg shadow-sm overflow-hidden">
                <Image src={event.img} alt={`${event.title} — Eventkro event planners in Agra`} className="w-full h-40 object-cover" width={400} height={160} />
                <div className="p-4 text-center">
                  <h3 className="text-lg font-bold">{event.title}</h3>
                  <p className="text-gray-600 text-sm">{event.desc}</p>
                  <Link
                    href={`/events/${event.slug}`}
                    className="mt-4 inline-block bg-pink-600 text-white px-4 py-2 rounded-md hover:bg-pink-700"
                  >
                    View details
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services" className="btn-secondary">
              View All Services
            </Link>
          </div>
        </div>
      </section>


      {/* Balloon decoration services */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="section-title">Balloon Decoration Services in Agra</h2>
          <p className="section-subtitle">
            Premium balloon decor for birthdays, weddings, baby showers, corporate events, arches, backdrops, and bouquets.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {balloonServices.map((service) => (
              <div
                key={service.id}
                className="bg-gray-50 rounded-lg p-5 hover:shadow-md transition border border-gray-100"
              >
                <h3 className="font-bold text-gray-900 mb-2">
                  {service.title.replace(' in Agra', '')}
                </h3>
                <p className="text-yellow-500 text-sm mb-2">
                  {'★'.repeat(service.rating)}
                  {'☆'.repeat(5 - service.rating)}
                </p>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{service.description}</p>
                <Link
                  href={`/services/${service.id}/agra`}
                  className="text-[#ff5722] font-medium text-sm hover:underline"
                >
                  View details →
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/services" className="btn-primary">
              View All Balloon &amp; Event Services
            </Link>
          </div>
        </div>
      </section>

      {/* Catering & decoration — GSC query coverage */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="section-title">Catering &amp; Decoration in Agra</h2>
          <p className="section-subtitle">
            Full-service <strong>agra decoration</strong>, <strong>balloon decoration</strong>, and <strong>catering services in Agra</strong> for weddings, birthdays, and corporate events.
          </p>
          <div className="grid md:grid-cols-2 gap-8 mt-8">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-3">Event Decoration in Agra</h3>
              <p className="text-gray-600">Theme-based stage decor, floral arrangements, mandap designs, and LED setups for weddings and rituals.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-3">Catering Services in Agra</h3>
              <p className="text-gray-600">Custom menus, live counters, beverages, and desserts for weddings and corporate gatherings.</p>
            </div>
          </div>
          <div className="text-center mt-8">
            <Link href="/events/agra-wedding-events" className="btn-primary mr-4 inline-block mb-2">Wedding packages</Link>
            <Link href="/services/balloon-decoration/agra" className="btn-secondary inline-block mr-2 mb-2">Balloon decoration</Link>
            <Link href="/contact" className="btn-secondary inline-block">Request quote</Link>
          </div>
        </div>
      </section>


      {/* Pricing Packages Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="section-title">Our Most Popular Party Packages</h2>
          <p className="section-subtitle">
            You can customize everything to suit your needs. This package is just an overview
            of the services we offer to our customers and serves as a demo.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {/* Basic Package */}
            <div className="border rounded-xl shadow-sm p-8 text-center hover:shadow-lg transition">
              <h3 className="text-2xl font-bold text-blue-600">Basic</h3>
              <p className="text-gray-600 mb-4">Perfect for intimate gatherings</p>
              <p className="text-3xl font-bold mb-2">₹699 <span className="text-lg font-normal">/ person</span></p>
              <p className="text-yellow-500 mb-4">★★★★☆ 4.0/5.0</p>
              <ul className="text-left text-gray-600 mb-6 space-y-2">
                <li>✔ Basic decoration with any two colors balloons only</li>
                <li>✔ Basic Food (including starter, food, beverages)</li>
                <li>✔ Cake (1kg), popper, Knife, candle</li>
                <li>✔ Essential party supplies included</li>
              </ul>
              <Link href="/contact" className="btn-primary block">Get Quote</Link>
              <p className="text-sm text-gray-500 mt-2">Minimum 10 guests</p>
            </div>

            {/* Premium Package */}
            <div className="border-2 border-purple-500 rounded-xl shadow-lg p-8 text-center relative hover:shadow-xl transition">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-purple-500 text-white text-sm px-3 py-1 rounded-full">Most Popular</span>
              <h3 className="text-2xl font-bold text-purple-600">Premium</h3>
              <p className="text-gray-600 mb-4">Most popular choice for celebrations</p>
              <p className="text-3xl font-bold mb-2">₹999 <span className="text-lg font-normal">/ person</span></p>
              <p className="text-yellow-500 mb-4">★★★★★ 5.0/5.0</p>
              <ul className="text-left text-gray-600 mb-6 space-y-2">
                <li>✔ Premium Decoration with balloons, banners, LED etc</li>
                <li>✔ Premium Food (including Starter, Food, beverages, desserts)</li>
                <li>✔ Cake (2 floor), popper, cap, knife, ribbon etc</li>
                <li>✔ Cleaning your party area after party</li>
                <li>✔ DSLR camera only</li>
              </ul>
              <Link href="/contact" className="btn-primary block bg-purple-600 hover:bg-purple-700">Get Quote</Link>
              <p className="text-sm text-gray-500 mt-2">Minimum 20 guests</p>
            </div>

            {/* Elite Package */}
            <div className="border rounded-xl shadow-sm p-8 text-center hover:shadow-lg transition">
              <h3 className="text-2xl font-bold text-pink-600">Elite</h3>
              <p className="text-gray-600 mb-4">Ultimate luxury experience</p>
              <p className="text-3xl font-bold mb-2">₹1499 <span className="text-lg font-normal">/ person</span></p>
              <p className="text-yellow-500 mb-4">★★★★★ 5.0/5.0</p>
              <ul className="text-left text-gray-600 mb-6 space-y-2">
                <li>✔ Elite theme based decoration (customizable also)</li>
                <li>✔ Elite catering services (including starter, food, beverages, desserts)</li>
                <li>✔ Cleaning your party area after party</li>
                <li>✔ Cake (customizable), popper, cap, knife, ribbon etc</li>
                <li>✔ DSLR camera with specialist photographers</li>
              </ul>
              <Link href="/contact" className="btn-primary block bg-pink-600 hover:bg-pink-700">Get Quote</Link>
              <p className="text-sm text-gray-500 mt-2">Minimum 30 guests</p>
            </div>
          </div>
        </div>
      </section>

      {/* City-Specific SEO Section */}
      <section className="py-16 bg-white border-t border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-6">
            Event Planning Services in Agra, Mathura, Firozabad &amp; Shikohabad
          </h2>
          <p className="text-gray-600 text-center max-w-3xl mx-auto mb-12 leading-relaxed">
            Eventkro is proud to offer professional event management and styling services across the major hubs of the Agra Mandal region. We specialize in custom decorations, corporate event coordination, birthday theme party setups, and delicious catering services. Click on your city below to explore our local venues and specialized services.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Agra Card */}
            <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Event Planner in Agra</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  Planning a dream wedding or corporate meeting in the city of the Taj Mahal has never been easier. As a premier <strong>event planner in agra</strong>, Eventkro designs breathtaking events tailored to your style. We handle everything from mandap setup at Taj View Gardens to themed balloon arch decoration in Kamla Nagar and luxury catering on Fatehabad Road. Our local networks ensure seamless vendor coordination and high-quality floral, structural, and lighting designs.
                </p>
              </div>
              <Link href="/event-planner-in-agra" className="text-[#ff5722] font-semibold text-sm hover:underline mt-2 inline-block">
                Explore Agra Event Services &amp; Venues →
              </Link>
            </div>

            {/* Mathura Card */}
            <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Event Planner in Mathura</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  Host your religious, wedding, or cultural ceremonies in the spiritual birthplace of Lord Krishna. As the leading <strong>event planner in mathura</strong>, we understand the local customs and Brijwasi heritage. We specialize in 100% pure vegetarian and Brijwasi sweet catering, open-air setups along the Yamuna River, and temple-style floral decorations. We also plan and manage themed birthday parties, baby showers, and school/college annual functions across Mathura and Vrindavan.
                </p>
              </div>
              <Link href="/event-planner-in-mathura" className="text-[#ff5722] font-semibold text-sm hover:underline mt-2 inline-block">
                Explore Mathura Event Services &amp; Venues →
              </Link>
            </div>

            {/* Firozabad Card */}
            <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Event Planner in Firozabad</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  Introduce a touch of royal brilliance to your celebrations in the famous Glass City. As a dedicated <strong>event planner in firozabad</strong>, Eventkro specializes in combining local glass craftsmanship, crystal lighting, and fresh floral setups to design glowing stages. We coordinate weddings, ring ceremonies (Sagai), store inaugurations, dealer meets, and birthday balloon decorations in Suhag Nagar, Kotla Road, and other key localities.
                </p>
              </div>
              <Link href="/event-planner-in-firozabad" className="text-[#ff5722] font-semibold text-sm hover:underline mt-2 inline-block">
                Explore Firozabad Event Services &amp; Venues →
              </Link>
            </div>

            {/* Shikohabad Card */}
            <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Event Planner in Shikohabad</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  For budget-friendly, spacious, and professionally managed events, look no further than Shikohabad. As the go-to <strong>event planner in shikohabad</strong>, Eventkro organizes grand outdoor weddings at major party lawns, corporate seminars with clear audio-visual systems along NH19, and creative balloon backdrop decorations. Our on-site coordinator manages your catering menus, timeline tracking, and stage logistics, ensuring a hassle-free celebration.
                </p>
              </div>
              <Link href="/event-planner-in-shikohabad" className="text-[#ff5722] font-semibold text-sm hover:underline mt-2 inline-block">
                Explore Shikohabad Event Services &amp; Venues →
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="section-title">What Our Clients Say</h2>
          <p className="section-subtitle">Don't just take our word for it - hear from our satisfied customers</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {/* Testimonial 1 */}
            <div className="card">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-gray-300 mr-4"></div>
                <div>
                  <h4 className="font-bold">Priya Sharma</h4>
                  <p className="text-sm text-gray-500">Wedding in Agra</p>
                </div>
              </div>
              <div className="text-yellow-400 flex mb-3">
                {'★'.repeat(5)}
              </div>
              <p className="text-gray-600">"They made our wedding day absolutely perfect! Every detail was taken care of, and our guests are still talking about how beautiful everything was."</p>
            </div>

            {/* Testimonial 2 */}
            <div className="card">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-gray-300 mr-4"></div>
                <div>
                  <h4 className="font-bold">Rahul Verma</h4>
                  <p className="text-sm text-gray-500">Corporate Event in Firozabad</p>
                </div>
              </div>
              <div className="text-yellow-400 flex mb-3">
                {'★'.repeat(5)}
              </div>
              <p className="text-gray-600">"Professional team that delivered beyond our expectations. Our company anniversary celebration was flawless and impressed all our stakeholders."</p>
            </div>

            {/* Testimonial 3 */}
            <div className="card">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-gray-300 mr-4"></div>
                <div>
                  <h4 className="font-bold">Meera Agarwal</h4>
                  <p className="text-sm text-gray-500">Holi Festival in Mathura</p>
                </div>
              </div>
              <div className="text-yellow-400 flex mb-3">
                {'★'.repeat(4)}{'☆'.repeat(1)}
              </div>
              <p className="text-gray-600">"They organized an authentic Lathmar Holi experience for our family. The cultural insights and arrangements were exceptional."</p>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Highlights */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="section-title">Latest from Our Blog</h2>
          <p className="section-subtitle">Tips, guides, and insights for planning your perfect event</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {/* Blog Post 1 */}
            <div className="card overflow-hidden">
              <div className="h-48 relative mb-4">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: "url('/images/blog-wedding.svg')" }}
                ></div>
              </div>
              <div className="p-4">
                <span className="text-sm text-[#ff5722] font-medium">Agra</span>
                <h3 className="text-xl font-bold mb-2">Top 5 Wedding Venues in Agra</h3>
                <p className="text-gray-600 mb-4">Discover the most romantic and elegant wedding venues with Taj Mahal views...</p>
                {/* <Link href="/blog/top-wedding-venues-agra" className="text-[#ff5722] font-medium">
                  Read More →
                </Link> */}
              </div>
            </div>

            {/* Blog Post 2 */}
            <div className="card overflow-hidden">
              <div className="h-48 relative mb-4">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: "url('/images/blog-holi.svg')" }}
                ></div>
              </div>
              <div className="p-4">
                <span className="text-sm text-[#ff5722] font-medium">Mathura</span>
                <h3 className="text-xl font-bold mb-2">How to Plan Lathmar Holi in Mathura</h3>
                <p className="text-gray-600 mb-4">A complete guide to experiencing the authentic Lathmar Holi celebration...</p>
                {/* <Link href="/blog/lathmar-holi-mathura" className="text-[#ff5722] font-medium">
                  Read More →
                </Link> */}
              </div>
            </div>

            {/* Blog Post 3 */}
            <div className="card overflow-hidden">
              <div className="h-48 relative mb-4">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: "url('/images/blog-corporate.svg')" }}
                ></div>
              </div>
              <div className="p-4">
                <span className="text-sm text-[#ff5722] font-medium">Firozabad</span>
                <h3 className="text-xl font-bold mb-2">Best Caterers in Firozabad</h3>
                <p className="text-gray-600 mb-4">Find the top catering services for your next event in Firozabad...</p>
                {/* <Link href="/blog/best-caterers-firozabad" className="text-[#ff5722] font-medium">
                  Read More →
                </Link> */}
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link href="/blog" className="btn-secondary">
              View All Posts
            </Link>
          </div>
        </div>
      </section>

      {/* Expanded SEO Content Section */}
      <section className="py-16 bg-gray-50 border-t border-gray-100">
        <div className="container mx-auto px-4 max-w-4xl text-gray-700 prose leading-relaxed">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
            Professional Event Management in the Agra Mandal Region
          </h2>
          <p className="mb-4">
            Planning a significant event requires coordinating multiple moving parts: designing decoration themes, selecting local venues, coordinating multi-cuisine menus, managing guest logistics, and ensuring advanced audio-visual execution. At Eventkro, we believe that you should be a guest at your own celebration. Our experienced planners operate as a single point of contact, managing everything from initial concepts and budget outlines to vendor selection, on-day scheduling, and final cleanup. 
          </p>
          <p className="mb-4">
            Whether you are searching for a creative <strong>event planner in agra</strong>, a culturally aware <strong>event planner in mathura</strong>, a structural design expert for an <strong>event planner in firozabad</strong>, or a cost-effective setup from an <strong>event planner in shikohabad</strong>, we customize our packages (Basic, Premium, and Elite) to fit your requirements. We use premium materials, follow high food safety standards in catering, and deliver on-time installations.
          </p>
          <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-4">
            Bespoke Wedding Planning, Themed Birthdays &amp; Corporate Staging
          </h3>
          <p className="mb-4">
            Our specialized wedding planning services cover all pre-wedding and wedding-day ceremonies. We plan vibrant Haldi setups, Mehendi stages, Roka welcome panels, and grand wedding mandaps decorated with fresh marigolds, roses, and crystal hangings. For birthday parties, our team designs balloon arches, photo backdrop walls, cake table displays, and arranges entertainment options (magic shows, game hosts, and photo booths) to keep your guests fully engaged.
          </p>
          <p className="mb-4">
            For businesses, we provide corporate event staging. We manage dealer meets, annual award ceremonies, branch openings, and conferences. We set up professional stages, sound systems, microphones, and LED screens, while coordinating high-tea and buffet catering designed to impress your stakeholders.
          </p>
          <p>
            Ready to plan your next event? Explore our <Link href="/services" className="text-[#ff5722] hover:underline font-semibold">Event Services</Link>, view our packages on our <Link href="/pricing" className="text-[#ff5722] hover:underline font-semibold">Pricing</Link> page, or request a custom quote directly through our <Link href="/contact" className="text-[#ff5722] hover:underline font-semibold">Contact Us</Link> page. Our team is ready to deliver a stress-free and magical experience.
          </p>
        </div>
      </section>

      {/* Trending Services Section */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="section-title">Trending Services</h2>
          <p className="text-gray-600 text-center max-w-3xl mx-auto mb-12 leading-relaxed">
            Explore our most popular event planning and decoration services across Agra, Mathura, Firozabad and Shikohabad, including wedding planning, car boot surprise decorations and special event setups.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">
            {[
              { name: 'Car Boot Decoration in Agra', path: '/car-boot-decoration-in-agra', desc: 'Surprise car boot balloon & light setups in the city of Taj.' },
              { name: 'Car Boot Decoration in Mathura', path: '/car-boot-decoration-in-mathura', desc: 'Romantic and surprise car trunk setups in Brij region.' },
              { name: 'Car Boot Decoration in Firozabad', path: '/car-boot-decoration-in-firozabad', desc: 'Premium car dikki balloon styling with glass-art lights.' },
              { name: 'Car Boot Decoration in Shikohabad', path: '/car-boot-decoration-in-shikohabad', desc: 'Doorstep surprise car trunk layouts at affordable rates.' },
              { name: 'Wedding Planner in Agra', path: '/wedding-planner-in-agra', desc: 'Luxury heritage destination wedding management near Taj.' },
              { name: 'Wedding Planner in Mathura', path: '/wedding-planner-in-mathura', desc: 'Traditional Braj-style pure vegetarian wedding ceremonies.' },
              { name: 'Wedding Planner in Firozabad', path: '/wedding-planner-in-firozabad', desc: 'Stunning glass art themed setups and royal stage designs.' },
              { name: 'Wedding Planner in Shikohabad', path: '/wedding-planner-in-shikohabad', desc: 'Budget-friendly wedding decoration & catering packages.' },
              { name: 'Wedding Planner in Aligarh', path: '/wedding-planner-in-aligarh', desc: 'Customized wedding coordination, mandap decoration and celebration planning options in Aligarh.' },
              { name: 'Event Planner in Aligarh', path: '/event-planner-in-aligarh', desc: 'Customized event planning for weddings, birthdays, devotional programs, college events and celebrations in Aligarh.' },
              { name: 'Wedding Planner in Hathras', path: '/wedding-planner-in-hathras', desc: 'Customized wedding coordination, mandap decoration and celebration planning options in Hathras.' },
              { name: 'Proposal Decoration in Agra', path: '/proposal-decoration-in-agra', desc: 'Romantic surprise proposal setups, rooftop designs, and balloon decor near Taj Mahal.' },
              { name: 'Proposal Decoration in Mathura', path: '/proposal-decoration-in-mathura', desc: 'Bespoke surprise proposal arrangements, floral styling, and candle light setups in Brij.' },
              { name: 'Proposal Decoration in Firozabad', path: '/proposal-decoration-in-firozabad', desc: 'Surprise proposal setups with premium balloon arches and custom glass-art lighting.' },
              { name: 'Proposal Decoration in Shikohabad', path: '/proposal-decoration-in-shikohabad', desc: 'Affordable romantic surprise decorations, room transformations, and event planning.' },
              { name: 'Event Planner in Firozabad', path: '/event-planner-in-firozabad', desc: 'Customized planning for weddings, birthdays, corporate events and celebrations in Firozabad.' },
              { name: 'Event Planner in Shikohabad', path: '/event-planner-in-shikohabad', desc: 'Customized planning for Roka, Engagement, Mehndi, Haldi, birthdays and family celebrations in Shikohabad.' },
              { name: 'Event Planner in Hathras', path: '/event-planner-in-hathras', desc: 'Customized planning for birthdays, Roka, family celebrations, devotional programs and special events in Hathras.' },
              { name: 'Event Planner in Etah', path: '/event-planner-in-etah', desc: 'Customized planning for birthdays, Roka, family celebrations, devotional programs and special events in Etah.' },
            ].map((item, index) => (
              <Link
                key={index}
                href={item.path}
                className="group bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-[#ff5722] flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-bold text-gray-900 group-hover:text-[#ff5722] transition-colors mb-2">
                    {item.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <span className="text-[#ff5722] font-semibold text-sm inline-flex items-center group-hover:underline">
                  View Service →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
