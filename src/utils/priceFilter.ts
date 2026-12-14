import type { ServiceCategory, ServiceItem } from '../data/business';

export type CategoryFilter = 'Todos' | ServiceCategory;

export function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function filterServices(
  services: ServiceItem[],
  query: string,
  category: CategoryFilter
): ServiceItem[] {
  const normalizedQuery = normalizeText(query);

  return services.filter((service) => {
    const matchesCategory = category === 'Todos' || service.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    const searchable = normalizeText(
      [
        service.name,
        service.alias ?? '',
        service.category,
        service.description,
        service.priceFormatted,
        ...service.keywords,
      ].join(' ')
    );

    const words = searchable.split(/[^a-z0-9]+/).filter(Boolean);

    return normalizedQuery.split(/\s+/).every((token) => {
      if (words.some((word) => word.startsWith(token))) {
        return true;
      }
      return service.priceFormatted.toLowerCase().includes(token);
    });
  });
}
