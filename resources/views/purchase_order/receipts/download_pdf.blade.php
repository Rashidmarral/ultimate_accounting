{{--
    Purchase Order — same visual language as the bilingual invoice/quotation
    template (resources/views/sale_pos/receipts/modern-bilingual.blade.php):
    minimal whitespace-based design, thin rule lines, no colored boxes,
    bilingual (English/Arabic) labels throughout. Table-based layout only —
    this is rendered standalone through mPDF, which has no Bootstrap/Tailwind
    loaded and only reliable support for table layouts.
--}}
@php
    $ar = fn ($key) => __($key, [], 'ar');
@endphp

<style>
    .po-doc { color: #111827; font-family: 'DejaVu Sans', sans-serif; font-size: 11px; }
    .po-doc table { border-collapse: collapse; width: 100%; }
    .po-doc .rtl { direction: rtl; unicode-bidi: embed; }
    .po-doc .right { text-align: right; }
    .po-doc .left { text-align: left; }
    .po-doc .center { text-align: center; }
    .po-doc .top { vertical-align: top; }
    .po-doc .bold { font-weight: bold; }
    .po-doc .muted { color: #6b7280; }
    .po-doc .top-bar { background: #111827; height: 4px; }
    .po-doc .rule { border-top: 1px solid #111827; }

    .po-doc .company-name { font-size: 14px; font-weight: bold; line-height: 1.4; }
    .po-doc .company-sub { font-size: 10px; line-height: 1.55; color: #374151; }
    .po-doc .logo { max-height: 80px; max-width: 140px; }

    .po-doc .doc-title { font-size: 19px; font-weight: bold; text-align: center; padding: 10px 0 8px 0; }

    .po-doc .info-table td { border-bottom: 1px solid #e5e7eb; padding: 6px 4px; font-size: 11px; }
    .po-doc .info-table .lbl-en { width: 16%; font-weight: bold; text-align: left; }
    .po-doc .info-table .lbl-ar { width: 16%; font-weight: bold; text-align: right; }
    .po-doc .info-table .val { width: 68%; text-align: center; }

    .po-doc .items th {
        border-top: 1px solid #111827; border-bottom: 1px solid #111827;
        font-size: 10px; font-weight: bold; text-align: center; padding: 6px 5px; line-height: 1.35;
    }
    .po-doc .items td { border-bottom: 1px solid #eef0f3; font-size: 11px; padding: 6px 5px; vertical-align: top; }
    .po-doc .items .pct { display: block; font-size: 9px; color: #6b7280; }

    .po-doc .totals-table td { padding: 3px 4px; font-size: 11px; }
    .po-doc .totals-table .val { text-align: right; width: 90px; }
    .po-doc .totals-table .grand td { border-top: 1px solid #111827; font-weight: bold; font-size: 13px; padding-top: 6px; }

    .po-doc .sign-line { border-bottom: 1px solid #111827; height: 26px; }
    .po-doc .footer-line { border-top: 1px solid #e5e7eb; font-size: 9.5px; color: #6b7280; text-align: center; padding-top: 6px; }
</style>

<div class="po-doc">
    <div class="top-bar"></div>

    {{-- ============ HEADER: bilingual business letterhead ============ --}}
    <table style="margin-top: 12px;">
        <tr>
            <td class="top left" style="width: 38%;">
                <div class="company-name">{{ $purchase->business->name }}</div>
                <div class="company-sub">{{ $purchase->location->name }}</div>
                @if(!empty($purchase->location->location_address))
                    <div class="company-sub">{!! $purchase->location->location_address !!}</div>
                @endif
                @if(!empty($location_details->mobile))
                    <div class="company-sub">@lang('lang_v1.contact_no'): {{$location_details->mobile}}</div>
                @endif
                @if(!empty($location_details->email))
                    <div class="company-sub">@lang('business.email'): {{$location_details->email}}</div>
                @endif
                @if(!empty($purchase->business->tax_number_1))
                    <div class="company-sub">{{$purchase->business->tax_label_1}}: {{$purchase->business->tax_number_1}}</div>
                @endif
                @if(!empty($purchase->business->tax_number_2))
                    <div class="company-sub">{{$purchase->business->tax_label_2}}: {{$purchase->business->tax_number_2}}</div>
                @endif
            </td>
            <td class="top center" style="width: 24%;">
                @if(!empty($logo))
                    <img class="logo" src="{{$logo}}" alt="">
                @endif
            </td>
            <td class="top right rtl" style="width: 38%;">
                <div class="company-name">{{ $purchase->business->name }}</div>
                <div class="company-sub">{{ $purchase->location->name }}</div>
                @if(!empty($purchase->location->location_address))
                    <div class="company-sub">{!! $purchase->location->location_address !!}</div>
                @endif
                @if(!empty($location_details->mobile))
                    <div class="company-sub">{{ $ar('lang_v1.contact_no') }}: {{$location_details->mobile}}</div>
                @endif
                @if(!empty($location_details->email))
                    <div class="company-sub">{{ $ar('business.email') }}: {{$location_details->email}}</div>
                @endif
                @if(!empty($purchase->business->tax_number_1))
                    <div class="company-sub">الرقم الضريبي: {{$purchase->business->tax_number_1}}</div>
                @endif
                @if(!empty($purchase->business->tax_number_2))
                    <div class="company-sub">السجل التجاري: {{$purchase->business->tax_number_2}}</div>
                @endif
            </td>
        </tr>
    </table>

    <table style="margin-top: 8px;"><tr><td class="rule">&nbsp;</td></tr></table>

    {{-- ============ DOC TITLE ============ --}}
    <div class="doc-title">
        @lang('lang_v1.purchase_order')&nbsp;&nbsp;&nbsp;<span class="rtl">{{ $ar('lang_v1.purchase_order') }}</span>
    </div>
    <table><tr><td class="rule">&nbsp;</td></tr></table>

    {{-- ============ INFO TABLE: supplier / delivery / PO number ============ --}}
    @php
        $customer_address = [];
        if (!empty($purchase->contact->supplier_business_name)) { $customer_address[] = $purchase->contact->supplier_business_name; }
        if (!empty($purchase->contact->address_line_1)) { $customer_address[] = $purchase->contact->address_line_1; }
        if (!empty($purchase->contact->address_line_2)) { $customer_address[] = $purchase->contact->address_line_2; }
        if (!empty($purchase->contact->city)) { $customer_address[] = $purchase->contact->city; }
        if (!empty($purchase->contact->state)) { $customer_address[] = $purchase->contact->state; }
        if (!empty($purchase->contact->country)) { $customer_address[] = $purchase->contact->country; }
        if (!empty($purchase->contact->mobile)) { $customer_address[] = $purchase->contact->mobile; }
    @endphp
    <table class="info-table" style="margin-top: 4px;">
        <tr>
            <td class="lbl-en">@lang('purchase.supplier')</td>
            <td class="val">{{ implode(', ', $customer_address) }}</td>
            <td class="lbl-ar rtl">{{ $ar('purchase.supplier') }}</td>
        </tr>
        @if(!empty($purchase->contact->tax_number))
        <tr>
            <td class="lbl-en">@lang('contact.tax_no')</td>
            <td class="val">{{ $purchase->contact->tax_number }}</td>
            <td class="lbl-ar rtl">الرقم الضريبي</td>
        </tr>
        @endif
        <tr>
            <td class="lbl-en">@lang('lang_v1.delivery_at')</td>
            <td class="val">{!! $purchase->location->location_address !!}</td>
            <td class="lbl-ar rtl">{{ $ar('lang_v1.delivery_at') }}</td>
        </tr>
        <tr>
            <td class="lbl-en">P.O. Number</td>
            <td class="val">
                #{{ $purchase->ref_no }} | @lang('lang_v1.order_date') {{ @format_date($purchase->transaction_date) }}
                @if(!empty($purchase->delivery_date))
                    | @lang('lang_v1.delivery_date') {{ @format_date($purchase->delivery_date) }}
                @endif
            </td>
            <td class="lbl-ar rtl">رقم أمر الشراء</td>
        </tr>
    </table>

    {{-- ============ ITEMS TABLE ============ --}}
    @php
        $show_cat_code = !empty($invoice_layout->show_cat_code) && $invoice_layout->show_cat_code == 1;
        $show_brand = !empty($invoice_layout->show_brand) && $invoice_layout->show_brand == 1;
        $show_sku = !empty($invoice_layout->show_sku) && $invoice_layout->show_sku == 1;
        $total = 0.00;
        $tax_array = [];
    @endphp
    <table class="items" style="margin-top: 10px;">
        <thead>
            <tr>
                <th style="width: 5%;">#</th>
                <th class="left" style="width: 37%;">{{$invoice_layout->table_product_label}}<br><span class="pct rtl">المنتج</span></th>
                @if($show_cat_code)
                    <th style="width: 10%;">{{$invoice_layout->cat_code_label}}</th>
                @endif
                <th style="width: 16%;">{{$invoice_layout->table_qty_label}}<br><span class="pct rtl">{{ $ar('lang_v1.quantity') }}</span></th>
                <th style="width: 16%;">{{$invoice_layout->table_unit_price_label}}<br><span class="pct rtl">{{ $ar('sale.unit_price') }}</span></th>
                <th style="width: 16%;">{{$invoice_layout->table_subtotal_label}}<br><span class="pct rtl">{{ $ar('sale.subtotal') }}</span></th>
            </tr>
        </thead>
        <tbody>
            @forelse($purchase->purchase_lines as $purchase_line)
                <tr>
                    <td class="center">{{$loop->iteration}}</td>
                    <td class="left">
                        {{ $purchase_line->product->name }}
                        @if( $purchase_line->product->type == 'variable')
                          - {{ $purchase_line->variations->product_variation->name}} - {{ $purchase_line->variations->name}}
                        @endif
                        @if($show_sku), {{$purchase_line->variations->sub_sku}}@endif
                        @if($show_brand && !empty($purchase_line->product->brand)), {{$purchase_line->product->brand->name ?? ''}}@endif
                    </td>
                    @if($show_cat_code)
                        <td class="center">{{ $purchase_line->product->category->short_code ?? '' }}</td>
                    @endif
                    <td class="center">
                        {{@format_quantity($purchase_line->quantity)}} @if(!empty($purchase_line->sub_unit)) {{$purchase_line->sub_unit->actual_name}} @else {{$purchase_line->product->unit->actual_name}} @endif
                    </td>
                    <td class="center">@format_currency($purchase_line->purchase_price)</td>
                    <td class="center bold">
                        @php
                            $total += ($purchase_line->quantity * $purchase_line->purchase_price);
                            if (!empty($purchase_line->tax_id)) {
                                $tax_array[$purchase_line->tax_id][] = ($purchase_line->item_tax * $purchase_line->quantity);
                            }
                        @endphp
                        @format_currency($purchase_line->quantity * $purchase_line->purchase_price)
                    </td>
                </tr>
            @empty
                <tr><td colspan="{{ $show_cat_code ? 6 : 5 }}">&nbsp;</td></tr>
            @endforelse
        </tbody>
    </table>

    {{-- ============ NOTES + TOTALS ============ --}}
    <table style="margin-top: 12px;">
        <tr>
            <td class="top" style="width: 55%; padding-right: 14px;">
                @if(!empty($purchase->additional_notes))
                    <div class="bold" style="font-size: 10.5px;">Notes</div>
                    <div style="font-size: 10.5px;">{{ $purchase->additional_notes }}</div>
                @endif
                @if(!empty($invoice_layout->footer_text))
                    <div style="font-size: 10.5px; margin-top: 6px;">{!! $invoice_layout->footer_text !!}</div>
                @endif
            </td>
            <td class="top" style="width: 45%;">
                <table class="totals-table">
                    <tr>
                        <td>{{$invoice_layout->sub_total_label}}</td>
                        <td class="val">@format_currency($total)</td>
                    </tr>
                    @if(!empty($tax_array))
                        @foreach($tax_array as $key => $value)
                        <tr>
                            <td>{{$taxes->where('id', $key)->first()->name}} ({{$taxes->where('id', $key)->first()->amount}}%)</td>
                            <td class="val">@format_currency(array_sum($value))</td>
                        </tr>
                        @endforeach
                    @endif
                    <tr class="grand">
                        <td>{{$invoice_layout->total_label}}</td>
                        <td class="val">@format_currency($purchase->final_total)</td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>

    {{-- ============ AMOUNT IN WORDS ============ --}}
    <table style="margin-top: 10px;">
        <tr>
            <td style="font-size: 10.5px;">{!! ucfirst($total_in_words) !!}</td>
        </tr>
    </table>

    {{-- ============ SIGNATURES ============ --}}
    <table style="margin-top: 24px;">
        <tr>
            <td style="width: 33%;">
                <div class="sign-line"></div>
                <div class="bi-label" style="margin-top: 4px; font-size: 10px;">@lang('lang_v1.checked_by') <span class="rtl muted">{{ $ar('lang_v1.checked_by') }}</span></div>
            </td>
            <td style="width: 33%;">
                <div class="sign-line"></div>
                <div style="margin-top: 4px; font-size: 10px;">
                    @lang('lang_v1.prepared_by') <span class="rtl muted">{{ $ar('lang_v1.prepared_by') }}</span>
                    @if(!empty($purchase->sales_person))<br>{{$purchase->sales_person->user_full_name}}@endif
                </div>
            </td>
            <td style="width: 34%;">
                <div class="sign-line"></div>
                <div style="margin-top: 4px; font-size: 10px;">
                    {{__('lang_v1.authorized_signatory')}} <span class="rtl muted">{{ $ar('lang_v1.authorized_signatory') }}</span>
                </div>
            </td>
        </tr>
    </table>

    {{-- ============ FOOTER ============ --}}
    <div class="footer-line" style="margin-top: 18px;">
        This is a computer generated document, no signature required.
        <span class="rtl">هذا مستند تم إنشاؤه بواسطة الحاسوب، لا حاجة إلى توقيع.</span>
        &nbsp;·&nbsp; Page {PAGENO} of {nbpg} &nbsp;·&nbsp; {{ $purchase->ref_no }}
    </div>
</div>
