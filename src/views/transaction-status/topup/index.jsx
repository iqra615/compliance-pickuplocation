import { TransactionTypeEnum } from '@/utils/enums/enums'
import AllTranscationPage from '@/views/transactions'

const TopupTransactionMainPage = () => {
  return <AllTranscationPage transactionType={TransactionTypeEnum.TOP_UP_PAYMENT} />
}

export default TopupTransactionMainPage
