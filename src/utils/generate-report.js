import jsPDF from 'jspdf'
import 'jspdf-autotable'
import * as XLSX from 'xlsx'

export const exportToExcel = (data, title) => {
  const ws = XLSX.utils.json_to_sheet(data)

  // Set column width (increase or auto)
  const columnWidth = Array.from({ length: data.length }, () => ({ wch: 20 }))
  ws['!cols'] = columnWidth // Apply the column widths

  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, `${title}`)
  XLSX.writeFile(wb, `${title}.xlsx`)
}

export function exportToPdf(tableColumn, data, title, bLogo, bName) {
  const doc = new jsPDF({
    orientation: 'landscape'
  })
  //   const formattedDate = moment().format('LLL')
  //   const curYear = moment().year()
  const pageWidth = doc.internal.pageSize.getWidth()

  // Set font size and center-align the report title
  doc.setFontSize(18)
  doc.text(`${title} Report`, pageWidth / 2, 18, { align: 'center' })

  // Center-align the business name
  doc.setFontSize(22)
  doc.text(bName, pageWidth / 2, 10, { align: 'center' })

  // Set font size and align date text to the right
  doc.setFontSize(9)
  //   doc.text('Generated on: ' + formattedDate, pageWidth - 14, 24, { align: 'right' })

  doc.autoTable({
    head: [tableColumn],
    body: data,
    theme: 'striped',
    startY: 25,
    headStyles: {
      fillColor: [255, 0, 0], // Red background color for the table header
      textColor: [255, 255, 255], // White text for contrast
      fontStyle: 'bold' // Bold header text
    }
  })

  // Add footer at the bottom of each page

  const bLogoFooter = ''
  const pageCount = doc.internal.getNumberOfPages()
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i)
    doc.setFontSize(10)
    doc.text(`Page ${i} of ${pageCount}`, doc.internal.pageSize.width - 25, doc.internal.pageSize.height - 7) // Page number on right

    const gap = 5
    const logoX = 10
    const textX = logoX + 7 + gap

    // doc.addImage(bLogoFooter, logoX, doc.internal.pageSize.height - 14, 10, 10) // Logo on left
    doc.text(`Orbitmoney`, textX, doc.internal.pageSize.height - 7) // Footer text aligned with logo
  }

  if (/[sxz]$|sh$|ch$/.test(title)) {
    doc.save(`${title}.pdf`)
  } else {
    doc.save(`${title}.pdf`)
  }
}
