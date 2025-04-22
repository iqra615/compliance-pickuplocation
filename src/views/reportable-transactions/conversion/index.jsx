import { TransactionTypeEnum } from '@/utils/enums/enums'
import AllTranscationPage from '@/views/transactions'

const ReportableConversionTransactionMainPage = () => {
  return (
    <AllTranscationPage
      title={'Conversion'}
      isReportableTransaction={true}
      transactionType={TransactionTypeEnum.CONVERSION}
    />
  )
}

export default ReportableConversionTransactionMainPage
