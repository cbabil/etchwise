import { translate } from '@/i18n'
import { OVERLAY, withOverlay } from '@/i18n/overlay'
import {
  DISK_CONTEXT,
  errorParts,
  layoutError,
  SERVER,
  withPreset,
} from '@/wizard/steps/disk/layout'
import { translations } from '@/wizard/steps/LanguageSelectionStep'

describe('Etchwise translation overlay', () => {
  it('translates every overlay string in every non-English language the app offers', () => {
    const languages = translations()
      .map((t) => t.code)
      .filter((code) => !code.startsWith('en'))
    expect(languages.length).toBeGreaterThan(0)
    const sources = Object.values(OVERLAY).flatMap((catalogue) =>
      Object.entries(catalogue).flatMap(([context, entries]) =>
        Object.keys(entries).map((source) => [context, source] as const),
      ),
    )
    const missing = languages.flatMap((lang) =>
      sources
        .filter(([context, source]) => !OVERLAY[lang]?.[context]?.[source])
        .map(([context, source]) => `${lang}: ${context} / ${source}`),
    )
    expect([...new Set(missing)]).toEqual([])
  })

  it('adds to the upstream catalogue without losing its entries', () => {
    const merged = withOverlay('de', { DeviceSelectionStep: { Next: 'Weiter' }, Other: { a: 'b' } })
    expect(merged.DeviceSelectionStep).toMatchObject({
      Next: 'Weiter',
      'Select your device': 'Wählen Sie Ihr Gerät aus',
    })
    expect(merged.Other).toEqual({ a: 'b' })
    expect(withOverlay('xx', { C: { a: 'b' } })).toEqual({ C: { a: 'b' } })
  })

  it('has the Disk layout step, with the folders its messages name', () => {
    const fr = withOverlay('fr', {})
    const say = (error: string) => {
      const [source, ...names] = errorParts(error)
      return translate(fr, DISK_CONTEXT, source, names)
    }
    const custom = withPreset(SERVER, 'custom')
    const system = say(
      layoutError({ ...custom, volumes: [{ mount: '/etc', size: '1', rest: false }] }),
    )
    expect(system).toContain('/etc')
    expect(system).not.toContain('stays on')
    const small = say(layoutError({ ...custom, root: '3' }))
    expect(small).not.toBe('The root needs at least 4 GiB.')
    expect(small).toContain('4 GiB')
    expect(translate(fr, 'WizardContainer', 'Disk layout')).not.toBe('Disk layout')
  })
})
