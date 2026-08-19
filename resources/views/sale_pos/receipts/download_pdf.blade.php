{{--
    Wrapper used by SellPosController@downloadPdf (the mPDF "Download PDF"
    button) — mirrors the browser-print flow (SellPosController::printInvoice,
    ~line 788) which picks the design template based on the invoice layout's
    configured "design", falling back to the bilingual default.
--}}
@php
    $layout = !empty($receipt_details->design) ? 'sale_pos.receipts.' . $receipt_details->design : 'sale_pos.receipts.modern-bilingual';
@endphp
@include($layout, ['receipt_details' => $receipt_details, 'is_pdf' => true])
