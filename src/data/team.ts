import type { TeamMember } from '@/types'

// Committee slots. Fill in `name` when known; the card shows the position until then.
export const team: TeamMember[] = [
  { id: 'immediate-past-president', position: 'Immediate Past President', name: '' },
  { id: 'president', position: 'President', name: '' },
  { id: 'vice-president', position: 'Vice President', name: '' },
  { id: 'general-secretary', position: 'General Secretary', name: '' },
  { id: 'joint-secretary', position: 'Joint Secretary', name: '' },
  { id: 'treasurer', position: 'Treasurer', name: '' },
  ...Array.from({ length: 6 }, (_, i) => ({
    id: `executive-member-${i + 1}`,
    position: 'Executive Member',
    name: '',
  })),
]
