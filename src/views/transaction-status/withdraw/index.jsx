import { TransactionTypeEnum } from '@/utils/enums/enums'
import AllTranscationPage from '@/views/transactions'

const WithdrawTransactionMainPage = () => {
  return <AllTranscationPage transactionType={TransactionTypeEnum.WITHDRAW_PAYMENT} />
}

export default WithdrawTransactionMainPage
