import { errorParts } from '@/wizard/steps/disk/layout'

describe('Kura disk layout messages', () => {
  it('splits a message that names folders into its sentence and the names, for translation', () => {
    expect(errorParts('/etc stays on the system disk.')).toEqual([
      '%1 stays on the system disk.',
      '/etc',
    ])
    expect(errorParts('/a/b and /a-b would share a volume name.')).toEqual([
      '%1 and %2 would share a volume name.',
      '/a/b',
      '/a-b',
    ])
    expect(errorParts('The root needs at least 4 GiB.')).toEqual(['The root needs at least 4 GiB.'])
    expect(errorParts("/swap would share the swap volume's name.")).toEqual([
      "/swap would share the swap volume's name.",
    ])
  })
})
