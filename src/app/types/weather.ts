// 공통 타입 정의
export interface City {
  id: string
  name: string
}

// 컴포넌트 Props 타입들
export interface SearchBarProps {
  city: string
  onCityChange: (city: string) => void
  onSearch: () => void
  onClearAll: () => void
}

export interface WeatherCardProps {
  city: string
  backgroundColor: string
  onDelete: (city: string) => void
  weatherData?: WeatherData
  isLoading?: boolean
}

export interface WeatherCardListProps {
  cities: string[]
  backgroundColors: string[]
  deleteCity: (city: string) => void
  weatherDataMap?: Record<string, WeatherData> // 추가
  loadingMap?: Record<string, boolean> // 추가
}

// API 응답 타입들 (파일 맨 끝에 추가)
export interface GeocodingResponse {
  name: string
  lat: number
  lon: number
  country: string
  state?: string
}

export interface WeatherData {
  name: string
  main: {
    temp: number
    feels_like: number
    humidity: number
    pressure: number
    temp_min: number
    temp_max: number
  }
  weather: Array<{
    id: number
    main: string
    description: string
    icon: string
  }>
  wind: {
    speed: number
    deg: number
  }
  sys: {
    country: string
    sunrise: number
    sunset: number
  }
  dt: number
}

export interface WeatherApiResponse {
  city: GeocodingResponse
  weather: WeatherData
}

// 에러 타입
export interface ApiError {
  message: string
  code?: string
}
