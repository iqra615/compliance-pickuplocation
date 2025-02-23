import { TransactionTypeEnum } from '@/utils/enums/enums'
import AllTranscationPage from '@/views/transactions'

const SendMoneyTransactionMainPage = () => {
  return <AllTranscationPage transactionType={TransactionTypeEnum.SEND_MONEY} />
}

export default SendMoneyTransactionMainPage
