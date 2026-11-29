import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import AbBouton from './AbBouton.vue'

describe('AbBouton', () => {
  it('affiche son contenu et la variante primaire par défaut', () => {
    const bouton = mount(AbBouton, { slots: { default: 'Envoyer' } })
    expect(bouton.text()).toBe('Envoyer')
    expect(bouton.classes()).toContain('ab-bouton--primaire')
    expect(bouton.attributes('type')).toBe('button')
  })

  it('émet click quand on clique', async () => {
    const bouton = mount(AbBouton)
    await bouton.trigger('click')
    expect(bouton.emitted('click')).toHaveLength(1)
  })

  it("n'émet rien quand il est désactivé", async () => {
    const bouton = mount(AbBouton, { props: { desactive: true } })
    await bouton.trigger('click')
    expect(bouton.emitted('click')).toBeUndefined()
  })
})
