{{--
    A4 ZATCA Tax Invoice — matches the "Al Khairat" reference layout.
    Header: English company info (left) | Logo (center) | Arabic company info (right)
    Table-based only (DomPDF / mPDF safe). No flexbox / grid.
--}}
@php
    $zatca = json_decode($location_details->zatca_details ?? '{}');

    $subtotal       = 0;   // total before discount
    $total_discount = 0;
    $total_tax      = 0;

    $lines = $receipt_details->lines ?? [];

    // pre-compute totals so they can be printed in the summary box
    foreach ($lines as $l) {
        $q  = (float) ($l['quantity_uf'] ?? 0);
        $up = (float) ($l['unit_price_before_discount_uf'] ?? 0);
        $subtotal += $up * $q;
        $d = $transactionUtil->get_sell_line_discount_amount(
            $l['line_discount_type_uf'] ?? null,
            $l['line_discount_amount_uf'] ?? 0,
            $up
        );
        $total_discount += round($d * $q, 2);
        $total_tax      += (float) ($l['tax'] ?? 0) * $q;
    }
    $net_after_discount = $subtotal - $total_discount;
    $vat_percent = $net_after_discount > 0 ? round(($total_tax / $net_after_discount) * 100) : 15;

    $min_rows = 12; // keeps the items box tall like the printed form
@endphp

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <style>
        @page { margin: 26px 24px 58px 24px; }

        body {
            font-family: "DejaVu Sans", "Amiri", "Times New Roman", serif;
            font-size: 11px;
            color: #111;
            margin: 0;
        }

        table { border-collapse: collapse; width: 100%; }
        td, th { vertical-align: middle; padding: 3px 6px; }

        .b   { border: 1px solid #111; }
        .bt  { border-top: 1px solid #111; }
        .bb  { border-bottom: 1px solid #111; }
        .bl  { border-left: 1px solid #111; }
        .br  { border-right: 1px solid #111; }

        .center { text-align: center; }
        .right  { text-align: right; }
        .left   { text-align: left; }
        .bold   { font-weight: bold; }
        .rtl    { direction: rtl; }
        .top    { vertical-align: top; }

        /* ---------- header ---------- */
        .company-en  { font-size: 15.5px; font-weight: bold; line-height: 1.35; letter-spacing: .2px; }
        .company-ar  { font-size: 15.5px; font-weight: bold; line-height: 1.6; direction: rtl; }
        .sub-en      { font-size: 10.5px; line-height: 1.5; }
        .sub-ar      { font-size: 10.5px; line-height: 1.7; direction: rtl; }
        .logo        { max-height: 78px; max-width: 150px; }

        .rule { border-bottom: 1.2px solid #111; height: 0; font-size: 0; line-height: 0; }

        /* ---------- doc title ---------- */
        .doc-title {
            border: 1px solid #111;
            border-radius: 3px;
            font-size: 13px;
            font-weight: bold;
            text-align: center;
            padding: 4px 18px;
            background: #f4f4f4;
        }

        /* ---------- meta (customer) ---------- */
        .meta td { border: 1px solid #111; font-size: 11px; padding: 4px 7px; height: 17px; }
        .meta .lbl { background: #f7f7f7; font-weight: bold; white-space: nowrap; }

        /* ---------- items ---------- */
        .items th {
            border: 1px solid #111;
            background: #f0f0f0;
            font-weight: bold;
            font-size: 11px;
            text-align: center;
            padding: 5px 4px;
            line-height: 1.3;
        }
        .items td { border-left: 1px solid #111; border-right: 1px solid #111; font-size: 11px; padding: 4px 6px; }
        .items .row td { border-bottom: 1px solid #dcdcdc; }
        .items .filler td { height: 16px; }
        .items .close td { border-bottom: 1px solid #111; }

        /* ---------- totals ---------- */
        .totals td { font-size: 11.5px; padding: 4px 8px; border-bottom: 1px solid #111; }
        .totals .lbl { text-align: right; direction: rtl; font-weight: bold; }
        .totals .val { text-align: right; width: 92px; }
        .totals .due td { background: #ececec; font-weight: bold; font-size: 12.5px; }

        .words-bar {
            border: 1px solid #111;
            background: #f7f7f7;
            font-weight: bold;
            font-size: 11px;
            padding: 5px 8px;
        }

        .qr { height: 108px; width: 108px; }

        .sign-line { border-bottom: 1px solid #111; height: 14px; width: 100%; }

        .footer-bar {
            border-top: 1.2px solid #111;
            font-size: 11px;
            font-weight: bold;
            text-align: center;
            padding: 5px 0 2px 0;
            line-height: 1.6;
        }
        .page-num { text-align: center; font-size: 10px; color: #444; padding-top: 3px; }
    </style>
</head>
<body>

{{-- ==================== HEADER ==================== --}}
<table>
    <tr>
        {{-- English company info (LEFT) --}}
        <td width="39%" class="top left">
            <div class="company-en">{!! $receipt_details->display_name !!}</div>
            @if (!empty($receipt_details->tagline))
                <div class="sub-en">{!! $receipt_details->tagline !!}</div>
            @endif
            @if (!empty($receipt_details->location_custom_field_1_value))
                <div class="sub-en">Owner: {{ $receipt_details->location_custom_field_1_value }}</div>
            @endif
            @if (!empty($receipt_details->location_custom_field_2_value))
                <div class="sub-en">C.R No. {{ $receipt_details->location_custom_field_2_value }}</div>
            @endif
        </td>

        {{-- Logo (CENTER) --}}
        <td width="22%" class="center">
            @if (!empty($receipt_details->logo))
                <img class="logo" src="{{ $receipt_details->logo }}" alt="Logo">
            @endif
        </td>

        {{-- Arabic company info (RIGHT) --}}
        <td width="39%" class="top right">
            <div class="company-ar">{{ $zatca->organization_name ?? $receipt_details->display_name }}</div>
            @if (!empty($receipt_details->tagline_ar))
                <div class="sub-ar">{!! $receipt_details->tagline_ar !!}</div>
            @endif
            @if (!empty($receipt_details->location_custom_field_1_value))
                <div class="sub-ar">لصاحبها : {{ $receipt_details->location_custom_field_1_value }}</div>
            @endif
            @if (!empty($receipt_details->location_custom_field_2_value))
                <div class="sub-ar">س - ت : {{ $receipt_details->location_custom_field_2_value }}</div>
            @endif
        </td>
    </tr>
    <tr>
        <td class="left bold" style="padding-top:2px;">VAT No: {{ $zatca->vat_number ?? '' }}</td>
        <td></td>
        <td class="right bold rtl" style="padding-top:2px;">الرقم الضريبي : {{ $zatca->vat_number ?? '' }}</td>
    </tr>
    <tr><td colspan="3" class="rule" style="padding:0;">&nbsp;</td></tr>
</table>

{{-- ==================== DOC TITLE ==================== --}}
<table style="margin-top:8px;">
    <tr>
        <td class="center" style="padding:0;">
            <table style="width:auto; margin:0 auto;">
                <tr><td class="doc-title rtl">فاتورة ضريبية &nbsp;/&nbsp; Tax Invoice</td></tr>
            </table>
        </td>
    </tr>
</table>

{{-- ==================== INVOICE / CUSTOMER META ==================== --}}
<table class="meta" style="margin-top:7px;">
    <tr>
        <td class="lbl" width="14%">Invoice No.</td>
        <td width="22%" class="center bold">{!! $receipt_details->invoice_no !!}</td>
        <td class="lbl" width="14%">Payment Type</td>
        <td width="22%" class="center">{{ $receipt_details->payment_method ?? '' }}</td>
        <td class="lbl rtl right" width="14%">رقم الفاتورة</td>
        <td width="14%" class="center">{{ $receipt_details->customer_id ?? '' }}</td>
    </tr>
    <tr>
        <td class="lbl">Date &amp; Time</td>
        <td class="center">{!! $receipt_details->invoice_date !!}</td>
        <td class="lbl">Customer Name</td>
        <td colspan="2" class="center rtl">{{ $receipt_details->customer_name ?? '' }}</td>
        <td class="lbl rtl right">اسم العميل</td>
    </tr>
    <tr>
        <td class="lbl">Customer VAT</td>
        <td class="center">{{ $receipt_details->customer_tax_number ?? '' }}</td>
        <td class="lbl">Address</td>
        <td colspan="2" class="center rtl">{!! ltrim($receipt_details->customer_info_address ?? '', "\n") !!}</td>
        <td class="lbl rtl right">عنوان العميل</td>
    </tr>
    <tr>
        <td class="lbl">Mobile No.</td>
        <td class="center">{{ $receipt_details->customer_mobile ?? ($receipt_details->customer_contact_number ?? '') }}</td>
        <td class="lbl">C.R No.</td>
        <td colspan="2" class="center">{{ $receipt_details->customer_custom_field1 ?? '' }}</td>
        <td class="lbl rtl right">رقم الجوال للعميل</td>
    </tr>
</table>

{{-- ==================== ITEMS ==================== --}}
<table class="items" style="margin-top:8px;">
    <thead>
        <tr>
            <th width="13%">رقم الصنف<br>Item No</th>
            <th width="41%">اسم الصنف / البيان<br>Description</th>
            <th width="12%">الكمية<br>QTY</th>
            <th width="17%">سعر الوحدة<br>Unit Price</th>
            <th width="17%">الأجمالي<br>Total</th>
        </tr>
    </thead>
    <tbody>
    @foreach ($lines as $line)
        @php $unitPrice = (float) ($line['unit_price_before_discount_uf'] ?? 0); @endphp
        <tr class="row">
            <td class="center">{{ $line['sub_sku'] ?? '' }}</td>
            <td class="rtl right">{!! $line['name'] !!}</td>
            <td class="right">{{ $line['quantity'] ?? '' }}</td>
            <td class="right">@format_currency($unitPrice)</td>
            <td class="right">@format_currency($line['line_total_uf'] ?? 0)</td>
        </tr>
    @endforeach

    @for ($i = count($lines); $i < $min_rows; $i++)
        <tr class="filler"><td></td><td></td><td></td><td></td><td></td></tr>
    @endfor
    <tr class="close"><td></td><td></td><td></td><td></td><td></td></tr>
    </tbody>
</table>

{{-- ==================== QR + TOTALS ==================== --}}
<table style="margin-top:10px;">
    <tr>
        {{-- QR (left) --}}
        <td width="26%" class="top left">
            @if (!empty($zatca_qr_code))
                <img class="qr" src="data:image/png;base64,{{ DNS2D::getBarcodePNG($zatca_qr_code, 'QRCODE', 2.0, 2.0, [0, 0, 0]) }}" alt="QR">
            @endif
        </td>

        {{-- Totals (right) --}}
        <td width="74%" class="top">
            <table class="totals">
                <tr>
                    <td class="lbl">الأجمالي &nbsp;/&nbsp; Total</td>
                    <td class="val">@format_currency($subtotal)</td>
                </tr>
                <tr>
                    <td class="lbl">الخصم &nbsp;/&nbsp; Discount</td>
                    <td class="val">@format_currency($total_discount)</td>
                </tr>
                <tr>
                    <td class="lbl">الأجمالي بعد الخصم &nbsp;/&nbsp; Total After Discount</td>
                    <td class="val">@format_currency($net_after_discount)</td>
                </tr>
                <tr>
                    <td class="lbl">ضريبة القيمة المضافة {{ $vat_percent }}% &nbsp;/&nbsp; VAT</td>
                    <td class="val">@format_currency($total_tax)</td>
                </tr>
                <tr class="due">
                    <td class="lbl">المستحق &nbsp;/&nbsp; Amount Due</td>
                    <td class="val">@format_currency($receipt_details->total_unformatted)</td>
                </tr>
            </table>
        </td>
    </tr>
</table>

{{-- ==================== AMOUNT IN WORDS ==================== --}}
<table style="margin-top:8px;">
    <tr>
        <td class="words-bar left" width="50%">
            {{ $transactionUtil->numberToCurrencyWords($receipt_details->total_unformatted, 'riyal', 'halala', 'en') }}
        </td>
        <td class="words-bar right rtl" width="50%">
            {{ $transactionUtil->numberToCurrencyWords($receipt_details->total_unformatted, 'ريالًا و', ' هللة فقط', 'ar') }}
        </td>
    </tr>
</table>

{{-- ==================== SIGNATURES ==================== --}}
<table style="margin-top:22px;">
    <tr>
        <td width="18%" class="right rtl bold">: المستلم / Receiver</td>
        <td width="30%"><div class="sign-line"></div></td>
        <td width="4%"></td>
        <td width="18%" class="right rtl bold">: البائع / Seller</td>
        <td width="30%"><div class="sign-line"></div></td>
    </tr>
    <tr>
        <td class="right rtl bold" style="padding-top:12px;">: التوقيع / Signature</td>
        <td style="padding-top:12px;"><div class="sign-line"></div></td>
        <td></td>
        <td class="right rtl bold" style="padding-top:12px;">: التوقيع / Signature</td>
        <td style="padding-top:12px;"><div class="sign-line"></div></td>
    </tr>
</table>

{{-- ==================== FOOTER ==================== --}}
<table style="margin-top:18px;">
    <tr>
        <td class="footer-bar">
            @if (!empty($receipt_details->footer_text))
                <div class="rtl">{!! $receipt_details->footer_text !!}</div>
            @endif
            <div class="rtl">
                {!! $receipt_details->address !!}
                @if (!empty($location_details->mobile)) &nbsp;-&nbsp; رقم الجوال : {{ $location_details->mobile }} @endif
            </div>
            @if (!empty($location_details->email) || !empty($location_details->website))
                <div>
                    {{ $location_details->email ?? '' }}
                    {{ !empty($location_details->website) ? ' - ' . $location_details->website : '' }}
                </div>
            @endif
        </td>
    </tr>
</table>

<div class="page-num">Page {PAGENO} of {nbpg}</div>

</body>
</html>
