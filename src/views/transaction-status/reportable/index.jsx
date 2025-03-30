import { TransactionTypeEnum } from '@/utils/enums/enums'
import AllTranscationPage from '@/views/transactions'

const ReportableTransactionMainPage = () => {
  return <AllTranscationPage isReportableTransaction={true} />
}

export default ReportableTransactionMainPage
