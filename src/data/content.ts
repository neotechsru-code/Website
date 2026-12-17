export const px = (id: number, w = 1600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const IMAGES = {
  hero: px(11215282, 1400),
  floralEditorial: px(10189945, 1100),
  church: px(9257926, 1800),
  reception: px(12954016, 1800),
  candlelight: px(10622331, 1800),
  bouquet: px(9247844, 1100),
  stationery: px(8997981, 1400),
  rings: px(31070313, 1100),
  closingFlorals: px(33448881, 1000),
  galleryWide: px(10994594, 1800),
  galleryCathedral: px(30206363, 1800),
  galleryStairs: px(30190595, 1100),
  galleryDinner: px(5864616, 1400),
  galleryTable: px(17294730, 1400),
};

export const GALLERY = [
  { src: IMAGES.galleryCathedral, alt: 'Cathedral interior dressed with flowers and warm light', tall: false },
  { src: IMAGES.bouquet, alt: 'White roses and baby’s breath bridal bouquet', tall: true },
  { src: IMAGES.stationery, alt: 'Wedding invitation suite with fresh florals', tall: false },
  { src: IMAGES.rings, alt: 'Wedding rings resting on a white rose bouquet', tall: false },
  { src: IMAGES.galleryWide, alt: 'Warm festoon lights and floral decor at the reception garden', tall: false, wide: true },
  { src: IMAGES.galleryStairs, alt: 'Bridal bouquet of white and blush roses on stone steps', tall: true },
  { src: IMAGES.galleryDinner, alt: 'Candlelit dinner tables in soft evening light', tall: false },
  { src: IMAGES.galleryTable, alt: 'Floral centrepieces and candles on the reception table', tall: false },
];

export const CEREMONY_MAP =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent("St. Paul's Cathedral CNI, Civil Lines, Raipur, Chhattisgarh 492001");

export const RECEPTION_MAP =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent('Wow Farm, Mahavir Enclave, Bhatagaon, Dhatrenga Road, Kathadih, Raipur');
