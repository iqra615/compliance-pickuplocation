import { TransactionTypeEnum } from '@/utils/enums/enums'
import AllTranscationPage from '@/views/transactions'

const ConversionTransactionMainPage = () => {
  return <AllTranscationPage transactionType={TransactionTypeEnum.CONVERSION} />
}

export default ConversionTransactionMainPage
