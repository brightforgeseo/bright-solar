import type { SolarPage } from './solar-pages';

export const gridTied: SolarPage = {
  slug: 'grid-tied-solar',
  label: 'Grid-tied solar',
  title: 'Grid-Tied Solar Systems in the Philippines | Bright Solar',
  description: 'See how grid-tied solar works without a battery. Compare daytime savings, zero export and Meralco net metering before choosing a system in the Philippines.',
  eyebrow: 'On-grid solar in the Philippines',
  heading: 'Grid-tied solar',
  accent: 'without a battery',
  intro: 'If your aircon, fridges or shop equipment run while the sun is out, you can use solar as you generate it. Your utility supplies the balance, including the power you use after dark.',
  image: '/rooftop-solar-array.webp',
  imageAlt: 'Rows of solar panels on a white metal roof',
  question: 'Where does the power go?',
  answer: 'A grid-tie inverter converts the electricity from your panels into power your appliances can use. What happens next depends on what’s running at that moment. Take a shop using a steady 2 kW over three different hours.',
  points: [
    {
      title: 'Morning sunshine',
      body: 'The panels supply 1 kW and the grid supplies the other 1 kW. Over this hour the shop buys 1 kWh from its utility.',
    },
    {
      title: 'A clear midday',
      body: 'The roof could supply 3 kW. The shop uses 2 kW. With approved net metering it could export 1 kWh in this hour. A zero-export system limits output instead.',
    },
    {
      title: 'After sunset',
      body: 'The panels produce nothing. With no battery, the shop buys all 2 kWh for this hour from the grid, even if it earned a credit at noon.',
    },
  ],
  sections: [
    {
      title: 'How much solar will you use directly?',
      paragraphs: [
        'Start with a typical week. Compare when you use electricity with when your roof gets sun. A café open from breakfast until mid-afternoon may use most of its solar on site. A restaurant with the same monthly bill might be closed through the best hours of sunlight.',
        'Ask for two figures in each proposal. The first is how many kilowatt-hours the panels could produce. The second is how many you could use as they’re generated. If the roof could produce 500 kWh in a month and you use 350 kWh directly, that’s 70% of the potential output. The remaining 150 kWh depends on your export arrangement.',
      ],
    },
    {
      title: 'Zero export or net metering?',
      paragraphs: [
        'Choose zero export if you want to use solar only on your property and keep buying any shortfall from the grid. When demand drops, the system limits generation. Ask the installer how often that could happen, especially on weekends or days when your business closes.',
        'With approved net metering, eligible surplus can earn bill credits. Meralco applies a monthly export rate that differs from the retail price of electricity you buy. Ask to see direct use and export credits on separate lines in the savings estimate.',
        'Meralco has separate requirements for connected zero-export systems. Confirm the right process with your distribution utility before the system operates alongside the grid.',
      ],
    },
    {
      title: 'Is a larger system worth it?',
      paragraphs: [
        'Compare the extra electricity you could actually use. If a larger array could generate another 100 kWh a month but only 20 kWh overlaps with your demand, the upgrade would replace just 20 kWh of grid purchases. With zero export and no storage, the other 80 kWh would go unused.',
        'Try shifting a flexible task, such as laundry or pumping water into a tank, into sunny hours. Ask for the smaller and larger designs to be compared again with that change in your schedule.',
      ],
    },
    {
      title: 'What happens in a brownout?',
      paragraphs: [
        'A standard grid-tied inverter shuts down when the grid fails, even at noon. If keeping your freezer or internet connection running matters, ask for a hybrid option with backup circuits and suitable storage.',
        'Thinking of adding a battery later? Ask which battery models the proposed inverter supports and whether you would need extra equipment or a replacement inverter to get backup power.',
      ],
    },
  ],
  checklist: [
    'A recent bill showing kWh and the name of your utility',
    'Appliances that run at midday on weekdays and weekends',
    'A preference for zero export or net metering, if known',
    'Any equipment you need to keep running during brownouts',
  ],
  related: ['solar-panel-cost', 'net-metering', 'hybrid-solar', 'commercial-solar', 'solar-installation'],
  sources: [
    {
      title: 'Meralco guidance on zero-export solar systems',
      url: 'https://www.meralco.com.ph/residential/energy-solutions/solar-and-renewables/distributed-energy-resources',
    },
    {
      title: 'Meralco net metering and export credits',
      url: 'https://www.meralco.com.ph/residential/energy-solutions/solar-and-renewables/solar-net-metering',
    },
  ],
  guides: [
    {
      title: 'Why you may still get a Meralco bill',
      href: '/news/meralco-bill-after-solar/',
      summary: 'See how grid purchases and export credits appear on your statement.',
    },
    {
      title: 'How opening hours affect solar savings',
      href: '/news/business-opening-hours-solar-savings/',
      summary: 'Compare the working week with quiet days and weekend closures.',
    },
    {
      title: 'Do solar panels work during a brownout?',
      href: '/news/solar-panels-during-brownout/',
      summary: 'Check what your proposed system can power when the grid fails.',
    },
  ],
};
