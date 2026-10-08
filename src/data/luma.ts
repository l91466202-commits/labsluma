import nex from '@/assets/product-logo-nex.png';
import falcon from '@/assets/product-logo-falcon.png';
import jarvis from '@/assets/product-logo-jarvis.png';
import insta from '@/assets/product-logo-insta.png';
import snapchat from '@/assets/product-logo-snapchat.png';
import gallery from '@/assets/product-logo-gallery.png';
import device from '@/assets/product-logo-device.png';
import society from '@/assets/product-logo-society.png';
import web from '@/assets/product-logo-web.png';
import web3d from '@/assets/product-logo-web-3d.png';
import { products, automation } from './site';

export const suite = [
  ...automation.map((p, i) => ({ ...p, name: ['Falcon AI', 'Jarvis AI', 'Nex AI Automation'][i], category: 'AI & Automation', image: [falcon, jarvis, nex][i], platform: i === 1 ? 'Android' : 'Desktop', kind: ['Workflow engine', 'Mobile assistant', 'Intelligent orchestration'][i], service: false, languages: [] as string[], technologies: [] as string[] })),
  ...products.filter(p => p.name !== 'All Bundle').map((p, i) => ({ ...p, category: i < 3 ? 'Digital Tools' : 'Developer', image: [insta, snapchat, gallery, device, society][i], platform: i === 3 ? 'iOS + Android' : 'Cross-platform', kind: 'Digital toolkit', service: false, languages: [] as string[], technologies: [] as string[] })),
  {
    name: 'Web Development — Standard', category: 'Web Development', image: web,
    offer: 300, real: 300, badge: '', icon: '', reviews: '', rating: 5,
    platform: 'Web', kind: 'Custom website', service: true,
    description: 'A professionally designed standard website for your brand, with layouts that adapt to phones, tablets, and computers.',
    languages: ['HTML', 'CSS', 'JavaScript', 'TypeScript'],
    technologies: ['React', 'TanStack Start', 'Tailwind CSS'],
    features: ['Custom page design', 'Mobile-friendly layouts', 'Accessible interfaces', 'Hosting and deployment excluded'],
  },
  {
    name: 'Web Development — Custom 3D', category: 'Web Development', image: web3d,
    offer: 500, real: 500, badge: '', icon: '', reviews: '', rating: 5,
    platform: 'Web', kind: 'Interactive 3D website', service: true,
    description: 'A custom website with interactive 3D visuals, tailored animation, and a distinctive experience built around your brand.',
    languages: ['HTML', 'CSS', 'JavaScript', 'TypeScript'],
    technologies: ['React', 'TanStack Start', 'Tailwind CSS', 'Three.js', 'React Three Fiber', 'GSAP'],
    features: ['Custom 3D scenes and interactions', 'Tailored animations', 'Mobile-friendly layouts', 'Reduced-motion and static fallbacks', 'Hosting and deployment excluded'],
  },
];
export type SuiteProduct = typeof suite[number];
export const terms = [
  ['Agreement & eligibility', 'By purchasing or using our products, you agree to these terms. You must be legally able to enter an agreement or have permission from a parent or legal guardian.'],
  ['Product license', 'Your purchase grants a non-exclusive, non-transferable license for your own use or internal business workflows. Ownership of the software and its intellectual property remains with Luma Lab Technologies.'],
  ['Authorized use only', 'Use automation and research tools only on devices, accounts, and systems you own or have explicit permission to test. Unauthorized access, surveillance, fraud, spam, and other illegal activity are prohibited.'],
  ['Security research', 'Security testing must take place in isolated environments or within a clearly authorized scope. You are responsible for obtaining consent, keeping backups, and following applicable disclosure requirements.'],
  ['Account & data responsibility', 'Keep your credentials secure and use the minimum permissions required. You are responsible for the lawfulness of data you process and for obtaining any consent required by privacy law.'],
  ['Prices & payment', 'Prices are displayed in USD. Any applicable taxes or external service charges must be disclosed before payment. Access is supplied after payment and license confirmation.'],
  ['Digital delivery & compatibility', 'Products are delivered digitally. Review the stated platform and compatibility requirements before purchase. Third-party platform changes may affect availability or operation.'],
  ['Bundle updates & support', 'The $500 product bundle includes updates for the supported lifetime of its included products and priority support. It does not include bespoke development, hosting, deployment, or third-party subscriptions.'],
  ['Refunds & consumer rights', 'Contact us if a product is defective or not as described. Refunds are assessed based on delivery, usage, and applicable consumer law. Nothing in these terms restricts mandatory legal rights.'],
  ['Custom services', 'Project scope, milestones, revisions, delivery dates, and payment schedules are agreed separately in writing. Hosting, deployment, and ongoing maintenance are excluded unless explicitly contracted.'],
  ['Warranty & liability', 'Products are provided as available, with no guarantee of uninterrupted operation or a particular business outcome. To the extent permitted by law, liability is limited to fees paid for the affected product; mandatory protections remain unaffected.'],
  ['Changes & contact', 'We may update these terms or suspend access for material misuse. Material changes will be communicated where required. Contact us before purchase with any questions about licensing, support, or the applicable agreement.'],
];