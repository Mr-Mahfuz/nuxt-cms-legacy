import { defineAsyncComponent } from 'vue'
import { z } from 'zod'

const BlockHero = defineAsyncComponent(() => import('./blocks/BlockHero.vue'))
const BlockHomeHero = defineAsyncComponent(() => import('./blocks/BlockHomeHero.vue'))
const BlockServiceGrid = defineAsyncComponent(() => import('./blocks/BlockServiceGrid.vue'))
const BlockSelectedWorks = defineAsyncComponent(() => import('./blocks/BlockSelectedWorks.vue'))
const BlockTeamBuilder = defineAsyncComponent(() => import('./blocks/BlockTeamBuilder.vue'))
const BlockProducts = defineAsyncComponent(() => import('./blocks/BlockProducts.vue'))
const BlockFeed = defineAsyncComponent(() => import('./blocks/BlockFeed.vue'))
const BlockHomeCta = defineAsyncComponent(() => import('./blocks/BlockHomeCta.vue'))
const BlockProcessTimeline = defineAsyncComponent(() => import('./blocks/BlockProcessTimeline.vue'))
const BlockTechnologyStack = defineAsyncComponent(() => import('./blocks/BlockTechnologyStack.vue'))
const BlockServiceTabs = defineAsyncComponent(() => import('./blocks/BlockServiceTabs.vue'))
const BlockResults = defineAsyncComponent(() => import('./blocks/BlockResults.vue'))
const BlockSolutionGrid = defineAsyncComponent(() => import('./blocks/BlockSolutionGrid.vue'))
const BlockContactForm = defineAsyncComponent(() => import('./blocks/BlockContactForm.vue'))
const BlockMapDetails = defineAsyncComponent(() => import('./blocks/BlockMapDetails.vue'))
const BlockFeature = defineAsyncComponent(() => import('./blocks/BlockFeature.vue'))
const BlockText = defineAsyncComponent(() => import('./blocks/BlockText.vue'))
const BlockMarkdown = defineAsyncComponent(() => import('./blocks/BlockMarkdown.vue'))
const BlockStatsBar = defineAsyncComponent(() => import('./blocks/BlockStatsBar.vue'))
const BlockStory = defineAsyncComponent(() => import('./blocks/BlockStory.vue'))
const BlockValues = defineAsyncComponent(() => import('./blocks/BlockValues.vue'))
const BlockCulture = defineAsyncComponent(() => import('./blocks/BlockCulture.vue'))
const BlockCta = defineAsyncComponent(() => import('./blocks/BlockCta.vue'))
const BlockSection = defineAsyncComponent(() => import('./blocks/BlockSection.vue'))
import type { BlockDefinition } from './types'

export const blockRegistry: Record<string, BlockDefinition> = {
  markdownBody: {
    type: 'markdownBody',
    component: BlockMarkdown,
    label: 'Markdown Body (Page Content)',
    category: 'Content',
    description: 'The raw markdown content of the page.',
    icon: 'markdown',
    defaultProps: { content: '' },
    editor: {
      fields: {
        content: { type: 'textarea', label: 'Raw Markdown Content' }
      }
    }
  },
  section: {
    type: 'section',
    component: BlockSection,
    label: 'Section Container',
    category: 'Layout',
    description: 'A container section that can hold other blocks.',
    icon: 'web_asset',
    supportsChildren: true,
    schema: z.object({
      title: z.string().optional()
    }),
    defaultProps: {
      title: 'New Section'
    },
    editor: {
      fields: {
        title: { type: 'text', label: 'Section Title' }
      }
    }
  },
  serviceGrid: {
    type: 'serviceGrid',
    component: BlockServiceGrid,
    label: 'Service Grid',
    category: 'Sections',
    description: 'Orbital service grid with center highlight and bottom stats.',
    icon: 'api',
    defaultProps: {
      title: 'Our services',
      subtitle: 'End-to-end software solutions and expert teams<br class="hidden sm:inline" />to help your business build, automate and scale.',
      centerTitle: 'End-to-end software capabilities',
      centerSubtitle: 'From idea to scale — engineered for impact, built for tomorrow.',
      desktopCenterTitle: 'Everything needed<br />to build, automate and scale.',
      desktopCenterSubtitle: 'From custom systems and AI to dedicated engineering teams, we turn complex ideas into reliable software and long-term value.',
      centerLink: '/services',
      centerLinkLabel: 'Explore all services',
      services: [
        { title: 'Custom<br/>Software', link: '/services/custom-software-development', icon: 'code', gradient: 'blue' },
        { title: 'ERP &<br/>Automation', link: '/services/erp-business-automation', icon: 'settings', gradient: 'indigo' },
        { title: 'AI &<br/>Data', link: '/services/ai-data-automation', icon: 'analytics', gradient: 'purple' },
        { title: 'SaaS<br/>Products', link: '/services/saas-product-development', icon: 'cloud', gradient: 'blue' },
        { title: 'Web &<br/>Mobile', link: '/services/web-mobile-applications', icon: 'smartphone', gradient: 'indigo' },
        { title: 'Dedicated<br/>Teams', link: '/services/dedicated-development-teams', icon: 'groups', gradient: 'blue' }
      ],
      stats: [
        { value: '36+', title: 'Projects delivered', description: 'Across industries and platforms.' },
        { value: '8+', title: 'Years building software', description: 'Relationships and results that last.' },
        { value: '7', title: 'Industries served', description: 'Deep domain knowledge, real impact.' },
        { value: '98%', title: 'Client retention', description: 'Long-term partnerships built on trust.' }
      ]
    },
    editor: {
      fields: {
        title: { type: 'text', label: 'Main Title' },
        subtitle: { type: 'textarea', label: 'Main Subtitle' },
        centerTitle: { type: 'text', label: 'Mobile Center Card Title' },
        centerSubtitle: { type: 'text', label: 'Mobile Center Card Subtitle' },
        desktopCenterTitle: { type: 'text', label: 'Desktop Center Card Title' },
        desktopCenterSubtitle: { type: 'textarea', label: 'Desktop Center Card Subtitle' },
        centerLink: { type: 'text', label: 'Center Card Link' },
        centerLinkLabel: { type: 'text', label: 'Center Card Link Label' },
        services: {
          type: 'list',
          label: 'Orbital Services (Max 6 recommended)',
          itemFields: {
            title: { type: 'text', label: 'Title (use <br/> for line breaks)' },
            link: { type: 'text', label: 'Link URL' },
            icon: { type: 'text', label: 'Material Icon Name (e.g. code)' },
            gradient: { 
              type: 'select', 
              label: 'Gradient Color',
              options: [
                { label: 'Blue', value: 'blue' },
                { label: 'Indigo', value: 'indigo' },
                { label: 'Purple', value: 'purple' }
              ]
            }
          }
        },
        stats: {
          type: 'list',
          label: 'Bottom Stats (Max 4)',
          itemFields: {
            value: { type: 'text', label: 'Large Value (e.g. 36+)' },
            title: { type: 'text', label: 'Stat Title' },
            description: { type: 'text', label: 'Stat Description' }
          }
        }
      }
    }
  },
  selectedWorks: {
    type: 'selectedWorks',
    component: BlockSelectedWorks,
    label: 'Selected Works Slider',
    category: 'Sections',
    description: 'Horizontal scrolling showcase of selected works with video mockups.',
    icon: 'view_carousel',
    defaultProps: {
      title: 'Selected works',
      works: [
        {
          title: 'TOM Media Intelligence',
          description: 'AI based media data analytics & insight generation',
          metric: '6-Month Delivery',
          videoSrc: '/assets/videos/tom.mp4',
          link: '/works/tom-case-study',
          mockupType: 'desktop',
          theme: 'purple'
        },
        {
          title: 'REB PBS eAuction',
          description: 'Digitised auctions from bidder registration through payment.',
          metric: '~20% Higher Revenue',
          videoSrc: '/assets/videos/eauction-web.mp4',
          link: '/works/reb-case-study',
          mockupType: 'desktop',
          theme: 'beige'
        }
      ]
    },
    editor: {
      fields: {
        title: { type: 'text', label: 'Section Title' },
        works: {
          type: 'list',
          label: 'Work Cards',
          itemFields: {
            title: { type: 'text', label: 'Title' },
            description: { type: 'textarea', label: 'Description' },
            metric: { type: 'text', label: 'Bottom Metric/Label' },
            videoSrc: { type: 'image', label: 'Video/Image URL' },
            link: { type: 'text', label: 'Link to Case Study' },
            mockupType: { 
              type: 'select', 
              label: 'Mockup Type',
              options: [
                { label: 'Desktop (16:9)', value: 'desktop' },
                { label: 'Mobile (9:16)', value: 'mobile' }
              ]
            },
            theme: {
              type: 'select',
              label: 'Color Theme',
              options: [
                { label: 'Purple', value: 'purple' },
                { label: 'Beige', value: 'beige' },
                { label: 'Light Gray', value: 'gray' },
                { label: 'Slate', value: 'slate' }
              ]
            }
          }
        }
      }
    }
  },
  hero: {
    type: 'hero',
    component: BlockHero,
    label: 'Hero Section',
    category: 'Sections',
    description: 'A large banner with a title, subtitle, and call to action.',
    icon: 'view_agenda',
    defaultProps: {
      title: 'New Hero',
      subtitle: 'Hero description here.',
    },
    editor: {
      fields: {
        title: { type: 'text', label: 'Title' },
        subtitle: { type: 'textarea', label: 'Subtitle' }
      }
    }
  },
  homeHero: {
    type: 'homeHero',
    component: BlockHomeHero,
    label: 'Homepage Hero',
    category: 'Sections',
    description: 'The main landing page hero with animated SVG background and typewriter effect.',
    icon: 'smart_display',
    defaultProps: {
      title: 'We build software for<br class="hidden md:block">real business problems',
      subtitle: 'Our services include software',
      typewriterWords: [
        { word: "custom software with a job to do" },
        { word: "AI that solves, not just demos" },
        { word: "automation for repetitive chaos" },
        { word: "ERP without the enterprise headache" },
        { word: "SaaS ready for real customers" },
        { word: "web and mobile apps that feel right" },
        { word: "systems that finally work together" },
        { word: "data turned into useful decisions" },
        { word: "modernization without starting over" },
        { word: "engineering teams that plug in fast" }
      ],
      logos: [
        { image: "/assets/images/akhtar.png", alt: "Akhtar" },
        { image: "/assets/images/delta.png", alt: "Delta" },
        { image: "/assets/images/medialyzer.png", alt: "Medialyzer" },
        { image: "/assets/images/breb.png", alt: "BREB" },
        { image: "/assets/images/popular.png", alt: "Popular" }
      ],
      cta1Label: 'View our work',
      cta1Link: '/case-studies',
      cta2Label: 'Start a project',
      cta2Link: '/contact'
    },
    editor: {
      fields: {
        title: { type: 'textarea', label: 'Title (supports HTML)' },
        subtitle: { type: 'text', label: 'Subtitle' },
        typewriterWords: {
          type: 'list',
          label: 'Typewriter Sentences',
          itemFields: {
            word: { type: 'text', label: 'Sentence' }
          }
        },
        logos: {
          type: 'list',
          label: 'Client Logos',
          itemFields: {
            image: { type: 'image', label: 'Logo Image' },
            alt: { type: 'text', label: 'Alt Text' }
          }
        },
        cta1Label: { type: 'text', label: 'CTA 1 Label' },
        cta1Link: { type: 'text', label: 'CTA 1 Link' },
        cta2Label: { type: 'text', label: 'CTA 2 Label' },
        cta2Link: { type: 'text', label: 'CTA 2 Link' }
      }
    }
  },
  teamBuilder: {
    type: 'teamBuilder',
    component: BlockTeamBuilder,
    label: 'Team Builder',
    category: 'Forms',
    description: 'An interactive staff augmentation team selector and contact modal.',
    icon: 'group_add',
    defaultProps: {
      title: 'Add the people you need.<br class="hidden md:block"> Skip the hiring drag.',
      badge: 'Flexible team extension',
      leftTitle: 'A ready engineering team without building another company inside yours.',
      leftSubtitle: 'Work directly with vetted engineers while Rigg takes care of hiring, retention, local compliance and operational overhead.',
      roles: [
        { name: 'Data & AI Engineer', desc: 'Data pipelines, ML models and AI automation', icon: 'smart_toy' },
        { name: 'Technical Lead', desc: 'Architecture, planning and technical guidance', icon: 'architecture' },
        { name: 'Backend Engineer', desc: 'APIs, integrations and business logic', icon: 'terminal' },
        { name: 'Frontend Engineer', desc: 'Interfaces, dashboards and web experiences', icon: 'web' },
        { name: 'Mobile Engineer', desc: 'Flutter, Android and cross-platform products', icon: 'smartphone' },
        { name: 'QA Engineer', desc: 'Testing, automation and release confidence', icon: 'fact_check' }
      ]
    },
    editor: {
      fields: {
        title: { type: 'textarea', label: 'Main Title' },
        badge: { type: 'text', label: 'Left Badge Text' },
        leftTitle: { type: 'textarea', label: 'Left Section Title' },
        leftSubtitle: { type: 'textarea', label: 'Left Section Subtitle' },
        roles: {
          type: 'array',
          label: 'Roles List',
          itemSchema: {
            name: { type: 'text', label: 'Role Name' },
            desc: { type: 'text', label: 'Description' },
            icon: { type: 'text', label: 'Material Icon Name' }
          }
        }
      }
    }
  },
  products: {
    type: 'products',
    component: BlockProducts,
    label: 'Products',
    category: 'Sections',
    description: 'A grid showcasing internal products.',
    icon: 'inventory_2',
    defaultProps: {},
    editor: {
      fields: {} // Hardcoded for now
    }
  },
  feed: {
    type: 'feed',
    component: BlockFeed,
    label: 'Feed',
    category: 'Content',
    description: 'A section displaying social feed, reels, and articles.',
    icon: 'dynamic_feed',
    defaultProps: {},
    editor: {
      fields: {} // Hardcoded for now
    }
  },
  homeCta: {
    type: 'homeCta',
    component: BlockHomeCta,
    label: 'Home CTA',
    category: 'Marketing',
    description: 'The final homepage call to action section.',
    icon: 'ads_click',
    defaultProps: {
      title: 'Ready to solve the problem your current software keeps avoiding?',
      description: 'Partner with Rigg Technologies to design, build and improve software that moves your business forward.',
      primaryButtonText: 'View our work',
      primaryButtonPath: '/case-studies',
      secondaryButtonText: 'Start a project',
      secondaryButtonPath: '/contact'
    },
    editor: {
      fields: {
        title: { type: 'textarea', label: 'Title' },
        description: { type: 'textarea', label: 'Description' },
        primaryButtonText: { type: 'text', label: 'Primary Button Text' },
        primaryButtonPath: { type: 'text', label: 'Primary Button Path' },
        secondaryButtonText: { type: 'text', label: 'Secondary Button Text' },
        secondaryButtonPath: { type: 'text', label: 'Secondary Button Path' }
      }
    }
  },
  processTimeline: {
    type: 'processTimeline',
    component: BlockProcessTimeline,
    label: 'Process Timeline',
    category: 'Services',
    description: 'A step-by-step horizontal scrolling methodology timeline.',
    icon: 'linear_scale',
    defaultProps: {},
    editor: {
      fields: {}
    }
  },
  technologyStack: {
    type: 'technologyStack',
    component: BlockTechnologyStack,
    label: 'Technology Stack',
    category: 'Services',
    description: 'Grid of technologies and frameworks used.',
    icon: 'code',
    defaultProps: {},
    editor: {
      fields: {}
    }
  },
  serviceTabs: {
    type: 'serviceTabs',
    component: BlockServiceTabs,
    label: 'Service Tabs',
    category: 'Services',
    description: 'Vertical tabs showcasing service offerings.',
    icon: 'tab',
    defaultProps: {},
    editor: {
      fields: {}
    }
  },
  results: {
    type: 'results',
    component: BlockResults,
    label: 'Results & Impact',
    category: 'Case Studies',
    description: 'Large metrics showcasing the impact of a project.',
    icon: 'query_stats',
    defaultProps: {},
    editor: {
      fields: {}
    }
  },
  solutionGrid: {
    type: 'solutionGrid',
    component: BlockSolutionGrid,
    label: 'Solution Grid',
    category: 'Case Studies',
    description: 'Grid showing various features or modules of the solution.',
    icon: 'grid_on',
    defaultProps: {
      title: 'The solution',
      subtitle: 'One connected platform from receipt printing to final reward',
      cards: [
        { 
          title: 'Fabricator accounts', 
          description: 'Central recruitment, approval, login credentials and participant records.', 
          image: '/_nuxt/assets/images/case-study-details/1.jpeg',
          icon: 'badge',
          link: '/details/1' 
        },
        { 
          title: 'Digital wallet', 
          description: 'Visible balances, transactions, claims, notifications and redemption history.', 
          image: '/_nuxt/assets/images/case-study-details/2.jpeg',
          icon: 'account_balance_wallet',
          link: '/details/2' 
        }
      ]
    },
    editor: {
      fields: {
        title: { type: 'text', label: 'Section Title' },
        subtitle: { type: 'text', label: 'Section Subtitle' },
        cards: { 
          type: 'list', 
          label: 'Grid Cards',
          itemFields: {
            title: { type: 'text', label: 'Card Title' },
            description: { type: 'textarea', label: 'Description' },
            image: { type: 'image', label: 'Image URL' },
            icon: { type: 'text', label: 'Material Icon Name' },
            link: { type: 'text', label: 'Detail Page Link' }
          }
        }
      }
    }
  },
  contactForm: {
    type: 'contactForm',
    component: BlockContactForm,
    label: 'Contact Form',
    category: 'Forms',
    description: 'A professional contact form with contact details side-by-side.',
    icon: 'mail',
    defaultProps: {},
    editor: {
      fields: {}
    }
  },
  mapDetails: {
    type: 'mapDetails',
    component: BlockMapDetails,
    label: 'Map & Office Details',
    category: 'Forms',
    description: 'Displays physical office locations with maps or images.',
    icon: 'map',
    defaultProps: {},
    editor: {
      fields: {}
    }
  },
  feature: {
    type: 'feature',
    component: BlockFeature,
    label: 'Feature',
    category: 'Sections',
    description: 'Highlight a specific feature.',
    icon: 'featured_play_list',
    defaultProps: { title: 'Feature Title', description: 'Feature description' },
    editor: {
      fields: {
        title: { type: 'text', label: 'Title' },
        description: { type: 'textarea', label: 'Description' }
      }
    }
  },
  text: {
    type: 'text',
    component: BlockText,
    label: 'Text Block',
    category: 'Content',
    description: 'A simple text block.',
    icon: 'notes',
    defaultProps: { content: 'Enter text here...' },
    editor: {
      fields: {
        content: { type: 'textarea', label: 'Content' }
      }
    }
  },
  stats: {
    type: 'stats',
    component: BlockStatsBar,
    label: 'Stats Bar',
    category: 'Data',
    description: 'A bar displaying numerical statistics.',
    icon: 'bar_chart',
    defaultProps: { stats: [{ value: '100+', label: 'Clients' }] },
    editor: {
      fields: {
        stats: { type: 'array', label: 'Stats' }
      }
    }
  },
  story: {
    type: 'story',
    component: BlockStory,
    label: 'Story Section',
    category: 'Sections',
    description: 'Image alongside text paragraphs.',
    icon: 'auto_stories',
    defaultProps: { title: 'Our Story', paragraphs: ['Once upon a time...'], imageSrc: '' },
    editor: {
      fields: {
        title: { type: 'text', label: 'Title' },
        paragraphs: { type: 'array', label: 'Paragraphs' },
        imageSrc: { type: 'image', label: 'Image' },
        imageAlt: { type: 'text', label: 'Image Alt Text' }
      }
    }
  },
  values: {
    type: 'values',
    component: BlockValues,
    label: 'Core Values',
    category: 'Sections',
    description: 'A grid of core principles or values.',
    icon: 'diamond',
    defaultProps: { title: 'Core Principles', subtitle: 'Our guiding values', values: [] },
    editor: {
      fields: {
        title: { type: 'text', label: 'Title' },
        subtitle: { type: 'text', label: 'Subtitle' },
        values: { type: 'array', label: 'Values' }
      }
    }
  },
  culture: {
    type: 'culture',
    component: BlockCulture,
    label: 'Culture Section',
    category: 'Sections',
    description: 'A highlight section for culture.',
    icon: 'group',
    defaultProps: { label: 'Our Culture', title: 'Culture', description: 'Description', tags: [], imageSrc: '' },
    editor: {
      fields: {
        label: { type: 'text', label: 'Eyebrow Label' },
        title: { type: 'text', label: 'Title' },
        description: { type: 'textarea', label: 'Description' },
        tags: { type: 'array', label: 'Tags' },
        imageSrc: { type: 'image', label: 'Image' }
      }
    }
  },
  cta: {
    type: 'cta',
    component: BlockCta,
    label: 'Call to Action',
    category: 'Marketing',
    description: 'A large CTA block.',
    icon: 'ads_click',
    defaultProps: { title: 'Ready to start?', subtitle: 'Contact us today.', primaryButton: { text: 'Start', url: '/' }, secondaryButton: { text: 'Learn More', url: '/' } },
    editor: {
      fields: {
        title: { type: 'text', label: 'Title' },
        subtitle: { type: 'text', label: 'Subtitle' }
        // Complex object fields can be expanded later
      }
    }
  }
}
