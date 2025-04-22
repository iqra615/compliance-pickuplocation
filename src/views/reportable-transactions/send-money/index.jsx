import { TransactionTypeEnum } from '@/utils/enums/enums'
import AllTranscationPage from '@/views/transactions'

const ReportableSendMoneyTransactionMainPage = () => {
  return (
    <AllTranscationPage
      title={'Send Money'}
      isReportableTransaction={true}
      transactionType={TransactionTypeEnum.SEND_MONEY}
    />
  )
}

export default ReportableSendMoneyTransactionMainPage
