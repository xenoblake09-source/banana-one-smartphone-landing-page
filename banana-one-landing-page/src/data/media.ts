/** Royalty-free stock photography from Pexels, used as illustrative sample imagery. */
export function photo(id: number, width: number, height?: number): string {
  const crop = height ? `&h=${height}&fit=crop` : '';
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}${crop}`;
}

export const PHOTOS = {
  mountain: { id: 8420070, alt: 'Golden hour light on a mountain beside a calm lake', by: 'Gaspar Zaldo' },
  nightStreet: { id: 12608643, alt: 'A person walking down a rain-soaked street at night', by: 'Gonzalo Carlos Novillo Lapeyra' },
  neon: { id: 18867525, alt: 'Neon signs reflected on a wet city street at night', by: 'Johannes Plenio' },
  portraitWarm: { id: 29588782, alt: 'Studio portrait in warm amber light', by: 'Heyy Kazz' },
  portraitBold: { id: 3760817, alt: 'Portrait with bold red shapes against orange', by: 'Sound On' },
  yellowBuilding: { id: 31054333, alt: 'Yellow and white architecture against a deep blue sky', by: 'Jan van der Wolf' },
  ochreBuilding: { id: 30892448, alt: 'Sunlit yellow facade with a blue sky', by: 'Jan van der Wolf' },
  bananaStill: { id: 4451858, alt: 'A single banana resting on a clear acrylic plinth', by: 'alleksana' },
} as const;
