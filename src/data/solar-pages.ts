export type SolarPage = {
 slug: string; label: string; title: string; description: string; eyebrow: string;
 heading: string; accent: string; intro: string; image: string; imageAlt: string;
 question: string; answer: string; points: {title:string; body:string}[];
 sections: {title:string; paragraphs:string[]}[];
 checklist: string[]; related:string[]; sources?:{title:string;url:string}[];
 guides?:{title:string;href:string;summary:string}[];
};
import {additionalPages} from './additional-pages';
import {gridTied} from './grid-tied';
export const solarPages: SolarPage[] = [
  ...additionalPages,
  gridTied,
  {
    slug: 'home-solar',
    label: 'Home solar',
    title: 'Home Solar Systems in the Philippines | Bright Solar',
    description: 'Compare home solar packages in the Philippines. See how aircon hours, daytime electricity use, roof shade and backup needs affect your installation.',
    eyebrow: 'Residential solar in the Philippines',
    heading: 'Solar panels',
    accent: 'for your home',
    intro: 'When do you switch on the aircon? That one detail can change the system we recommend. We design and install home solar around your daily routine, roof and budget.',
    image: '/rooftop-solar-array.webp',
    imageAlt: 'Solar panels mounted on a white metal roof',
    question: 'How much of your bill could solar cover?',
    answer: 'Start with the kilowatt-hours (kWh) on your bill. If you use 600 kWh a month and half of that falls in daylight, about 300 kWh overlaps with daylight hours. How much the panels can supply depends on when they produce power and what’s switched on at that moment.',
    points: [
      {
        title: 'Someone home all day',
        body: 'A home office, cooling and lunchtime cooking can use solar power as the roof produces it. Compare a grid-tied package first.',
      },
      {
        title: 'Busy after sunset',
        body: 'If you run bedroom aircon at night, ask for the cost of adding storage and how much spare solar you would have to charge it.',
      },
      {
        title: 'Frequent brownouts',
        body: 'List the appliances you want to keep running and for how long. A fridge, router and lights make a much smaller request than cooling every bedroom.',
      },
    ],
    sections: [
      {
        title: 'Which home solar package fits?',
        paragraphs: [
          'Grid-tie and on-grid both describe solar connected to your electricity network. The panels can cover part of your daytime use, and the grid supplies any shortfall. Standard grid-tied solar shuts down during a brownout.',
          'A hybrid system can store spare power for later. For backup, we also need to confirm which circuits the inverter can supply safely when the grid goes down. Net metering is a separate arrangement with your utility for surplus energy you export.',
        ],
      },
      {
        title: 'How many panels fit on the roof?',
        paragraphs: [
          'Eight 630 W panels would give you 5.04 kWp of rated panel capacity. To see if they fit, we check the dimensions of the proposed model against the clear parts of your roof. A water tank, adjoining wall or shaded section can break up an otherwise open space.',
          'If you have a shared roof or rent your home, check who can approve the work. Tell us about leaks, planned repairs or an extra storey before we finalise the layout. The survey covers roof condition, mounting, access and your electrical supply.',
        ],
      },
      {
        title: 'What changes when you add aircon?',
        paragraphs: [
          'Imagine a unit that averages 0.8 kW for five hours. It uses 4 kWh in that time. Running it from 10 am to 3 pm gives it a chance to use rooftop solar directly. Running it from 9 pm to 2 am means drawing on the grid or stored energy.',
          'Actual power varies as the room cools. Bring the model number, normal hours and a recent bill. If you’re planning another unit, ask to see estimates with and without it.',
        ],
      },
      {
        title: 'What should the quote show?',
        paragraphs: [
          'Look for a roof layout, panel count, inverter rating and an estimate of how much solar you could use at home. Ask how that estimate changes in a rainy month and how the installer values any exports.',
          'If you are considering a battery, ask for a separate price, usable capacity, supported appliances and the expected reserve for brownouts. That makes it easier to decide whether storage is worth the extra cost.',
        ],
      },
    ],
    checklist: [
      'Recent bills showing monthly kWh and billing days',
      'Aircon schedules and other large daytime or evening loads',
      'Roof photos taken from the ground and any planned repairs',
      'Property location and permission to use the roof',
    ],
    related: ['grid-tied-solar', 'hybrid-solar', 'solar-panel-cost', 'solar-installation', 'net-metering'],
    guides: [
      {
        title: 'Can solar panels run an air conditioner?',
        href: '/news/solar-panels-for-aircon-philippines/',
        summary: 'Find the figures on your aircon label that help estimate consumption.',
      },
      {
        title: 'How to read your Meralco bill',
        href: '/news/reading-meralco-bill-solar-assessment/',
        summary: 'Find your usage and compare bills that cover different numbers of days.',
      },
      {
        title: 'Looking after your solar panels',
        href: '/news/solar-panel-maintenance-philippines/',
        summary: 'Track output and recognise when to call the installer.',
      },
    ],
  },
];
