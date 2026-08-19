@php
	$pdf_generation_for = ['Original for Buyer'];
	$ar = fn ($key) => __($key, [], 'ar');
	$accent = '#1e3a5f';
@endphp

<style>
	.po-doc { color: #1f2430; font-family: 'DejaVu Sans', sans-serif; }
	.po-doc .ar { direction: rtl; unicode-bidi: embed; color: #6b7280; font-size: 9.5px; display: block; }
	.po-doc .en-label { font-size: 10px; font-weight: bold; color: #374151; text-transform: uppercase; letter-spacing: 0.02em; }
	.po-doc .bi-label { display: block; line-height: 1.3; }
	.po-doc .accent-bar { background: {{ $accent }}; height: 5px; border-radius: 3px 3px 0 0; }
	.po-doc .doc-title { font-size: 19px; font-weight: bold; color: {{ $accent }}; text-transform: uppercase; letter-spacing: 0.03em; }
	table.tpdf {
	  width: 100% !important;
	  border-collapse: collapse;
	  line-height: 1.2;
	}
	table.tpdf, table.tpdf tr, table.tpdf td, table.tpdf th {
	  border: 1px solid #e5e7eb;
	  padding: 6px 10px;
	}
	.box {
		border: 1px solid #e5e7eb;
		border-radius: 6px;
	}
	.po-doc table.table-pdf { width: 100%; border-collapse: collapse; }
	.po-doc table.table-pdf thead th {
		background: {{ $accent }}; color: #fff; font-size: 10.5px; text-transform: uppercase;
		letter-spacing: 0.02em; padding: 6px 8px; text-align: left; border: none;
	}
	.po-doc table.table-pdf tbody td { padding: 6px 8px; border-bottom: 1px solid #eef0f3; font-size: 11px; }
	.po-doc table.table-pdf tbody tr.odd td { background: #fafbfc; }
</style>

@foreach($pdf_generation_for as $pdf_for)
	<link rel="stylesheet" href="{{ asset('css/app.css?v='.$asset_v) }}">
	<div class="po-doc">
		<div class="width-100" style="text-align: center;">
			<span class="doc-title">@lang('lang_v1.purchase_order')</span>
			<span class="ar" style="font-size: 12px; font-weight: bold;">{{ $ar('lang_v1.purchase_order') }}</span>
		</div>
		<div class="accent-bar" style="margin: 8px 0 10px 0;"></div>

		<div class="width-100 box" style="padding: 10px;">
			<div class="width-40 f-left" style="text-align: center;">
				@if(!empty($logo))
					<img src="{{$logo}}" alt="Logo" style="width: 85%; height: 60%; margin: auto;padding-left: 30px;">
				@endif
				<div style="margin-left: 30px;margin-top: 0px;padding-top: 0px;">
					@if(!empty($location_details->custom_field1) && !empty($custom_labels['location']['custom_field_1']))
						{{$custom_labels['location']['custom_field_1']}} : {{$location_details->custom_field1}}
					@endif
					<br>
					@if(!empty($purchase->business->tax_number_1))
						<br>{{$purchase->business->tax_label_1}}: {{$purchase->business->tax_number_1}}
					@endif
					@if(!empty($purchase->business->tax_number_2))
						, {{$purchase->business->tax_label_2}}: {{$purchase->business->tax_number_2}}
					@endif
				</div>
			</div>
			<div class="width-60 f-left" align="center" style="color: {{ $accent }};padding-top: 5px;">
				<strong class="font-23">
					{!!$purchase->business->name!!}
				</strong>
				<br>
				{{ $purchase->location->name }}
				@if(!empty($purchase->location->landmark))
					<br>{{$purchase->location->landmark}}
				@endif
				@if(!empty($purchase->location->city) || !empty($purchase->location->state) || !empty($purchase->location->country))
					{{implode(',', array_filter([$purchase->location->city, $purchase->location->state, $purchase->location->country]))}}
				@endif
				@if(!empty($location_details->mobile) || !empty($location_details->alternate_number))
					<br>
					@lang('lang_v1.contact_no') : {{!empty($location_details->mobile) ? $location_details->mobile .', ': ''}} {{$location_details->alternate_number}}
				@endif
				@if(!empty($location_details->website))
					<br>
					@lang('lang_v1.website'):
					<a href="{!!$location_details->website!!}" target="_blank" style="text-decoration: none;">
						{!!$location_details->website!!}
					</a>
				@endif
				@if(!empty($location_details->email))
					<br>@lang('business.email'): {!!$location_details->email!!}
				@endif
				@if(!empty($location_details->custom_field2) && !empty($custom_labels['location']['custom_field_2']))
					<br>{{$custom_labels['location']['custom_field_2']}} : {{$location_details->custom_field2}}
				@endif
			</div>
		</div>

		<table class="tpdf" style="margin-top: 8px;">
			<tr>
				<td class="width-50">
					<span class="bi-label"><span class="en-label">P.O. NUMBER</span><span class="ar">رقم أمر الشراء</span></span>
					#{{ $purchase->ref_no }}
					<br>
					<span class="bi-label" style="margin-top: 4px;"><span class="en-label">@lang('lang_v1.order_date')</span><span class="ar">{{ $ar('lang_v1.order_date') }}</span></span>
					{{ @format_date($purchase->transaction_date) }}
				</td>
				<td class="width-50">
					@if(!empty($purchase->shipping_custom_field_1))
						<strong>{{$custom_labels['shipping']['custom_field_1'] ?? ''}}:</strong> {{$purchase->shipping_custom_field_1}}
						<br>
					@endif
					<span class="bi-label"><span class="en-label">@lang('lang_v1.delivery_date')</span><span class="ar">{{ $ar('lang_v1.delivery_date') }}</span></span>
					@if(!empty($purchase->delivery_date))
						{{@format_date($purchase->delivery_date)}}
					@else
						{{'-'}}
					@endif
				</td>
			</tr>
			<tr>
				<td class="width-50">
					<span class="bi-label"><span class="en-label">@lang('purchase.supplier')</span><span class="ar">{{ $ar('purchase.supplier') }}</span></span>
					@php
						$customer_address = [];
						if (!empty($purchase->contact->supplier_business_name)) {
							$customer_address[] = $purchase->contact->supplier_business_name;
						}
						if (!empty($purchase->contact->address_line_1)) {
							$customer_address[] = '<br>' . $purchase->contact->address_line_1;
						}
						if (!empty($purchase->contact->address_line_2)) {
							$customer_address[] =  '<br>' . $purchase->contact->address_line_2;
						}
						if (!empty($purchase->contact->city)) {
							$customer_address[] = '<br>' . $purchase->contact->city;
						}
						if (!empty($purchase->contact->state)) {
							$customer_address[] = $purchase->contact->state;
						}
						if (!empty($purchase->contact->country)) {
							$customer_address[] = $purchase->contact->country;
						}
						if (!empty($purchase->contact->zip_code)) {
							$customer_address[] = '<br>' . $purchase->contact->zip_code;
						}
						if (!empty($purchase->contact->name)) {
							$customer_address[] = '<br>' . $purchase->contact->name;
						}
						if (!empty($purchase->contact->mobile)) {
							$customer_address[] = '<br>' .$purchase->contact->mobile;
						}
						if (!empty($purchase->contact->landline)) {
							$customer_address[] = $purchase->contact->landline;
						}
					@endphp
					{!! implode(', ', $customer_address) !!}
					@if(!empty($purchase->contact->email))
						<br>@lang('business.email'): {{$purchase->contact->email}}
					@endif
					@if(!empty($purchase->contact->tax_number))
						<br>@lang('contact.tax_no'): {{$purchase->contact->tax_number}}
					@endif
					@if(!empty($custom_labels['contact']['custom_field_1']) && !empty($purchase->contact->custom_field1))
						<br>{{$custom_labels['contact']['custom_field_1']}} : {{$purchase->contact->custom_field1}}
					@endif
				</td>
				<td class="width-50">
					<span class="bi-label"><span class="en-label">@lang('lang_v1.delivery_at')</span><span class="ar">{{ $ar('lang_v1.delivery_at') }}</span></span>
					{!! $purchase->location->location_address !!}
				</td>
			</tr>
		</table>

		<div class="box" style="margin-top: 10px; overflow: hidden;">
		<table class="table-pdf">
			@php
				$show_cat_code = !empty($invoice_layout->show_cat_code) && $invoice_layout->show_cat_code == 1 ? true : false;
				$show_brand = !empty($invoice_layout->show_brand) && $invoice_layout->show_brand == 1 ? true : false;
				$show_sku = !empty($invoice_layout->show_sku) && $invoice_layout->show_sku == 1 ? true : false;
			@endphp
			<thead>
				<tr>
					<th>#</th>
					<th style="width: 40% !important;">
						<span class="bi-label">{{$invoice_layout->table_product_label}}<span class="ar" style="color:#e5e7eb;">المنتج</span></span>
					</th>
					@if($show_cat_code)
						<th>{{$invoice_layout->cat_code_label}}</th>
					@endif
					<th>
						<span class="bi-label">{{$invoice_layout->table_qty_label}}<span class="ar" style="color:#e5e7eb;">{{ $ar('lang_v1.quantity') }}</span></span>
					</th>
					<th>
						<span class="bi-label">{{$invoice_layout->table_unit_price_label}}<span class="ar" style="color:#e5e7eb;">{{ $ar('sale.unit_price') }}</span></span>
					</th>
					<th>
						<span class="bi-label">{{$invoice_layout->table_subtotal_label}}<span class="ar" style="color:#e5e7eb;">{{ $ar('sale.subtotal') }}</span></span>
					</th>
			</tr>
			</thead>
			@php
				$total = 0.00;
				$is_empty_row_looped = true;
				$tax_array = [];
			@endphp
			@foreach($purchase->purchase_lines as $purchase_line)
				<tr @if($loop->iteration % 2 !== 0) class="odd" @endif>
					<td>{{$loop->iteration}}</td>
					<td style="width: 40% !important;">
						{{ $purchase_line->product->name }}
						@if( $purchase_line->product->type == 'variable')
						  - {{ $purchase_line->variations->product_variation->name}}
						  - {{ $purchase_line->variations->name}}
						 @endif
						@if($show_sku)
						, {{$purchase_line->variations->sub_sku}}
						@endif
						@if($show_brand && !empty($purchase_line->product->brand))
						, {{$purchase_line->product->brand->name ?? ''}}
						@endif
					</td>
					@if($show_cat_code)
						<td>{{ $purchase_line->product->category->short_code ?? '' }}</td>
					@endif
					<td>
						{{@format_quantity($purchase_line->quantity)}} @if(!empty($purchase_line->sub_unit)) {{$purchase_line->sub_unit->actual_name}}  @else {{$purchase_line->product->unit->actual_name}} @endif
						@if($purchase_line->product->unit->sub_units)
							@foreach($purchase_line->product->unit->sub_units as $sub_unit)
								@if($sub_unit->id == $purchase_line->sub_unit_id)
									({{ (float) $sub_unit->base_unit_multiplier }}
									{{ $purchase_line->product->unit->short_name }})
								@endif
							@endforeach
						@endif
					</td>
					<td>@format_currency($purchase_line->purchase_price)</td>
					<td>
						@php
			              $total += ($purchase_line->quantity * $purchase_line->purchase_price);
			              if (!empty($purchase_line->tax_id)) {
			              	$tax_array[$purchase_line->tax_id][] = ($purchase_line->item_tax * $purchase_line->quantity);
			              }
			            @endphp
			            @format_currency($purchase_line->quantity * $purchase_line->purchase_price)
					</td>
				</tr>
				@if(count($purchase->purchase_lines) < 6 && $is_empty_row_looped && $loop->last)
					@php
						$i = 0;
						$is_empty_row_looped = false;
						$loop_until = 0;
						if (count($purchase->purchase_lines) == 1) {
							$loop_until = 5;
						} elseif (count($purchase->purchase_lines) == 2) {
							$loop_until = 4;
						} elseif (count($purchase->purchase_lines) == 3) {
							$loop_until = 3;
						} elseif (count($purchase->purchase_lines) == 4) {
							$loop_until = 3;
						}
					@endphp
					@for($i; $i<= $loop_until ; $i++)
						<tr>
							<td>&nbsp;</td>
							<td>&nbsp;</td>
							@if($show_cat_code)
								<td>&nbsp;</td>
							@endif
							<td>&nbsp;</td>
							<td>&nbsp;</td>
						</tr>
					@endfor
				@endif
			@endforeach
			<tr>
				<td @if($show_cat_code) colspan="4" @else colspan="3" @endif style="text-align: right; font-weight: bold;">
					{{$invoice_layout->sub_total_label}}
				</td>
				<td>
					<strong>@format_currency($total)</strong>
				</td>
			</tr>
			<tr>
				<td @if($show_cat_code) colspan="2" @else colspan="1" @endif style="border: none;">
					@if($purchase->additional_notes)
						{{ $purchase->additional_notes }}
					@else
						--
					@endif
				</td>
				<td colspan="3" style="text-align: right;">
					@if(!empty($tax_array))
						@foreach($tax_array as $key => $value)
							{{$taxes->where('id', $key)->first()->name}} ({{$taxes->where('id', $key)->first()->amount}}%) : @format_currency(array_sum($value)) <br>
						@endforeach
					@endif
					<strong>{{$invoice_layout->total_label}} : @format_currency($purchase->final_total)</strong>
				</td>
			</tr>
			<tr>
				<td colspan="5" style="border: none;">
					<span class="bi-label"><span class="en-label">Amount in Words</span><span class="ar">المبلغ كتابةً</span></span>
					{!!ucfirst($total_in_words)!!}
				</td>
			</tr>
			<tr>
				<td colspan="5" style="border: none;">
					@if(!empty($invoice_layout->footer_text))
						{!!$invoice_layout->footer_text!!}
					@endif
				</td>
			</tr>
		</table>
		</div>

		<table class="tpdf" style="margin-top: 10px;">
			<tr>
				<td colspan="2" style="text-align: center;">
					<span class="bi-label"><span class="en-label">@lang('lang_v1.checked_by')</span><span class="ar">{{ $ar('lang_v1.checked_by') }}</span></span>
				</td>
				<td colspan="2" style="text-align: center;">
					<span class="bi-label"><span class="en-label">@lang('lang_v1.prepared_by')</span><span class="ar">{{ $ar('lang_v1.prepared_by') }}</span></span>
					{{$purchase->sales_person->user_full_name}}
				</td>
				<td colspan="2" style="text-align: center;">
					<br><br>
					@lang('lang_v1.for_business', ['business' => $purchase->business->name])
					<br><br>
					@if(!empty($last_purchase))
						{{$last_purchase->sales_person->user_full_name}}
					@endif
					<br>
					<span class="bi-label"><span class="en-label">{{__('lang_v1.authorized_signatory')}}</span><span class="ar">{{ $ar('lang_v1.authorized_signatory') }}</span></span>
				</td>
			</tr>
		</table>
		@php
			$bottom = '5px';
			if (count($purchase->purchase_lines) >= 3) {
				$bottom = '-15px';
			}
		@endphp
		<div align="center" style="position: fixed;width: 100%;bottom: {{$bottom}};text-align: center; font-size: 9px; color: #9ca3af;">
			This is a computer generated document, no signature required.
			<br>
			<span class="ar">هذا مستند تم إنشاؤه بواسطة الحاسوب، لا حاجة إلى توقيع.</span>
		</div>
	</div>
	@if (!$loop->last)
		<pagebreak>
	@endif
@endforeach
