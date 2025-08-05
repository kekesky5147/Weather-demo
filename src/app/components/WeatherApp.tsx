'use client'

// React Hooks import
import { useState, useEffect } from 'react'
// 컴포넌트들 import
import SearchBar from './SearchBar'
import WeatherCardList from './WeatherCardList'
// 로컬 스토리지 관련 함수들 import
import {
  saveCitiesToLocalStorage,
  getCitiesFromLocalStorage,
  deleteCitiesFromLocalStorage
} from '../utils/localStorage'
// API 테스트용 import (나중에 공부용)
// import { getWeatherByCityName } from '../utils/api'
// API 관련 함수들 import (추가)
import { getWeatherByCityName } from '../utils/api'
// 타입 정의 import (추가)
import { WeatherData } from '../types/weather'

export default function WeatherApp () {
  // 현재 입력 중인 도시 이름 상태
  const [city, setCity] = useState('')
  // 저장된 도시 목록 상태
  const [cities, setCities] = useState<string[]>([])
  const [weatherDataMap, setWeatherDataMap] = useState<
    Record<string, WeatherData>
  >({})
  // 로딩 상태 (도시별 로딩 상태) - 추가
  const [loadingMap, setLoadingMap] = useState<Record<string, boolean>>({})

  // 도시 삭제 함수: 특정 도시를 목록에서 제거하고 로컬 스토리지 업데이트
  const deleteCity = (city: string) => {
    // 현재 도시 목록에서 삭제할 도시를 필터링
    setCities(cities.filter(c => c !== city))
    // 로컬 스토리지에서도 해당 도시 삭제
    deleteCitiesFromLocalStorage(city)
    // 날씨 데이터에서도 해당 도시 제거 (추가)
    setWeatherDataMap(prev => {
      const newMap = { ...prev }
      delete newMap[city]
      return newMap
    })
    // 로딩 상태에서도 해당 도시 제거 (추가)
    setLoadingMap(prev => {
      const newMap = { ...prev }
      delete newMap[city]
      return newMap
    })
  }

  // 전체 도시 삭제 함수: 모든 도시를 목록에서 제거하고 로컬 스토리지 초기화
  const clearAllCities = () => {
    // 도시 목록 초기화
    setCities([])
    // 로컬 스토리지에서 모든 도시 삭제
    localStorage.removeItem('weatherCities')
  }

  // 컴포넌트 마운트 시 로컬 스토리지에서 저장된 도시 목록 불러오기
  useEffect(() => {
    const savedCities = getCitiesFromLocalStorage()
    if (savedCities.length > 0) {
      setCities(savedCities)
    }
  }, []) // 빈 배열로 초기 로딩 시에만 실행

  // 각 도시 카드의 배경색 배열 (5개 도시에 대해 순환 적용)
  const backgroundColors = [
    'bg-orange-200', // 주황색
    'bg-green-300', // 초록색
    'bg-blue-200', // 파란색
    'bg-fuchsia-300', // 자홍색
    'bg-amber-300' // 황색
  ]

  const fetchWeatherData = async (cityName: string) => {
    try {
      // 로딩 상태 시작
      setLoadingMap(prev => ({ ...prev, [cityName]: true }))

      // API 호출
      const result = await getWeatherByCityName(cityName)

      // 날씨 데이터 저장
      setWeatherDataMap(prev => ({
        ...prev,
        [cityName]: result.weather
      }))
    } catch (error) {
      console.error(`${cityName} 날씨 정보 가져오기 실패:`, error)
      alert(`${cityName}의 날씨 정보를 가져올 수 없습니다.`)
    } finally {
      // 로딩 상태 종료
      setLoadingMap(prev => ({ ...prev, [cityName]: false }))
    }
  }

  // API 테스트 함수 (나중에 공부용)
  // const testAPI = async () => {
  //   try {
  //     console.log('🌤️ API 테스트 시작...')
  //     const result = await getWeatherByCityName('Seoul')
  //     console.log('✅ API 테스트 성공!', result)
  //     alert('API 테스트 성공! 콘솔을 확인하세요.')
  //   } catch (error) {
  //     console.error('❌ API 테스트 실패:', error)
  //     alert('API 테스트 실패! 콘솔을 확인하세요.')
  //   }
  // }

  // 도시 검색 및 추가 함수
  const handleSearch = async () => {
    // 입력값이 비어있으면 함수 종료
    if (city.trim() === '') return
    // 이미 존재하는 도시면 함수 종료
    if (cities.includes(city.trim())) return
    // 최대 5개 도시 제한 확인
    if (cities.length >= 5) {
      alert('최대 5개의 도시만 추가할 수 있습니다.')
      return
    }

    const newCities = [...cities, city.trim()].slice(-5)
    setCities(newCities)
    saveCitiesToLocalStorage(newCities)
    setCity('')

    // 새로 추가된 도시의 날씨 정보 가져오기 (추가)
    await fetchWeatherData(city.trim())
  }
  return (
    // 메인 컨테이너: 전체 화면 높이, 빨간 배경
    <div className='bg-red-200 flex flex-col items-center justify-start gap-4 h-screen pt-2'>
      {/* 날씨 앱 메인 컨테이너: 둥근 모서리, 테두리, 크기 설정 */}
      <div className='mt-5 h-[900px] w-[800px] rounded-3xl border-4 border-black p-6 bg-amber-100'>
        {/* 앱 제목 */}
        <h1 className='p-5 mb-2 flex items-center justify-center text-center text-2xl font-bold text-black'>
          W o r l d W i d e W e a t h e r
        </h1>
        {/* 검색 바 컴포넌트: 도시 입력 및 검색 기능 */}
        <SearchBar
          city={city}
          onCityChange={setCity}
          onSearch={handleSearch}
          onClearAll={clearAllCities}
        />

        {/* API 테스트 버튼 (나중에 공부용) */}
        {/* <div className='flex justify-center mb-4'>
          <button
            onClick={testAPI}
            className='bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors'
          >
            API 테스트
          </button>
        </div> */}

        {/* 도시 카드 목록 컴포넌트: 저장된 도시들을 카드 형태로 표시 */}
        <WeatherCardList
          cities={cities}
          backgroundColors={backgroundColors}
          deleteCity={deleteCity}
          weatherDataMap={weatherDataMap} // 추가
          loadingMap={loadingMap} // 추가
        />
      </div>
    </div>
  )
}
