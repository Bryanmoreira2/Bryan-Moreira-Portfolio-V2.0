import { createClient } from "@sanity/client"

export const client = createClient({
  projectId: "io9r7iks",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: true,
})