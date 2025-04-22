import { TransactionTypeEnum } from '@/utils/enums/enums'
import AllTranscationPage from '@/views/transactions'

const AllReportableTransactionMainPage = () => {
  return <AllTranscationPage title={'All'} isReportableTransaction={true} />
}

export default AllReportableTransactionMainPage
