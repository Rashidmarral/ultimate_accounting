{{--
    Modern bilingual (English / Arabic) invoice & quotation template.

    Standard fields (business header, invoice meta, customer, product table,
    totals, amount in words, footer) are rendered in English + Arabic side
    by side, using the app's own ar/ translation files so the Arabic stays
    in sync with the rest of the system. Business-configured custom fields
    (repair info, shipping custom fields, sell custom fields, etc.) keep
    their existing single-language labels, since those are free text set
    per-business and can't be auto-translated.

    Layout note: this is rendered both inline in the browser (print flow,
    where the parent page's Bootstrap grid is already loaded) AND standalone
    through mPDF (the "Download PDF" flow, which has no Bootstrap/Tailwind
    loaded and very limited float/flex support). To look right in both, this
    template deliberately avoids the .row/.col-xs-* grid and uses plain
    two-column <table>s for structure instead — mPDF's most reliable layout
    primitive.
--}}
@php
    $ar = fn ($key) => __($key, [], 'ar');
    $accent = ! empty($receipt_details->highlight_color) && $receipt_details->highlight_color !== '#000000'
        ? $receipt_details->highlight_color
        : '#1e3a5f';
@endphp

<style>
    .mb-doc { color: #1f2430; font-family: 'DejaVu Sans', sans-serif; font-size: 12px; }
    .mb-doc .ar { direction: rtl; unicode-bidi: embed; color: #6b7280; font-size: 10px; display: block; }
    .mb-doc .en-label { font-size: 10.5px; font-weight: bold; color: #374151; text-transform: uppercase; letter-spacing: 0.03em; }
    .mb-doc .bi-label { display: block; line-height: 1.35; }
    .mb-doc table { border-collapse: collapse; width: 100%; }
    .mb-doc .layout-table td { vertical-align: top; padding: 0; }
    .mb-doc .card { border: 1px solid #e5e7eb; }
    .mb-doc .accent-bar { background: {{ $accent }}; height: 5px; margin: 10px 0 12px 0; }
    .mb-doc .doc-title { font-size: 20px; font-weight: bold; color: {{ $accent }}; text-transform: uppercase; letter-spacing: 0.04em; }
    .mb-doc .product-table thead th {
        background: {{ $accent }}; color: #fff; font-size: 10.5px; text-transform: uppercase;
        letter-spacing: 0.02em; padding: 6px 8px; text-align: left;
    }
    .mb-doc .product-table tbody td { padding: 6px 8px; border-bottom: 1px solid #eef0f3; font-size: 11.5px; vertical-align: top; }
    .mb-doc .totals-table td { padding: 4px 8px; font-size: 11.5px; }
    .mb-doc .totals-table .grand-total td { background: {{ $accent }}; color: #fff; font-weight: bold; font-size: 13px; }
    .mb-doc .customer-card { background: #f8fafc; border: 1px solid #e5e7eb; padding: 10px 12px; }
    .mb-doc hr { border: none; border-top: 1px solid #e5e7eb; }
    .mb-doc .text-right { text-align: right; }
    .mb-doc .text-center { text-align: center; }
</style>

<div class="mb-doc">
    {{-- ============ HEADER: business info + document title ============ --}}
    <table class="layout-table">
        <tr>
            <td style="width: 55%;">
                @if(!empty($receipt_details->letter_head))
                    <img style="max-height: 90px; width: auto;" src="{{$receipt_details->letter_head}}">
                @elseif(!empty($receipt_details->logo))
                    <img style="max-height: 90px; width: auto;" src="{{$receipt_details->logo}}">
                @endif

                @if(!empty($receipt_details->header_text))
                    <div>{!! $receipt_details->header_text !!}</div>
                @endif

                @if(!empty($receipt_details->display_name))
                    <div style="font-size: 15px; font-weight: bold; margin-top: 4px;">{{$receipt_details->display_name}}</div>
                @endif
                @if(!empty($receipt_details->address))
                    <div style="font-size: 11px; color: #4b5563;">{!! $receipt_details->address !!}</div>
                @endif
                @if(!empty($receipt_details->contact))
                    <div style="font-size: 11px; color: #4b5563;">{!! $receipt_details->contact !!}</div>
                @endif
                @if(!empty($receipt_details->website))
                    <div style="font-size: 11px; color: #4b5563;">{{ $receipt_details->website }}</div>
                @endif
                @if(!empty($receipt_details->tax_info1))
                    <div style="font-size: 11px;"><b>{{ $receipt_details->tax_label1 }}</b> {{ $receipt_details->tax_info1 }}</div>
                @endif
                @if(!empty($receipt_details->tax_info2))
                    <div style="font-size: 11px;"><b>{{ $receipt_details->tax_label2 }}</b> {{ $receipt_details->tax_info2 }}</div>
                @endif
            </td>
            <td style="width: 45%; text-align: right;">
                <div class="bi-label">
                    <span class="doc-title">{!! $receipt_details->invoice_heading ?? __('sale.invoice') !!}</span>
                    <span class="ar" style="font-size: 13px; font-weight: bold;">فاتورة</span>
                </div>
                <div style="margin-top: 6px; font-size: 13px; font-weight: bold; color: {{ $accent }};">
                    @if(!empty($receipt_details->invoice_no_prefix)){!! $receipt_details->invoice_no_prefix !!}@endif
                    {{$receipt_details->invoice_no}}
                </div>

                <table style="margin-top: 8px;">
                    <tr>
                        <td class="bi-label" style="text-align: right; padding-right: 6px; width: 60%;">
                            <span class="en-label">{{ __('messages.date') }}</span>
                            <span class="ar">{{ $ar('messages.date') }}</span>
                        </td>
                        <td style="text-align: right; font-size: 11.5px; width: 40%;">{{$receipt_details->invoice_date}}</td>
                    </tr>
                    @if(!empty($receipt_details->due_date))
                    <tr>
                        <td class="bi-label" style="text-align: right; padding-right: 6px;">
                            <span class="en-label">{{ __('lang_v1.due_date') }}</span>
                            <span class="ar">{{ $ar('lang_v1.due_date') }}</span>
                        </td>
                        <td style="text-align: right; font-size: 11.5px;">{{$receipt_details->due_date}}</td>
                    </tr>
                    @endif
                </table>
            </td>
        </tr>
    </table>

    <div class="accent-bar"></div>

    {{-- ============ CUSTOMER INFO ============ --}}
    <table class="layout-table">
        <tr>
            <td style="width: 58%; padding-right: 10px;">
                @if(!empty($receipt_details->customer_info))
                    <div class="customer-card">
                        <div class="bi-label" style="margin-bottom: 4px;">
                            <span class="en-label">{{ __('contact.customer') }}</span>
                            <span class="ar">{{ $ar('contact.customer') }}</span>
                        </div>
                        <div style="font-size: 12px;">{!! $receipt_details->customer_info !!}</div>
                        @if(!empty($receipt_details->customer_tax_number))
                            <div style="font-size: 11px; margin-top: 4px;">
                                <b>{{ $receipt_details->customer_tax_label }}</b> {{ $receipt_details->customer_tax_number }}
                            </div>
                        @endif
                    </div>
                @endif
            </td>
            <td style="width: 42%;">
                @includeIf('sale_pos.receipts.partial.common_repair_invoice')

                @if(!empty($receipt_details->sales_person_label))
                    <div style="font-size: 11px;"><b>{{ $receipt_details->sales_person_label }}</b> {{ $receipt_details->sales_person }}</div>
                @endif
                @if(!empty($receipt_details->shipping_custom_field_1_label))
                    <div style="font-size: 11px;"><b>{!!$receipt_details->shipping_custom_field_1_label!!}:</b> {!!$receipt_details->shipping_custom_field_1_value ?? ''!!}</div>
                @endif
                @if(!empty($receipt_details->shipping_custom_field_2_label))
                    <div style="font-size: 11px;"><b>{!!$receipt_details->shipping_custom_field_2_label!!}:</b> {!!$receipt_details->shipping_custom_field_2_value ?? ''!!}</div>
                @endif
                @if(!empty($receipt_details->sell_custom_field_1_value))
                    <div style="font-size: 11px;"><b>{{ $receipt_details->sell_custom_field_1_label }}:</b> {!!$receipt_details->sell_custom_field_1_value!!}</div>
                @endif
            </td>
        </tr>
    </table>

    {{-- ============ PRODUCT TABLE ============ --}}
    <table class="product-table" style="margin-top: 14px;">
        <thead>
            <tr>
                <th style="width: 40%;">
                    <span class="bi-label">
                        {{$receipt_details->table_product_label}}
                        <span class="ar" style="color: #e5e7eb;">المنتج</span>
                    </span>
                </th>
                <th class="text-right" style="width: 15%;">
                    <span class="bi-label">
                        {{$receipt_details->table_qty_label}}
                        <span class="ar" style="color: #e5e7eb;">{{ $ar('lang_v1.quantity') }}</span>
                    </span>
                </th>
                <th class="text-right" style="width: 15%;">
                    <span class="bi-label">
                        {{$receipt_details->table_unit_price_label}}
                        <span class="ar" style="color: #e5e7eb;">{{ $ar('sale.unit_price') }}</span>
                    </span>
                </th>
                @if(!empty($receipt_details->item_discount_label))
                <th class="text-right" style="width: 15%;">
                    <span class="bi-label">
                        {{$receipt_details->item_discount_label}}
                        <span class="ar" style="color: #e5e7eb;">{{ $ar('sale.discount') }}</span>
                    </span>
                </th>
                @endif
                <th class="text-right" style="width: 15%;">
                    <span class="bi-label">
                        {{$receipt_details->table_subtotal_label}}
                        <span class="ar" style="color: #e5e7eb;">{{ $ar('sale.subtotal') }}</span>
                    </span>
                </th>
            </tr>
        </thead>
        <tbody>
            @forelse($receipt_details->lines as $line)
                <tr>
                    <td>
                        @if(!empty($line['image']))
                            <img src="{{$line['image']}}" alt="" width="36" style="float: left; margin-right: 6px;">
                        @endif
                        <b>{{$line['name']}}</b> {{$line['product_variation']}} {{$line['variation']}}
                        @if(!empty($line['sub_sku'])), {{$line['sub_sku']}} @endif
                        @if(!empty($line['brand'])), {{$line['brand']}} @endif
                        @if(!empty($line['cat_code'])), {{$line['cat_code']}}@endif
                        @if(!empty($line['product_description']))
                            <br><small style="color: #6b7280;">{!!$line['product_description']!!}</small>
                        @endif
                        @if(!empty($line['sell_line_note']))
                            <br><small style="color: #6b7280;">{!!$line['sell_line_note']!!}</small>
                        @endif
                    </td>
                    <td class="text-right">{{$line['quantity']}} {{$line['units']}}</td>
                    <td class="text-right">{{$line['unit_price_before_discount']}}</td>
                    @if(!empty($receipt_details->item_discount_label))
                        <td class="text-right">
                            {{$line['total_line_discount'] ?? '0.00'}}
                            @if(!empty($line['line_discount_percent'])) ({{$line['line_discount_percent']}}%) @endif
                        </td>
                    @endif
                    <td class="text-right"><b>{{$line['line_total']}}</b></td>
                </tr>
            @empty
                <tr><td colspan="5">&nbsp;</td></tr>
            @endforelse
        </tbody>
    </table>

    {{-- ============ TOTALS + AMOUNT IN WORDS ============ --}}
    <table class="layout-table" style="margin-top: 10px;">
        <tr>
            <td style="width: 58%; padding-right: 10px;">
                @if(!empty($receipt_details->additional_notes))
                    <div class="bi-label" style="margin-bottom: 6px;">
                        <span class="en-label">{{ __('sale.sell_note') }}</span>
                        <span class="ar">{{ $ar('sale.sell_note') }}</span>
                    </div>
                    <div style="font-size: 11px; color: #374151;">{!! nl2br($receipt_details->additional_notes) !!}</div>
                @endif

                @if(!empty($receipt_details->payments))
                    <table class="totals-table" style="margin-top: 10px;">
                        @foreach($receipt_details->payments as $payment)
                            <tr>
                                <td>{{$payment['method']}}</td>
                                <td class="text-right">{{$payment['amount']}}</td>
                                <td class="text-right" style="color: #6b7280;">{{$payment['date']}}</td>
                            </tr>
                        @endforeach
                    </table>
                @endif

                @if(!empty($receipt_details->total_unformatted))
                    <div style="margin-top: 10px; font-size: 11px;">
                        <div class="bi-label">
                            <span class="en-label">Amount in Words</span>
                            <span class="ar">المبلغ كتابةً</span>
                        </div>
                        <div>{{ ucfirst(app(\App\Utils\Util::class)->numToWord($receipt_details->total_unformatted, 'en')) }}</div>
                        <div class="ar" style="font-size: 11px; margin-top: 2px;">{{ app(\App\Utils\Util::class)->numToWord($receipt_details->total_unformatted, 'ar') }}</div>
                    </div>
                @endif
            </td>

            <td style="width: 42%;">
                <table class="totals-table card">
                    <tr>
                        <td class="bi-label"><span class="en-label">{{ $receipt_details->subtotal_label }}</span><span class="ar">{{ $ar('sale.subtotal') }}</span></td>
                        <td class="text-right">{{$receipt_details->subtotal}}</td>
                    </tr>
                    @if(!empty($receipt_details->discount))
                    <tr>
                        <td class="bi-label"><span class="en-label">{{ $receipt_details->discount_label }}</span><span class="ar">{{ $ar('sale.discount') }}</span></td>
                        <td class="text-right">(-) {{$receipt_details->discount}}</td>
                    </tr>
                    @endif
                    @if(!empty($receipt_details->shipping_charges))
                    <tr>
                        <td class="bi-label"><span class="en-label">{{ $receipt_details->shipping_charges_label }}</span><span class="ar">{{ $ar('sale.shipping') }}</span></td>
                        <td class="text-right">{{$receipt_details->shipping_charges}}</td>
                    </tr>
                    @endif
                    @if(!empty($receipt_details->tax))
                    <tr>
                        <td class="bi-label"><span class="en-label">{{ $receipt_details->tax_label }}</span><span class="ar">{{ $ar('sale.tax') }}</span></td>
                        <td class="text-right">(+) {{$receipt_details->tax}}</td>
                    </tr>
                    @endif
                    @if($receipt_details->round_off_amount > 0)
                    <tr>
                        <td class="bi-label"><span class="en-label">{!! $receipt_details->round_off_label !!}</span></td>
                        <td class="text-right">{{$receipt_details->round_off}}</td>
                    </tr>
                    @endif
                    <tr class="grand-total">
                        <td class="bi-label"><span class="en-label" style="color:#fff;">{{ $receipt_details->total_label }}</span><span class="ar" style="color:#e5e7eb;">{{ $ar('lang_v1.grand_total') }}</span></td>
                        <td class="text-right">{{$receipt_details->total}}</td>
                    </tr>
                    @if(!empty($receipt_details->total_paid))
                    <tr>
                        <td class="bi-label"><span class="en-label">{!! $receipt_details->total_paid_label !!}</span><span class="ar">{{ $ar('sale.total_paid') }}</span></td>
                        <td class="text-right">{{$receipt_details->total_paid}}</td>
                    </tr>
                    @endif
                    @if(!empty($receipt_details->total_due) && !empty($receipt_details->total_due_label))
                    <tr>
                        <td class="bi-label"><span class="en-label">{!! $receipt_details->total_due_label !!}</span><span class="ar">{{ $ar('report.total_due') }}</span></td>
                        <td class="text-right">{{$receipt_details->total_due}}</td>
                    </tr>
                    @endif
                </table>

                @if(!empty($receipt_details->taxes))
                    <table class="totals-table card" style="margin-top: 8px;">
                        <tr><td colspan="2" class="text-center bi-label"><span class="en-label">{{ $receipt_details->tax_summary_label }}</span></td></tr>
                        @foreach($receipt_details->taxes as $key => $val)
                            <tr><td>{{$key}}</td><td class="text-right">{{$val}}</td></tr>
                        @endforeach
                    </table>
                @endif
            </td>
        </tr>
    </table>

    {{-- ============ FOOTER: notes + barcode/QR ============ --}}
    <hr style="margin-top: 14px;">
    <table class="layout-table">
        <tr>
            <td style="width: @if($receipt_details->show_barcode || $receipt_details->show_qr_code) 70% @else 100% @endif; padding-right: 10px;">
                @if(!empty($receipt_details->footer_text))
                    <div style="font-size: 10.5px; color: #4b5563;">{!! $receipt_details->footer_text !!}</div>
                @endif
                <div style="font-size: 9px; color: #9ca3af; margin-top: 6px;">
                    This is a computer generated document, no signature required.
                    <br>
                    <span class="ar">هذا مستند تم إنشاؤه بواسطة الحاسوب، لا حاجة إلى توقيع.</span>
                </div>
            </td>
            @if($receipt_details->show_barcode || $receipt_details->show_qr_code)
                <td style="width: 30%;" class="text-center">
                    @if($receipt_details->show_barcode)
                        <img src="data:image/png;base64,{{DNS1D::getBarcodePNG($receipt_details->invoice_no, 'C128', 2, 30)}}">
                    @endif
                    @if($receipt_details->show_qr_code && !empty($receipt_details->qr_code_text))
                        <img style="width: 110px; height: 110px; margin-top: 4px;" src="data:image/png;base64,{{DNS2D::getBarcodePNG($receipt_details->qr_code_text, 'QRCODE', 3, 3)}}">
                    @endif
                </td>
            @endif
        </tr>
    </table>
</div>
