export const createPageUrl = (page: string) => {
  if (page === 'Home') return '/';
  // Transforma 'Ponto1' em '/ponto1'
  return `/${page.toLowerCase()}`;
};