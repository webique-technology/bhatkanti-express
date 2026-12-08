export const DESTINATION_IMAGE_SETS = {
  gondeshwarTemple: [
    '/src/assets/images/gondeshwar-bhatkanti.webp',
    '/src/assets/images/gondeshwar/gondeshwar-1.webp',
    '/src/assets/images/gondeshwar/gondeshwar-2.webp',
    '/src/assets/images/gondeshwar/gondeshwar-3.webp',
    '/src/assets/images/gondeshwar/gondeshwar-4.webp',
    '/src/assets/images/gondeshwar/gondeshwar-5.webp',
  ],
} as const;

export function getCoverImage(images: readonly string[] | string): string {
  return typeof images === 'string' ? images : images[0];
}

export function getGalleryImageUrls(images: readonly string[] | string): readonly string[] {
  return typeof images === 'string' ? [] : images.slice(1);
}

export const IMAGES = {
  businessbhatkanti: '/src/assets/images/business-bhatkanti.webp',
  sahyadriFort: '/src/assets/images/raigad-bhatkanti.webp',
  panchavatiGhats: '/src/assets/images/panchavati-bhatkanti.webp',
  gondeshwarTemple: getCoverImage(DESTINATION_IMAGE_SETS.gondeshwarTemple),
  nandurMadhmeshwar: '/src/assets/images/dest_nandur_madhmeshwar_1796370541931.jpg',
  myanmarGate: '/src/assets/images/dest_myanmar_gate_igatpuri_1796370544803.jpg',
  konkanCoast: '/src/assets/images/dest_konkan_coast_1796370549026.jpg',
  trimbakeshwarBrahmagiri: '/src/assets/images/trimbakeshwar-bhatkanti.webp',
  sahyadriWaterfall: '/src/assets/images/dest_sahyadri_waterfall_1796374056904.jpg',
  anjaneriPlateau: '/src/assets/images/anjaneri-bhatkanti.webp',
  anjanerihills: '/src/assets/images/anjaneri-hills.webp',
  pandavleniCaves: '/src/assets/images/dest_pandavleni_caves_1796374058065.jpg',
  bhatakantireel1: '/src/assets/images/bhatkanti-reel1.webp',
  bhatkantireel2: '/src/assets/images/bhatkanti-reel2.webp',
  bhatkantireel3: '/src/assets/images/bhatkanti-reel3.webp',
  bhatkantireel4: '/src/assets/images/bhatkanti-reel4.webp',
  bhatkantireel5: '/src/assets/images/bhatkanti-reel5.webp',
  roomDeluxeCourtyard: '/src/assets/images/room_deluxe_courtyard_1796751356261.jpg',
  roomFamilySuite: '/src/assets/images/room_family_suite_1796751330606.jpg',
  roomCottageKonkan: '/src/assets/images/room_cottage_konkan_1796751335185.jpg',
  vehicleAcSedan: '/src/assets/images/vehicle_ac_sedan_1796751368270.jpg',
  vehicleAcSuv: '/src/assets/images/vehicle_ac_suv_1796751360444.jpg',
  vehicleTempoTraveller: '/src/assets/images/vehicle_tempo_traveller_1796751366955.jpg',
} as const;