{{--
    Wrapper used by SellPosController@downloadQuotationPdf. Reuses the same
    design template as invoices — $receipt_details->invoice_heading already
    reflects the quotation/proforma heading via getReceiptDetails(), and the
    design templates are shared between invoices and quotations (see the
    browser-print flow in SellPosController::printInvoice).
--}}
@php
    $layout = !empty($receipt_details->design) ? 'sale_pos.receipts.' . $receipt_details->design : 'sale_pos.receipts.modern-bilingual';
@endphp
@include($layout, ['receipt_details' => $receipt_details, 'is_pdf' => true])
