@php
    $ar = fn ($key) => __($key, [], 'ar');
    $is_outgoing = !empty($transaction) && in_array($transaction->type, ['purchase', 'purchase_return']);
    $voucher_title = $is_outgoing ? 'Payment Voucher' : 'Receipt Voucher';
    $voucher_title_ar = $is_outgoing ? 'سند صرف' : 'سند قبض';
    $business = $transaction->business ?? null;
@endphp

<div class="modal-dialog" role="document">
  <div class="modal-content">
    <div class="modal-header no-print">
      <button type="button" class="close" data-dismiss="modal" aria-label="Close"><span aria-hidden="true">&times;</span></button>
      <h4 class="modal-title">
        @lang( 'lang_v1.view_payment' )
        @if(!empty($single_payment_line->payment_ref_no))
          ( @lang('purchase.ref_no'): {{ $single_payment_line->payment_ref_no }} )
        @endif
      </h4>
    </div>
    <div class="modal-body">

      {{--
          Payment / Receipt Voucher — same visual language as the bilingual
          invoice/credit-note/debit-note templates: minimal whitespace-based
          design, thin rule lines, no colored boxes, bilingual
          (English/Arabic) labels throughout.
      --}}
      <style>
          .mb-doc { color: #111827; font-family: 'DejaVu Sans', sans-serif; font-size: 11px; }
          .mb-doc table { border-collapse: collapse; width: 100%; }
          .mb-doc .rtl { direction: rtl; unicode-bidi: embed; }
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
          .mb-doc .amount-box { border-top: 1px solid #111827; border-bottom: 1px solid #111827; padding: 10px 4px; text-align: center; font-size: 18px; font-weight: bold; }
          .mb-doc .footer-line { border-top: 1px solid #e5e7eb; font-size: 9.5px; color: #6b7280; text-align: center; padding-top: 6px; }
          .mb-doc .sign-line { border-bottom: 1px solid #111827; height: 26px; }
      </style>

      @if(!empty($transaction))
      <div class="mb-doc">
          <div class="top-bar"></div>

          {{-- ============ HEADER ============ --}}
          <table style="margin-top: 12px;">
              <tr>
                  <td class="top left" style="width: 50%;">
                      <div class="company-name">{{ $business->name ?? '' }}</div>
                      @if(!empty($transaction->location))
                          <div class="company-sub">{{ $transaction->location->name }}</div>
                      @endif
                      @if(!empty($business->tax_number_1))
                          <div class="company-sub">{{$business->tax_label_1}}: {{$business->tax_number_1}}</div>
                      @endif
                  </td>
                  <td class="top right rtl" style="width: 50%;">
                      <div class="company-name">{{ $business->name ?? '' }}</div>
                      @if(!empty($transaction->location))
                          <div class="company-sub">{{ $transaction->location->name }}</div>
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
              {{ $voucher_title }}&nbsp;&nbsp;&nbsp;<span class="rtl">{{ $voucher_title_ar }}</span>
          </div>
          <table><tr><td class="rule">&nbsp;</td></tr></table>

          {{-- ============ INFO TABLE ============ --}}
          <table class="info-table" style="margin-top: 4px;">
              <tr>
                  <td class="lbl-en">{{ $is_outgoing ? __('purchase.supplier') : __('contact.customer') }}</td>
                  <td class="val">
                      @if($is_outgoing)
                          {{ $transaction->contact->supplier_business_name ?? $transaction->contact->name ?? '' }}
                      @elseif($transaction->type == 'payroll' && !empty($transaction->transaction_for))
                          {{ $transaction->transaction_for->user_full_name }}
                      @else
                          {{ $transaction->contact->name ?? '' }}
                      @endif
                  </td>
                  <td class="lbl-ar rtl">{{ $is_outgoing ? $ar('purchase.supplier') : $ar('contact.customer') }}</td>
              </tr>
              <tr>
                  <td class="lbl-en">@lang('lang_v1.payment_method')</td>
                  <td class="val">{{ $payment_types[$single_payment_line->method] ?? '' }}</td>
                  <td class="lbl-ar rtl">{{ $ar('lang_v1.payment_method') }}</td>
              </tr>
              <tr>
                  <td class="lbl-en">@lang('lang_v1.paid_on')</td>
                  <td class="val">{{ @format_datetime($single_payment_line->paid_on) }}</td>
                  <td class="lbl-ar rtl">{{ $ar('lang_v1.paid_on') }}</td>
              </tr>
              <tr>
                  <td class="lbl-en">@lang('purchase.ref_no')</td>
                  <td class="val">{{ $single_payment_line->payment_ref_no ?: '--' }}</td>
                  <td class="lbl-ar rtl">{{ $ar('purchase.ref_no') }}</td>
              </tr>
              @if($single_payment_line->method == 'cheque' && !empty($single_payment_line->cheque_number))
              <tr>
                  <td class="lbl-en">@lang('lang_v1.cheque_number')</td>
                  <td class="val">{{ $single_payment_line->cheque_number }}</td>
                  <td class="lbl-ar rtl">{{ $ar('lang_v1.cheque_number') }}</td>
              </tr>
              @endif
              @if($single_payment_line->method == 'cheque' && !empty($single_payment_line->cheque_due_date))
              <tr>
                  <td class="lbl-en">@lang('cheque::lang.due_date')</td>
                  <td class="val">{{ @format_date($single_payment_line->cheque_due_date) }}</td>
                  <td class="lbl-ar rtl">{{ $ar('lang_v1.due_date') }}</td>
              </tr>
              @endif
              @if($single_payment_line->method == 'card' && !empty($single_payment_line->card_number))
              <tr>
                  <td class="lbl-en">@lang('lang_v1.card_number')</td>
                  <td class="val">{{ $single_payment_line->card_number }}</td>
                  <td class="lbl-ar rtl">{{ $ar('lang_v1.card_number') }}</td>
              </tr>
              @endif
              @if($single_payment_line->method == 'card' && !empty($single_payment_line->card_holder_name))
              <tr>
                  <td class="lbl-en">@lang('lang_v1.card_holder_name')</td>
                  <td class="val">{{ $single_payment_line->card_holder_name }}</td>
                  <td class="lbl-ar rtl"></td>
              </tr>
              @endif
              @if(in_array($single_payment_line->method, ['custom_pay_1', 'custom_pay_2', 'custom_pay_3']) && !empty($single_payment_line->transaction_no))
              <tr>
                  <td class="lbl-en">@lang('lang_v1.transaction_number')</td>
                  <td class="val">{{ $single_payment_line->transaction_no }}</td>
                  <td class="lbl-ar rtl">{{ $ar('lang_v1.transaction_number') }}</td>
              </tr>
              @endif
          </table>

          {{-- ============ AMOUNT ============ --}}
          <table style="margin-top: 14px;">
              <tr>
                  <td class="amount-box">
                      @format_currency($single_payment_line->amount)
                  </td>
              </tr>
          </table>
          <table style="margin-top: 6px;">
              <tr>
                  <td style="width: 50%; font-size: 10.5px;">
                      {{ ucfirst(app(\App\Utils\Util::class)->numToWord($single_payment_line->amount, 'en')) }}
                  </td>
                  <td class="rtl" style="width: 50%; font-size: 10.5px; text-align: right;">
                      {{ app(\App\Utils\Util::class)->numToWord($single_payment_line->amount, 'ar') }}
                  </td>
              </tr>
          </table>

          @if(!empty($single_payment_line->note))
          <table style="margin-top: 10px;">
              <tr>
                  <td style="font-size: 10.5px;"><b>@lang('purchase.payment_note'):</b> {{ $single_payment_line->note }}</td>
              </tr>
          </table>
          @endif

          {{-- ============ SIGNATURES ============ --}}
          <table style="margin-top: 26px;">
              <tr>
                  <td style="width: 50%; padding-right: 14px;">
                      <div class="sign-line"></div>
                      <div style="margin-top: 4px; font-size: 10px;">
                          {{ $is_outgoing ? 'Received by' : 'Paid by' }} <span class="rtl muted">{{ $is_outgoing ? 'استلم بواسطة' : 'دفع بواسطة' }}</span>
                      </div>
                  </td>
                  <td style="width: 50%;">
                      <div class="sign-line"></div>
                      <div style="margin-top: 4px; font-size: 10px;">
                          {{__('lang_v1.authorized_signatory')}} <span class="rtl muted">{{ $ar('lang_v1.authorized_signatory') }}</span>
                      </div>
                  </td>
              </tr>
          </table>

          <div class="footer-line" style="margin-top: 18px;">
              {{ $business->name ?? '' }}
          </div>
      </div>
      @endif

      @if(!empty($single_payment_line->document_path))
        <div class="no-print" style="margin-top: 10px;">
          <a href="{{$single_payment_line->document_path}}" class="tw-dw-btn tw-dw-btn-xs tw-dw-btn-outline tw-dw-btn-accent" download="{{$single_payment_line->document_name}}"><i class="fa fa-download" data-toggle="tooltip" title="{{__('purchase.download_document')}}"></i> {{__('purchase.download_document')}}</a>
        </div>
      @endif
    </div>
    <div class="modal-footer no-print">
      <button type="button" class="tw-dw-btn tw-dw-btn-primary tw-text-white"
        aria-label="Print"
          onclick="$(this).closest('div.modal').printThis();">
        <i class="fa fa-print"></i> @lang( 'messages.print' )
      </button>
      <button type="button" class="tw-dw-btn tw-dw-btn-neutral tw-text-white" data-dismiss="modal">@lang( 'messages.close' )
      </button>
    </div>
  </div>
</div>
