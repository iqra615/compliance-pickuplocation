import { TransactionTypeEnum } from '@/utils/enums/enums'
import AllTranscationPage from '@/views/transactions'

const SendMoneyTransactionMainPage = () => {
  return <AllTranscationPage transactionType={TransactionTypeEnum.SEND_BANK_TRANSFER} />
}

export default SendMoneyTransactionMainPage
