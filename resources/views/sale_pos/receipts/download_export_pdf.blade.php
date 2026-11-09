{{--
    Wrapper used by SellPosController@downloadPdf for export transactions
    ($receipt_details->is_export). Uses the same design template as regular
    invoices — there was no distinct export layout in the codebase to
    preserve, and this is preferable to the previous behavior of a missing
    view (500 error).
--}}
@php
    $layout = !empty($receipt_details->design) ? 'sale_pos.receipts.' . $receipt_details->design : 'sale_pos.receipts.modern-bilingual';
@endphp
@include($layout, ['receipt_details' => $receipt_details, 'is_pdf' => true])
