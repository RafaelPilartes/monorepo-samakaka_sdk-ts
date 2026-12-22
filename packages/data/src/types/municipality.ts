export const MUNICIPALITY_STRUCTURE_TYPES = ['A', 'B', 'C', 'D', 'E'] as const;
export type MunicipalityStructureType = (typeof MUNICIPALITY_STRUCTURE_TYPES)[number];

export interface Municipality {
  code: string;
  provinceCode: string;
  name: string;
  slug: string;
  structureType: MunicipalityStructureType;
  aliases?: string[];
}
