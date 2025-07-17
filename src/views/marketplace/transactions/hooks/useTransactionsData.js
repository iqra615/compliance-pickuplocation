import { useState } from 'react'
import { useDispatch } from 'react-redux'

const useTransactionData = ({}) => {
  const dispatch = useDispatch()
  const [searchText, setSearchText] = useState('')

  const [filterSelection, setFilterSelection] = useState({
    fromDate: null,
    toDate: null,
    text: ''
  })

  const [transactionData, setTransactionData] = useState([])
  const [totalRecords, setTotalRecords] = useState(0)
  const [pagination, setPagination] = useState({
    pageNumber: 1,
    pageSize: 10
  })

  const fetchData = async (text = '', filterSelection = {}, pagination) => {
    setIsLoading(true)
    const { pageNumber, pageSize } = pagination

    const payload = {
      page: pageNumber,
      pageSize,
      text
    }

    let response = null
    response = requesterId
      ? await dispatch(getAllTransactionByRequesterAction({ requestObj: { ...payload, requesterId } }))
      : await dispatch(getAllTransactionAction({ requestObj: payload }))
    if (response?.payload?.status == 200) {
      const { records, totalRecords } = response?.payload?.data
      setTransactionData(prev => [...records])
      setTotalRecords(totalRecords)
    }
    setIsLoading(false)
    setIsSearchLoading(false)
  }

  return {
    transactionData,
    pagination,
    setPagination,
    totalRecords,
    fetchData
  }
}
export default useTransactionData
