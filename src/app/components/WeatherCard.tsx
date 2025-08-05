'use client'

import { WeatherCardProps } from '../types/weather'
import Image from 'next/image'

export default function WeatherCard ({
  city,
  backgroundColor,
  onDelete,
  weatherData,
  isLoading
}: WeatherCardProps) {
  // 날씨 아이콘 URL 생성 함수
  const getWeatherIconUrl = (iconCode: string) => {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`
  }

  // 온도 포맷팅 함수 (소수점 제거)
  const formatTemperature = (temp: number) => {
    return Math.round(temp)
  }

  return (
    <div
      className={`w-full p-6 rounded-xl shadow-lg border-2 border-gray-900 hover:shadow-xl transition-shadow ${backgroundColor}`}
    >
      <div className='flex justify-between items-start mb-4'>
        <h3 className='text-xl font-bold text-gray-800'>{city}</h3>
        <button
          onClick={() => onDelete(city)}
          className='text-red-600 hover:text-red-800 font-bold text-sm px-2 py-1 rounded hover:bg-red-100 transition-colors'
        >
          삭제
        </button>
      </div>

      {isLoading ? (
        // 로딩 상태 표시
        <div className='text-center py-8'>
          <div className='animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2'></div>
          <p className='text-gray-600'>날씨 정보를 가져오는 중...</p>
        </div>
      ) : weatherData ? (
        // 날씨 데이터 표시
        <div className='space-y-4'>
          {/* 현재 온도 */}
          <div className='text-center'>
            <div className='text-4xl font-bold text-gray-800'>
              {formatTemperature(weatherData.main.temp)}°C
            </div>
            <div className='text-sm text-gray-600'>
              체감 온도: {formatTemperature(weatherData.main.feels_like)}°C
            </div>
          </div>

          {/* 날씨 아이콘 및 설명 */}
          <div className='flex items-center justify-center space-x-4'>
            <Image
              src={getWeatherIconUrl(weatherData.weather[0].icon)}
              alt={weatherData.weather[0].description}
              width={64}
              height={64}
              className='w-16 h-16'
            />
            <div className='text-center'>
              <p className='text-lg font-semibold text-gray-700 capitalize'>
                {weatherData.weather[0].description}
              </p>
              <p className='text-sm text-gray-600'>
                습도: {weatherData.main.humidity}%
              </p>
            </div>
          </div>

          {/* 추가 날씨 정보 */}
          <div className='grid grid-cols-2 gap-4 text-sm'>
            <div className='text-center'>
              <p className='text-gray-600'>최고</p>
              <p className='font-semibold text-gray-800'>
                {formatTemperature(weatherData.main.temp_max)}°C
              </p>
            </div>
            <div className='text-center'>
              <p className='text-gray-600'>최저</p>
              <p className='font-semibold text-gray-800'>
                {formatTemperature(weatherData.main.temp_min)}°C
              </p>
            </div>
          </div>
        </div>
      ) : (
        // 날씨 데이터가 없는 경우
        <div className='text-center py-8'>
          <p className='text-gray-500'>날씨 정보를 불러올 수 없습니다.</p>
        </div>
      )}
    </div>
  )
}
