export type Sex = 'male' | 'female';
export type InheritanceMode = 'recessive' | 'dominant';

export interface PedigreePerson {
  id: string;
  name: { en: string; fa: string };
  sex: Sex;
  parents: [string | null, string | null];
  affected: boolean;
}

export function allowedGenotypes(affected: boolean, mode: InheritanceMode): string[] {
  if (mode === 'recessive') return affected ? ['aa'] : ['AA', 'Aa'];
  return affected ? ['AA', 'Aa'] : ['aa'];
}

function gametes(genotype: string): string[] {
  return [genotype[0] ?? 'a', genotype[1] ?? 'a'];
}

export function crossGenotypes(g1: string, g2: string): string[] {
  const out: string[] = [];
  for (const a of gametes(g1)) {
    for (const b of gametes(g2)) {
      out.push([a, b].sort((x, y) => (x === y ? 0 : x === 'A' ? -1 : 1)).join(''));
    }
  }
  return out;
}

export function isAffected(genotype: string, mode: InheritanceMode): boolean {
  return mode === 'recessive' ? genotype === 'aa' : genotype.includes('A');
}

export function inferGenotypes(
  people: PedigreePerson[],
  mode: InheritanceMode,
): Record<string, string[]> {
  const byId = new Map(people.map((p) => [p.id, p]));
  const possible = new Map<string, string[]>();
  for (const p of people) possible.set(p.id, allowedGenotypes(p.affected, mode));

  for (let pass = 0; pass < 4; pass++) {
    for (const p of people) {
      const [fatherId, motherId] = p.parents;
      const father = fatherId ? byId.get(fatherId) : undefined;
      const mother = motherId ? byId.get(motherId) : undefined;
      if (!father || !mother) continue;
      const fatherSet = possible.get(father.id) ?? [];
      const motherSet = possible.get(mother.id) ?? [];
      const fromParents = new Set<string>();
      for (const fg of fatherSet)
        for (const mg of motherSet) for (const cg of crossGenotypes(fg, mg)) fromParents.add(cg);
      const current = possible.get(p.id) ?? [];
      const narrowedChild = current.filter((g) => fromParents.has(g));
      if (narrowedChild.length) possible.set(p.id, narrowedChild);

      // If child is affected under a recessive model, both unaffected parents must be carriers.
      if (mode === 'recessive' && p.affected) {
        for (const parent of [father, mother]) {
          if (!parent.affected) {
            const set = (possible.get(parent.id) ?? []).filter((g) => g === 'Aa');
            if (set.length) possible.set(parent.id, set);
          }
        }
      }
      // Parent genotype must be able to produce the child's possible genotypes.
      const childSet = possible.get(p.id) ?? [];
      for (const parent of [father, mother]) {
        const own = possible.get(parent.id) ?? [];
        const other = possible.get(parent === father ? mother.id : father.id) ?? [];
        const ok = own.filter((g) =>
          childSet.some((cg) => other.some((og) => crossGenotypes(g, og).includes(cg))),
        );
        if (ok.length) possible.set(parent.id, ok);
      }
    }
  }
  const result: Record<string, string[]> = {};
  for (const p of people) result[p.id] = [...new Set(possible.get(p.id) ?? [])].sort();
  return result;
}

export function childRisk(
  motherGenotype: string,
  fatherGenotype: string,
  mode: InheritanceMode,
): number {
  const outcomes = crossGenotypes(motherGenotype, fatherGenotype);
  const affected = outcomes.filter((g) => isAffected(g, mode)).length;
  return outcomes.length === 0 ? 0 : affected / outcomes.length;
}

export function generationsOf(people: PedigreePerson[]): Record<string, number> {
  const byId = new Map(people.map((p) => [p.id, p]));
  const memo = new Map<string, number>();
  const visit = (id: string, stack: Set<string>): number => {
    if (memo.has(id)) return memo.get(id)!;
    if (stack.has(id)) return 0;
    stack.add(id);
    const p = byId.get(id);
    if (!p) return 0;
    const parentGens = p.parents.filter((x): x is string => Boolean(x)).map((x) => visit(x, stack));
    const gen = parentGens.length ? Math.max(...parentGens) + 1 : 0;
    memo.set(id, gen);
    return gen;
  };
  for (const p of people) visit(p.id, new Set());
  return Object.fromEntries(memo);
}
