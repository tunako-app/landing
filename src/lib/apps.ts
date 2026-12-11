import data from '../data/apps.json'

// src/data/apps.json is the single source of the app content on this page: it is rendered as is.
export type FamilyId = 'corail' | 'algue' | 'sable' | 'anemone'

export interface Family {
  label: string
  light: string
  dark: string
  hex: string
}

export interface TunakoApp {
  id: string
  name: string
  family: FamilyId
  replaces: string
  line: string
  scope: string[]
  mark: string
}

export const families = data.families as Record<FamilyId, Family>
export const apps = data.apps as TunakoApp[]
export const familyOrder: FamilyId[] = ['corail', 'algue', 'sable', 'anemone']

export const GITHUB_ORG = 'https://github.com/tunako-app'
export const repoUrl = (id: string) => `${GITHUB_ORG}/${id}`
export const PLATFORM_NOTE = 'the shared contracts, packages and dev stack'
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`

export const appsOfFamily = (family: FamilyId) => apps.filter((a) => a.family === family)
export const appById = (id: string) => apps.find((a) => a.id === id)
