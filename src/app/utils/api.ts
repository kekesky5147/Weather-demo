"use client"

const API_KEY = process.env.NEXT_PUBLIC_WEATHER_API_KEY
const GEOCODING_API_URL = "https://api.openweathermap.org/geo/1.0/direct"
const WEATHER_API_URL = "https://api.openweathermap.org/data/2.5/weather"

export const searchCity = async (cityName: string) => {
  try {
    // API_KEY 확인
    if (!API_KEY) {
      throw new Error("API_KEY is not defined")
    }

    // API 호출
    const response = await fetch(
      `${GEOCODING_API_URL}?q=${cityName}&limit=5&appid=${API_KEY}`
    )
    // 응답확인
    if (!response.ok) {
      throw new Error("Failed to fetch city data")
    }
    const data = await response.json()
    // 도시를 찾지 못한 경우
    if (data.length === 0) {
      throw new Error("City not found")
    }
    // 첫번째 결과 반환
    const cityData = data[0]
    return {
      name: cityData.name,
      lat: cityData.lat,
      lon: cityData.lon,
      country: cityData.country,
    }
  } catch (error) {
    console.error("Error fetching city data:", error)
    throw error
  }
}

//현재 날씨 가져오기 함수
export const getWeather = async (lat: number, lon: number) => {
  try {
    // API_KEY 확인
    if (!API_KEY) {
      throw new Error("API_KEY is not defined")
    }
    // API 호출
    const response = await fetch(
      `${WEATHER_API_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
    )
    // 응답확인
    if (!response.ok) {
      throw new Error("Failed to fetch weather data")
    }
    const data = await response.json()
    return data
  } catch (error) {
    console.error("Error fetching weather data:", error)
    throw error
  }
}

// 통합 함수: 도시 이름으로 날씨 정보 가져오기
export const getWeatherByCityName = async (cityName: string) => {
  try {
    // 도시검색
    const cityData = await searchCity(cityName)
    // 날씨 데이터 가져오기
    const weatherData = await getWeather(cityData.lat, cityData.lon)
    return {
      city: cityData.name,
      weather: weatherData,
    }
  } catch (error) {
    console.error("Error fetching weather data:", error)
    throw error
  }
}

//********에러 핸들링
