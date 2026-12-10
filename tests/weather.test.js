import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describeCode, iconFor, formatTemp } from '../src/weather.js'

const codes = JSON.parse(readFileSync(resolve(process.cwd(), 'public/dataset/weather_codes.json'), 'utf8'))

describe('weather', () => {
  it('подписывает код через weather_codes.json', () => {
    expect(describeCode(61, codes)).toEqual({ text: 'Дождь', icon: 'rain' })
    expect(describeCode(0, codes).text).toBe('Ясно')
  })
  it('для неизвестного кода даёт запасную подпись', () => {
    expect(describeCode(99, codes).text).toBe('Код погоды 99')
  })
  it('выбирает значок по коду', () => {
    expect([iconFor(1), iconFor(2), iconFor(3), iconFor(80)]).toEqual(['clear', 'partly', 'cloud', 'rain'])
  })
  it('округляет температуру и использует настоящий минус', () => {
    expect(formatTemp(12.4)).toBe('12°')
    expect(formatTemp(-3.6)).toBe('−4°')
  })
})
