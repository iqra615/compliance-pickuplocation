import { TransactionTypeEnum } from '@/utils/enums/enums'
import AllTranscationPage from '@/views/transactions'

const ReportableSendMoneyTransactionMainPage = () => {
  return <AllTranscationPage isReportableTransaction={true} transactionType={TransactionTypeEnum.SEND_MONEY} />
}

export default ReportableSendMoneyTransactionMainPage
