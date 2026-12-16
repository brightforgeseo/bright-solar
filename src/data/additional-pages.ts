import type { SolarPage } from './solar-pages';

export const additionalPages: SolarPage[] = [
  {
    slug: 'felicity-solar',
    label: 'Felicity Solar range',
    title: 'Felicity Solar Inverters & Batteries | Bright Solar',
    description: 'Compare Felicity Solar inverters and LiFePO4 batteries for Philippine homes and businesses. See how model numbers affect power, storage and expansion.',
    eyebrow: 'Equipment guide',
    heading: 'Felicity Solar',
    accent: 'inverters & batteries',
    intro: 'Building a new solar system or adding storage to an existing one? We check how the inverter, batteries and panels will work together before you order.',
    image: '/installed-felicity-solar-system.webp',
    imageAlt: 'A wall-mounted Felicity Solar inverter above a battery cabinet',
    question: 'Can two 5.12 kWh batteries perform differently?',
    answer: 'Yes. Felicity Solar lists the same nominal energy for the LPBA48100WG1 and LPBA48100WG1-P. Their maximum discharge power differs by 1 kW. That small change in the model number can affect which appliances run together.',
    points: [
      {
        title: 'Inverter power',
        body: 'Check the continuous power available during a brownout. The figure for normal operation may differ from what the inverter can deliver on backup.',
      },
      {
        title: 'Battery capacity',
        body: 'Look for the energy you can use after allowing for reserve and system losses. A battery’s nominal capacity is the figure on its label.',
      },
      {
        title: 'Solar panels',
        body: 'Ask for the panel maker, model, rating and quantity. The designer checks that the proposed array falls within the inverter’s input limits.',
      },
    ],
    sections: [
      {
        title: 'How to read a Felicity Solar battery datasheet',
        paragraphs: [
          'In the manufacturer’s LPBA series datasheet, the 5.12 kWh LPBA48100WG1 has a maximum discharge power of 6.1 kW. The 5.12 kWh LPBA48100WG1-P lists 5.1 kW. Both use lithium iron phosphate (LiFePO4) cells.',
          'These are battery specifications. The inverter, temperature, state of charge and installation can all limit what reaches your appliances. These models illustrate how to compare a quote. We confirm local stock and the exact model for your property in writing.',
        ],
      },
      {
        title: 'Hybrid or off-grid inverter?',
        paragraphs: [
          'If you have a grid connection and want stored solar for evenings, consider a hybrid inverter. If you also want backup, ask which circuits it can supply and whether the changeover could interrupt your router or computer.',
          'For a property without grid power, the inverter needs to handle the appliances you use together, including the brief extra demand when a pump starts. Tell us about any existing generator so we can check whether the proposed model supports it.',
        ],
      },
      {
        title: 'Can I add a battery later?',
        paragraphs: [
          'Start with the full inverter model number from your paperwork. Ask the installer to show that the manufacturer supports the proposed battery, the way the units communicate and the number of modules you plan to add.',
          'If you already have storage, include the age and model of each unit. Check the manufacturer’s expansion rules and how adding new modules would affect the existing warranty.',
        ],
      },
      {
        title: 'What to keep with your system',
        paragraphs: [
          'Keep the equipment list, current datasheets, manuals, serial numbers and warranty registration together. Make a note of who handles product claims, who covers installation work and whether a callout or replacement involves extra fees.',
        ],
      },
    ],
    checklist: [
      'Full inverter and battery model numbers, including suffixes',
      'Manufacturer confirmation of compatibility and expansion limits',
      'Panel count, rating, model and proposed roof layout',
      'Written terms for installation, registration and support',
    ],
    related: ['hybrid-solar', 'off-grid-solar', 'solar-panel-cost', 'solar-installation'],
    guides: [
      {
        title: 'How long will a Felicity Solar battery last?',
        href: '/news/felicity-solar-battery-runtime/',
        summary: 'Estimate runtime from usable energy and the appliances you plan to run.',
      },
      {
        title: 'What does a solar warranty cover?',
        href: '/news/solar-warranties-panels-inverters-labour/',
        summary: 'Compare the terms for equipment, labour and callouts.',
      },
    ],
    sources: [
      {
        title: 'Felicity Solar LPBA battery specifications (PDF, page 2)',
        url: 'https://doc.felicitysolar.com/Datasheet/LPBA48100WG1_LPBA48100WG1-P_LPBA48200WG1_LPBA48250WG1_Datasheet_-_English.pdf#page=2',
      },
    ],
  },
  {
    slug: 'commercial-solar',
    label: 'Commercial solar',
    title: 'Commercial Solar Systems in the Philippines | Bright Solar',
    description: 'Plan commercial solar for a shop, office or warehouse in the Philippines. Compare daytime demand, installation costs, backup and weekend output.',
    eyebrow: 'Solar for Philippine businesses',
    heading: 'Commercial',
    accent: 'solar systems',
    intro: 'An office may close on Friday while the cold store next door runs all weekend. We design and install rooftop solar around the hours your business buys power.',
    image: '/equipment-delivery.webp',
    imageAlt: 'Packaged solar equipment ready for delivery',
    question: 'What happens when your business closes?',
    answer: 'Imagine a roof producing 40 kWh on both Friday and Sunday. If the site uses 32 kWh of that solar directly on Friday and only 8 kWh on Sunday, the surplus rises from 8 to 32 kWh. How you handle that extra energy changes the value of the project.',
    points: [
      {
        title: 'Shops and offices',
        body: 'Compare an ordinary trading day with a Sunday or public holiday. Include cooling, lighting, tills and equipment left running after staff go home.',
      },
      {
        title: 'Cold storage',
        body: 'Record refrigeration use during daylight and overnight. If a brownout could spoil stock, tell us which units need backup and for how long.',
      },
      {
        title: 'Warehouses and workshops',
        body: 'List shift changes, motor starts and production peaks. A large roof can have very little electricity demand beneath it for much of the day.',
      },
    ],
    sections: [
      {
        title: 'How to size a commercial solar installation',
        paragraphs: [
          'Bring recent bills and, where available, meter readings by hour or half hour. Mark quiet periods, busy months and any planned expansion. We compare those figures with expected solar production across the working week.',
          'Ask to see how much generation the business could use directly, how much might go into storage and what happens to the rest. Without an approved export arrangement or somewhere to store the excess, some potential output may go unused.',
        ],
      },
      {
        title: 'Which bill charges could change?',
        paragraphs: [
          'Separate the energy you buy in kWh from any peak demand charge in kW. If your highest demand comes at 7 pm, rooftop generation during lunch may reduce energy purchases while leaving that evening peak unchanged.',
          'For a fair comparison, ask each supplier to use the same tariff, operating calendar and export assumptions. Request a second estimate for a quieter year so you can see how the projected savings change.',
        ],
      },
      {
        title: 'Planning around staff and customers',
        paragraphs: [
          'For leased premises, agree roof access, responsibility for repairs and what happens when the lease ends. Flag shared meters, planned roof works and any areas where deliveries or access equipment would interrupt trade.',
          'Our survey checks mounting space, shade, electrical supply and cable routes. Before installation, agree any shutdown window, who can authorise it and which services must keep running.',
        ],
      },
      {
        title: 'What the facilities team needs',
        paragraphs: [
          'The proposal should name the panels, inverter, any Felicity Solar storage and the circuits covered by backup. Check the supply phase, testing, permits, utility coordination and any work priced separately.',
          'Choose a site contact to receive monitoring access, test records, manuals and warranty details. Agree who checks production against the forecast and who investigates a drop in output.',
        ],
      },
    ],
    checklist: [
      'Recent bills and interval readings where available',
      'Trading hours, weekend demand and changes to shifts or equipment',
      'Lease terms, roof access and permitted shutdown times',
      'Site contact, electrical supply and essential business equipment',
    ],
    related: ['solar-panel-cost', 'hybrid-solar', 'net-metering', 'solar-installation'],
    guides: [
      {
        title: 'How trading hours affect solar savings',
        href: '/news/business-opening-hours-solar-savings/',
        summary: 'Compare sites that spend similar amounts on electricity at different times.',
      },
      {
        title: 'Checking a roof for shade',
        href: '/news/roof-shade-solar-site-survey/',
        summary: 'Identify nearby buildings, trees and rooftop equipment to discuss at the survey.',
      },
    ],
  },
  {
    slug: 'hybrid-solar',
    label: 'Hybrid solar & batteries',
    title: 'Hybrid Solar & Batteries in the Philippines | Bright Solar',
    description: 'Plan a hybrid solar system in the Philippines. Estimate backup needs, see which appliances can run together and compare Felicity Solar batteries.',
    eyebrow: 'Battery storage in the Philippines',
    heading: 'Hybrid solar',
    accent: 'with battery backup',
    intro: 'Store spare solar for tonight or keep a reserve for the next brownout. We design the system around the appliances you want to run and how long you need them.',
    image: '/installed-felicity-solar-system.webp',
    imageAlt: 'Installed Felicity Solar inverter and battery storage',
    question: 'How much energy do you need for a brownout?',
    answer: 'If your essentials draw an average of 500 watts for four hours, they use 2 kWh. Add an aircon averaging 1,000 watts for the same four hours and the total rises to 6 kWh. The battery also needs to cover conversion losses and any reserve you want to keep.',
    points: [
      {
        title: 'What runs together?',
        body: 'Add up the power of appliances that may run at the same time. Pumps and compressors can demand extra power as they start.',
      },
      {
        title: 'How long should it last?',
        body: 'Multiply each appliance’s average watts by its running hours and divide by 1,000 to get kWh. Add the results for the devices you need.',
      },
      {
        title: 'What stays in reserve?',
        body: 'Using stored solar every evening can leave less for a late brownout. Ask how much charge the system can hold back for emergencies.',
      },
    ],
    sections: [
      {
        title: 'Will the whole house have power?',
        paragraphs: [
          'A hybrid installation can supply selected circuits during a brownout when the equipment and electrical design support it. The system must safely isolate those circuits from the grid. Ask for a written list of which sockets, lights and appliances will work.',
          'Start with a short list such as the fridge, Wi-Fi router, fans and a few lights. Then price a second version with one bedroom aircon. You can see the extra cost of cooling and what it does to expected runtime.',
        ],
      },
      {
        title: 'How long will a solar battery last at night?',
        paragraphs: [
          'Suppose a system can deliver 4 kWh to your appliances after allowing for reserve and losses. At a steady 500 W that is about eight hours. At 2 kW it is about two hours, provided the equipment can supply that much power.',
          'Actual runtime changes as appliances cycle on and off. Ask for an estimate with the battery partly charged as well as full. A brownout can start just before sunrise or after a rainy afternoon.',
        ],
      },
      {
        title: 'Can the panels recharge the battery?',
        paragraphs: [
          'Look at the energy left after daytime use. If your roof produces 18 kWh one day and the house uses 14 kWh of that solar directly, at most 4 kWh remains for charging before losses. A larger battery alone cannot increase that surplus.',
          'Check how the proposed system manages cloudy days, whether grid charging is available and what happens to the panels during an extended outage.',
        ],
      },
      {
        title: 'Adding storage to an existing system',
        paragraphs: [
          'Bring the full model numbers of any existing inverter and batteries. We check which Felicity Solar options are compatible, where they can be installed and whether you can add more storage later.',
          'If your home depends on equipment that cannot tolerate a brief interruption, explain this before we specify the changeover. Ask about any additional protection or independent backup it needs.',
        ],
      },
    ],
    checklist: [
      'Appliances and sockets you want during a brownout',
      'Running watts and any known motor starting loads',
      'Backup hours and whether a brief interruption is acceptable',
      'Existing inverter and battery model numbers',
    ],
    related: ['home-solar', 'off-grid-solar', 'solar-panel-cost', 'felicity-solar'],
    guides: [
      {
        title: 'Will solar panels work during a brownout?',
        href: '/news/solar-panels-during-brownout/',
        summary: 'Understand what happens to the grid connection and your backup circuits.',
      },
      {
        title: 'Estimating battery runtime',
        href: '/news/felicity-solar-battery-runtime/',
        summary: 'See how a low starting charge or a bigger load affects the hours available.',
      },
    ],
  },
  {
    slug: 'off-grid-solar',
    label: 'Off-grid solar',
    title: 'Off-Grid Solar Systems in the Philippines | Bright Solar',
    description: 'Plan off-grid solar for a Philippine home or farm. Work out daily energy use, overnight storage and backup for cloudy days before choosing equipment.',
    eyebrow: 'Independent power in the Philippines',
    heading: 'Off-grid solar',
    accent: 'for homes & farms',
    intro: 'What needs to keep working after two wet days? We plan panels, storage and backup around the water pump, fridge, lights and other essentials your property depends on.',
    image: '/solar-equipment-transport.webp',
    imageAlt: 'Solar inverter and battery equipment packed for transport',
    question: 'Do you need to go off-grid?',
    answer: 'An off-grid system supplies the property independently of the electricity network. If you already have a connection and want to get through brownouts, compare a hybrid system first. You may only need backup for a few circuits.',
    points: [
      {
        title: 'Daytime jobs',
        body: 'If a pump fills a storage tank, you may be able to run it in daylight. Record its power, operating hours and how often the tank needs topping up.',
      },
      {
        title: 'Overnight essentials',
        body: 'List lighting, refrigeration, fans and communications separately. They draw on stored energy when the panels are no longer producing.',
      },
      {
        title: 'Long rainy spells',
        body: 'Decide how long essential services must run with little sunshine. Include any generator you already use and which tasks can wait.',
      },
    ],
    sections: [
      {
        title: 'A daily energy budget for a small property',
        paragraphs: [
          'Suppose a 750 W pump runs for two hours, four 10 W lights run for five hours and a 20 W router stays on all day. They use 1.5 kWh, 0.2 kWh and 0.48 kWh respectively. Together that is 2.18 kWh per day.',
          'This example covers only those three jobs. Add the fridge, fans, tools, other appliances and the system’s own consumption. Use measured or documented daily figures for equipment that cycles on and off.',
        ],
      },
      {
        title: 'What if the sun stays behind clouds?',
        paragraphs: [
          'If your essential appliances use 3 kWh a day, two days with no useful generation would require 6 kWh delivered to those appliances. The installer must also allow for losses, battery limits and reserve.',
          'Ask how quickly the panels could recharge the battery while still supplying the property when sunshine returns. Discuss whether you need another source of power during a longer spell of poor weather.',
        ],
      },
      {
        title: 'Can the inverter start the pump?',
        paragraphs: [
          'A pump can use little energy over a day but draw substantial power when it starts. Record its model and what else tends to be on at that moment. The designer checks the starting demand against the inverter and battery limits.',
          'If you plan to keep a generator, bring its model and existing paperwork. We check whether the proposed Felicity Solar equipment supports the generator and how the two supplies would work together.',
        ],
      },
      {
        title: 'What access does the installation team need?',
        paragraphs: [
          'Describe the road, any boat transfer, last stretch on foot and storage space for deliveries. Include the approximate distance between the proposed panels, battery location and buildings they will serve.',
          'We confirm whether we can serve the location and what the survey, transport and installation include. Ask how maintenance or a warranty callout would work after handover.',
        ],
      },
    ],
    checklist: [
      'Existing power sources and any generator model',
      'Appliance watts, hours and equipment that runs together',
      'Essential overnight loads and days of backup needed',
      'Location, delivery access and space for panels and batteries',
    ],
    related: ['hybrid-solar', 'solar-panel-cost', 'home-solar', 'felicity-solar'],
    guides: [
      {
        title: 'Make an off-grid appliance list',
        href: '/news/off-grid-appliance-load-list/',
        summary: 'Separate daily energy needs from the power needed to start equipment.',
      },
      {
        title: 'How the rainy season affects solar output',
        href: '/news/solar-output-rainy-season-philippines/',
        summary: 'See which weather assumptions matter for an independent supply.',
      },
    ],
  },
  {
    slug: 'solar-panel-cost',
    label: 'Solar costs',
    title: 'Solar Panel Prices in the Philippines | Bright Solar',
    description: 'Compare Philippine solar panel prices for 3 kW, 5 kW and 10 kW systems. See how batteries, roof work and utility fees affect the installed cost.',
    eyebrow: 'Philippine price guide',
    heading: 'Solar panel prices',
    accent: 'in the Philippines',
    intro: 'Compare the cost of a complete installation, from the panels on your roof to the paperwork for your utility. See what changes when you add battery storage.',
    image: '/battery-units.webp',
    imageAlt: 'Two crated lithium iron phosphate batteries ready for delivery',
    question: 'What does a solar package include?',
    answer: 'A panel price covers one module. An installed system also needs an inverter, mounting, cabling, electrical protection and labour. Ask whether the total includes delivery, permits, testing, utility work and any battery backup you want.',
    points: [
      {
        title: 'Panels and inverter',
        body: 'Check the total rated panel capacity in kWp and the inverter output in kW. Ask for the number, make and model of the panels behind the package name.',
      },
      {
        title: 'Battery and backup',
        body: 'Ask for a separate price for storage in kWh and for any work to supply selected circuits during a brownout. Compare usable battery energy across quotes.',
      },
      {
        title: 'Work at your property',
        body: 'A steep roof, long cable route or switchboard upgrade can change the total. Ask which costs are fixed and which depend on the site survey.',
      },
    ],
    sections: [
      {
        title: 'Why do quotes in Manila vary?',
        paragraphs: [
          'Two Manila homes might have the same bill and enough space for eight panels. One has a clear metal roof close to the inverter location. The other needs scaffolding, a longer cable route and roof repairs. Those jobs belong on separate lines in the estimate.',
          'For a home outside Metro Manila, confirm coverage, delivery costs and the cost of a return trip for service. Check whether the final figure includes applicable taxes and how long the quotation is valid.',
        ],
      },
      {
        title: 'Comparing 3 kW, 5 kW and 10 kW systems',
        paragraphs: [
          'A package labelled 5 kW may describe the inverter or a rounded panel rating. With 630 W panels, five modules give 3.15 kWp, eight give 5.04 kWp and sixteen give 10.08 kWp. These are example layouts, and the survey determines which will fit.',
          'For each size ask how much solar your property could use as it is generated. If a larger system sends most of its extra output to the grid, the value of that energy depends on the export terms your utility approves.',
        ],
      },
      {
        title: 'How to compare the installed cost per watt',
        paragraphs: [
          'Divide the installed price in pesos by the total panel rating in watts. For example, a hypothetical ₱252,000 installation with 5,040 W of panels works out at ₱50 per watt. This example shows the calculation only.',
          'Use that figure to compare similar systems. If one quote includes storage or a major electrical upgrade, ask for a separate breakdown before comparing the cost per watt.',
        ],
      },
      {
        title: 'Is it worth paying extra for a battery?',
        paragraphs: [
          'Ask for two versions of the same proposal, one with storage and one without. Compare the difference in price with the spare daytime solar available to charge the battery and the evening grid use it could replace.',
          'If backup is the priority, list the appliances that must run during a brownout. Check the exact inverter and battery models, including any Felicity Solar equipment, against that list before paying for extra capacity.',
        ],
      },
      {
        title: 'Which costs could come later?',
        paragraphs: [
          'Check who pays for permit fees, metering, any changes the utility requests and work outside the original survey. Ask how you would approve a change in writing before extra work starts.',
          'Keep the warranty terms for panels, inverter, battery and labour. Ask who pays for diagnosis, transport and reinstallation if the manufacturer agrees to replace a part.',
        ],
      },
    ],
    checklist: [
      'Itemised equipment models, ratings and quantities',
      'Installation, delivery, taxes and electrical work',
      'Permit and utility costs, exclusions and provisional prices',
      'Warranty terms and responsibility for callouts',
    ],
    related: ['home-solar', 'solar-installation', 'commercial-solar', 'hybrid-solar'],
    guides: [
      {
        title: 'Can solar panels run an air conditioner?',
        href: '/news/solar-panels-for-aircon-philippines/',
        summary: 'See how daytime and evening cooling change the package you might need.',
      },
      {
        title: 'What you may still pay Meralco after solar',
        href: '/news/meralco-bill-after-solar/',
        summary: 'Check a savings estimate against grid imports, credits and other bill charges.',
      },
    ],
  },
  {
    slug: 'solar-installation',
    label: 'Solar installation',
    title: 'Solar Panel Installation in the Philippines | Bright Solar',
    description: 'See how Bright Solar manages solar panel installation in the Philippines, from the roof survey and equipment proposal to testing, warranties and handover.',
    eyebrow: 'Bright Solar Philippines',
    heading: 'Solar panel',
    accent: 'installation',
    intro: 'We supply the equipment and manage your installation from the first roof survey to the day our team shows you how to check your solar output.',
    image: '/equipment-delivery.webp',
    imageAlt: 'Packaged inverter and battery equipment outside a property',
    question: 'Who handles the permits and connection?',
    answer: 'Your Bright Solar proposal sets out who is responsible for design, installation, permits, utility paperwork and testing. We spell out which tasks and fees are included, which need your input and which decisions rest with the local authority or electricity provider.',
    points: [
      {
        title: 'Site survey',
        body: 'Our team checks roof condition, shade, mounting, cable routes and your electrical supply. We ask when you use power and which appliances need backup.',
      },
      {
        title: 'Written proposal',
        body: 'Review the panel layout, equipment models, cost and exclusions. Agree how to handle a necessary change before the team starts work.',
      },
      {
        title: 'Testing and handover',
        body: 'Our qualified team checks the installation and explains the controls. Keep the test records, warranty documents and support contacts together.',
      },
    ],
    sections: [
      {
        title: 'Before the installer arrives',
        paragraphs: [
          'Have recent electricity bills and the operating hours of major appliances ready. Mention anything you expect to add, such as another aircon, a water pump or a new shop freezer. Tell us whether you want daytime savings, stored energy or backup during brownouts.',
          'If you have photos taken safely from ground level, include nearby trees, buildings and roof obstructions. Check landlord or building approval and tell us about any restrictions on deliveries or access.',
        ],
      },
      {
        title: 'How to choose a solar installer',
        paragraphs: [
          'Ask who will design the system, supervise the electrical work and sign the test records. Request the relevant qualifications and a written breakdown of the work. The Philippine Department of Energy publishes a Solar PV Installer Registry for government projects. The department explicitly says a listing carries no endorsement.',
          'For a grid connection, agree who will prepare technical documents, obtain local permits and arrange the Certificate of Final Electrical Inspection where required. Confirm how the team will handle any corrections requested by the utility.',
        ],
      },
      {
        title: 'What happens on installation day?',
        paragraphs: [
          'Before the team fits the panels, confirm the roof layout, inverter and battery locations, cable route and any planned power interruption. If you work from home, arrange an alternative for calls during that window.',
          'Suppose you expect your home office to stay online during a brownout. Ask the team to identify the sockets for your router and computer on the backup plan. A powered desk is little help if the router is in another room on an ordinary circuit.',
        ],
      },
      {
        title: 'Before you sign off',
        paragraphs: [
          'Match the listed panel quantity, inverter and battery models to the handover record. Keep serial numbers, manuals, final drawings where supplied, warranty registration and any monitoring login. Ask for a demonstration of the normal display and how to report a fault.',
          'For backup systems, have the qualified team demonstrate the agreed circuits. Record open items, the person responsible and a follow-up date. Your utility may still need to approve and commission the grid connection after the equipment is in place.',
        ],
      },
    ],
    checklist: [
      'Recent bills and hours of use for major appliances',
      'Property location, roof access and owner permission',
      'Panel layout, inverter, battery and backup circuit details',
      'Named installer, permit responsibilities and handover documents',
    ],
    related: ['home-solar', 'solar-panel-cost', 'commercial-solar', 'net-metering'],
    guides: [
      {
        title: 'Planning solar for aircon',
        href: '/news/solar-panels-for-aircon-philippines/',
        summary: 'Gather the model and operating hours before the survey.',
      },
      {
        title: 'Solar panel maintenance after installation',
        href: '/news/solar-panel-maintenance-philippines/',
        summary: 'Know what to check from the ground and when to arrange a service.',
      },
    ],
    sources: [
      {
        title: 'Philippine Department of Energy Solar PV Installer Registry, 13 July 2026',
        url: 'https://doe.gov.ph/official-doe-solar-pv-installer-registry-updated-as-of-july-13-2026',
      },
    ],
  },
  {
    slug: 'net-metering',
    label: 'Net metering',
    title: 'Meralco Net Metering Requirements & Credits | Bright Solar',
    description: 'Understand solar net metering in the Philippines. Check Meralco’s application steps, documents and fees, and see how exported solar earns bill credits.',
    eyebrow: 'Grid connections in the Philippines',
    heading: 'Solar net metering',
    accent: 'with Meralco',
    intro: 'When your roof produces more power than you use, an approved net metering connection can turn the surplus into peso credits on your electricity bill.',
    image: '/rooftop-solar-array.webp',
    imageAlt: 'Rooftop solar panels on a metal roof',
    question: 'How much is your exported solar worth?',
    answer: 'Multiply eligible exports in kWh by the export rate for that billing month. For example, 50 kWh at a hypothetical ₱6 per kWh earns ₱300 in credit. Meralco bases the rate on its monthly blended generation cost, which differs from the full retail price you pay.',
    points: [
      {
        title: 'Use solar at home',
        body: 'Running appliances on solar reduces the energy you buy from the grid. Your solar monitoring app can show more generation than the bill shows as exports.',
      },
      {
        title: 'Export spare energy',
        body: 'The bidirectional meter records eligible surplus sent to the grid separately from electricity drawn from it. Look for both readings on your bill.',
      },
      {
        title: 'Check your credit',
        body: 'Compare the exported kWh and monthly credit rate with the peso credit. If you imported and exported equal amounts of energy, you may still have a balance to pay.',
      },
    ],
    sections: [
      {
        title: 'Who can apply for Meralco net metering?',
        paragraphs: [
          'Under Republic Act 9513, Meralco’s programme covers qualifying renewable energy systems up to 100 kW. Your account should be in good standing and the service registered to you or supported by the required authorisation. The network review determines what your connection can accept.',
          'If you use another distribution utility or electric cooperative, get its own checklist. Bright Solar can help define the equipment and paperwork in your proposal. Your electricity provider decides whether to approve the connection.',
        ],
      },
      {
        title: 'Which documents do you need?',
        paragraphs: [
          'Use Meralco’s latest application form and documentary checklist. Complete the account, provider and equipment details. If an “authorized representative” handles the filing, include their valid ID and the required authorisation.',
          'Ask for the Annex Sheet if your panels, inverters or batteries come in more than one model or rating. Meralco also requires it for primary metered accounts.',
          'Arrange applicable local permits and a Certificate of Final Electrical Inspection (CFEI) through your local government unit. Meralco provides the Net Metering Agreement and Fixed-Asset Boundary Document (FABD). Declining the optional Renewable Energy Certificate meter requires a notarised affidavit and waiver.',
        ],
      },
      {
        title: 'What does the application cost?',
        paragraphs: [
          'Meralco charges no fee to submit the application. Its guide lists a ₱1,500 Energy Regulatory Commission (ERC) application fee for the Certificate of Compliance and a residential meter cost difference of up to ₱3,000 where applicable.',
          'Local permits, corrections or network work could add to your costs. Check your own assessment and the current official payment instructions before paying. Keep receipts with the signed documents.',
        ],
      },
      {
        title: 'When can you start exporting?',
        paragraphs: [
          'Meralco reviews the application, studies the impact on the network and inspects the service entrance. After any corrections, documents and applicable payments, it arranges metering, testing and commissioning. Wait for clearance before operating in parallel with the grid or exporting.',
          'A special meter reading marks the start of net metering service. Meralco forwards the documents to the ERC for compliance processing. Keep the first bill so you can compare later imports, exports and credits.',
        ],
      },
      {
        title: 'Will net metering cover a brownout?',
        paragraphs: [
          'No. The installation must stop feeding the grid when the supply fails. To keep selected circuits running, discuss a hybrid system that can safely isolate those circuits and supply them from stored energy.',
        ],
      },
    ],
    checklist: [
      'Distribution utility and name on the account',
      'Current application form and supporting documents',
      'Panel, inverter and battery models and ratings',
      'Who files each document and pays each fee',
    ],
    related: ['home-solar', 'commercial-solar', 'hybrid-solar', 'grid-tied-solar'],
    guides: [
      {
        title: 'Understanding a Meralco bill after solar',
        href: '/news/meralco-bill-after-solar/',
        summary: 'Trace the difference between rooftop generation, exports and credits.',
      },
      {
        title: 'What happens during a brownout?',
        href: '/news/solar-panels-during-brownout/',
        summary: 'Find out what allows a property to keep selected appliances running.',
      },
    ],
    sources: [
      {
        title: 'Meralco solar eligibility, meters and bill credits',
        url: 'https://www.meralco.com.ph/residential/energy-solutions/solar-and-renewables/solar-net-metering',
      },
      {
        title: 'Meralco application forms, fees and commissioning steps',
        url: 'https://www.meralco.com.ph/residential/energy-solutions/solar-and-renewables/re-net-metering-application',
      },
    ],
  },
];
