{{--
    Modern bilingual (English / Arabic) invoice & quotation template,
    matching the reference "Dafti"-style layout: minimal whitespace-based
    design (thin rule lines, no colored boxes), 3-column bilingual letterhead,
    bilingual info/item tables, bank details + totals, ZATCA verification
    block, bilingual footer.

    Standard fields use the app's own lang/ar/* translation files (not
    hardcoded strings) so the Arabic stays in sync with the rest of the
    system. The business/customer name and address are shown identically on
    both sides (no automatic translation of free text), except where a
    Zatca-registered Arabic organization name is available.

    Table-based layout throughout — this renders both inline in the browser
    (print flow) and standalone through mPDF (Download PDF), which has no
    Bootstrap/Tailwind loaded and only reliable support for table layouts.
--}}
@php
    $ar = fn ($key) => __($key, [], 'ar');
    $zatca = json_decode($receipt_details->zatca_details ?? '{}');
    $arabic_business_name = $zatca->organization_name ?? $receipt_details->display_name;
    $is_zatca_cleared = ! empty($receipt_details->zatca_status) && $receipt_details->zatca_status === 'success';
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
    .mb-doc .rule-thin { border-top: 1px solid #e5e7eb; }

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

    .mb-doc .bank-lbl { font-weight: bold; }
    .mb-doc .totals-table td { padding: 3px 4px; font-size: 11px; }
    .mb-doc .totals-table .val { text-align: right; width: 90px; }
    .mb-doc .totals-table .grand td { border-top: 1px solid #111827; font-weight: bold; font-size: 13px; padding-top: 6px; }

    .mb-doc .zatca-badge {
        display: inline-block; background: #dcfce7; color: #166534; font-size: 10px; font-weight: bold;
        padding: 3px 12px; border-radius: 10px;
    }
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
                @if(!empty($receipt_details->website))
                    <div class="company-sub">{{ $receipt_details->website }}</div>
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
                @if(!empty($receipt_details->website))
                    <div class="company-sub">{{ $receipt_details->website }}</div>
                @endif
                @if(!empty($receipt_details->tax_info1))
                    <div class="company-sub rtl">الرقم الضريبي {{ $receipt_details->tax_info1 }}</div>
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
        {!! $receipt_details->invoice_heading ?? __('sale.invoice') !!}&nbsp;&nbsp;&nbsp;<span class="rtl">فاتورة ضريبية</span>
    </div>
    <table><tr><td class="rule">&nbsp;</td></tr></table>

    {{-- ============ INFO TABLE: bill to / tax number / address / invoice no ============ --}}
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
                @if(!empty($receipt_details->due_date))
                    | {{ __('lang_v1.due_date') }} {{$receipt_details->due_date}}
                @endif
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
                        @if(!empty($line['product_description']))
                            <br><small class="muted">{!!$line['product_description']!!}</small>
                        @endif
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

    {{-- ============ BANK DETAILS + TOTALS ============ --}}
    <table style="margin-top: 12px;">
        <tr>
            <td class="top" style="width: 55%; padding-right: 14px;">
                @if(!empty($receipt_details->footer_text))
                    <div style="font-size: 10.5px;">{!! $receipt_details->footer_text !!}</div>
                @endif
            </td>
            <td class="top" style="width: 45%;">
                <table class="totals-table">
                    <tr>
                        <td>{{ $receipt_details->subtotal_label }}</td>
                        <td class="val">{{$receipt_details->subtotal}}</td>
                    </tr>
                    @if(!empty($receipt_details->discount))
                    <tr>
                        <td>{{ $receipt_details->discount_label }}</td>
                        <td class="val">(-) {{$receipt_details->discount}}</td>
                    </tr>
                    @endif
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
                    @if(!empty($receipt_details->total_paid))
                    <tr>
                        <td>{!! $receipt_details->total_paid_label !!}</td>
                        <td class="val">{{$receipt_details->total_paid}}</td>
                    </tr>
                    @endif
                    @if(!empty($receipt_details->total_due) && !empty($receipt_details->total_due_label))
                    <tr>
                        <td>{!! $receipt_details->total_due_label !!}</td>
                        <td class="val">{{$receipt_details->total_due}}</td>
                    </tr>
                    @endif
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

    @if(!empty($receipt_details->additional_notes))
        <table style="margin-top: 10px;">
            <tr>
                <td>
                    <div class="bold" style="font-size: 10.5px;">Notes</div>
                    <div style="font-size: 10.5px;">{!! nl2br($receipt_details->additional_notes) !!}</div>
                </td>
            </tr>
        </table>
    @endif

    {{-- ============ ZATCA / QR VERIFICATION ============ --}}
    @if($receipt_details->show_qr_code && !empty($receipt_details->qr_code_text))
        <table style="margin-top: 16px;">
            @if($is_zatca_cleared)
            <tr>
                <td class="center" style="padding-bottom: 8px;"><span class="zatca-badge">ZATCA Cleared</span></td>
            </tr>
            @endif
            <tr>
                <td class="center">
                    <img class="qr" src="data:image/png;base64,{{DNS2D::getBarcodePNG($receipt_details->qr_code_text, 'QRCODE', 3, 3)}}">
                </td>
            </tr>
            <tr>
                <td class="center muted" style="font-size: 9px; padding-top: 4px;">Scan to verify invoice details</td>
            </tr>
        </table>
    @endif

    {{-- ============ FOOTER ============ --}}
    <div class="footer-line" style="margin-top: 18px;">
        {{ $receipt_details->display_name }} — <span class="rtl">{{ $arabic_business_name }}</span>
        @if(!empty($is_pdf))&nbsp;·&nbsp; Page {PAGENO} of {nbpg}@endif &nbsp;·&nbsp; {{ $receipt_details->invoice_no }}
    </div>
</div>
