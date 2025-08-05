'use client'

// WeatherCard 컴포넌트 import
import WeatherCard from './WeatherCard'
import { WeatherCardListProps } from '../types/weather'

// 도시 카드 목록을 렌더링하는 컴포넌트
export default function WeatherCardList ({
  cities,
  backgroundColors,
  deleteCity,
  weatherDataMap,
  loadingMap
}: WeatherCardListProps) {
  return (
    // 카드 목록 컨테이너: 세로 배치, 간격, 최대 너비, 중앙 정렬
    <div className='flex flex-col gap-4 w-full mt-8 max-w-2xl mx-auto'>
      {/* 도시 목록을 map으로 순회하며 WeatherCard 컴포넌트 생성 */}
      {cities.map((cityName, index) => (
        <WeatherCard
          key={index} // React key prop (배열 렌더링 시 필요)
          city={cityName} // 도시 이름 (cityName -> city로 변경)
          backgroundColor={backgroundColors[index % backgroundColors.length]} // 순환 배경색 적용
          onDelete={deleteCity} // 삭제 함수 전달 (deleteCity -> onDelete로 변경)
          weatherData={weatherDataMap?.[cityName]} // 날씨 데이터 전달
          isLoading={loadingMap?.[cityName]} // 로딩 상태 전달
        />
      ))}
    </div>
  )
}
