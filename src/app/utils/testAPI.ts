"use client"

import { getWeatherByCityName } from "./api"

// API 테스트 함수
export const testWeatherAPI = async (cityName: string) => {
  try {
    console.log(`🌍 ${cityName} 날씨 정보 가져오는 중...`)

    const result = await getWeatherByCityName(cityName)

    console.log("✅ API 테스트 성공!")
    console.log("도시 정보:", result.city)
    console.log("날씨 정보:", result.weather)

    return result
  } catch (error) {
    console.error("❌ API 테스트 실패:", error)
    throw error
  }
}

// 브라우저 콘솔에서 테스트할 수 있는 함수
export const runApiTest = () => {
  // 테스트할 도시들
  const testCities = ["Seoul", "Tokyo", "London"]

  testCities.forEach(async (city) => {
    try {
      await testWeatherAPI(city)
    } catch (error) {
      console.error(`${city} 테스트 실패:`, error)
    }
  })
}
