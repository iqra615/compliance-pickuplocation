import { getAllMarketplaceReportableConversionListAction } from '@/redux/marketplace/action'
import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'

const useTransactionData = () => {
  const dispatch = useDispatch()
  const [searchText, setSearchText] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const [transactionData, setTransactionData] = useState([])
  const [totalRecords, setTotalRecords] = useState(0)
  const [pagination, setPagination] = useState({
    pageNumber: 1,
    pageSize: 10
  })

  const fetchData = async (text = '', pagination) => {
    setIsLoading(true)
    const { pageNumber, pageSize } = pagination

    const payload = {
      pageNumber: pageNumber,
      pageSize,
      search: text
    }
    if (!payload.search) {
      delete payload.search
    }
    let response = null
    response = await dispatch(getAllMarketplaceReportableConversionListAction({ requestObj: payload }))
    if (response?.payload?.status == 200) {
      const { content, totalElements } = response?.payload?.data
      setTransactionData(prev => [...content])
      setTotalRecords(totalElements)
    }
    setIsLoading(false)
  }

  useEffect(() => {
    fetchData(searchText, pagination)
  }, [searchText, pagination])

  return {
    transactionData,
    pagination,
    setPagination,
    totalRecords,
    fetchData
  }
}
export default useTransactionData
