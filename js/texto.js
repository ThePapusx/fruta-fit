// Une las distintas formas de escribir lo mismo: sin tildes, sin signos y con un solo "yogur".
export const simplificar = s => String(s ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
export const normal = s => simplificar(s).replace(/yog(h)?urt[h]?|yoghur|yogurt/g, 'yogur').replace(/cocacola/g, 'coca cola').replace(/["'’´`.,()&%+-]/g, ' ').replace(/\s+/g, ' ').trim();
