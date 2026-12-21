export const business = Object.freeze({
  name: 'Z&F Crafts',
  email: 'zfcrafts9@gmail.com',
  whatsapp: '923176516842',
  whatsappDisplay: '0317 6516842',
  facebook: 'https://www.facebook.com/share/1DwrxmKfLF/',
});
export function whatsappLink(message = 'Hello Z&F Crafts! I would like to know more about your products.') {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
}
