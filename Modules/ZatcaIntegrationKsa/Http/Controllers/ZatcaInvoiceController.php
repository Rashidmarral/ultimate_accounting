<?php

namespace Modules\ZatcaIntegrationKsa\Http\Controllers;

use App\BusinessLocation;
use App\Product;
use App\TaxRate;
use App\Transaction;
use App\Utils\TransactionUtil;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Modules\ZatcaIntegrationKsa\Utils\ZatcaUtil;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use InvalidArgumentException;
use Modules\ZatcaIntegrationKsa\Entities\ZatcaDocument;
use Modules\ZatcaIntegrationKsa\Http\Controllers\src\Invoice\AdditionalDocumentReference;
use Modules\ZatcaIntegrationKsa\Http\Controllers\src\Invoice\AllowanceCharge;
use Modules\ZatcaIntegrationKsa\Http\Controllers\src\Invoice\BillingReference;
use Modules\ZatcaIntegrationKsa\Http\Controllers\src\Invoice\Client;
use Modules\ZatcaIntegrationKsa\Http\Controllers\src\Invoice\Delivery;
use Modules\ZatcaIntegrationKsa\Http\Controllers\src\Invoice\InvoiceGenerator;
use Modules\ZatcaIntegrationKsa\Http\Controllers\src\Invoice\InvoiceLine;
use Modules\ZatcaIntegrationKsa\Http\Controllers\src\Invoice\LegalMonetaryTotal;
use Modules\ZatcaIntegrationKsa\Http\Controllers\src\Invoice\LineTaxCategory;
use Modules\ZatcaIntegrationKsa\Http\Controllers\src\Invoice\PaymentType;
use Modules\ZatcaIntegrationKsa\Http\Controllers\src\Invoice\PIH;
use Modules\ZatcaIntegrationKsa\Http\Controllers\src\Invoice\ReturnReason;
use Modules\ZatcaIntegrationKsa\Http\Controllers\src\Invoice\Supplier;
use Modules\ZatcaIntegrationKsa\Http\Controllers\src\Invoice\TaxesTotal;
use Modules\ZatcaIntegrationKsa\Http\Controllers\src\Invoice\TaxSubtotal;

class ZatcaInvoiceController extends Controller
{
    /**
     * Prepare customer name for ZATCA compliance
     * Ensures total length of prefix, first, middle, last name doesn't exceed 127 characters
     * 
     * @param object $contact
     * @return string
     */
    private function prepareCustomerNameForZatca($contact)
    {
        // Get individual name fields with fallback to legacy name field
        $prefix = $contact->prefix ?? '';
        $firstName = $contact->first_name ?? '';
        $middleName = $contact->middle_name ?? '';
        $lastName = $contact->last_name ?? '';
        
        // If no individual fields are set, use the legacy name field
        if (empty($prefix) && empty($firstName) && empty($middleName) && empty($lastName)) {
            $name = $contact->name ?? 'Customer';
            // Truncate if needed for safety
            return strlen($name) > 127 ? substr($name, 0, 127) : $name;
        }
        
        // Build full name from individual fields
        $fullName = trim(implode(' ', array_filter([$prefix, $firstName, $middleName, $lastName])));
        
        // If full name is empty, fallback to name field
        if (empty($fullName)) {
            $fullName = $contact->name ?? 'Customer';
            return strlen($fullName) > 127 ? substr($fullName, 0, 127) : $fullName;
        }
        
        // Check if total length exceeds 127 characters
        if (strlen($fullName) > 127) {
            // Log the truncation for monitoring
            Log::warning("Customer name truncated for ZATCA compliance", [
                'contact_id' => $contact->id ?? null,
                'original_name' => $fullName,
                'original_length' => strlen($fullName)
            ]);
            
            // Method 1: Try to intelligently truncate each part proportionally
            $parts = array_filter([$prefix, $firstName, $middleName, $lastName]);
            $totalParts = count($parts);
            $excess = strlen($fullName) - 127;
            $truncatedParts = [];
            
            foreach (['prefix', 'firstName', 'middleName', 'lastName'] as $field) {
                $value = $$field;
                if (!empty($value)) {
                    if ($excess > 0) {
                        // Calculate how much to trim from this part
                        $partLength = strlen($value);
                        $trimAmount = min($partLength, ceil($excess / $totalParts));
                        $truncatedValue = substr($value, 0, $partLength - $trimAmount);
                        $excess -= $trimAmount;
                        $totalParts--;
                    } else {
                        $truncatedValue = $value;
                    }
                    
                    if (!empty($truncatedValue)) {
                        $truncatedParts[] = $truncatedValue;
                    }
                }
            }
            
            $fullName = trim(implode(' ', $truncatedParts));
            
            // Method 2: If still exceeds 127, do a hard truncation
            if (strlen($fullName) > 127) {
                $fullName = substr($fullName, 0, 127);
                // Ensure we don't cut in the middle of a word
                $lastSpace = strrpos($fullName, ' ');
                if ($lastSpace !== false && $lastSpace > 100) {
                    $fullName = substr($fullName, 0, $lastSpace);
                }
            }
            
            // Log the truncated name for reference
            Log::info("Customer name truncated result", [
                'contact_id' => $contact->id ?? null,
                'truncated_name' => $fullName,
                'new_length' => strlen($fullName)
            ]);
        }
        
        return $fullName;
    }

    /**
     * Validate customer name for ZATCA compliance
     * 
     * @param object $contact
     * @return bool
     */
    private function validateCustomerNameForZatca($contact)
    {
        $name = $this->prepareCustomerNameForZatca($contact);
        return !empty($name) && strlen($name) <= 127;
    }

    private function storeZatcaDocument(array $data)
    {
        try {
            return ZatcaDocument::create($data);
        } catch (\Exception $e) {
            Log::error('Failed to persist ZATCA document: ' . $e->getMessage());
            return null;
        }
    }
    
    public function salesList()
    {
        if (!auth()->user()->can('ZatcaIntegrationKsa.sales')) {
            abort(403, 'Unauthorized action.');
        }

        $business_id = request()->session()->get('user.business_id');
        $business_locations = BusinessLocation::forDropdown($business_id, false);

        return view('zatcaintegrationksa::sale.sales_list', compact('business_locations'));
    }

    public function returnSalesList()
    {
        if (!auth()->user()->can('ZatcaIntegrationKsa.sales_return')) {
            abort(403, 'Unauthorized action.');
        }

        $business_id = request()->session()->get('user.business_id');
        $business_locations = BusinessLocation::forDropdown($business_id, false);

        return view('zatcaintegrationksa::sale.return_sales_list', compact('business_locations'));
    }

    public function sycs_sale($id)
    {
        try {
            \DB::beginTransaction();

            $business_id = request()->session()->get('user.business_id');

            $query = Transaction::where('business_id', $business_id)
                ->where('status', 'final')
                ->where('id', $id)->firstOrFail();

            // Retrieve the business location associated with the transaction.
            $businessLocation = BusinessLocation::where('id', $query->location_id)
                ->where('business_id', $business_id)
                ->whereNotNull('zatca_response')
                ->whereNotNull('zatca_details')
                ->first();

            if (!$businessLocation) {
                return [
                    'success' => 0,
                    'msg' => __('zatcaintegrationksa::lang.missing_zatca_details'),
                ];
            }

            $response = $this->sync_zatca_sale($id, $business_id);

            if (!$response['success']) {
                $output = [
                    'success' => 0,
                    'msg' => $response['msg'],
                ];
                // Commit to persist failure audit (e.g., ZatcaDocument error event, status updates)
                \DB::commit();
                return $output;
            }

            \DB::commit();

            $output = [
                'success' => 1,
                'msg' => __('lang_v1.success'),
            ];

            return $output;
        } catch (\Exception $e) {
            \DB::rollBack();
            // Log the error or handle it as needed.
            Log::error(__('zatcaintegrationksa::lang.failed_to_process_sale', ['error' => $e->getMessage()]));
            return [
                'success' => 0,
                'msg' => __('zatcaintegrationksa::lang.failed_to_process_sale', ['error' => $e->getMessage()]),
            ];
        }
    }

    public function sync_zatca_sale($id, $business_id)
    {
        try {
            // Query the transaction with the given ID and include contact and sell lines.
            $query = Transaction::where('business_id', $business_id)
                ->where('id', $id)
                ->with(['contact', 'sell_lines', 'sell_lines.variations.product_variation', 'sell_lines.variations']);
            $sell = $query->firstOrFail();

            // Retrieve the business location associated with the transaction.
            $businessLocation = BusinessLocation::where('id', $sell->location_id)
                ->where('business_id', $business_id)
                ->firstOrFail();

            // Validate customer name for ZATCA compliance
            if (!$this->validateCustomerNameForZatca($sell->contact)) {
                $customerName = $this->prepareCustomerNameForZatca($sell->contact);
                Log::error('Customer name validation failed for ZATCA', [
                    'contact_id' => $sell->contact->id ?? null,
                    'name' => $customerName,
                    'length' => strlen($customerName)
                ]);
                
                return [
                    'success' => 0,
                    'msg' => __('zatcaintegrationksa::lang.name_length_exceeded'),
                ];
            }

            // Initialize client information with proper name handling
            $customerName = $this->prepareCustomerNameForZatca($sell->contact);
            
            $client = (new Client())
                ->setVatNumber($sell->contact->tax_number)
                ->setStreetName($sell->contact->street_name)
                ->setBuildingNumber($sell->contact->building_number)
                ->setPlotIdentification($sell->contact->additional_number)
                ->setSubDivisionName($sell->contact->state)
                ->setCityName($sell->contact->city)
                ->setPostalNumber($sell->contact->zip_code)
                ->setCountryName($sell->contact->country ?? 'SA')
                ->setClientName($customerName);

            // Decode the response and setting data from the business location.
            $responseData = json_decode($businessLocation->zatca_response, true);
            $setting = json_decode($businessLocation->zatca_details, true);

            // Initialize supplier information.
            $supplier = (new Supplier())
                ->setCrn($setting['crn'] ?? '')
                ->setStreetName($setting['street_name'] ?? '')
                ->setBuildingNumber($setting['building_number'] ?? '')
                ->setPlotIdentification($setting['plot_identification'] ?? '')
                ->setSubDivisionName($setting['sub_division_name'] ?? '')
                ->setCityName($setting['city_name'] ?? '')
                ->setPostalNumber($setting['postal_number'])
                ->setCountryName($setting['country_name'])
                ->setVatNumber($setting['vat_number'])
                ->setVatName($setting['vat_name']);

            // Initialize delivery information.
            $delivery = (new Delivery())
                ->setDeliveryDateTime(date('Y-m-d', strtotime($sell->transaction_date)));

            // Initialize payment type.
            $paymentType = (new PaymentType())
                ->setPaymentType('1');
            
            // Retrieve the last hash by location.
            $portalMode = (isset($setting) && isset($setting['portal_mode'])) ? $setting['portal_mode'] : 'developer-portal';
            $pih = $this->getLastHashByLocation($sell->location_id, $business_id, $portalMode);

            // Initialize previous hash.
            $previous_hash = (new PIH())
                ->setPIH($pih);

            $icv = $this->getNextDocumentIcv($sell->location_id, $business_id);

            // Initialize additional document reference.
            $additionalDocumentReference = (new AdditionalDocumentReference())
                ->setInvoiceID($icv);

            // Initialize variables for calculation.
            $sub_total = 0;
            $tax_amount = 0;
            $discountTotal = 0;
            $invoiceLines = [];
            $taxSubtotals = [];
            $allowanceCharge = [];

            // Process each sell line.
            foreach ($sell->sell_lines as $index => $line) {
                try {
                    // Retrieve product name.
                    $product = Product::findOrFail($line->product_id);

                    $product_name = $product->name;

                    if ($product->type == 'variable') {
                        $variation_name = $line->variations->product_variation->name ?? '';
                        $variation_value = $line->variations->name ?? '';
                        $product_name .= " - {$variation_name} - {$variation_value}";
                    }
                    $sub_sku = $line->variations->sub_sku ?? '';
                    $brand = $product->brand->name ?? '';
                    $product_name .= !empty($sub_sku) ? ", {$sub_sku}" : '';
                    $product_name .= !empty($brand) ? ", {$brand}" : '';

                    // Clean the product name to remove special characters
                    $zatcaUtil = new ZatcaUtil();
                    $product_name = $zatcaUtil->cleanItemName($product_name);

                    // Calculate line discount total.
                    $transactionUtil = new TransactionUtil();
                    $line_discount_total = round($transactionUtil->get_sell_line_discount_amount($line->line_discount_type, $line->line_discount_amount, $line->unit_price_before_discount) * $line->quantity, 2);

                    // Calculate line subtotal.
                    $line_subtotal = $line->unit_price * $line->quantity;
                    // Calculate line tax total.
                    $line_tax_total = $line->item_tax * $line->quantity;
                    // Update total calculations.
                    $sub_total = $sub_total + $line_subtotal;
                    $discountTotal = $discountTotal + $line_discount_total;

                    // Calculate tax percentage.
                    $taxPercentage = round(TaxRate::find($line->tax_id)->amount ?? 0, 2);

                    $taxcategory = $this->getChargeTaxCategory($taxPercentage);

                    // Update tax subtotals.
                    if (!isset($taxSubtotals[$taxPercentage])) {
                        $taxSubtotals[$taxPercentage] = ['taxable' => 0, 'tax' => 0, 'taxcategory' => ''];
                    }

                    $taxSubtotals[$taxPercentage]['taxable'] = $taxSubtotals[$taxPercentage]['taxable'] + ($line_subtotal);
                    $taxSubtotals[$taxPercentage]['taxcategory'] = $taxcategory;

                    // Create invoice line.
                    $invoiceLines[] = (new InvoiceLine())
                        ->setLineID($line->id)
                        ->setLineName($product_name)
                        ->setLineCurrency('SAR')
                        ->setLinePrice(round($line->unit_price, 2))
                        ->setLineQuantity(round($line->quantity, 2))
                        ->setLineSubTotal(round($line_subtotal, 2))
                        ->setLineTaxTotal(round($line_tax_total, 2))
                        ->setLineNetTotal(round($line_subtotal + $line_tax_total, 2))
                        ->setLineTaxCategories((new LineTaxCategory())
                            ->setTaxCategory($taxcategory)
                            ->setTaxPercentage($taxPercentage)
                            ->getElement())
                        ->setLineDiscountReason('Applied Discount')
                        ->setLineDiscountAmount(round($line_discount_total, 2))
                        ->getElement();

                    // Create allowance charge.
                    $allowanceCharge[] = (new AllowanceCharge())
                        ->setAllowanceChargeCurrency('SAR')
                        ->setAllowanceChargeIndex(1 + $index)
                        ->setAllowanceChargeAmount(round($line_discount_total, 2))
                        ->setAllowanceChargeTaxCategory($taxcategory)
                        ->setAllowanceChargeTaxPercentage($taxPercentage)
                        ->getElement();
                } catch (\Exception $e) {
                    Log::error(__('zatcaintegrationksa::lang.failed_to_process_sell_line', ['error' => $e->getMessage()]));
                    $sell->zatca_status = 'failed';
                    $sell->save();
                    $portalMode = (isset($setting) && isset($setting['portal_mode'])) ? $setting['portal_mode'] : 'developer-portal';
                    $this->storeZatcaDocument([
                        'icv' => isset($icv) ? $icv : $this->getNextDocumentIcv($sell->location_id, $sell->business_id),
                        'uuid' => (string) Str::orderedUuid(),
                        'hash' => null,
                        'xml' => null,
                        'sent_to_zatca' => false,
                        'sent_to_zatca_status' => 'failed',
                        'signing_time' => null,
                        'response' => $e->getMessage(),
                        'response_source' => 'self',
                        'type' => 'sale',
                        'transaction_id' => $sell->id,
                        'location_id' => $sell->location_id,
                        'business_id' => $sell->business_id,
                        'portal_mode' => $portalMode,
                    ]);
                    return [
                        'success' => 0,
                        'msg' => __('zatcaintegrationksa::lang.failed_to_process_sell_line', ['error' => $e->getMessage()]),
                    ];
                }
            }

            // Recompute tax per ZATCA formula: Tax = ROUND(Taxable * Rate / 100, 2)
            $recomputedTaxAmount = 0;
            foreach ($taxSubtotals as $percentage => $values) {
                $computedTax = ($values['taxable'] * $percentage) / 100;
                $taxSubtotals[$percentage]['tax'] = $computedTax;
                $recomputedTaxAmount = $recomputedTaxAmount + $computedTax;
            }

            $tax_amount = round($recomputedTaxAmount, 2);

            // Prepare tax subtotal elements.
            $taxSubtotalElements = [];
            foreach ($taxSubtotals as $percentage => $values) {
                try {
                    $taxSubtotalElements[] = (new TaxSubtotal())
                        ->setTaxCurrencyCode('SAR')
                        ->setTaxableAmount(round($values['taxable'], 2))
                        ->setTaxAmount(round($values['tax'], 2))
                        ->setTaxCategory($values['taxcategory'])
                        ->setTaxPercentage(round($percentage, 2))
                        ->getElement();
                } catch (\Exception $e) {
                    Log::error(__('zatcaintegrationksa::lang.failed_to_process_tax_subtotal', ['error' => $e->getMessage()]));
                    $sell->zatca_status = 'failed';
                    $sell->save();
                    $portalMode = (isset($setting) && isset($setting['portal_mode'])) ? $setting['portal_mode'] : 'developer-portal';
                    $this->storeZatcaDocument([
                        'icv' => isset($icv) ? $icv : $this->getNextDocumentIcv($sell->location_id, $sell->business_id),
                        'uuid' => (string) Str::orderedUuid(),
                        'hash' => null,
                        'xml' => null,
                        'sent_to_zatca' => false,
                        'sent_to_zatca_status' => 'failed',
                        'signing_time' => null,
                        'response' => $e->getMessage(),
                        'response_source' => 'self',
                        'type' => 'sale',
                        'transaction_id' => $sell->id,
                        'location_id' => $sell->location_id,
                        'business_id' => $sell->business_id,
                        'portal_mode' => $portalMode,
                    ]);
                    return [
                        'success' => 0,
                        'msg' => __('zatcaintegrationksa::lang.failed_to_process_tax_subtotal', ['error' => $e->getMessage()]),
                    ];
                }
            }

            // Initialize taxes total.
            $taxesTotal = (new TaxesTotal())
                ->setTaxCurrencyCode('SAR')
                ->setTaxTotal(round($tax_amount, 2));

            // Initialize legal monetary total.
            $legalMonetaryTotal = (new LegalMonetaryTotal())
                ->setTotalCurrency('SAR')
                ->setLineExtensionAmount(round($sub_total, 2))
                ->setTaxExclusiveAmount(round($sub_total, 2))
                ->setTaxInclusiveAmount(round($sub_total + $tax_amount , 2))
                ->setAllowanceTotalAmount(round($discountTotal, 2))
                ->setPrepaidAmount(0)
                ->setPayableAmount(round($sub_total + $tax_amount, 2));

            // Generate a unique identifier for the document.
            $uuid = (string) Str::orderedUuid();

            // Determine if the document should be sent to ZATCA.
            $document = false;
            $certificateEncoded = $responseData['data']['complianceCertificate'];
            $privateKeyEncoded = $responseData['data']['privateKey'];
            $certificateSecret = $responseData['data']['complianceSecret'];
            if ($setting['portal_mode'] != 'developer-portal') {
                $certificateEncoded = $responseData['data']['productionCertificate'];
                $privateKeyEncoded = $responseData['data']['privateKey'];
                $certificateSecret = $responseData['data']['productionCertificateSecret'];
                $document = true;
            }

            // Determine invoice type based on customer VAT number
            $invoiceTypeData = $this->determineInvoiceType($sell->contact->tax_number, false);
            $invoiceType = $invoiceTypeData['invoiceType'];
            $documentType = $invoiceTypeData['documentType'];
            
            // Generate the invoice.
            $response = (new InvoiceGenerator())
                ->setZatcaEnv($setting['portal_mode'])
                ->setZatcaLang('en')
                ->setInvoiceNumber($sell->invoice_no)
                ->setInvoiceUuid($uuid)
                ->setInvoiceIssueDate(date('Y-m-d', strtotime($sell->transaction_date)))
                ->setInvoiceIssueTime(date('H:i:s', strtotime($sell->transaction_date)))
                ->setInvoiceType($invoiceType, $documentType)
                ->setInvoiceCurrencyCode('SAR')
                ->setInvoiceTaxCurrencyCode('SAR')
                ->setInvoiceAdditionalDocumentReference($additionalDocumentReference)
                ->setInvoicePIH($previous_hash)
                ->setInvoiceSupplier($supplier)
                ->setInvoiceClient($client)
                ->setInvoiceDelivery($delivery)
                ->setInvoicePaymentType($paymentType)
                ->setInvoiceLegalMonetaryTotal($legalMonetaryTotal)
                ->setInvoiceTaxesTotal($taxesTotal)
                ->setInvoiceTaxSubTotal(...$taxSubtotalElements)
                ->setInvoiceAllowanceCharges(...$allowanceCharge)
                ->setInvoiceLines(...$invoiceLines)
                ->setCertificateEncoded($certificateEncoded)
                ->setPrivateKeyEncoded($privateKeyEncoded)
                ->setCertificateSecret($certificateSecret)
                ->sendDocument($document);

            // Log the invoice generation response.
            $this->storeZatcaDocument([
                'icv'                  => $icv,
                'uuid'                 => $uuid,
                'hash'                 => $response['hash'] ?? null,
                'xml'                  => $response['xml'] ?? null,
                'sent_to_zatca'        => $response['success'] ?? false,
                'sent_to_zatca_status' => $response['success'] ? 'success' : 'failed',
                'signing_time'         => $response['signing_time'] ?? null,
                'response'             => json_encode($response ?? null),
                'response_source'      => 'zatca',
                'type'                 => 'sale',
                'transaction_id'       => $sell->id,
                'location_id'          => $sell->location_id,
                'business_id'          => $sell->business_id,
                'portal_mode'          => $setting['portal_mode'],
            ]);

            $status = $response['success'] ? 'success' : 'failed';
            $sell->zatca_status = $status;
            $sell->save();

            if (!$response['success']) {
                return [
                    'success' => 0,
                    'msg' => __('zatcaintegrationksa::lang.failed_to_sync_zatca_sale', ['error' => $response['message'] ?? 'Unknown error']),
                ];
            }

            return [
                'success' => 1,
            ];
        } catch (\Exception $e) {
            Log::error(__('zatcaintegrationksa::lang.failed_to_process_sale', ['error' => $e->getMessage()]));
            if (isset($sell)) {
                $sell->zatca_status = 'failed';
                $sell->save();
                $portalMode = (isset($setting) && isset($setting['portal_mode'])) ? $setting['portal_mode'] : 'developer-portal';
                $this->storeZatcaDocument([
                    'icv' => isset($icv) ? $icv : $this->getNextDocumentIcv($sell->location_id, $sell->business_id),
                    'uuid' => (string) Str::orderedUuid(),
                    'hash' => null,
                    'xml' => null,
                    'sent_to_zatca' => false,
                    'sent_to_zatca_status' => 'failed',
                    'signing_time' => null,
                    'response' => $e->getMessage(),
                    'response_source' => 'self',
                    'type' => 'sale',
                    'transaction_id' => $sell->id,
                    'location_id' => $sell->location_id,
                    'business_id' => $sell->business_id,
                    'portal_mode' => $portalMode,
                ]);
            }
            return [
                'success' => 0,
                'msg' => __('zatcaintegrationksa::lang.failed_to_process_sale', ['error' => $e->getMessage()]),
            ];
        }
    }

    public function sync_sale_return($id)
    {
        try {
            \DB::beginTransaction();

            // Retrieve the business ID from the session.
            $business_id = request()->session()->get('user.business_id');

            $sell_return = Transaction::where('business_id', $business_id)
                ->where('status', 'final')
                ->where('id', $id)->firstOrFail();

            $sell = Transaction::where('business_id', $business_id)
                ->where('id', $sell_return->return_parent_id)->firstOrFail();

            // Ensure the parent sale is synced successfully before proceeding with the return
            if ($sell->zatca_status != 'success') {
                $output = [
                    'success' => 0,
                    'msg' => __('zatcaintegrationksa::lang.parent_sale_not_synced'),
                ];
                // Commit to persist failure audit (e.g., ZatcaDocument error event, status updates)
                \DB::commit();

                return $output;
            }

            // Retrieve the business location associated with the transaction.
            $businessLocation = BusinessLocation::where('id', $sell->location_id)
                ->where('business_id', $business_id)
                ->whereNotNull('zatca_response')
                ->whereNotNull('zatca_details')
                ->first();
            if (!$businessLocation) {
                return [
                    'success' => 0,
                    'msg' => __('zatcaintegrationksa::lang.missing_zatca_details'),
                ];
            }

            $response = $this->sync_zatca_sale_return($id, $business_id);

            if (!$response['success']) {
                $output = [
                    'success' => 0,
                    'msg' => $response['msg'],
                ];

                return $output;
            }

            \DB::commit();
            $output = [
                'success' => 1,
                'msg' => __('lang_v1.success'),
            ];

            return $output;
        } catch (\Exception $e) {
            \DB::rollBack();
            // Log the error or handle it as needed.
            Log::error(__('zatcaintegrationksa::lang.failed_to_process_sale', ['error' => $e->getMessage()]));
            return [
                'success' => 0,
                'msg' => __('zatcaintegrationksa::lang.failed_to_process_sale', ['error' => $e->getMessage()]),
            ];
        }
    }

    public function sync_zatca_sale_return($id, $business_id)
    {
        try {
            // Query the transaction with the given ID and include contact and sell lines.
            $sell_return = Transaction::where('business_id', $business_id)
                ->where('id', $id)->firstOrFail();

            $query = Transaction::where('business_id', $business_id)
                ->where('id', $sell_return->return_parent_id)
                ->with(['contact', 'sell_lines', 'sell_lines.variations.product_variation', 'sell_lines.variations']);
            $sell = $query->firstOrFail();

            // Retrieve the business location associated with the transaction.
            $businessLocation = BusinessLocation::where('id', $sell->location_id)
                ->where('business_id', $business_id)
                ->firstOrFail();

            // Validate customer name for ZATCA compliance
            if (!$this->validateCustomerNameForZatca($sell->contact)) {
                $customerName = $this->prepareCustomerNameForZatca($sell->contact);
                Log::error('Customer name validation failed for ZATCA (Return)', [
                    'contact_id' => $sell->contact->id ?? null,
                    'name' => $customerName,
                    'length' => strlen($customerName)
                ]);
                
                return [
                    'success' => 0,
                    'msg' => __('zatcaintegrationksa::lang.name_length_exceeded'),
                ];
            }

            // Initialize client information with proper name handling
            $customerName = $this->prepareCustomerNameForZatca($sell->contact);
            
            $client = (new Client())
                ->setVatNumber($sell->contact->tax_number)
                ->setStreetName($sell->contact->street_name)
                ->setBuildingNumber($sell->contact->building_number)
                ->setPlotIdentification($sell->contact->additional_number)
                ->setSubDivisionName($sell->contact->state)
                ->setCityName($sell->contact->city)
                ->setPostalNumber($sell->contact->zip_code)
                ->setCountryName($sell->contact->country ?? 'SA')
                ->setClientName($customerName);

            // Decode the response and setting data from the business location.
            $responseData = json_decode($businessLocation->zatca_response, true);
            $setting = json_decode($businessLocation->zatca_details, true);

            // Initialize supplier information.
            $supplier = (new Supplier())
                ->setCrn($setting['crn'])
                ->setStreetName($setting['street_name'])
                ->setBuildingNumber($setting['building_number'])
                ->setPlotIdentification($setting['plot_identification'])
                ->setSubDivisionName($setting['sub_division_name'])
                ->setCityName($setting['city_name'])
                ->setPostalNumber($setting['postal_number'])
                ->setCountryName($setting['country_name'])
                ->setVatNumber($setting['vat_number'])
                ->setVatName($setting['vat_name']);

            // Initialize delivery information.
            $delivery = (new Delivery())
                ->setDeliveryDateTime(date('Y-m-d', strtotime($sell_return->transaction_date)));

            // Initialize payment type.
            $paymentType = (new PaymentType())
                ->setPaymentType('1');
            
            // Retrieve the last hash by location.
            $portalMode = (isset($setting) && isset($setting['portal_mode'])) ? $setting['portal_mode'] : 'developer-portal';
            $pih = $this->getLastHashByLocation($sell->location_id, $business_id, $portalMode);

            $returnReason = (new ReturnReason())
                ->setReturnReason('SET_RETURN_REASON');

            $billingReference = (new BillingReference())
                ->setBillingReference($sell->id);

            // Initialize previous hash.
            $previous_hash = (new PIH())
                ->setPIH($pih);

            $icv = $this->getNextDocumentIcv($sell->location_id, $business_id);

            // Initialize additional document reference.
            $additionalDocumentReference = (new AdditionalDocumentReference())
                ->setInvoiceID($icv);

            // Initialize variables for calculation.
            $sub_total = 0;
            $tax_amount = 0;
            $discountTotal = 0;
            $invoiceLines = [];
            $taxSubtotals = [];
            $allowanceCharge = [];

            // Process each sell line.
            foreach ($sell->sell_lines as $index => $line) {
                try {
                    if ($line->quantity_returned != 0) {
                        // Retrieve product name.
                        $product = Product::findOrFail($line->product_id);

                        $product_name = $product->name;

                        if ($product->type == 'variable') {
                            $variation_name = $line->variations->product_variation->name ?? '';
                            $variation_value = $line->variations->name ?? '';
                            $product_name .= " - {$variation_name} - {$variation_value}";
                        }
                        $sub_sku = $line->variations->sub_sku ?? '';
                        $brand = $product->brand->name ?? '';
                        $product_name .= !empty($sub_sku) ? ", {$sub_sku}" : '';
                        $product_name .= !empty($brand) ? ", {$brand}" : '';

                        // Clean the product name to remove special characters
                        $zatcaUtil = new ZatcaUtil();
                        $product_name = $zatcaUtil->cleanItemName($product_name);

                        // Calculate line discount total.
                        $transactionUtil = new TransactionUtil();
                        $line_discount_total = round($transactionUtil->get_sell_line_discount_amount($line->line_discount_type, $line->line_discount_amount, $line->unit_price_before_discount) * $line->quantity_returned, 2);
                        
                        // Calculate line subtotal.
                        $line_subtotal = $line->unit_price * $line->quantity_returned;
                        // Calculate line tax total.
                        $line_tax_total = $line->item_tax * $line->quantity_returned;
                        // Update total calculations.
                        $sub_total = $sub_total + $line_subtotal;
                        $discountTotal = $discountTotal + $line_discount_total;
                        
                        // Calculate tax percentage.
                        $taxPercentage = round(TaxRate::find($line->tax_id)->amount ?? 0, 2);

                        $taxcategory = $this->getChargeTaxCategory($taxPercentage);
                        
                        // Update tax subtotals.
                        if (!isset($taxSubtotals[$taxPercentage])) {
                            $taxSubtotals[$taxPercentage] = ['taxable' => 0, 'tax' => 0, 'taxcategory' => ''];
                        }

                        $taxSubtotals[$taxPercentage]['taxable'] = $taxSubtotals[$taxPercentage]['taxable'] + ($line_subtotal);
                        $taxSubtotals[$taxPercentage]['taxcategory'] = $taxcategory;

                        // Create invoice line.
                        $invoiceLines[] = (new InvoiceLine())
                            ->setLineID($line->id)
                            ->setLineName($product_name)
                            ->setLineCurrency('SAR')
                            ->setLinePrice(round($line->unit_price, 2))
                            ->setLineQuantity(round($line->quantity_returned, 2))
                            ->setLineSubTotal(round($line_subtotal, 2))
                            ->setLineTaxTotal(round($line_tax_total, 2))
                            ->setLineNetTotal(round($line_subtotal + $line_tax_total, 2))
                            ->setLineTaxCategories((new LineTaxCategory())
                                ->setTaxCategory($taxcategory)
                                ->setTaxPercentage($taxPercentage)
                                ->getElement())
                            ->setLineDiscountReason('Applied Discount')
                            ->setLineDiscountAmount(round($line_discount_total, 2))
                            ->getElement();

                        // Create allowance charge.
                        $allowanceCharge[] = (new AllowanceCharge())
                            ->setAllowanceChargeCurrency('SAR')
                            ->setAllowanceChargeIndex(1 + $index)
                            ->setAllowanceChargeAmount(round($line_discount_total, 2))
                            ->setAllowanceChargeTaxCategory($taxcategory)
                            ->setAllowanceChargeTaxPercentage($taxPercentage)
                            ->getElement();
                    }
                } catch (\Exception $e) {
                    Log::error(__('zatcaintegrationksa::lang.failed_to_process_sell_line', ['error' => $e->getMessage()]));
                    $portalMode = (isset($setting) && isset($setting['portal_mode'])) ? $setting['portal_mode'] : 'developer-portal';
                    $errorResponse = $e->getMessage();
                    $this->storeZatcaDocument([
                        'icv' => isset($icv) ? $icv : $this->getNextDocumentIcv($sell->location_id, $sell->business_id),
                        'uuid' => (string) Str::orderedUuid(),
                        'hash' => null,
                        'xml' => null,
                        'sent_to_zatca' => false,
                        'sent_to_zatca_status' => 'failed',
                        'signing_time' => null,
                        'response' => $errorResponse,
                        'response_source' => 'self',
                        'type' => 'sale-return',
                        'transaction_id' => $sell_return->id,
                        'location_id' => $sell->location_id,
                        'business_id' => $sell->business_id,
                        'portal_mode' => $portalMode,
                    ]);
                    return [
                        'success' => 0,
                        'msg' => __('zatcaintegrationksa::lang.failed_to_process_sell_line', ['error' => $e->getMessage()]),
                    ];
                }
            }

            // Recompute tax per ZATCA formula: Tax = ROUND(Taxable * Rate / 100, 2)
            $recomputedTaxAmount = 0;
            foreach ($taxSubtotals as $percentage => $values) {
                $computedTax = ($values['taxable'] * $percentage) / 100;
                $taxSubtotals[$percentage]['tax'] = $computedTax;
                $recomputedTaxAmount = $recomputedTaxAmount + $computedTax;
            }

            $tax_amount = round($recomputedTaxAmount, 2);

            // Prepare tax subtotal elements.
            $taxSubtotalElements = [];
            foreach ($taxSubtotals as $percentage => $values) {
                try {
                    $taxSubtotalElements[] = (new TaxSubtotal())
                        ->setTaxCurrencyCode('SAR')
                        ->setTaxableAmount(round($values['taxable'], 2))
                        ->setTaxAmount(round($values['tax'], 2))
                        ->setTaxCategory($values['taxcategory'])
                        ->setTaxPercentage(round($percentage, 2))
                        ->getElement();
                } catch (\Exception $e) {
                    Log::error(__('zatcaintegrationksa::lang.failed_to_process_tax_subtotal', ['error' => $e->getMessage()]));
                    $sell->zatca_status = 'failed';
                    $sell->save();
                    $portalMode = (isset($setting) && isset($setting['portal_mode'])) ? $setting['portal_mode'] : 'developer-portal';
                    $this->storeZatcaDocument([
                        'icv' => isset($icv) ? $icv : $this->getNextDocumentIcv($sell->location_id, $sell->business_id),
                        'uuid' => (string) Str::orderedUuid(),
                        'hash' => null,
                        'xml' => null,
                        'sent_to_zatca' => false,
                        'sent_to_zatca_status' => 'failed',
                        'signing_time' => null,
                        'response' => $e->getMessage(),
                        'response_source' => 'self',
                        'type' => 'sale-return',
                        'transaction_id' => $sell_return->id,
                        'location_id' => $sell->location_id,
                        'business_id' => $sell->business_id,
                        'portal_mode' => $portalMode,
                    ]);
                    return [
                        'success' => 0,
                        'msg' => __('zatcaintegrationksa::lang.failed_to_process_tax_subtotal', ['error' => $e->getMessage()]),
                    ];
                }
            }

            // Initialize taxes total.
            $taxesTotal = (new TaxesTotal())
                ->setTaxCurrencyCode('SAR')
                ->setTaxTotal(round($tax_amount, 2));

            // Initialize legal monetary total.
            $legalMonetaryTotal = (new LegalMonetaryTotal())
                ->setTotalCurrency('SAR')
                ->setLineExtensionAmount(round($sub_total, 2))
                ->setTaxExclusiveAmount(round($sub_total, 2))
                ->setTaxInclusiveAmount(round($sub_total + $tax_amount , 2))
                ->setAllowanceTotalAmount(round($discountTotal, 2))
                ->setPrepaidAmount(0)
                ->setPayableAmount(round($sub_total + $tax_amount, 2));

            // Generate a unique identifier for the document.
            $uuid = (string) Str::orderedUuid();

            // Determine if the document should be sent to ZATCA.
            $document = false;
            $certificateEncoded = $responseData['data']['complianceCertificate'];
            $privateKeyEncoded = $responseData['data']['privateKey'];
            $certificateSecret = $responseData['data']['complianceSecret'];
            if ($setting['portal_mode'] != 'developer-portal') {
                $certificateEncoded = $responseData['data']['productionCertificate'];
                $privateKeyEncoded = $responseData['data']['privateKey'];
                $certificateSecret = $responseData['data']['productionCertificateSecret'];
                $document = true;
            }

            // Determine invoice type based on customer VAT number for return invoice
            $invoiceTypeData = $this->determineInvoiceType($sell->contact->tax_number, true);
            $invoiceType = $invoiceTypeData['invoiceType'];
            $documentType = $invoiceTypeData['documentType'];
            
            // Generate the invoice.
            $response = (new InvoiceGenerator())
                ->setZatcaEnv($setting['portal_mode'])
                ->setZatcaLang('en')
                ->setInvoiceNumber($sell_return->invoice_no)
                ->setInvoiceUuid($uuid)
                ->setInvoiceIssueDate(date('Y-m-d', strtotime($sell_return->transaction_date)))
                ->setInvoiceIssueTime(date('H:i:s', strtotime($sell_return->transaction_date)))
                ->setInvoiceType($invoiceType, $documentType)
                ->setInvoiceCurrencyCode('SAR')
                ->setInvoiceTaxCurrencyCode('SAR')
                ->setInvoiceAdditionalDocumentReference($additionalDocumentReference)
                ->setInvoicePIH($previous_hash)
                ->setInvoiceSupplier($supplier)
                ->setInvoiceClient($client)
                ->setInvoiceDelivery($delivery)
                ->setInvoicePaymentType($paymentType)
                ->setInvoiceReturnReason($returnReason)
                ->setInvoiceBillingReference($billingReference)
                ->setInvoiceLegalMonetaryTotal($legalMonetaryTotal)
                ->setInvoiceTaxesTotal($taxesTotal)
                ->setInvoiceTaxSubTotal(...$taxSubtotalElements)
                ->setInvoiceAllowanceCharges(...$allowanceCharge)
                ->setInvoiceLines(...$invoiceLines)
                ->setCertificateEncoded($certificateEncoded)
                ->setPrivateKeyEncoded($privateKeyEncoded)
                ->setCertificateSecret($certificateSecret)
                ->sendDocument($document);

            // Log the invoice generation response.
            $this->storeZatcaDocument([
                'icv' => $icv,
                'uuid' => $uuid,
                'hash' => $response['hash'] ?? null,
                'xml' => $response['xml'] ?? null,
                'sent_to_zatca' => $response['success'] ?? false,
                'sent_to_zatca_status' => $response['success'] ? 'success' : 'failed',
                'signing_time' => $response['signing_time'] ?? null,
                'response' => json_encode($response ?? null),
                'response_source' => 'zatca',
                'type' => 'sale-return',
                'transaction_id' => $sell_return->id,
                'location_id' => $sell->location_id,
                'business_id' => $sell->business_id,
                'portal_mode' => $setting['portal_mode'],
            ]);

            $status = $response['success'] ? 'success' : 'failed';
            $sell_return->zatca_status = $status;
            $sell_return->save();

            if (!$response['success']) {
                return [
                    'success' => 0,
                    'msg' => __('zatcaintegrationksa::lang.failed_to_sync_zatca_sale', ['error' => $response['message'] ?? 'Unknown error']),
                ];
            }

            return [
                'success' => 1,
            ];
        } catch (\Exception $e) {
            Log::error('Failed to process sale for ZATCA integration: ' . $e->getMessage());
            if (isset($sell_return)) {
                $sell_return->zatca_status = 'failed';
                $sell_return->save();
            }
            if (isset($sell) && isset($sell_return)) {
                $portalMode = (isset($setting) && isset($setting['portal_mode'])) ? $setting['portal_mode'] : 'developer-portal';
                $this->storeZatcaDocument([
                    'icv' => isset($icv) ? $icv : $this->getNextDocumentIcv($sell->location_id, $sell->business_id),
                    'uuid' => (string) Str::orderedUuid(),
                    'hash' => null,
                    'xml' => null,
                    'sent_to_zatca' => false,
                    'sent_to_zatca_status' => 'failed',
                    'signing_time' => null,
                    'response' => $e->getMessage(),
                    'response_source' => 'self',
                    'type' => 'sale-return',
                    'transaction_id' => $sell_return->id,
                    'location_id' => $sell->location_id,
                    'business_id' => $sell->business_id,
                    'portal_mode' => $portalMode,
                ]);
            }
            return [
                'success' => 0,
                'msg' => __('zatcaintegrationksa::lang.failed_to_process_sale', ['error' => $e->getMessage()]),
            ];
        }
    }

    public function getChargeTaxCategory($vatPercent)
    {
        $taxCategories = [
            0 => 'Z',
            5 => 'S',
            15 => 'S',
        ];

        if (!array_key_exists($vatPercent, $taxCategories)) {
            throw new InvalidArgumentException("Invalid VAT percentage: $vatPercent");
        }

        return $taxCategories[$vatPercent];
    }

    public function getNextDocumentIcv($locationId, $business_id)
    {
        $lastIcv = ZatcaDocument::where('location_id', $locationId)->where('business_id', $business_id)->orderBy('id', 'desc')->value('icv');

        return $lastIcv ? $lastIcv + 1 : 1;
    }

    public function getLastHashByLocation($locationId, $business_id, $portalMode)
    {
        $hash = ZatcaDocument::where('location_id', $locationId)
            ->where('portal_mode', $portalMode)
            ->where('sent_to_zatca_status', 'success')
            ->where('business_id', $business_id)
            ->latest()
            ->value('hash');
        return $hash !== null ? $hash : base64_encode(hash('sha256', '0', true));
    }

    public function DeleteTestingInvoice()
    {
        try {
            $business_id = request()->session()->get('user.business_id');
            $query = ZatcaDocument::where('business_id', $business_id)->whereIn('portal_mode', ['simulation', 'developer-portal']);

            $transaction_ids = $query->pluck('transaction_id');

            Transaction::whereIn('id', $transaction_ids)->where('business_id', $business_id)->update([
                'zatca_status' => null,
            ]);

            $query->delete();

            return redirect()->back()->with('status', [
                'success' => 1,
                'msg' => __('lang_v1.success'),
            ]);
        } catch (\Exception $e) {
            \Log::error('Error deleting testing invoice: ' . $e->getMessage());

            return redirect()->back()->with('status', [
                'success' => 0,
                'msg' => __('messages.something_went_wrong'),
            ]);
        }
    }

    public function downloadXml($id)
    {
        $business_id = request()->session()->get('user.business_id');

        $document = ZatcaDocument::where('transaction_id', $id)->where('business_id', $business_id)->firstOrFail();

        $response = json_decode($document->response);
        $decodedData = base64_decode($response->xml);

        return response()->streamDownload(function () use ($decodedData) {
            echo $decodedData;
        }, 'zatca_xml_' . $document->icv . '.xml');
    }

    public function return_print_pdf($id){
        $print_type = 'pdf';
        $zatca_qr_code = '';
        $business_id = request()->session()->get('user.business_id');

        $transaction = Transaction::where('business_id', $business_id)
            ->where('id', $id)->firstOrFail();

        $invoice = ZatcaDocument::where('transaction_id', $id)->where('business_id', $business_id)->where('type', 'sale-return')->where('sent_to_zatca_status', 'success')->firstOrFail();

        $response = json_decode($invoice->response);

        $qrcode_result = $response->qr_value;

        if (!empty($qrcode_result)) {
            $zatca_qr_code =  mb_convert_encoding($qrcode_result, 'UTF-8', 'auto');
        }

        $mpdf = new \Mpdf\Mpdf([
            'tempDir'  => storage_path('tempdir'),
            'PDFA'     => true,
            'PDFAauto' => true,
            'mode'     => 'utf-8',
            'format'   => [350, 435],
            'fontDir'  => [public_path('fonts/Almarai')],
            'fontdata' => [
                "almarai" => [
                    'R'          => "Almarai-Regular.ttf",
                    'B'          => "Almarai-Bold.ttf",
                    'I'          => "Almarai-Light.ttf",
                    'BI'         => "Almarai-ExtraBold.ttf",
                    'useOTL'     => 0xFF,
                    'useKashida' => 75,
                ],
            ],
        ]);

        $mpdf->autoScriptToLang = true;
        $mpdf->autoLangToFont   = true;
        $mpdf->SetTitle('ZATCA Invoice');
        $mpdf->SetAuthor($setting->company_name ?? 'E-Invoice');
        $mpdf->SetCreator('Laravel ZATCA Generator');
        $mpdf->SetSubject('ZATCA E-Invoice');

        $transactionUtil = new TransactionUtil();

        $receipt_contents    = $transactionUtil->getPdfContentsForGivenTransaction($business_id, $id);

        $receipt_details     = $receipt_contents['receipt_details'];
        $location_details    = $receipt_contents['location_details'];

          //Generate pdf
          $html = view('zatcaintegrationksa::sale.sale_return_pdf')
          ->with(compact('receipt_details', 'location_details', 'transactionUtil', 'transaction', 'zatca_qr_code'))
          ->render();
      $mpdf->WriteHTML($html);

      // Attach XML if submitted to ZATCA
      if ($invoice->sent_to_zatca) {
          $temp     = tmpfile();
          fwrite($temp, base64_decode($invoice->xml));
          fseek($temp, 0);
          $tmpfile_path = stream_get_meta_data($temp)['uri'];

          $mpdf->SetAssociatedFiles([[
              'name'           => $transaction->invoice_no . '.xml',
              'description'    => 'ZATCA XML Data',
              'mime'           => 'application/xml',
              'AFRelationship' => 'Data',
              'path'           => $tmpfile_path,
          ]]);
      }
      // Output formats
      if ($print_type == 'pdf') {
          $mpdf->Output($transaction->invoice_no . '.pdf', 'I');
      }
    }

    public function sale_print_pdf($id)
    {
        $print_type = 'pdf';
        $zatca_qr_code = '';
        $business_id = request()->session()->get('user.business_id');

        $transaction = Transaction::where('business_id', $business_id)
            ->where('id', $id)->firstOrFail();

        $invoice = ZatcaDocument::where('transaction_id', $id)->where('business_id', $business_id)->where('type', 'sale')->where('sent_to_zatca_status', 'success')->firstOrFail();

        $response = json_decode($invoice->response);

        $qrcode_result = $response->qr_value;

        if (!empty($qrcode_result)) {
            $zatca_qr_code =  mb_convert_encoding($qrcode_result, 'UTF-8', 'auto');
        }

        $mpdf = new \Mpdf\Mpdf([
            'tempDir'  => storage_path('tempdir'),
            'PDFA'     => true,
            'PDFAauto' => true,
            'mode'     => 'utf-8',
            'format'   => [350, 435],
            'fontDir'  => [public_path('fonts/Almarai')],
            'fontdata' => [
                "almarai" => [
                    'R'          => "Almarai-Regular.ttf",
                    'B'          => "Almarai-Bold.ttf",
                    'I'          => "Almarai-Light.ttf",
                    'BI'         => "Almarai-ExtraBold.ttf",
                    'useOTL'     => 0xFF,
                    'useKashida' => 75,
                ],
            ],
        ]);

        $mpdf->autoScriptToLang = true;
        $mpdf->autoLangToFont   = true;
        $mpdf->SetTitle('ZATCA Invoice');
        $mpdf->SetAuthor($setting->company_name ?? 'E-Invoice');
        $mpdf->SetCreator('Laravel ZATCA Generator');
        $mpdf->SetSubject('ZATCA E-Invoice');

        $transactionUtil = new TransactionUtil();

        $receipt_contents    = $transactionUtil->getPdfContentsForGivenTransaction($business_id, $id);

        $receipt_details     = $receipt_contents['receipt_details'];
        $location_details    = $receipt_contents['location_details'];

        //Generate pdf
        $html = view('zatcaintegrationksa::sale.pdf')
            ->with(compact('receipt_details', 'location_details', 'transactionUtil', 'transaction', 'zatca_qr_code'))
            ->render();
        $mpdf->WriteHTML($html);

        // Attach XML if submitted to ZATCA
        if ($invoice->sent_to_zatca) {
            $temp     = tmpfile();
            fwrite($temp, base64_decode($invoice->xml));
            fseek($temp, 0);
            $tmpfile_path = stream_get_meta_data($temp)['uri'];

            $mpdf->SetAssociatedFiles([[
                'name'           => $transaction->invoice_no . '.xml',
                'description'    => 'ZATCA XML Data',
                'mime'           => 'application/xml',
                'AFRelationship' => 'Data',
                'path'           => $tmpfile_path,
            ]]);
        }
        // Output formats
        if ($print_type == 'pdf') {
            $mpdf->Output($transaction->invoice_no . '.pdf', 'I');
        }
    }

    public function showInvoiceError($id)
    {
        try {
            $business_id = request()->session()->get('user.business_id');

            $document = ZatcaDocument::where('transaction_id', $id)->where('business_id', $business_id)->orderBy('created_at', 'desc')->first();

            $response = json_decode($document->response);

            $errors = $response->response->validationResults->errorMessages;

            return view('zatcaintegrationksa::sale.error', compact('errors'));
        } catch (\Exception $e) {
            \Log::error('Error showing invoice error: ' . $e->getMessage());
            return redirect()->back()->with('status', [
                'success' => 0,
                'msg' => __('messages.something_went_wrong'),
            ]);
        }
    }

    /**
     * Determine invoice type and document type based on customer VAT number presence
     * 
     * @param string|null $customerVatNumber Customer's VAT/tax number
     * @param bool $isReturn Whether this is a return invoice
     * @return array ['invoiceType' => string, 'documentType' => string]
     */
    private function determineInvoiceType($customerVatNumber, $isReturn = false)
    {
        $hasCustomerVat = !empty($customerVatNumber);
        $invoiceType = $hasCustomerVat ? '0100000' : '0200000';
        $documentType = $isReturn ? '381' : '388';
        
        return [
            'invoiceType' => $invoiceType,
            'documentType' => $documentType
        ];
    }
}