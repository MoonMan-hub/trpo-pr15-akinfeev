# Практическая работа №15. Vue: погодный менеджер (Open-Meteo)

Дисциплина «Технологии разработки программного обеспечения». Приложение «Метеосводка»: выбор города из `cities.csv`, запрос к Open-Meteo, текущая погода и прогноз на 5 дней, состояния loading, error и empty, кнопка обновления с временем последней загрузки и демо-режим на `mock_forecast.json`. Стек: Vue 3 (Composition API, `script setup`), Vite, Vitest, ESLint.

## Запуск с нуля
Нужны Node.js 18+ и npm. Для режима «Онлайн» нужен интернет, для «Демо» не нужен.

```bash
git clone <ссылка-на-репозиторий>
cd trpo-pr15-student
npm install
npm run dev        # разработка
npm test           # автоматические проверки
npm run lint       # статический анализ
npm run build      # production-сборка
npm run preview    # просмотр сборки
```

## Структура
```
public/dataset/      cities.csv, weather_codes.json, api_fields.json, mock_forecast.json
src/api.js           чтение dataset и fetch к Open-Meteo (response.ok до разбора JSON)
src/forecast.js      buildForecastUrl, normalizeForecast, ForecastError (чистая логика)
src/weather.js       подписи и значки по weather_code, форматирование
src/composables/     useReference (справочники), useWeather (data, loading, error, load)
src/components/      CitySelector, CurrentWeather, ForecastList, WeatherIcon, RefreshBar
tests/               11 проверок
```

## Как используется dataset
- `cities.csv`: список в `CitySelector`; широта, долгота и часовой пояс уходят в запрос. Координат в компонентах нет.
- `api_fields.json`: значения параметров `current` и `daily` в URL. Лишние поля не запрашиваются.
- `weather_codes.json`: подпись погоды в `CurrentWeather` и `ForecastList` через единственную функцию `describeCode`. Для кода, которого нет в таблице, выводится «Код погоды N».
- `mock_forecast.json`: источник данных в режиме «Демо» (проверка без сети, защита при недоступном API).

## Запрос к API (Network)
Пример URL без секретов (ключ API не нужен):

```
https://api.open-meteo.com/v1/forecast?latitude=55.7558&longitude=37.6176&current=temperature_2m%2Cweather_code%2Cwind_speed_10m&daily=weather_code%2Ctemperature_2m_max%2Ctemperature_2m_min&timezone=Europe%2FMoscow&forecast_days=5
```

| Параметр | Значение | Откуда |
| --- | --- | --- |
| latitude, longitude | координаты города | `cities.csv` |
| current | `temperature_2m,weather_code,wind_speed_10m` | `api_fields.json` |
| daily | `weather_code,temperature_2m_max,temperature_2m_min` | `api_fields.json` |
| timezone | часовой пояс города | `cities.csv` |
| forecast_days | 5 | константа в `buildForecastUrl` |

Используемая часть ответа (остальное приложение игнорирует):

```json
{
  "current": { "temperature_2m": 12.4, "weather_code": 3, "wind_speed_10m": 4.8 },
  "daily": {
    "time": ["2026-09-16"], "temperature_2m_max": [15],
    "temperature_2m_min": [7], "weather_code": [3]
  }
}
```
Скорость ветра приходит в км/ч (единица по умолчанию в Open-Meteo). Проверка в DevTools: вкладка Network, фильтр Fetch/XHR, выбрать город и найти запрос `forecast?...` со статусом 200.

## Состояния и ошибки
| Ситуация | Что видит пользователь |
| --- | --- |
| Город не выбран | «Выберите город в списке слева.» |
| Идёт запрос | «Загружаем прогноз…», кнопка «Обновить» заблокирована, повторный запуск той же операции не выполняется |
| Нет сети | «Нет связи с Open-Meteo…» (`ForecastError`, kind `network`) |
| HTTP-ошибка | «Сервер Open-Meteo ответил ошибкой HTTP N.» (kind `http`) |
| Неожиданная структура ответа | «Ответ сервера имеет неожиданную структуру…» (kind `format`) |
| Не загрузились справочники | сообщение о файле dataset, который не прочитался |

При смене города во время запроса прежний запрос отменяется (`AbortController`), чтобы старый ответ не затёр новый.

Как проверить вручную: режим «Онлайн» при выключенном интернете даёт сетевую ошибку; «Демо» работает без сети; без выбранного города доступно состояние empty.

## Что изменилось после шага 12
Добавлен `RefreshBar`: кнопка «Обновить» вызывает `load()` композабла, время последнего успешного обновления хранится в `updatedAt` и меняется только при успешном ответе, так что при ошибке видно, когда данные были актуальны в последний раз.

## Проверки
- `npm test`: URL и параметры, `normalizeForecast` на `mock_forecast.json` и на битых структурах, подписи кодов, `useWeather` (демо, сетевая ошибка, неверный формат, защита от повторного запуска), `CitySelector`.
- `npm run lint`: ESLint, одно исключение для имени корневого компонента `App`.
- `npm run build`: production-сборка Vite.

## Проверка перед сдачей
- [ ] `npm install`, `npm run build` и `npm test` проходят на вашем компьютере
- [ ] в Console нет ошибок в режимах «Онлайн» и «Демо»
- [ ] в Network виден запрос с координатами выбранного города
