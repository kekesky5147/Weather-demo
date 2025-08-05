"use client"

// 로컬 스토리지 관련 유틸리티 함수들
// 도시 목록을 브라우저의 로컬 스토리지에 저장하고 불러오는 기능

// 도시 목록을 로컬 스토리지에 저장하는 함수
const saveCitiesToLocalStorage = (cities: string[]) => {
  try {
    // 도시 배열을 JSON 문자열로 변환하여 로컬 스토리지에 저장
    localStorage.setItem("weatherCities", JSON.stringify(cities))
  } catch (error) {
    // 저장 실패 시 콘솔에 에러 출력
    console.error("도시 목록 저장 실패:", error)
  }
}

// 로컬 스토리지에서 도시 목록을 불러오는 함수
const getCitiesFromLocalStorage = () => {
  try {
    // 로컬 스토리지에서 저장된 도시 목록 가져오기
    const cities = localStorage.getItem("weatherCities")
    // 데이터가 있으면 JSON 파싱, 없으면 빈 배열 반환
    return cities ? JSON.parse(cities) : []
  } catch (error) {
    // 불러오기 실패 시 콘솔에 에러 출력하고 빈 배열 반환
    console.error("도시 목록 불러오기 실패:", error)
    return []
  }
}

// 특정 도시를 로컬 스토리지에서 삭제하는 함수
const deleteCitiesFromLocalStorage = (city: string) => {
  try {
    // 현재 저장된 도시 목록 불러오기
    const cities = getCitiesFromLocalStorage()
    // 삭제할 도시를 제외한 새로운 배열 생성
    const updatedCities = cities.filter((c: string) => c !== city)
    // 업데이트된 도시 목록을 다시 저장
    saveCitiesToLocalStorage(updatedCities)
  } catch (error) {
    // 삭제 실패 시 콘솔에 에러 출력
    console.error("도시 삭제 실패:", error)
  }
}

// 함수들을 외부에서 사용할 수 있도록 export
export {
  saveCitiesToLocalStorage,
  getCitiesFromLocalStorage,
  deleteCitiesFromLocalStorage,
}
