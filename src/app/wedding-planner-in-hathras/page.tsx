import Link from 'next/link';
import Image from 'next/image';
import { FaWhatsapp, FaCalendarAlt, FaCheckCircle, FaHeart, FaMusic, FaUtensils, FaUsers, FaClipboardList } from 'react-icons/fa';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import HathrasWeddingFaqAccordion, { FaqItem } from './HathrasWeddingFaqAccordion';

const faqItems: FaqItem[] = [
  {
    question: 'How does wedding planning pricing work with Eventkro in Hathras?',
    answer: 'Wedding planning in Hathras is quoted by requirement rather than by a preset package. The final estimate depends on the date, venue layout, number of functions, expected guest count, decor scope, sound and lighting needs, and catering arrangements. Eventkro first discusses these details and then shares an itemized custom quotation for approval.'
  },
  {
    question: 'Which parts of a wedding can families ask Eventkro to coordinate?',
    answer: 'Families can request coordination for Roka or engagement gatherings, Tel-Ban and Haldi functions, Mehendi seating, Sangeet staging, baraat movement, mandap setup, dining areas, and reception arrangements. The scope is confirmed according to the venue, available vendors, and the dates selected in Hathras City or nearby tehsils.'
  },
  {
    question: 'Can setup planning be arranged at a family-owned venue outside Hathras City?',
    answer: 'Yes, subject to confirmation of the location and logistics. Eventkro can review a lawn, banquet hall, community hall, farmhouse, or private residence and plan the layout around usable access points, power supply, weather protection, stage dimensions, and guest movement. Coverage details can be confirmed for Sasni, Sadabad, Sikandra Rao, and surrounding parts of Hathras district.'
  },
  {
    question: 'What should we know before confirming catering for a wedding in Hathras?',
    answer: 'Menu selection, service format, serving staff, equipment, and the number of counters should be finalized against the guest count and venue conditions. Vegetarian, North Indian, and live-counter formats can be discussed, but the exact menu and availability are confirmed with the assigned catering team before the booking is finalized.'
  },
  {
    question: 'Is it possible to book only mandap decor or sound setup?',
    answer: 'Yes. The engagement is not limited to complete multi-day weddings. Families may request a single mandap setup, stage decor, lighting plan, microphone arrangement, meal coordination, or another defined service. Eventkro will clarify what is included in the scope and whether suitable vendors and equipment are available for the chosen date.'
  },
  {
    question: 'When should a Hathras wedding be discussed with the planning team?',
    answer: 'Providing the tentative date and venue as early as possible leaves more time to compare layouts, prepare options, coordinate vendor availability, and confirm setup schedules. An earlier discussion is especially useful for important wedding-season dates, outdoor lawn functions, or celebrations spread across multiple locations in Hathras, Sasni, Sadabad, or Sikandra Rao.'
  }
];

export default function HathrasWeddingPlannerPage() {
  return (
    <main className="bg-white min-h-screen">
      <Header />

      {/* Hero Banner Section */}
      <section className="relative min-h-[60vh] sm:min-h-[65vh] pt-24 sm:pt-28 pb-12 sm:pb-16 flex items-center justify-center text-center text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <Image
          src="/images/hathras/wedding-planner-in-hathras-hero.webp"
          alt="Representative visual of an illuminated outdoor evening wedding mandap setup on a marriage lawn"
          fill
          priority
          sizes="100vw"
          className="object-cover transition-transform duration-1000 z-0"
        />
        <div className="container mx-auto px-4 relative z-20 max-w-4xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 tracking-tight leading-tight">
            Wedding Planner in Hathras for Customized Wedding Celebrations
          </h1>
          <p className="text-base sm:text-lg md:text-xl mb-8 text-gray-200 leading-relaxed">
            Customized wedding coordination, bespoke mandap styling, pre-wedding celebrations, and setup management for families across Hathras, Sasni, Sadabad, and Sikandra Rao.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="btn-primary text-base sm:text-lg px-6 sm:px-8 py-3 rounded-lg shadow-lg font-semibold"
            >
              Request a Custom Quote
            </Link>
            <a
              href="https://wa.me/917017520811?text=Hi%20Eventkro,%20I%20want%20to%20discuss%20wedding%20planning%20in%20Hathras."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-base sm:text-lg px-6 sm:px-8 py-3 rounded-lg bg-green-600 hover:bg-green-700 text-white border-none flex items-center justify-center gap-2 shadow-lg font-semibold transition-colors"
            >
              <FaWhatsapp className="text-xl" /> WhatsApp Us
            </a>
            <Link
              href="/services"
              className="btn-secondary text-base sm:text-lg px-6 sm:px-8 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/30 font-semibold transition-colors"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

            {/* Left/Main Content Column */}
            <div className="lg:col-span-2 space-y-12">

              {/* Requirement-Based Wedding Coordination (Introduction) */}
              <div id="intro" className="prose max-w-none text-gray-700">
                <p className="text-lg leading-relaxed mb-4 font-medium text-gray-800">
                  Wedding planning in Hathras often means coordinating several moving parts: family rituals, guest arrival, vendor setup, dining, and a ceremony schedule that can change as relatives assemble. Eventkro starts from the practical details of your chosen date and venue, then helps organize the requirements that matter to your family instead of applying one standard wedding package.
                </p>
                <p className="leading-relaxed mb-6">
                  The same planning approach can be used for a single mandap and dining setup or for a sequence of Roka, Tel-Ban, Haldi, Mehendi, Sangeet, wedding, and reception functions. We discuss your space, preferred ceremony flow, decor requirements, and available vendors, with separate arrangements possible for Hathras City, Sasni, Sadabad, and Sikandra Rao.
                </p>
                <div className="mb-8">
                  <Link
                    href="/contact"
                    className="btn-primary inline-block text-center px-6 py-2.5 rounded-lg shadow-md font-semibold bg-[#ff5722] hover:bg-[#e64a19] text-white"
                  >
                    Discuss Your Wedding Requirements
                  </Link>
                </div>
              </div>

              {/* Ceremony & Setup Coordination (About Section) */}
              <div id="about" className="prose max-w-none text-gray-700">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-gray-100">
                  A Site-First Wedding Planning Approach for Hathras
                </h2>
                <p className="leading-relaxed mb-4">
                  Before decor concepts or vendor schedules are confirmed, the venue needs to be understood clearly. Eventkro reviews the usable area for entrances, stage placement, mandap clearance, dining tables, parking movement, power access, and waiting areas. This makes it easier to plan an outdoor lawn differently from a banquet hall or a private residence.
                </p>
                <p className="leading-relaxed mb-4">
                  Coordination is then organized around the confirmed functions. Decor teams receive the layout and setup window, sound requirements are matched to the ceremony and performance areas, catering counters are placed around guest movement, and each next function is recorded against the approved schedule.
                </p>
                <p className="leading-relaxed">
                  Coverage and execution depend on the specific location and date. A family hall in Hathras City may need a compact indoor layout, while a lawn in Sadabad or a farmhouse near Sikandra Rao may require generators, temporary weather coverage, or longer setup time. Our <Link href="/services" className="text-[#ff5722] hover:underline font-semibold">services directory</Link> shows the broader options available for planning and coordination.
                </p>
              </div>

              {/* Core Wedding Planning Capabilities */}
              <div id="capabilities" className="prose max-w-none text-gray-700">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-gray-100">
                  Planning the Wedding Around Your Actual Schedule
                </h2>
                <p className="leading-relaxed mb-6">
                  A successful wedding schedule is easier to manage when the family’s functions and the venue limitations are considered together. Eventkro prepares the coordination scope around the dates, hours of setup, guest count, and services confirmed for your celebration:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 not-prose mb-8">
                  <div className="p-6 bg-gray-50 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300">
                    <div className="flex items-center gap-3 mb-3">
                      <FaHeart className="text-[#ff5722] text-xl" />
                      <h3 className="text-xl font-bold text-gray-900">Custom Mandap &amp; Stage Decor</h3>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Mandap columns, floral panels, draping, entrance frames, and ritual seating planned to match the available floor area and the clearances needed for the pandit, family members, and photography movement.
                    </p>
                  </div>
                  <div className="p-6 bg-gray-50 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300">
                    <div className="flex items-center gap-3 mb-3">
                      <FaCalendarAlt className="text-[#ff5722] text-xl" />
                      <h3 className="text-xl font-bold text-gray-900">Ceremony &amp; Setup Schedules</h3>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Arrival windows, setup checks, ritual changes, baraat or welcome movements, and dining service recorded as a day-wise list so families know what is scheduled and when each team is expected.
                    </p>
                  </div>
                  <div className="p-6 bg-gray-50 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300">
                    <div className="flex items-center gap-3 mb-3">
                      <FaUtensils className="text-[#ff5722] text-xl" />
                      <h3 className="text-xl font-bold text-gray-900">Catering &amp; Dining Coordination</h3>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Menu and counter discussions, food-service flow, dessert placement, staff needs, and refill timing coordinated according to guest count and catering-team availability.
                    </p>
                  </div>
                  <div className="p-6 bg-gray-50 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300">
                    <div className="flex items-center gap-3 mb-3">
                      <FaMusic className="text-[#ff5722] text-xl" />
                      <h3 className="text-xl font-bold text-gray-900">Sound &amp; Lighting Coordination</h3>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Microphones for ceremonies and announcements, speaker placement for Sangeet or family performances, and focused or ambient lighting chosen for the actual room or outdoor area.
                    </p>
                  </div>
                </div>
              </div>

              {/* Haldi, Mehendi & Sangeet Setup Options */}
              <div id="pre-wedding" className="prose max-w-none text-gray-700">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-gray-100">
                  Planning Individual Pre-Wedding Functions in Hathras
                </h2>
                <div className="h-64 sm:h-72 relative rounded-xl overflow-hidden mb-6 shadow-sm not-prose">
                  <Image
                    src="/images/hathras/hathras-haldi-mehendi-celebration.webp"
                    alt="Representative visual of a vibrant yellow marigold Haldi ceremony and pre-wedding celebration setup"
                    fill
                    sizes="(max-width: 768px) 100vw, 66vw"
                    className="object-cover"
                  />
                </div>
                <p className="leading-relaxed mb-4">
                  Pre-wedding functions have different space and coordination needs. A Tel-Ban or Haldi gathering may require protection for floors and seating, Mehendi needs clear work areas for artists and guests, and Sangeet usually needs a performance zone, sound access, and controlled lighting. These details can be planned separately for a courtyard, banquet hall, or lawn in Hathras City or nearby areas:
                </p>
                <div className="space-y-4 not-prose mb-6">
                  <div className="p-5 bg-orange-50/60 rounded-xl border border-orange-100">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">Roka &amp; Sagai Gatherings</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Compact backdrop, ring-exchange area, seating plan, welcome signage, and simple refreshments arranged according to the number of family members attending.
                    </p>
                  </div>
                  <div className="p-5 bg-orange-50/60 rounded-xl border border-orange-100">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">Haldi &amp; Tel-Ban Celebrations</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Color-forward seating, protected ceremony zones, flower accents, and easy access to water or cleaning arrangements. The setup is adjusted for the family’s preferred format and the function location.
                    </p>
                  </div>
                  <div className="p-5 bg-orange-50/60 rounded-xl border border-orange-100">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">Mehendi Functions</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Artist seating, guest tables or floor cushions, shade or canopy placement, water access, and a compact photo corner planned without blocking the working area.
                    </p>
                  </div>
                  <div className="p-5 bg-orange-50/60 rounded-xl border border-orange-100">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">Sangeet &amp; Musical Evenings</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Performer and audience positions, microphone and mixer placement, cable routes, stage clearance, and lighting effects reviewed together with the venue power and layout.
                    </p>
                  </div>
                </div>
                <p className="leading-relaxed">
                  For standalone birthdays, Roka ceremonies, family celebrations, or devotional programs, explore our dedicated <Link href="/event-planner-in-hathras" className="text-[#ff5722] hover:underline font-semibold">Event Planner in Hathras</Link> services.
                </p>
              </div>

              {/* Mandap & Wedding Stage Decoration Options */}
              <div id="mandap-decor" className="prose max-w-none text-gray-700">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-gray-100">
                  Mandap and Ritual Space Planning
                </h2>
                <div className="h-64 sm:h-72 relative rounded-xl overflow-hidden mb-6 shadow-sm not-prose">
                  <Image
                    src="/images/hathras/hathras-wedding-mandap-decoration.webp"
                    alt="Representative visual of an ornate floral wedding mandap and stage decor with ambient lighting"
                    fill
                    sizes="(max-width: 768px) 100vw, 66vw"
                    className="object-cover"
                  />
                </div>
                <p className="leading-relaxed mb-4">
                  The mandap and ceremonial seating should be measured as part of the venue layout, not added after other setup work is complete. The team coordinates each element around ceremony movement, guest visibility, the planned ritual equipment, and the available floor or ground area:
                </p>
                <ul className="space-y-2 mb-4">
                  <li><strong>Mandap Dimensions:</strong> Four-pillar frames, open structures, or floral overheads are selected according to ceiling height, ground condition, wind exposure, and the number of people required around the ritual area.</li>
                  <li><strong>Ritual and Family Seating:</strong> The havan position, pandit’s table or mat, bride and groom seating, family chairs, and photography line are marked before decor panels are fixed.</li>
                  <li><strong>Decor and Floral Application:</strong> Marigolds, roses, fabric, panels, or greenery are allocated to the areas agreed in the final concept, with placement and quantities checked for season and vendor availability.</li>
                  <li><strong>Entry and Circulation:</strong> Welcome signs, aisle width, guest approach, and stage or mandap exits are kept clear where the venue layout allows, avoiding last-minute obstructions.</li>
                </ul>
                <p className="leading-relaxed">
                  Mandap installation windows, load limits, power needs, and removal plans are confirmed before the setup date. These details are especially important for a home ceremony in Hathras City and for outdoor sites around Sasni or Sadabad.
                </p>
              </div>

              {/* Catering & Guest Hospitality Coordination */}
              <div id="catering" className="prose max-w-none text-gray-700">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-gray-100">
                  Catering Coordination from Menu to Guest Flow
                </h2>
                <div className="h-64 sm:h-72 relative rounded-xl overflow-hidden mb-6 shadow-sm not-prose">
                  <Image
                    src="/images/hathras/hathras-wedding-catering-hospitality.webp"
                    alt="Representative visual of an organized wedding banquet buffet and guest dining hospitality arrangement"
                    fill
                    sizes="(max-width: 768px) 100vw, 66vw"
                    className="object-cover"
                  />
                </div>
                <p className="leading-relaxed mb-4">
                  Catering planning in Hathras starts with a practical count and service timeline, not only a menu list. Eventkro can coordinate menu discussions, counter placement, water and beverage points, dining aisles, serving staff, and handover of the food schedule to the assigned caterer:
                </p>
                <ul className="space-y-2 mb-4">
                  <li><strong>Guest and Course Planning:</strong> Menu quantities and serving rounds are discussed against the confirmed guest count, arrival pattern, and dinner or lunch window.</li>
                  <li><strong>Vegetarian and North Indian Options:</strong> Vegetarian selections, seasonal dishes, rice, dals, breads, and sweets can be considered according to family preferences and catering availability.</li>
                  <li><strong>Live and Counter Setup:</strong> Chaat, dessert, beverage, or bread counters can be placed according to available power, hygiene space, smoke clearance, and crowd flow.</li>
                  <li><strong>Dining Layout and Service Timing:</strong> Table flow, serving lanes, refill points, staff positions, and cleanup needs are reviewed with the venue plan for a smoother meal period.</li>
                </ul>
                <p className="leading-relaxed">
                  Exact dishes, service teams, kitchen logistics, and menu pricing are confirmed only after the venue and caterer details are agreed. Service scope may vary by location within Hathras district.
                </p>
              </div>

              {/* Coordination at Customer's Chosen Venue */}
              <div id="venues" className="prose max-w-none text-gray-700">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-gray-100">
                  Coordinating Around the Venue You Have Booked
                </h2>
                <p className="leading-relaxed mb-4">
                  The layout is the starting point for setup planning across Hathras district. Eventkro discusses the existing venue conditions with the family instead of assigning a preset venue format:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose mb-6">
                  <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <h4 className="font-bold text-gray-900 mb-1">Open Lawns &amp; Outdoor Grounds</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Review ground level, stage width, weather protection, generator placement, cable routing, lighting zones, and the route for guests and service vehicles.
                    </p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <h4 className="font-bold text-gray-900 mb-1">Banquet Halls &amp; Community Buildings</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Plan stage depth, mandap clearance, ceiling-height restrictions, microphone coverage, entry photographs, and seating without blocking emergency or service access.
                    </p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <h4 className="font-bold text-gray-900 mb-1">Private Homes &amp; Residences</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Use courtyards, terraces, or existing rooms to position small ceremony areas, artist seating, dining, and guest access while protecting household movement.
                    </p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <h4 className="font-bold text-gray-900 mb-1">Farmhouses &amp; District Properties</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Map temporary access, utility points, setup storage, dining and stage areas, and the distance between parking, ceremony spaces, and catering preparation zones.
                    </p>
                  </div>
                </div>
                <p className="leading-relaxed">
                  A layout review helps identify what can remain in place and what needs to change. The final setup plan is shared with participating teams only after the family, venue, and service scope are confirmed.
                </p>
              </div>

              {/* Service Areas Coverage */}
              <div id="service-areas" className="prose max-w-none text-gray-700">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-gray-100">
                  Wedding Planning Service Coverage Across Hathras District
                </h2>
                <p className="leading-relaxed mb-4">
                  Wedding coordination and decor logistics can be arranged across central <strong>Hathras</strong> and confirmed regional tehsils:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 not-prose mb-6">
                  <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 text-center">
                    <h4 className="font-bold text-gray-900 text-base mb-1">Hathras City</h4>
                    <p className="text-gray-600 text-xs">Lawns, banquet halls &amp; home wedding setups</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 text-center">
                    <h4 className="font-bold text-gray-900 text-base mb-1">Sasni</h4>
                    <p className="text-gray-600 text-xs">Mandap decor, pre-wedding rituals &amp; catering</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 text-center">
                    <h4 className="font-bold text-gray-900 text-base mb-1">Sadabad</h4>
                    <p className="text-gray-600 text-xs">Outdoor marriage lawns &amp; stage illumination</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 text-center">
                    <h4 className="font-bold text-gray-900 text-base mb-1">Sikandra Rao</h4>
                    <p className="text-gray-600 text-xs">Ceremonial coordination &amp; venue staging</p>
                  </div>
                </div>
                <p className="leading-relaxed">
                  Service dispatch to towns and villages across Hathras district is subject to vendor availability, travel logistics, and event scope confirmed during initial consultations.
                </p>
              </div>

              {/* Custom Quote Workflow */}
              <div id="workflow" className="prose max-w-none text-gray-700">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-gray-100">
                  How Our Wedding Coordination Workflow Works
                </h2>
                <p className="leading-relaxed mb-4">
                  We follow a straightforward, five-step planning workflow to ensure your requirements are understood and executed smoothly:
                </p>
                <div className="space-y-4 not-prose mb-6">
                  <div className="flex gap-4 items-start p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <span className="w-8 h-8 rounded-full bg-[#ff5722] text-white flex items-center justify-center font-bold text-sm shrink-0">1</span>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base mb-1">Requirements Discussion</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Share your planned wedding dates, chosen venue type, guest gathering size, and decoration or catering preferences with our team.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <span className="w-8 h-8 rounded-full bg-[#ff5722] text-white flex items-center justify-center font-bold text-sm shrink-0">2</span>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base mb-1">Consultation &amp; Scope Review</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        We discuss design concepts, ceremony schedules, sound/lighting specifications, and any optional styling preferences tailored to your venue.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <span className="w-8 h-8 rounded-full bg-[#ff5722] text-white flex items-center justify-center font-bold text-sm shrink-0">3</span>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base mb-1">Customized Quotation</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        We prepare a requirement-based custom quote based on the services, decor scale, and coordination support requested for your celebration.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <span className="w-8 h-8 rounded-full bg-[#ff5722] text-white flex items-center justify-center font-bold text-sm shrink-0">4</span>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base mb-1">Confirmation &amp; Planning</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Upon mutual agreement, dates and service components are locked in, and setup schedules are established with participating vendors.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <span className="w-8 h-8 rounded-full bg-[#ff5722] text-white flex items-center justify-center font-bold text-sm shrink-0">5</span>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base mb-1">Vendor &amp; Setup Coordination</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Our coordination team assists with vendor scheduling, decor setup progress, and event day transitions according to the agreed plan.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Why Choose Eventkro */}
              <div id="why-choose" className="prose max-w-none text-gray-700">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-gray-100">
                  Why Choose Eventkro for Your Hathras Wedding
                </h2>
                <p className="leading-relaxed mb-4">
                  Planning a wedding requires reliable support and clear coordination. Here is what defines Eventkro’s wedding coordination services:
                </p>
                <div className="space-y-4 not-prose mb-6">
                  <div className="flex gap-4 items-start p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <FaCheckCircle className="text-[#ff5722] text-xl shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold text-gray-900 text-base mb-1">Customized Planning Without Rigid Bundles</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Every decor concept, ceremony schedule, and service scope is planned around your family traditions, preferred venue, and designated budget.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <FaCheckCircle className="text-[#ff5722] text-xl shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold text-gray-900 text-base mb-1">Coordinated Planning Support</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Our team can help coordinate requirements, vendor scheduling, and setup planning according to the confirmed event scope, rather than having you manage disparate vendors alone.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <FaCheckCircle className="text-[#ff5722] text-xl shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold text-gray-900 text-base mb-1">Requirement-Based Quotations</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Pricing is discussed according to selected services, venue layout, and event scope, allowing you to plan with clarity.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <FaCheckCircle className="text-[#ff5722] text-xl shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold text-gray-900 text-base mb-1">Setup &amp; Schedule Coordination</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        For confirmed bookings, our team assists with vendor setup schedules and ceremonial transitions, helping keep celebration days organized.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Frequently Asked Questions */}
              <div id="faq" className="space-y-6">
                <h2 className="text-3xl font-bold text-gray-900 pb-2 border-b-2 border-gray-100">
                  Frequently Asked Questions
                </h2>
                <HathrasWeddingFaqAccordion items={faqItems} />
              </div>

            </div>

            {/* Right/Sidebar Sticky Column */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">

                {/* Quote Request Box */}
                <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 shadow-sm">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Request a Custom Quote</h3>
                  <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                    Share your wedding dates, guest gathering size, and service preferences. We will discuss your event specifications and prepare a custom quotation.
                  </p>
                  <Link
                    href="/contact"
                    className="btn-primary w-full text-center block py-3 rounded-lg shadow-lg font-semibold mb-4"
                  >
                    Discuss Wedding Requirements
                  </Link>
                  <a
                    href="https://wa.me/917017520811?text=Hi%20Eventkro,%20I%20want%20to%20discuss%20wedding%20planning%20in%20Hathras."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full text-center py-2.5 rounded-lg bg-green-600 hover:bg-green-700 text-white flex items-center justify-center gap-2 text-sm font-semibold transition-colors mb-4 shadow-sm"
                  >
                    <FaWhatsapp className="text-lg" /> Chat on WhatsApp
                  </a>
                  <div className="text-center text-gray-500 text-xs border-t border-gray-200 pt-4">
                    Or speak with our team: <br />
                    <strong className="text-gray-800 text-sm font-semibold block mt-1">+91 7017520811</strong>
                    <span className="text-gray-600 text-xs block">+91 9869950233</span>
                  </div>
                </div>

                {/* Regional Wedding Cities Box */}
                <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 shadow-sm">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Regional Wedding Services</h3>
                  <div className="flex flex-col gap-2">
                    <Link
                      href="/wedding-planner-in-aligarh"
                      className="text-gray-600 hover:text-[#ff5722] text-sm py-2 border-b border-gray-200 transition-colors"
                    >
                      Wedding Planner in Aligarh →
                    </Link>
                    <Link
                      href="/wedding-planner-in-agra"
                      className="text-gray-600 hover:text-[#ff5722] text-sm py-2 border-b border-gray-200 transition-colors"
                    >
                      Wedding Planner in Agra →
                    </Link>
                    <Link
                      href="/wedding-planner-in-mathura"
                      className="text-gray-600 hover:text-[#ff5722] text-sm py-2 border-b border-gray-200 transition-colors"
                    >
                      Wedding Planner in Mathura →
                    </Link>
                    <Link
                      href="/wedding-planner-in-firozabad"
                      className="text-gray-600 hover:text-[#ff5722] text-sm py-2 border-b border-gray-200 transition-colors"
                    >
                      Wedding Planner in Firozabad →
                    </Link>
                    <Link
                      href="/wedding-planner-in-shikohabad"
                      className="text-gray-600 hover:text-[#ff5722] text-sm py-2 transition-colors"
                    >
                      Wedding Planner in Shikohabad →
                    </Link>
                  </div>
                </div>

                {/* Nearby Regional Event Hubs */}
                <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 shadow-sm">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Regional Event Planning</h3>
                  <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                    Hosting birthdays, devotional gatherings, or general celebrations in neighboring districts?
                  </p>
                  <Link
                    href="/event-planner-in-aligarh"
                    className="text-[#ff5722] hover:underline text-sm font-semibold block mb-2"
                  >
                    Aligarh Event Planner →
                  </Link>
                  <Link
                    href="/services"
                    className="text-[#ff5722] hover:underline text-sm font-semibold block"
                  >
                    View All Services Directory →
                  </Link>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Direct Contact CTA Section */}
      <section className="py-16 bg-[#ff5722] text-white">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready to Discuss Your Wedding Celebrations in Hathras?
          </h2>
          <p className="text-lg mb-8 text-white/95 leading-relaxed">
            From mandap decor and vibrant Haldi-Mehendi celebrations to catering and setup coordination, Eventkro helps you organize your wedding with care and personal attention. Contact us today for a custom quotation.
          </p>
          <Link
            href="/contact"
            className="bg-white text-[#ff5722] hover:bg-gray-100 font-bold py-3 px-8 rounded-lg transition-all duration-300 shadow-md inline-block"
          >
            Discuss Your Wedding Requirements
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
