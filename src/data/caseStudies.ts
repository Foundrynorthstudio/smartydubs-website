export interface CaseStudy {
    slug: string;
    title: string;
    customer: string;
    location: string;
    vehicle: string;
    service: string;
    summary: string;
    images: string[];
    challenge: string;
    solution: string;
    results: string[];
  }
  
  export const caseStudies: CaseStudy[] = [
    {
      slug: 'courtney-camper-lithium-electrics-conversion',
      title: 'Full Lithium Power, Insulation & Exterior Lighting Upgrade for Courtney',
      customer: 'Courtney',
      location: 'Central Scotland',
      vehicle: 'Campervan',
      service: 'Full Conversion Package',
      summary: 'Complete living area transformation including a LiFePO4 off-grid lithium battery system, 230V mains hookup, ceiling insulation with flush LED lighting, side window with blackout curtains, and upgraded front & rear lights.',
      images: [
        '/home-casestudy-1.jpg',
        '/home-casestudy-2.jpg',
        '/service-solar.jpg'
      ],
      challenge: 'Courtney brought a blank canvas campervan to Smarty Dubs requiring a comprehensive package of essential living upgrades. The goal was to transform the van into a comfortable, fully powered touring vehicle ready for off-grid adventures and campsite stays across Scotland.',
      solution: 'Van handover complete from Smarty Dubs, based in Central Scotland. I just wanted to give a wee shout out to this company given how good the service and experience was. Lithium battery system fitted, electric hook up installed, sliding window fitted along with curtains, upgraded front and rear lights fitted, ceiling insulated and lighting fitted. All the work was finished to a high standard and was completed earlier than expected. The two men who run it have a wealth of knowledge and experience, both are VW campervan owners themselves. 10/10 service from the company. Excited for the next stage of my van build! Highly recommend Smarty Dubs. They are also mobile. Definitely worth a follow if you are considering getting work done!',
      results: [
        'Off-Grid LiFePO4 Lithium Battery System for independent auxiliary power.',
        'RCD-Protected 230V Mains Electric Hookup for campsite plug-in capability.',
        'Full Ceiling Insulation with Recessed Integrated Spotlight Lighting.',
        'Side Sliding Window Installation with Custom Fitted Blackout Curtains.',
        'Upgraded Front Headlights and Rear Taillight Clusters for Enhanced Visibility.',
        'Completed ahead of schedule by experienced VW campervan owners.'
      ]
    },
    {
      slug: 'lisa-camper-furniture-modification-rear-kitchen-drawer',
      title: 'Custom Seating Modification & Rear Kitchen Storage for Lisa',
      customer: 'Lisa',
      location: 'Larbert Workshop',
      vehicle: 'Campervan',
      service: 'Custom Cabinetry & Joinery',
      summary: 'Modifying existing bed/seating frames for extra headroom while engineering a heavy-duty rear drawer and cooking shelf at the back doors for outdoor meal prep.',
      images: [
        '/home-casestudy-2.jpg',
        '/home-casestudy-1.jpg',
        '/service-styling.jpg'
      ],
      challenge: 'Lisa was experiencing restricted headroom inside her campervan due to an overly tall seating and bed frame setup. She also lacked a dedicated, functional cooking space and organized storage at the rear of the van.',
      solution: 'Martin at Smarty Dubs carried out a fantastic job on my camper van. He cut down my seating/bed frame furniture to give me some more head room and fitted a drawer to give me more storage and a cooking area shelf at the back doors. His craftsmanship and attention to detail are second to none. He had my van for around five hours and kindly pointed me towards local amenities and a nearby park where I could relax while I waited before collecting it. He’s friendly, professional, the work was very reasonably priced, and I’m absolutely delighted with the result. Highly recommended!',
      results: [
        'Precision Seating & Bed Frame Height Reduction for increased cabin headroom.',
        'Heavy-Duty Pull-Out Storage Drawer engineered beneath the rear bed area.',
        'Fold-Down Rear Door Cooking Shelf for convenient tailgate meal preparation.',
        'Completed in a single 5-hour workshop session in Larbert.'
      ]
    },
    {
      slug: 'vicky-vw-transporter-cab-soundproofing-speaker-upgrade',
      title: 'Cab Acoustic Sound Deadening, Speaker Upgrade & Anti-Squeak Treatment for Vicky',
      customer: 'Vicky',
      location: 'Doorstep Visit',
      vehicle: 'VW Transporter',
      service: 'Audio & Soundproofing',
      summary: 'Eliminating high-pitched cab squeaks, insulating doors with sound dampening matting, and upgrading door speakers for crisp road trip audio performance.',
      images: [
        '/service-heater.jpg',
        '/service-awning.jpg',
        '/home-casestudy-1.jpg'
      ],
      challenge: 'Vicky was frustrated by excessive road noise, high-pitched trim squeaks, and weak factory speaker audio during motorway driving. She needed an acoustic upgrade to make long trips quiet and enjoyable.',
      solution: 'Also, speakers are SO much better. The sound deadening has made a difference to cab noise too. No more high pitched squeaking either. Thanks for all you did today.',
      results: [
        'High-Density Butyl Acoustic Sound Deadening applied to door metalwork.',
        'Direct-Fit Speaker Upgrade for rich bass and enhanced vocal clarity.',
        'Targeted Friction Point Treatment behind dash and door panels to eliminate high-pitched squeaks.',
        'Substantial reduction in cab noise and motorway road hum.'
      ]
    }
  ];