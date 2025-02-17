import { TransactionTypeEnum } from '@/utils/enums/enums'
import AllTranscationPage from '@/views/transactions'

const ReceiveMoneyTransactionMainPage = () => {
  return <AllTranscationPage transactionType={TransactionTypeEnum.RECEIVE_CASH} />
}

export default ReceiveMoneyTransactionMainPage
