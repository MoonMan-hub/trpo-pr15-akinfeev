import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import CitySelector from '../src/components/CitySelector.vue'

const cities = [
  { name: 'Москва', latitude: 55.7558, longitude: 37.6176, timezone: 'Europe/Moscow' },
  { name: 'Сочи', latitude: 43.6028, longitude: 39.7342, timezone: 'Europe/Moscow' }
]

describe('CitySelector', () => {
  it('передаёт выбранный город с координатами родителю', async () => {
    const wrapper = mount(CitySelector, { props: { cities } })
    await wrapper.findAll('button')[1].trigger('click')
    expect(wrapper.emitted('select')[0][0]).toEqual(cities[1])
  })
  it('отмечает выбранный город', () => {
    const wrapper = mount(CitySelector, { props: { cities, selectedName: 'Сочи' } })
    expect(wrapper.findAll('button')[1].attributes('aria-pressed')).toBe('true')
  })
})
