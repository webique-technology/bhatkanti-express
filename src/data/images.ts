export const DESTINATION_IMAGE_SETS = {
  gondeshwarTemple: [
    '/src/assets/images/gondeshwar-bhatkanti.webp',
    '/src/assets/images/gondeshwar/gondeshwar-1.webp',
    '/src/assets/images/gondeshwar/gondeshwar-2.webp',
    '/src/assets/images/gondeshwar/gondeshwar-3.webp',
    '/src/assets/images/gondeshwar/gondeshwar-4.webp',
    '/src/assets/images/gondeshwar/gondeshwar-5.webp'
    
  ],
  nandurMadhmeshwar: [
    '/src/assets/images/nandur/bhatkanti-nandur.webp',
    '/src/assets/images/nandur/bhatkanti-nandur1.webp',
    '/src/assets/images/nandur/bhatkanti-nandur2.webp',
    '/src/assets/images/nandur/bhatkanti-nandur3.webp'
  ],
} as const;

export function getCoverImage(images: readonly string[] | string): string {
  return typeof images === 'string' ? images : images[0];
}

export function getGalleryImageUrls(images: readonly string[] | string): readonly string[] {
  return typeof images === 'string' ? [] : images.slice(1);
}

export const IMAGES = {
  toptwentibanner:'/src/assets/images/bhatkanti-offer.webp',
  sahyadriFort: '/src/assets/images/raigad-bhatkanti.webp',
  panchavatiGhats: '/src/assets/images/panchavati-bhatkanti.webp',
  panchavatiRamkund: '/src/assets/images/bhatakanti-panchavati.webp',
  sitagufa: '/src/assets/images/bhatakanti-sita-gufa.webp',
  kapaleshwarTemple: '/src/assets/images/bhatakanti-kapaleshwar.webp',
  naroshankar: '/src/assets/images/bhatakanti-naroshankar.webp',
  sundarnarayan: '/src/assets/images/bhatkanti-sundarnarayan.webp',
  tapovan: '/src/assets/images/bhatkanti-tapovan.webp',
  ramsrushti: '/src/assets/images/bhatkanti-ramsrushti.webp',
  jainleni: '/src/assets/images/bhatkanti-jainleni.webp',
  phalakesmarak: '/src/assets/images/bhatkanti-phalake.webp',
  muktidham: '/src/assets/images/bhatakanti-muktidham.webp',
  someshwarTemple: '/src/assets/images/bhatakanti-someshwar.webp',
  someshwarwaterfall: '/src/assets/images/bhatkanti-someshwar-waterfall.webp',
  someshwarparisar: '/src/assets/images/bhatkanti-someshwar-parisar.webp',
  gangapurdam: '/src/assets/images/bhatkanti-gangapur.webp',
  butterfly: '/src/assets/images/bhatkanti-butterfly.webp',
  sulawine: '/src/assets/images/bhatkanti-sula.webp',
  gondeshwarTemple: getCoverImage(DESTINATION_IMAGE_SETS.gondeshwarTemple),
  nandurMadhmeshwar: getCoverImage(DESTINATION_IMAGE_SETS.nandurMadhmeshwar),
  myanmarGate: '/src/assets/images/bhatkanti-myanmar.webp',
  kalaramTemple: '/src/assets/images/bhatakanti-kalaram.webp',
  konkanCoast: '/src/assets/images/dest_konkan_coast_1796370549026.jpg',
  trimbakeshwarBrahmagiri: '/src/assets/images/trimbakeshwar-bhatkanti.webp',
  sahyadriWaterfall: '/src/assets/images/dest_sahyadri_waterfall_1796374056904.jpg',
  anjaneriPlateau: '/src/assets/images/anjaneri-bhatkanti.webp',
  pandavleniCaves: '/src/assets/images/bhatkanti-pandawaleni.webp',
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
