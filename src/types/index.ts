export type EventCategory = 'Culture' | 'Technology' | 'Environment' | 'Education' | 'Community'

export interface GalleryEvent {
  id: number
  title: string
  date: string
  category: EventCategory
}

export interface TeamMember {
  id: string
  /** Committee position, e.g. "President". */
  position: string
  /** Person's name; leave empty until the slot is filled. */
  name: string
  /** Optional short bio (not shown yet). */
  bio?: string
}

export interface ProgramRecord {
  id: string
  date: string
  title: string
  location: string
  impact: string
  description: string
}

export interface Stat {
  value: string
  label: string
}

export interface ContactPayload {
  name: string
  email: string
  message: string
}
