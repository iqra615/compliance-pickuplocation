import { TransactionTypeEnum } from '@/utils/enums/enums'
import AllTranscationPage from '@/views/transactions'

const ReportableReceiveMoneyTransactionMainPage = () => {
  return <AllTranscationPage isReportableTransaction={true} transactionType={TransactionTypeEnum.RECEIVE_CASH} />
}

export default ReportableReceiveMoneyTransactionMainPage
