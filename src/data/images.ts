export const DESTINATION_IMAGE_SETS = {
  gondeshwarTemple: [
    '/src/assets/images/dest_gondeshwar_temple_1796370538741.jpg',
    '/src/assets/images/hero_godavari_panchavati_1796370537662.jpg',
    '/src/assets/images/dest_trimbakeshwar_brahmagiri_1796374055827.jpg',
  ],
} as const;

export function getCoverImage(images: readonly string[] | string): string {
  return typeof images === 'string' ? images : images[0];
}

export function getGalleryImageUrls(images: readonly string[] | string): readonly string[] {
  return typeof images === 'string' ? [] : images.slice(1);
}

export const IMAGES = {
  sahyadriFort: '/src/assets/images/hero_sahyadri_fort_1796370539919.jpg',
  panchavatiGhats: '/src/assets/images/hero_godavari_panchavati_1796370537662.jpg',
  gondeshwarTemple: getCoverImage(DESTINATION_IMAGE_SETS.gondeshwarTemple),
  nandurMadhmeshwar: '/src/assets/images/dest_nandur_madhmeshwar_1796370541931.jpg',
  myanmarGate: '/src/assets/images/dest_myanmar_gate_igatpuri_1796370544803.jpg',
  konkanCoast: '/src/assets/images/dest_konkan_coast_1796370549026.jpg',
  trimbakeshwarBrahmagiri: '/src/assets/images/dest_trimbakeshwar_brahmagiri_1796374055827.jpg',
  sahyadriWaterfall: '/src/assets/images/dest_sahyadri_waterfall_1796374056904.jpg',
  anjaneriPlateau: '/src/assets/images/dest_anjaneri_plateau_1796374058652.jpg',
  pandavleniCaves: '/src/assets/images/dest_pandavleni_caves_1796374058065.jpg',
  roomDeluxeCourtyard: '/src/assets/images/room_deluxe_courtyard_1796751356261.jpg',
  roomFamilySuite: '/src/assets/images/room_family_suite_1796751330606.jpg',
  roomCottageKonkan: '/src/assets/images/room_cottage_konkan_1796751335185.jpg',
  vehicleAcSedan: '/src/assets/images/vehicle_ac_sedan_1796751368270.jpg',
  vehicleAcSuv: '/src/assets/images/vehicle_ac_suv_1796751360444.jpg',
  vehicleTempoTraveller: '/src/assets/images/vehicle_tempo_traveller_1796751366955.jpg',
  konkanGoldenBeach: '/src/assets/images/konkan_golden_beach_1796973064478.jpg',
  konkanSeaFort: '/src/assets/images/konkan_sea_fort_1796973064548.jpg',
  konkanCoastalMandir: '/src/assets/images/konkan_coastal_mandir_1796973063185.jpg',
  goaNorthFortBeach: '/src/assets/images/goa_north_fort_beach_1796973065290.jpg',
  goaSouthPalolemBay: '/src/assets/images/goa_south_palolem_bay_1796973068947.jpg',
  goaOldHeritageChurch: '/src/assets/images/goa_old_heritage_church_1796973067204.jpg',
  konkanWaterSports: '/src/assets/images/konkan_water_sports_1796920167225.jpg',
  tarkarliScuba: '/src/assets/images/tarkarli_scuba_diving_1796920166949.jpg',
} as const;
