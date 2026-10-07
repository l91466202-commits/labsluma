import { createFileRoute } from '@tanstack/react-router';
import { HomePage } from '@/components/luma/LumaSite';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Luma Lab Technologies — We build the future' },
    { name: 'description', content: 'Purpose-built AI, automation, digital products and native Android development. Discover Luma Lab Technologies.' },
    { property: 'og:title', content: 'Luma Lab Technologies — We build the future' },
    { property: 'og:description', content: 'Intelligent tools. Meaningful experiences. Technology that moves you forward.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: HomePage,
});