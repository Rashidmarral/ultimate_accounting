{{--
    Credit Note (Sell Return) — same visual language as the bilingual
    invoice/quotation template (resources/views/sale_pos/receipts/
    modern-bilingual.blade.php): minimal whitespace-based design, thin rule
    lines, no colored boxes, bilingual (English/Arabic) labels throughout.
    $receipt_details here comes from the same TransactionUtil::getReceiptDetails()
    used for invoices, so it has the same shape.
--}}
@php
    $ar = fn ($key) => __($key, [], 'ar');
    $zatca = json_decode($receipt_details->zatca_details ?? '{}');
    $arabic_business_name = $zatca->organization_name ?? $receipt_details->display_name;
@endphp

<style>
    .mb-doc { color: #111827; font-family: 'DejaVu Sans', sans-serif; font-size: 11px; }
    .mb-doc table { border-collapse: collapse; width: 100%; }
    .mb-doc .rtl { direction: rtl; unicode-bidi: embed; }
    .mb-doc .right { text-align: right; }
    .mb-doc .left { text-align: left; }
    .mb-doc .center { text-align: center; }
    .mb-doc .top { vertical-align: top; }
    .mb-doc .bold { font-weight: bold; }
    .mb-doc .muted { color: #6b7280; }
    .mb-doc .top-bar { background: #111827; height: 4px; }
    .mb-doc .rule { border-top: 1px solid #111827; }

    .mb-doc .company-name { font-size: 14px; font-weight: bold; line-height: 1.4; }
    .mb-doc .company-sub { font-size: 10px; line-height: 1.55; color: #374151; }
    .mb-doc .logo { max-height: 80px; max-width: 140px; }

    .mb-doc .doc-title { font-size: 19px; font-weight: bold; text-align: center; padding: 10px 0 8px 0; }

    .mb-doc .info-table td { border-bottom: 1px solid #e5e7eb; padding: 6px 4px; font-size: 11px; }
    .mb-doc .info-table .lbl-en { width: 16%; font-weight: bold; text-align: left; }
    .mb-doc .info-table .lbl-ar { width: 16%; font-weight: bold; text-align: right; }
    .mb-doc .info-table .val { width: 68%; text-align: center; }

    .mb-doc .items th {
        border-top: 1px solid #111827; border-bottom: 1px solid #111827;
        font-size: 10px; font-weight: bold; text-align: center; padding: 6px 5px; line-height: 1.35;
    }
    .mb-doc .items td { border-bottom: 1px solid #eef0f3; font-size: 11px; padding: 6px 5px; vertical-align: top; }
    .mb-doc .items .pct { display: block; font-size: 9px; color: #6b7280; }

    .mb-doc .totals-table td { padding: 3px 4px; font-size: 11px; }
    .mb-doc .totals-table .val { text-align: right; width: 90px; }
    .mb-doc .totals-table .grand td { border-top: 1px solid #111827; font-weight: bold; font-size: 13px; padding-top: 6px; }

    .mb-doc .qr { width: 108px; height: 108px; }
    .mb-doc .footer-line { border-top: 1px solid #e5e7eb; font-size: 9.5px; color: #6b7280; text-align: center; padding-top: 6px; }
</style>

<div class="mb-doc">
    <div class="top-bar"></div>

    {{-- ============ HEADER: bilingual business letterhead ============ --}}
    <table style="margin-top: 12px;">
        <tr>
            <td class="top left" style="width: 38%;">
                <div class="company-name">{{ $receipt_details->display_name }}</div>
                @if(!empty($receipt_details->address))
                    <div class="company-sub">{!! $receipt_details->address !!}</div>
                @endif
                @if(!empty($receipt_details->contact))
                    <div class="company-sub">{!! $receipt_details->contact !!}</div>
                @endif
                @if(!empty($receipt_details->tax_info1))
                    <div class="company-sub">{{ $receipt_details->tax_label1 }} {{ $receipt_details->tax_info1 }}</div>
                @endif
                @if(!empty($receipt_details->tax_info2))
                    <div class="company-sub">{{ $receipt_details->tax_label2 }} {{ $receipt_details->tax_info2 }}</div>
                @endif
            </td>
            <td class="top center" style="width: 24%;">
                @if(!empty($receipt_details->logo))
                    <img class="logo" src="{{$receipt_details->logo}}" alt="">
                @endif
            </td>
            <td class="top right rtl" style="width: 38%;">
                <div class="company-name">{{ $arabic_business_name }}</div>
                @if(!empty($receipt_details->address))
                    <div class="company-sub">{!! $receipt_details->address !!}</div>
                @endif
                @if(!empty($receipt_details->contact))
                    <div class="company-sub">{!! $receipt_details->contact !!}</div>
                @endif
                @if(!empty($receipt_details->tax_info1))
                    <div class="company-sub">الرقم الضريبي {{ $receipt_details->tax_info1 }}</div>
                @endif
                @if(!empty($receipt_details->tax_info2))
                    <div class="company-sub">السجل التجاري {{ $receipt_details->tax_info2 }}</div>
                @endif
            </td>
        </tr>
    </table>

    <table style="margin-top: 8px;"><tr><td class="rule">&nbsp;</td></tr></table>

    {{-- ============ DOC TITLE ============ --}}
    <div class="doc-title">
        {!! $receipt_details->invoice_heading ?? 'Credit Note' !!}&nbsp;&nbsp;&nbsp;<span class="rtl">إشعار دائن</span>
    </div>
    <table><tr><td class="rule">&nbsp;</td></tr></table>

    {{-- ============ INFO TABLE: customer / tax number / number & date ============ --}}
    <table class="info-table" style="margin-top: 4px;">
        @if(!empty($receipt_details->customer_info))
        <tr>
            <td class="lbl-en">{{ __('contact.customer') }}</td>
            <td class="val">{!! $receipt_details->customer_info !!}</td>
            <td class="lbl-ar rtl">{{ $ar('contact.customer') }}</td>
        </tr>
        @endif
        @if(!empty($receipt_details->customer_tax_number))
        <tr>
            <td class="lbl-en">{{ $receipt_details->customer_tax_label ?: 'VAT number' }}</td>
            <td class="val">{{ $receipt_details->customer_tax_number }}</td>
            <td class="lbl-ar rtl">الرقم الضريبي</td>
        </tr>
        @endif
        <tr>
            <td class="lbl-en">{{ __('messages.date') }}</td>
            <td class="val">
                @if(!empty($receipt_details->invoice_no_prefix)){!! $receipt_details->invoice_no_prefix !!}@endif
                {{$receipt_details->invoice_no}} | {{$receipt_details->invoice_date}}
            </td>
            <td class="lbl-ar rtl">{{ $ar('messages.date') }}</td>
        </tr>
    </table>

    {{-- ============ ITEMS TABLE ============ --}}
    <table class="items" style="margin-top: 10px;">
        <thead>
            <tr>
                <th style="width: 5%;">#</th>
                <th class="left" style="width: 33%;">{{$receipt_details->table_product_label}}<br><span class="pct rtl">المنتج</span></th>
                <th style="width: 10%;">{{$receipt_details->table_qty_label}}<br><span class="pct rtl">الكمية</span></th>
                <th style="width: 13%;">{{$receipt_details->table_unit_price_label}}<br><span class="pct rtl">{{ $ar('sale.unit_price') }}</span></th>
                <th style="width: 13%;">{{$receipt_details->table_subtotal_label}}<br><span class="pct rtl">{{ $ar('sale.subtotal') }}</span></th>
                @if(!empty($receipt_details->tax))
                <th style="width: 13%;">VAT<br><span class="pct rtl">{{ $ar('sale.tax') }}</span></th>
                @endif
                <th style="width: 13%;">{{ $receipt_details->total_label ?: 'Total' }}<br><span class="pct rtl">{{ $ar('lang_v1.grand_total') }}</span></th>
            </tr>
        </thead>
        <tbody>
            @forelse($receipt_details->lines as $line)
                <tr>
                    <td class="center">{{ $loop->iteration }}</td>
                    <td class="left">
                        <b>{{$line['name']}}</b> {{$line['product_variation']}} {{$line['variation']}}
                        @if(!empty($line['sub_sku'])), {{$line['sub_sku']}} @endif
                    </td>
                    <td class="center">{{$line['quantity']}} {{$line['units']}}</td>
                    <td class="center">{{$line['unit_price_before_discount']}}</td>
                    <td class="center">{{$line['line_total_exc_tax'] ?? $line['unit_price_before_discount']}}</td>
                    @if(!empty($receipt_details->tax))
                    <td class="center">
                        @if(!empty($line['tax']))@format_currency($line['tax'] * $line['quantity'])@endif
                    </td>
                    @endif
                    <td class="center bold">{{$line['line_total']}}</td>
                </tr>
            @empty
                <tr><td colspan="7">&nbsp;</td></tr>
            @endforelse
        </tbody>
    </table>

    {{-- ============ TOTALS ============ --}}
    <table style="margin-top: 12px;">
        <tr>
            <td class="top" style="width: 55%; padding-right: 14px;">
                @if(!empty($receipt_details->additional_notes))
                    <div class="bold" style="font-size: 10.5px;">Notes</div>
                    <div style="font-size: 10.5px;">{!! nl2br($receipt_details->additional_notes) !!}</div>
                @endif
            </td>
            <td class="top" style="width: 45%;">
                <table class="totals-table">
                    <tr>
                        <td>{{ $receipt_details->subtotal_label }}</td>
                        <td class="val">{{$receipt_details->subtotal}}</td>
                    </tr>
                    @if(!empty($receipt_details->tax))
                    <tr>
                        <td>{{ $receipt_details->tax_label }}</td>
                        <td class="val">{{$receipt_details->tax}}</td>
                    </tr>
                    @endif
                    <tr class="grand">
                        <td>{{ $receipt_details->total_label }}</td>
                        <td class="val">{{$receipt_details->total}}</td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>

    {{-- ============ AMOUNT IN WORDS ============ --}}
    @if(!empty($receipt_details->total_unformatted))
        <table style="margin-top: 10px;">
            <tr>
                <td style="width: 50%; font-size: 10.5px;">
                    {{ ucfirst(app(\App\Utils\Util::class)->numToWord($receipt_details->total_unformatted, 'en')) }}
                </td>
                <td class="right rtl" style="width: 50%; font-size: 10.5px;">
                    {{ app(\App\Utils\Util::class)->numToWord($receipt_details->total_unformatted, 'ar') }}
                </td>
            </tr>
        </table>
    @endif

    {{-- ============ QR (if applicable) ============ --}}
    @if($receipt_details->show_qr_code && !empty($receipt_details->qr_code_text))
        <table style="margin-top: 16px;">
            <tr>
                <td class="center">
                    <img class="qr" src="data:image/png;base64,{{DNS2D::getBarcodePNG($receipt_details->qr_code_text, 'QRCODE', 3, 3)}}">
                </td>
            </tr>
        </table>
    @endif

    {{-- ============ FOOTER ============ --}}
    <div class="footer-line" style="margin-top: 18px;">
        {{ $receipt_details->display_name }} — <span class="rtl">{{ $arabic_business_name }}</span>
        @if(!empty($is_pdf))&nbsp;·&nbsp; Page {PAGENO} of {nbpg}@endif &nbsp;·&nbsp; {{ $receipt_details->invoice_no }}
    </div>
</div>
