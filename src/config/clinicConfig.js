/**
 * Commercial Customization Layer
 * Swap clinic identity, palette, hours, contact details, and booking mode
 * from this single file for each veterinary clinic client.
 */
export const clinicConfig = {
  brand: {
    name: 'PawCare',
    tagline: 'Veterinary Clinic',
    topBarText: 'Austin, TX • Compassionate Care for Dogs & Cats',
    heroHeadline: 'Healthy Pets.\nHappier Lives.',
    heroDescription:
      'Gentle preventive care, diagnostics, and calm visits for dogs and cats.',
  },

  palette: {
    bgCanvas: '#FAF7EF',
    bgSurface: '#FFFFFF',
    accent: '#F07816',
    accentHover: '#D96508',
    accentSoft: '#DDF0DF',
    textPrimary: '#171717',
    textSecondary: '#71685E',
    borderSoft: '#E8E0D3',
  },

  contact: {
    phoneDisplay: '(555) 234-5678',
    phoneHref: 'tel:+15552345678',
    email: 'hello@pawcarevet.com',
    addressLine1: '742 Meadowbrook Lane, Suite 100',
    addressLine2: 'Austin, TX 78704',
    mapQuery: 'Austin,TX+78704',
  },

  hours: [
    { days: 'Monday – Friday', time: '8:00 AM – 6:00 PM' },
    { days: 'Saturday', time: '9:00 AM – 3:00 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],

  /** Set to true only for clinics that genuinely provide emergency / urgent care */
  emergencyCare: {
    enabled: false,
    note: '',
  },

  socials: [
    { name: 'Instagram', href: '#contact', handle: '@pawcare.demo' },
    { name: 'Facebook', href: '#contact', handle: 'PawCare Veterinary' },
  ],

  model3d: {
    /** Place your licensed, rigged orange-and-white cat .glb in public/models/cat.glb */
    glbPath: '/models/cat.glb',
    /** Optional bone name overrides if your rig uses custom naming */
    headBoneNames: ['head', 'cat_head', 'mixamorighead', 'head_jnt'],
    neckBoneNames: ['neck', 'cat_neck', 'mixamorigneck', 'neck_jnt'],
  },

  booking: {
    /** 'request' (Package 1/2 initial request + WhatsApp/Messenger handoff) */
    mode: 'request',
    whatsappNumber: '15552345678',
    facebookPageId: 'pawcarevetdemo',
    disclaimer:
      'Submitting this form sends an appointment request to our reception team. It does not provide veterinary diagnosis, medical advice, or emergency triage.',
  },
};
