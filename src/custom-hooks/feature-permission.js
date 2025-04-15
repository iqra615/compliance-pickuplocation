import { useSelector } from 'react-redux'

// Custom hook for checking permissions
const useUserPermissionByFeatureEnum = feature => {
  const { userInfo } = useSelector(state => state.authUser)

  return userInfo?.compliance?.category?.includes(feature)
}

export default useUserPermissionByFeatureEnum
