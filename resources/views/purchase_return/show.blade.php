<div class="modal-dialog modal-xl" role="document">
  <div class="modal-content">
    <div class="modal-header no-print">
      <button type="button" class="close" data-dismiss="modal" aria-label="Close"><span aria-hidden="true">&times;</span></button>
      <h4 class="modal-title" id="modalTitle"> @lang('lang_v1.purchase_return_details') (<b>@lang('purchase.ref_no'):</b> #{{ $purchase->return_parent->ref_no ?? $purchase->ref_no}})
        </h4>
    </div>

    <div class="modal-body">
      @if(empty($purchase->return_parent) && $purchase->document_path)
        <div class="row no-print">
          <div class="col-md-12">
            <a href="{{$purchase->document_path}}"
              download="{{$purchase->document_name}}" class="btn btn-sm btn-success pull-right">
                <i class="fa fa-download"></i>
                  &nbsp;{{ __('purchase.download_document') }}
            </a>
          </div>
        </div>
      @endif

      {{--
          Debit Note — same visual language as the bilingual invoice/credit
          note templates (resources/views/sale_pos/receipts/modern-bilingual.blade.php):
          minimal whitespace-based design, thin rule lines, no colored boxes,
          bilingual (English/Arabic) labels throughout.
      --}}
      @php
          $ar = fn ($key) => __($key, [], 'ar');
          $return_parent = $purchase->return_parent ?? $purchase;
          $business = $purchase->business ?? $purchase->location->business ?? null;
          $arabic_business_name = $business->name ?? '';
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
          .mb-doc .footer-line { border-top: 1px solid #e5e7eb; font-size: 9.5px; color: #6b7280; text-align: center; padding-top: 6px; }
      </style>

      <div class="mb-doc">
          <div class="top-bar"></div>

          {{-- ============ HEADER ============ --}}
          <table style="margin-top: 12px;">
              <tr>
                  <td class="top left" style="width: 50%;">
                      <div class="company-name">{{ $business->name ?? '' }}</div>
                      <div class="company-sub">{{ $purchase->location->name }}</div>
                      @if(!empty($purchase->location->location_address))
                          <div class="company-sub">{!! $purchase->location->location_address !!}</div>
                      @endif
                      @if(!empty($business->tax_number_1))
                          <div class="company-sub">{{$business->tax_label_1}}: {{$business->tax_number_1}}</div>
                      @endif
                  </td>
                  <td class="top right rtl" style="width: 50%;">
                      <div class="company-name">{{ $arabic_business_name }}</div>
                      <div class="company-sub">{{ $purchase->location->name }}</div>
                      @if(!empty($purchase->location->location_address))
                          <div class="company-sub">{!! $purchase->location->location_address !!}</div>
                      @endif
                      @if(!empty($business->tax_number_1))
                          <div class="company-sub">الرقم الضريبي: {{$business->tax_number_1}}</div>
                      @endif
                  </td>
              </tr>
          </table>

          <table style="margin-top: 8px;"><tr><td class="rule">&nbsp;</td></tr></table>

          {{-- ============ DOC TITLE ============ --}}
          <div class="doc-title">
              @lang('lang_v1.purchase_return')&nbsp;&nbsp;&nbsp;<span class="rtl">إشعار مدين</span>
          </div>
          <table><tr><td class="rule">&nbsp;</td></tr></table>

          {{-- ============ INFO TABLE ============ --}}
          <table class="info-table" style="margin-top: 4px;">
              <tr>
                  <td class="lbl-en">@lang('purchase.supplier')</td>
                  <td class="val">{!! $purchase->contact->contact_address !!}</td>
                  <td class="lbl-ar rtl">{{ $ar('purchase.supplier') }}</td>
              </tr>
              <tr>
                  <td class="lbl-en">@lang('lang_v1.return_date')</td>
                  <td class="val">{{@format_date($return_parent->transaction_date)}}</td>
                  <td class="lbl-ar rtl">{{ $ar('lang_v1.return_date') }}</td>
              </tr>
              <tr>
                  <td class="lbl-en">@lang('purchase.ref_no')</td>
                  <td class="val">#{{ $purchase->ref_no }} | @lang('messages.date') {{@format_date($purchase->transaction_date)}}</td>
                  <td class="lbl-ar rtl">{{ $ar('purchase.ref_no') }}</td>
              </tr>
          </table>

          {{-- ============ ITEMS TABLE ============ --}}
          <table class="items" style="margin-top: 10px;">
              <thead>
                  <tr>
                      <th style="width: 5%;">#</th>
                      <th class="left" style="width: 40%;">@lang('product.product_name')<br><span class="pct rtl">المنتج</span></th>
                      <th style="width: 18%;">@lang('sale.unit_price')<br><span class="pct rtl">{{ $ar('sale.unit_price') }}</span></th>
                      <th style="width: 18%;">@lang('lang_v1.return_quantity')<br><span class="pct rtl">{{ $ar('lang_v1.return_quantity') }}</span></th>
                      <th style="width: 19%;">@lang('lang_v1.return_subtotal')<br><span class="pct rtl">{{ $ar('lang_v1.return_subtotal') }}</span></th>
                  </tr>
              </thead>
              <tbody>
                  @php $total_before_tax = 0; @endphp
                  @foreach($purchase->purchase_lines as $purchase_line)
                      @continue($purchase_line->quantity_returned == 0)
                      @php
                          $unit_name = $purchase_line->product->unit->short_name;
                          if (!empty($purchase_line->sub_unit)) {
                              $unit_name = $purchase_line->sub_unit->short_name;
                          }
                          $line_total = $purchase_line->purchase_price_inc_tax * $purchase_line->quantity_returned;
                          $total_before_tax += $line_total;
                      @endphp
                      <tr>
                          <td class="center">{{ $loop->iteration }}</td>
                          <td class="left">
                              {{ $purchase_line->product->name }}
                              @if( $purchase_line->product->type == 'variable')
                                  - {{ $purchase_line->variations->product_variation->name}} - {{ $purchase_line->variations->name}}
                              @endif
                          </td>
                          <td class="center">@format_currency($purchase_line->purchase_price_inc_tax)</td>
                          <td class="center">{{@format_quantity($purchase_line->quantity_returned)}} {{$unit_name}}</td>
                          <td class="center bold">@format_currency($line_total)</td>
                      </tr>
                  @endforeach
              </tbody>
          </table>

          {{-- ============ TOTALS ============ --}}
          <table style="margin-top: 12px;">
              <tr>
                  <td class="top" style="width: 55%;"></td>
                  <td class="top" style="width: 45%;">
                      <table class="totals-table">
                          <tr>
                              <td>@lang('purchase.net_total_amount')</td>
                              <td class="val">@format_currency($total_before_tax)</td>
                          </tr>
                          <tr>
                              <td>@lang('lang_v1.total_return_tax')</td>
                              <td class="val">
                                  @if(!empty($purchase_taxes))
                                      @foreach($purchase_taxes as $k => $v)
                                          @format_currency($v)<br>
                                      @endforeach
                                  @else
                                      @format_currency(0)
                                  @endif
                              </td>
                          </tr>
                          <tr class="grand">
                              <td>@lang('lang_v1.return_total')</td>
                              <td class="val">@format_currency($return_parent->final_total ?? $purchase->final_total)</td>
                          </tr>
                      </table>
                  </td>
              </tr>
          </table>

          {{-- ============ FOOTER ============ --}}
          <div class="footer-line" style="margin-top: 18px;">
              {{ $business->name ?? '' }}
              &nbsp;·&nbsp; #{{ $purchase->ref_no }}
          </div>
      </div>

      <div class="row no-print">
        <div class="col-md-12">
              <strong>{{ __('lang_v1.activities') }}:</strong><br>
              @includeIf('activity_log.activities', ['activity_type' => 'sell'])
          </div>
      </div>
  </div>

    <div class="modal-footer no-print">
      <button type="button" class="tw-dw-btn tw-dw-btn-primary tw-text-white" aria-label="Print"
      onclick="$(this).closest('div.modal-content').printThis();"><i class="fa fa-print"></i> @lang( 'messages.print' )
      </button>
      <button type="button" class="tw-dw-btn tw-dw-btn-neutral tw-text-white" data-dismiss="modal">@lang( 'messages.close' )</button>
    </div>
  </div>
</div>

<script type="text/javascript">
	$(document).ready(function(){
		var element = $('div.modal-xl');
		__currency_convert_recursively(element);
	});
</script>
