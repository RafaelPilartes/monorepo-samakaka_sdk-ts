interface TerritoryUnit {
  code: string;
  slug: string;
}

/** Finds a unit by code or slug, ignoring case. A slug shared by several units gives `null`. */
export function findTerritoryUnit<Unit extends TerritoryUnit>(
  units: readonly Unit[],
  codeOrSlug: string,
): Unit | null {
  const code = codeOrSlug.trim().toUpperCase();
  const slug = codeOrSlug.trim().toLowerCase();
  const [match, ...others] = units.filter((unit) => unit.code === code || unit.slug === slug);
  return match && others.length === 0 ? match : null;
}
