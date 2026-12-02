import { FlaskConical, Microscope, Pipette, Beaker, ShieldCheck, Utensils, GraduationCap, Factory, Pill, Globe, Building2, Search, Truck, MessageCircle } from 'lucide-react'

export const CONTACT = {
  whatsapp: '256706498111',
  whatsappDisplay: '+256 706 498 111',
  phones: ['+256 706 498 111', '+256 776 236 643'],
  email: 'sahaamlogistics@gmail.com',
}

// Put product photos in /public/images and set `image` to e.g. '/images/consumables.jpg'.
// Until then, a styled placeholder is shown.
export const CATEGORIES = [
  { id: 'chem', short: 'Chemicals & reagents', title: 'Chemicals & reagents', icon: FlaskConical, image: null,
    blurb: 'The right chemistry for routine, research, pharmaceutical, and industrial quality-control work.',
    items: ['Analytical-grade chemicals', 'Laboratory solvents', 'Acids, bases, buffers & indicators', 'Stains, dyes & salts', 'Standards and reference materials', 'Pharmaceutical and industrial reagents'] },
  { id: 'micro', short: 'Microbiology & testing', title: 'Microbiology & pharmaceutical testing', icon: Microscope, image: null,
    blurb: 'Products for microbiology workflows, sterility testing, BET/LAL, and pharmaceutical quality control.',
    items: ['Culture media and microorganisms', 'Bacterial and fungal strains', 'Microbial identification products', 'Biological indicators and sterility supplies', 'LAL reagents, BET kits and endotoxin standards', 'Reference standards, filters and dissolution accessories'] },
  { id: 'cons', short: 'Consumables', title: 'Laboratory consumables', icon: Pipette, image: null,
    blurb: 'Dependable day-to-day items that keep benches, sample rooms, and testing workflows moving.',
    items: ['Pipette and micropipette tips', 'Test, centrifuge and microcentrifuge tubes', 'Petri, sample and specimen containers', 'Disposable pipettes and syringes', 'Membrane filters, swabs and laboratory wipes', 'Weighing boats and disposable laboratory items'] },
  { id: 'glass', short: 'Glassware & equipment', title: 'Glassware & laboratory equipment', icon: Beaker, image: null,
    blurb: 'Essential glassware and instruments sourced around the way your laboratory actually works.',
    items: ['Beakers, flasks and borosilicate glassware', 'Measuring cylinders, pipettes and burettes', 'Reagent bottles, funnels and watch glasses', 'Balances, pH and conductivity meters', 'Water baths, hot plates, ovens and incubators', 'Autoclaves, microscopes, centrifuges and spectrophotometers'] },
  { id: 'ppe', short: 'PPE & safety', title: 'PPE, gloves & safety', icon: ShieldCheck, image: null,
    blurb: 'Protective supplies for people, processes, and controlled workspaces.',
    items: ['Nitrile, latex and examination gloves', 'Surgical, powder-free and powdered gloves', 'Black nitrile gloves', 'Laboratory coats and coveralls', 'Face masks, safety goggles and face shields', 'Shoe covers, hair covers and disposable aprons'] },
  { id: 'food', short: 'Food, beverage & water', title: 'Food, beverage & water testing', icon: Utensils, image: null,
    blurb: 'Rapid testing products and quality-control supplies for food, beverage, water, and environmental work.',
    items: ['Ascorbic acid and hydrogen peroxide strips', 'Nitrite, nitrate, chlorine and pH strips', 'Water-testing kits and hardness tests', 'Conductivity and TDS testing', 'Water microbiology and quality reagents', 'Food-quality, beverage and environmental sampling supplies'] },
  { id: 'school', short: 'School & research', title: 'School & research laboratory supplies', icon: GraduationCap, image: null,
    blurb: 'Practical laboratory essentials for teaching, training, research, and discovery.',
    items: ['Chemistry chemicals and biology supplies', 'Physics laboratory equipment', 'Glassware, test tubes and beakers', 'Microscopes, thermometers and measuring cylinders', 'Dissection equipment and educational models', 'Laboratory consumables and safety equipment'] },
  { id: 'ind', short: 'Industrial & general', title: 'Industrial & general laboratory supplies', icon: Factory, image: null,
    blurb: 'Quality-control, sampling, measuring, cleaning, and everyday laboratory sundries for industrial teams.',
    items: ['Industrial chemicals and quality-control reagents', 'Testing, sampling and measuring equipment', 'Water-testing and sanitation supplies', 'Labels, marker pens and Parafilm', 'Aluminium foil, weighing paper and laboratory tissue', 'Brushes, spatulas, forceps, trays, racks and storage containers'] },
]

export const VALUES = [
  { icon: ShieldCheck, title: 'Dependable', text: 'Clear communication and a supplier you can return to.' },
  { icon: Search, title: 'Specific', text: 'We start with your product name, specification, or photo.' },
  { icon: Truck, title: 'Responsive', text: 'Practical delivery support around your operational needs.' },
  { icon: MessageCircle, title: 'Human', text: 'Easy to contact when the requirement is urgent or unusual.' },
]

export const AUDIENCES = [
  { icon: Pill, title: 'Pharmaceutical manufacturers', text: 'Sourcing support for production, quality, and laboratory teams.' },
  { icon: Microscope, title: 'Healthcare & diagnostic labs', text: 'Keep essential testing workflows equipped and moving.' },
  { icon: Globe, title: 'NGOs & research institutions', text: 'Practical supply support for programmes, studies, and field needs.' },
  { icon: GraduationCap, title: 'Education institutions', text: 'Laboratory essentials for teaching, training, and discovery.' },
  { icon: Utensils, title: 'Food & beverage companies', text: 'Supplies for quality, safety, and food-testing workflows.' },
  { icon: Factory, title: 'Industrial manufacturers', text: 'Reliable inputs for industrial testing and operations.' },
  { icon: Building2, title: 'Government organizations', text: 'Responsive supply support for public-sector requirements.' },
]

export const STEPS = [
  { n: '01', title: 'Share what you know', text: 'Send a product name, specification, catalogue reference, or a photo.' },
  { n: '02', title: 'We clarify the fit', text: 'We look at the use case and the details that matter to your requirement.' },
  { n: '03', title: 'Receive a practical route', text: 'Get sourcing support for the product and delivery path you need.' },
]
