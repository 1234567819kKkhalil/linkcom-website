/**
 * Photo sources. Free-to-use photos from Pexels (https://www.pexels.com/license/).
 * To use your own photo: put it in /public/images and replace the URL with '/images/your-photo.jpg'.
 */
const pexels = (id: number, width = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;

export const photos = {
  // Hero background: put a photo of Saudi entrepreneurs at public/images/hero.jpg (1920px wide recommended).
  // Until the file exists, the hero shows the branded gradient only.
  hero: '/images/hero.jpg',
  office: pexels(3184663, 1400), // team in a modern office
  about: '/images/about.jpg', // Saudi team meeting (About section)
  apps: pexels(969462), // hand holding a smartphone with app icons
  web: pexels(574077), // developer coding a website on a laptop
  erp: pexels(7691715), // team working on reports with charts
  social: pexels(607812), // smartphone showing social networks folder
  marketing: pexels(669614), // hand pointing at marketing charts
} as const;
