'use client'

import { SearchBarProps } from '../types/weather'

// 도시 검색 입력 컴포넌트
export default function SearchBar ({
  city,
  onCityChange,
  onSearch,
  onClearAll
}: SearchBarProps) {
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onSearch()
    }
  }
  return (
    // 검색 영역 컨테이너: 중앙 정렬, 하단 여백
    <div className='flex items-center justify-center gap-2 mb-6'>
      {/* 도시 이름 입력 필드 */}
      <input
        type='text'
        placeholder='도시 이름을 입력하세요'
        value={city}
        onChange={e => onCityChange(e.target.value)} // 입력값 변경 시 부모 컴포넌트에 전달
        className='min-w-md p-2 rounded-md border-2 border-gray-800 focus:outline-none focus:ring-1 focus:ring-black text-black'
        onKeyPress={handleKeyPress}
      />
      {/* 검색 버튼 */}
      <button
        onClick={onSearch} // 클릭 시 부모 컴포넌트의 검색 함수 호출
        className='bg-green-700 text-white p-2 rounded-md border border-gray-800 hover:bg-green-800 transition-colors font-bold text-sm'
      >
        Search
      </button>
      {/* 전체 삭제 버튼 */}
      <button
        onClick={onClearAll} // 클릭 시 모든 도시 삭제
        className='bg-amber-400 text-white p-2 rounded-md border border-gray-800 hover:bg-amber-500 transition-colors font-bold text-sm'
      >
        CLEAR
      </button>
    </div>
  )
}
