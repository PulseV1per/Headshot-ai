import { StyleOption } from './types';

export const HEADSHOT_STYLES: StyleOption[] = [
  {
    id: 'corporate',
    name: 'Corporate Executive',
    description: 'Professional grey gradient background, suit or business attire, studio lighting.',
    promptModifier: 'Make this a professional corporate headshot. Use a clean grey gradient studio background. The subject should be wearing a sharp business suit. Ensure perfect studio lighting with soft shadows.',
    previewColor: 'from-slate-700 to-slate-900',
    icon: '💼'
  },
  {
    id: 'startup',
    name: 'Modern Tech',
    description: 'Bright, modern office background with depth of field, smart casual attire.',
    promptModifier: 'Transform this into a modern tech industry headshot. Background should be a bright, blurred modern open-plan office with bokeh. Subject should wear smart casual tech attire (e.g., high-quality t-shirt or casual blazer). Friendly and approachable lighting.',
    previewColor: 'from-blue-600 to-indigo-800',
    icon: '🚀'
  },
  {
    id: 'outdoor',
    name: 'Natural Light',
    description: 'Soft outdoor bokeh background, golden hour lighting, relaxed professional look.',
    promptModifier: 'Create a professional headshot with natural outdoor lighting. Background should be a soft, out-of-focus park or city street with golden hour lighting. Subject looks relaxed but professional.',
    previewColor: 'from-amber-600 to-orange-800',
    icon: '☀️'
  },
  {
    id: 'minimalist',
    name: 'Clean Minimalist',
    description: 'Pure white or off-white background, high-key lighting, focus on facial features.',
    promptModifier: 'Generate a clean minimalist headshot. Pure white or very light grey background. High-key fashion lighting that highlights facial features. Simple, elegant styling.',
    previewColor: 'from-zinc-200 to-zinc-400',
    icon: '✨'
  },
  {
    id: 'neon',
    name: 'Cyberpunk Creative',
    description: 'Neon lighting accents, dark moody background, artistic and bold.',
    promptModifier: 'Create a creative, artistic headshot with cyberpunk vibes. Dark background with neon blue and pink rim lighting on the subject. Cinematic and moody atmosphere.',
    previewColor: 'from-fuchsia-600 to-purple-900',
    icon: '🎨'
  },
  {
    id: 'custom',
    name: 'Custom Prompt',
    description: 'Describe your own unique style or specific requirements.',
    promptModifier: '', // This will be replaced by user input
    previewColor: 'from-emerald-600 to-teal-800',
    icon: '✍️'
  }
];

export const MAX_FILE_SIZE_MB = 10;
export const SUPPORTED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
