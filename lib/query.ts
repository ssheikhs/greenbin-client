export type SearchParams = Promise<Record<string, string | string[] | undefined>>

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)

// turns ?sort=... into the API's sortBy/sortOrder
export const sortToQuery = (sort?: string) => {
  switch (sort) {
    case "oldest":
      return { sortBy: "createdAt", sortOrder: "asc" }
    case "pickup":
      return { sortBy: "pickup.preferredDate", sortOrder: "asc" }
    case "fee":
      return { sortBy: "estimatedFee", sortOrder: "desc" }
    default:
      return { sortBy: "createdAt", sortOrder: "desc" }
  }
}

// turns page search params into the API query (page, limit, search, filters, sort)
export const listQuery = async (searchParams: SearchParams, keys: string[] = [], limit = "10") => {
  const params = await searchParams
  const query: Record<string, string | undefined> = {
    page: first(params.page),
    limit,
    search: first(params.search),
    ...sortToQuery(first(params.sort)),
  }
  for (const key of keys) query[key] = first(params[key])
  return query
}

// simple sort for other tables (?sort=newest|oldest|name)
export const simpleSort = (sort?: string | string[]) => {
  switch (first(sort)) {
    case "oldest":
      return { sortBy: "createdAt", sortOrder: "asc" }
    case "name":
      return { sortBy: "name", sortOrder: "asc" }
    default:
      return { sortBy: "createdAt", sortOrder: "desc" }
  }
}
