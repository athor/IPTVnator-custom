// Only inspect the leading country, optionally after a regional marker.
const countryPrefix = /^[^\p{L}\p{N}]*(?:(?:EU|NA|EUROPE|NORTH AMERICA)[^\p{L}\p{N}]+)?(FRANCE|FRENCH|FRA|FR|UK|GBR?|UNITED KINGDOM|GREAT BRITAIN|USA?|UNITED STATES)(?![\p{L}\p{N}])/iu;

export function prioritizeCategories<T>(
    items: readonly T[],
    label: (item: T) => string | null | undefined,
    pinned?: (item: T) => boolean
): readonly T[] {
    const buckets: T[][] = [[], [], [], [], []];
    let last = 0;
    let ordered = true;
    for (const item of items) {
        const code = countryPrefix.exec(label(item) ?? '')?.[1].toUpperCase();
        const rank = pinned?.(item) ? 0
            : !code ? 4
            : code.startsWith('FR') ? 1
            : code.startsWith('US') || code === 'UNITED STATES' ? 3 : 2;
        if (rank < last) ordered = false;
        last = rank;
        buckets[rank].push(item);
    }
    return ordered ? items : buckets[0].concat(buckets[1], buckets[2], buckets[3], buckets[4]);
}
