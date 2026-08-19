{{--
    Wrapper used by SellPosController@downloadPackingListPdf. Reuses the
    existing packing_slip template (already used for the browser-print
    packing slip) instead of a separate, previously-missing view.
--}}
@include('sale_pos.receipts.packing_slip', ['receipt_details' => $receipt_details])
