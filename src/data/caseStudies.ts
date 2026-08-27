export interface CaseStudy {
    slug: string;
    title: string;
    customer: string;
    location: string;
    vehicle: string;
    serviceTag: string;
    category: 'electrics' | 'cabinetry' | 'audio';
    rating: string;
    badgeText: string;
    image: string;
    seoKeywords: string[];
    challenge: string;
    solution: string[];
    reviewQuote: string;
    results: string[];
  }
  
  export const caseStudies: CaseStudy[] = [
    {
      slug: 'courtney-camper-lithium-electrics-conversion',
      title: 'Full Lithium Power System, Mains Hookup, Windows & Lighting Package',
      customer: 'Courtney',
      location: 'Central Scotland',
      vehicle: 'New Campervan Build',
      serviceTag: 'Full Conversion Package',
      category: 'electrics',
      rating: '10/10 Rated',
      badgeText: 'Central Scotland',
      image: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1200&q=80',
      seoKeywords: [
        'campervan lithium battery installation Scotland',
        'mobile campervan insulation Central Belt',
        'camper electric hookup installer'
      ],
      challenge: 'Courtney brought a newly acquired empty van to Smarty Dubs needing a multi-stage living package before taking it touring. The van needed safe 12V off-grid lithium power, 230V campsite hookup, window glass for natural light, and full thermal ceiling insulation with recessed lighting.',
      solution: [
        'LiFePO4 Lithium Battery System: Installed a dedicated lithium setup to run internal electronics, lighting, and refrigeration cleanly without needing campsite hookups.',
        '230V Mains Electric Hookup: Wired RCD breaker protection, mains inlet socket, and double 230V internal power sockets.',
        'Ceiling Insulation & Spotlight Fitting: Insulated the full roof cavity with acoustic thermal liner and fitted flush ceiling LED spotlights.',
        'Side Sliding Window & Blackout Curtains: Bonded a side window glass panel with integrated slider and custom blackout curtains.',
        'Front & Rear Upgraded Lights: Fitted modern high-output front and rear lighting clusters for enhanced safety and aesthetic.'
      ],
      reviewQuote: `Van handover complete from Smarty Dubs, based in Central Scotland 🏴󠁧󠁢󠁳󠁣󠁴󠁿 I just wanted to give a wee shout out to this company given how good the service and experience was. I recently had the below work done on my new van:
  
  • Lithium battery system fitted.
  • Electric hook up installed.
  • Sliding window fitted along with curtains.
  • Upgraded front and rear lights fitted.
  • Ceiling insulated and lighting fitted.
  
  All the work was finished to a high standard and was completed earlier than expected. The two men who run it have a wealth of knowledge and experience, both are VW campervan owners themselves. 10/10 service from the company. Excited for the next stage of my van build! Highly recommend Smarty Dubs. They are also mobile. Definitely worth a follow if you are considering getting work done!`,
      results: [
        'Complete electrical & insulation transformation delivered ahead of target schedule.',
        'High-performance lithium off-grid independence for wild camping.',
        '10/10 customer satisfaction rating.'
      ]
    },
  
    {
      slug: 'lisa-camper-furniture-modification-rear-kitchen-drawer',
      title: 'Custom Bed Frame Height Modification & Rear Door Cooking Drawer',
      customer: 'Lisa',
      location: 'Larbert Workshop',
      vehicle: 'Campervan Conversion',
      serviceTag: 'Custom Cabinetry & Joinery',
      category: 'cabinetry',
      rating: 'Delighted',
      badgeText: 'Workshop Service',
      image: 'https://images.unsplash.com/photo-1513311968627-2870ab60d78f?auto=format&fit=crop&w=1200&q=80',
      seoKeywords: [
        'custom campervan furniture modification Falkirk',
        'camper bed frame height adjustment',
        'campervan rear cooking shelf fitting'
      ],
      challenge: 'Lisa was struggling with restricted headroom inside her van due to a seating and bed frame that sat too high. She also needed additional organized storage and a convenient outdoor cooking area at the back doors for quick camp meals.',
      solution: [
        'Bed Frame Height Reduction: Precision-cut and re-engineered the seating and bed frame framework to drop the height, dramatically increasing sitting headroom.',
        'Heavy-Duty Storage Drawer: Designed and fitted a custom smooth-glide storage drawer underneath the rear bed platform.',
        'Tailgate Cooking Station Shelf: Integrated a dedicated fold-out cooking shelf at the rear doors, allowing her to cook under the shelter of the rear doors.',
        'Customer Courtesy Service: Hosted Lisa\'s van for 5 hours at our Larbert location while guiding her to enjoyable local parks and amenities nearby.'
      ],
      reviewQuote: `Martin at Smarty Dubs carried out a fantastic job on my camper van. He cut down my seating/bed frame furniture to give me some more head room and fitted a drawer to give me more storage and a cooking area shelf at the back doors. His craftsmanship and attention to detail are second to none. He had my van for around five hours and kindly pointed me towards local amenities and a nearby park where I could relax while I waited before collecting it. He’s friendly, professional, the work was very reasonably priced, and I’m absolutely delighted with the result. Highly recommended! 😃🚐🙏`,
      results: [
        'Significantly improved sitting headroom and comfort inside the cabin.',
        'Added functional rear storage drawer and tailgate stove shelf.',
        'Craftsmanship and attention to detail commended by customer.'
      ]
    },
  
    {
      slug: 'vicky-vw-transporter-cab-soundproofing-speaker-upgrade',
      title: 'Cab Acoustic Sound Deadening, Speaker Retrofit & Anti-Squeak Treatment',
      customer: 'Vicky',
      location: 'Driveway Doorstep Service',
      vehicle: 'VW Transporter Campervan',
      serviceTag: 'Audio & Soundproofing',
      category: 'audio',
      rating: 'Quiet Cab',
      badgeText: 'Driveway Visit',
      image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80',
      seoKeywords: [
        'VW Transporter cab sound deadening Scotland',
        'campervan speaker upgrade door insulation',
        'campervan cab noise reduction Stirling'
      ],
      challenge: 'Vicky was suffering from loud motorway cab vibration noise, annoying high-pitched trim squeaks, and tinny factory speaker audio quality during long drives.',
      solution: [
        'Acoustic Door Insulation: Stripped front door cards and applied high-density butyl sound dampening matting directly to the outer and inner metal skins.',
        'Upgraded Speaker Retrofit: Replaced stock speakers with upgraded high-clarity component drivers and mounting collars for rich sound.',
        'Trim & Squeak Elimination: Diagnosed dashboard and panel contact points, applying anti-friction dampening tape to permanently eliminate squeaks.'
      ],
      reviewQuote: `Also, speakers are SO much better. The sound deadening has made a difference to cab noise too. No more high pitched squeaking either. Thanks for all you did today.`,
      results: [
        'Dramatically reduced road rumble and wind noise inside the cab.',
        'High-pitched trim squeaks 100% eliminated.',
        'Rich, clear speaker audio for long Scottish road trips.'
      ]
    }
  ];