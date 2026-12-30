# Berhampur Patta Textile Field Guide

This guide documents the Berhampur Patta production unit and every field and dropdown in its TraceConnect workflow. It describes the current frontend and database behavior, including required values, conditional inputs, generated values, process evidence, and limitations of the existing validation.

## Data types and required-field meaning

| Type | Meaning |
|---|---|
| `string` | Text, identifier, or selected option. |
| `enum string` | A string selected from the exact dropdown options listed below. |
| `date string` | Calendar date in `YYYY-MM-DD` format. |
| `number string` | Numeric input kept as text in the product JSONB details object. |
| `integer` | Whole-number database value. |
| `decimal` | Database numeric value that can include a fractional part. |
| `boolean` | `true` or `false` in the database. |
| `integer identifier` | Database ID linking to another saved record. |
| `generated string` | Identifier created by the app. |
| `image evidence` | Uploaded/captured media record stored separately from the product JSONB details. |

“Required” means the current frontend blocks saving unless the value is present. Fields marked “API/database required” also have a backend/database requirement. Empty strings count as missing for the product section validation.

## 1. Production unit registration

Register the unit before entering a product batch.

| Field | Type | Required | Defaults / rules |
|---|---|---:|---|
| Production Category | fixed `string` | Yes, automatic | `Berhampur Patta Textile`. |
| Production Unit ID | generated `string` | Yes, automatic | `HND/BP/###`, based on the Berhampur Patta unit sequence. |
| Berhampur Patta Product Name | `string` | Yes | Prefilled from the registered profile name when available, followed by `Berhampur Patta Unit`; editable. |
| Cluster / Weaver Location | `string` | Yes | Prefilled from profile location; editable. The submitted unit location must contain `Ganjam` and `Odisha`. |
| Registered profile location | profile `string` | Yes for access | The signed-in user’s registered `profile_location` must contain `Ganjam` and `Odisha`. The workflow displays a restriction if it does not. |

The location check is text matching. It checks profile location for workflow access and checks both profile and unit location at unit creation. It is not a geospatial boundary or independent proof of a person’s residence or a product’s origin.

Editable sample values are prefilled for Berhampur Patta forms generally. User identity fields come from the signed-in profile, and unit, weaver, batch, QR, product, and completion identifiers are generated or linked by the app rather than copied from the sample record. A missing profile value is called out for the user to supply.

## 2. Product details

Product details are saved as a JSON object in `berhampur_patta_details.details` (`JSONB`). The object is linked to the common crop/product record, plantation/production unit, and user. The UI has five data-entry sections after the production-unit summary.

### 2.1 Producer / Weaver Details

| Field / JSON key | Type | Required | Options / behavior |
|---|---|---:|---|
| Weaver Name (`Weaver Name`) | `string` | Yes | Prefilled from the signed-in profile name where available. |
| Weaver ID (`Weaver ID`) | `string` | Yes, automatic | Uses profile `weaver_id` or user ID when available; otherwise generated with a `BP/WVR-` prefix. Read-only. |
| Organization Type (`Organization Type`) | `enum string` | Yes | `Individual`; `SHG`; `Cooperative`; `Other`. |
| Organization Name (`Organization Name`) | `string` | Conditional | Displayed and required when Organization Type is `Other`. |
| Contact Number (`Contact Number`) | `string` | Yes | Prefilled from the signed-in profile phone when available. |
| Address (`Address`) | `string` | Yes | Weaver / producer address. |
| Community Name (`Community Name`) | `string` | No | Free text. |
| Weaving Experience (years) (`Weaving Experience (years)`) | `number string` | No | Numeric input; stored as text in JSONB. |
| Artisan Registration Number (`Artisan Registration Number`) | `string` | No | Registration reference, if available. |

### 2.2 Silk & Raw Material Details

| Field / JSON key | Type | Required | Options / behavior |
|---|---|---:|---|
| Fabric Type (`Fabric Type`) | `string` | Yes | Default `Pure Silk`; editable text. |
| Silk Type (`Silk Type`) | `enum string` | Yes | `Mulberry Silk`; `Other`; `Not Specified`. |
| Yarn Source (`Yarn Source`) | `string` | Yes | Free text for source, supplier, yarn bank, or locality. |
| Warp Yarn Details (`Warp Yarn Details`) | `string` | Yes | Free text. |
| Weft Yarn Details (`Weft Yarn Details`) | `string` | Yes | Free text. |
| Yarn Supplier (`Yarn Supplier`) | `string` | No | Free text. |
| Zari Used (`Zari Used`) | `enum string` | Yes | `Yes`; `No`. |
| Zari Type (`Zari Type`) | `string` | Conditional | Displayed and required when Zari Used is `Yes`. |
| Dye Type (`Dye Type`) | `enum string` | Yes | `Synthetic`; `Natural`; `Other`. |
| Dyeing Method (`Dyeing Method`) | `string` | No | Multiline free text. |
| Chemical-Free Status (`Chemical-Free Status`) | `enum string` | No | `Yes`; `No`. |
| Material Procurement Date (`Material Procurement Date`) | `date string` | No | Date of material procurement. |
| Raw Material Evidence | `image evidence` | Yes to save this section | At least one image at stage `Berhampur Raw Material`. |

### 2.3 Weaving & Production Details

| Field / JSON key | Type | Required | Options / behavior |
|---|---|---:|---|
| Product Type (`Product Type`) | `enum string` | Yes | `Saree`; `Joda`; `Dhoti`; `Chadar`; `Stole`; `Other`. |
| Custom Product Type (`Product Type`) | `string` | Conditional | Displayed and required when Product Type is `Other`; saved as the selected product type value. |
| Loom Type (`Loom Type`) | `string` | Yes | Default `Throw Shuttle Pit Loom`; editable text. |
| Weaving Technique (`Weaving Technique`) | `string` | Yes | Default `Traditional Silk Handloom`; editable text. |
| Weaving Arrangement (`Weaving Arrangement`) | `enum string` | Yes | `Two Weavers`; `Single Weaver`; `Other`. |
| Design Pattern (`Design Pattern`) | `enum string` | Yes | `Phoda Kumbha`; `Temple Pattern`; `Taj Mahal Kumbha`; `Katuri Kumbha`; `Striped Pattern`; `Other`. |
| Kumbha Motif (`Kumbha Motif`) | `enum string` | Yes | `Temple`; `Taj Mahal`; `Katuri`; `Other`; `Not Applicable`. |
| Pallu Design (`Pallu Design`) | `enum string` | Yes | `Salari Anchal`; `Tie and Dye`; `Traditional Stripes`; `Other`. |
| Reversible Weave (`Reversible Weave`) | `enum string` | Yes | `Yes`; `No`. |
| Zari Border Design (`Zari Border Design`) | `string` | No | Free text. |
| Color Combination (`Color Combination`) | `enum string` | Yes | `Red + White`; `Red + Black`; `Blue + White`; `Green + Yellow`; `Custom`. |
| Design / Fabric Details (`Design / Fabric Details`) | `string` | No | Multiline free text. |
| Production Date (`Production Date`) | `date string` | Yes | Production start date. |
| Expected Completion Date (`Expected Completion Date`) | `date string` | Yes | Must not be earlier than Production Date. |
| Time Taken Per Fabric (`Time Taken Per Fabric`) | `string` | No | Free text, for example `15 days`. |
| Number of Weavers (`Number of Weavers`) | `number string` | Yes | Numeric input saved as JSONB text. |
| Production Evidence | `image evidence` | Yes to save this section | At least one image at stage `Berhampur Production`. |

### 2.4 Batch Identity & Verification

| Field / JSON key | Type | Required | Options / behavior |
|---|---|---:|---|
| Batch Number (`Batch Number`) | `generated string` | Yes, automatic | Generated with `BP/BATCH-` prefix; read-only. |
| QR Verification Code (`QR Verification Code`) | `generated string` | Yes, automatic | Generated with `BP-QR-` prefix; read-only. |
| Production Unit ID (`Production Unit ID`) | `string` | Yes, automatic | Linked production unit identifier; read-only. |
| Weaver ID (`Weaver ID`) | `string` | Yes, automatic | Carries the producer/weaver ID; read-only. |
| GI Product Name (`GI Product Name`) | fixed `string` | Yes, automatic | `Berhampur Phoda Kumbha Saree & Joda`; read-only. |
| Inspection Status (`Inspection Status`) | fixed `string` | Yes, automatic | Starts as `Pending`; read-only. |
| Verification Level (`Verification Level`) | `string` | No | Starts as `Artisan-declared`; editable text. |
| Silk Material Verification (`Silk Material Verification`) | `string` | No | Inspector notes. |
| Design Verification (`Design Verification`) | `string` | No | Inspector notes for design / motif. |
| Weaving Process Verification (`Weaving Process Verification`) | `string` | No | Inspector notes for process. |
| Quality Grade (`Quality Grade`) | `string` | No | Inspector-provided value, if available. |
| Authenticity Certificate (`Authenticity Certificate`) | `string` | No | Certificate reference or document description. |
| GI Registration Evidence (`GI Registration Evidence`) | `string` | No | Evidence reference; text alone is not an authorization check. |
| Inspection Date (`Inspection Date`) | `date string` | No | Inspection date, when known. |
| Inspector Details (`Inspector Details`) | `string` | No | Inspector name or ID. |

### 2.5 Product & Marketplace Details

| Field / JSON key | Type | Required | Options / behavior |
|---|---|---:|---|
| Selling Price (`Selling Price`) | `number string` | No | Numeric input; JSONB stores text. Currency is not encoded by this field. |
| Wholesale Price (`Wholesale Price`) | `number string` | No | Numeric input; JSONB stores text. Currency is not encoded by this field. |
| Available Stock (`Available Stock`) | `number string` | Yes | Numeric input for finished pieces; JSONB stores text. |
| Minimum Order Quantity (`Minimum Order Quantity`) | `number string` | No | Numeric input; JSONB stores text. |
| Export Availability (`Export Availability`) | `enum string` | No | `Yes`; `No`. |
| Packaging Type (`Packaging Type`) | `enum string` | No | `Eco Packaging`; `Cloth Wrap`; `Paper Packaging`; `Standard`. |
| Shipping Time (`Shipping Time`) | `string` | No | Free-text estimate. |
| Marketplace Visibility (`Marketplace Visibility`) | `enum string` | Yes | `Public`; `Private`. |
| Product Dimensions (`Product Dimensions`) | `string` | No | Free text; include units. |
| Product Weight (`Product Weight`) | `string` | No | Free text; include units. |
| Finished Product Evidence | `image evidence` | Yes to save this section | At least one image at stage `Berhampur Product`. |

## 3. Monitoring process

Monitoring records attach a dated activity to an existing product in the unit.

| Field | Type | Required | Dropdown options / behavior |
|---|---|---:|---|
| Date (`date`) | `date string` | Yes; API required | Defaults to today. |
| Input Type (`input_type`) | `enum string` | Yes; API required | `Raw Material`; `Production`; `Product`; `GI Verification`. These are the complete Berhampur Patta options. |
| Select Berhampur Patta Product (`crop_id`) | `integer identifier` | Yes in UI | Dropdown contains products already saved in this production unit. API/database accept a nullable crop link. |
| Remarks / Notes (`remarks`) | `string` | No | Free text. |
| Monitoring Evidence | `image evidence` | No | Added after a monitoring record exists; internal stage `Monitoring`. |

## 4. Verification process

Verification records attach an inspection status and completion approval to a product.

| Field | Type | Required | Dropdown options / behavior |
|---|---|---:|---|
| Inspection Date (`inspection_date`) | `date string` | Yes; API required | Defaults to today. |
| Select Berhampur Patta Product (`crop_id`) | `integer identifier` | Yes in UI | Dropdown contains saved products in this unit. API/database allow the crop link to be null. |
| Product Health / Status (`crop_health`) | `enum string` | Yes; API required | `Excellent`; `Good`; `Moderate`; `Poor`; `Disease Detected`; `Needs Inspection`; `Purity Verified`; `Lab Report Pending`. Defaults to `Good` on a new non-demo form. |
| Production Completion Approval (`approved_for_harvest`) | `boolean` | Yes in UI | Dropdown choices: `Approved for Production Completion` (`true`); `Not Approved` (`false`). Defaults to approved on a new non-demo form. Set approval only after the actual inspection decision. |
| Verification / GI Certificate Evidence | `image evidence` or PDF | No | Stage `Verification`; GI certificate control accepts image or PDF. Image certificates are stamped with the GI label; PDF documents are uploaded as documents. |

The UI requires a selected product. The API requires plantation ID, inspection date, and non-empty product health; the crop reference is nullable at database level.

## 5. Production Completion process

The shared harvest record is labelled **Production Completion** for textile units. The database still stores it in the `harvests` table.

| Field | Type | Required | Dropdown options / behavior |
|---|---|---:|---|
| Production Completion Date (`harvest_date`) | `date string` | Yes; API required | Defaults to today. |
| Select Berhampur Patta Product (`crop_id`) | `integer identifier` | Yes in UI | Dropdown contains products saved in this unit. |
| Total Pieces Produced (`total_quantity`) | `decimal` | Yes; API required | Numeric input converted to a number on submit. |
| Unit (`unit`) | `enum string` | Yes, automatic for textiles | Dropdown has only `piece` for textile production. |
| Rejected Pieces (`rejected_quantity`) | `decimal` | No | Numeric input; omitted/blank becomes zero. |
| Accepted Pieces (`accepted_quantity`) | calculated `decimal` | Yes, automatic | `max(0, total pieces - rejected pieces)`. |
| Completion Evidence | `image evidence` | No | Internal stage `Harvest`; displayed as Production Completion. |

The frontend requires product and total quantity. The API requires plantation ID, date, and total quantity. The UI does not prevent rejected pieces from exceeding total pieces; accepted pieces are clamped to zero.

## 6. Packing process

Packing records connect a package to a saved Production Completion record.

| Field | Type | Required | Dropdown options / behavior |
|---|---|---:|---|
| Packing Date (`packing_date`) | `date string` | Yes; API required | Defaults to today. |
| Link to Production Completion (`harvest_id`) | `integer identifier` | Yes in UI | Dropdown contains existing completion/harvest records for this unit. Database permits a null link. |
| Package Size (`packing_size`) | `string` | Yes in UI | Free text, for example `1 saree per box`. |
| Packaging Method | `enum string` | No | `Bag`; `Sack`; `Box`; `Bottle / Jar`; `Vacuum Pack`; `Cold Chain Pack`; `Bulk Crate`; `Handmade Pack`; `Other`. Stored together with Package Size in the database text field. |
| Batch Number | `string` | No | Free text; stored together with Package Size. |
| Number of Packages (`number_of_packages`) | `integer` | API/database required | UI field is optional; blank is submitted as `0`. |
| Net Weight (`net_weight`) | `decimal` | Yes; API/database required | Numeric input in kilograms. |
| Warehouse Name (`warehouse_name`) | `string` | No | Free text; stored with the cold-storage and transport selections in one database text field. |
| Cold Storage | `enum string` | No | `Not Required`; `Required`; `Available`; `Not Available`. |
| Transport Method | `enum string` | No | `Road Transport`; `Refrigerated Vehicle`; `Rail`; `Air Cargo`; `Sea Freight`; `Courier`; `Other`. |
| Street Address (`street`) | `string` | No | Free text. |
| City (`city`) | `string` | No | Free text. |
| State (`state`) | `string` | No | Free text. |
| Pincode (`pincode`) | `string` | No | Text to preserve leading zeroes. |
| Country (`country`) | `string` | No | Defaults to `India`. |
| Packing Evidence | `image evidence` | No | Internal stage `Packing`. |

The frontend requires a completion record, Package Size, and Net Weight. The API/database additionally require Number of Packages; the UI sends zero when blank.

## 7. Process evidence record

Evidence is stored in `process_images`, separate from `berhampur_patta_details.details`.

| Field | Type | Required | Notes |
|---|---|---:|---|
| Production Unit ID (`plantation_id`) | `integer identifier` | Yes | Parent unit. |
| Stage (`stage`) | `string` | Yes | Batch-section stages: `Berhampur Raw Material`, `Berhampur Production`, `Berhampur Product`. Shared workflow stages: `Monitoring`, `Verification`, `Harvest`, `Packing`. |
| Process Name (`process_name`) | `string` | Yes | Free-text label. The demo unit has suggested labels prefilled for the relevant evidence steps. |
| Image URL (`image_url`) | `string` | Yes | Uploaded media reference. Certificate uploader also accepts PDF files. |
| Capture date / location | overlay metadata | Automatic where provided | Added to ordinary process image evidence; not separate `process_images` columns. |

At least one image is needed to save raw-material, production, and finished-product sections. Evidence for other workflow records is optional and can be attached after saving the record.

## 8. Fixed GI reference values

The UI includes these static product references in the JSONB details. They do not prove that a particular batch or producer is GI-authorised.

| Field | Type | Value |
|---|---|---|
| GI Product Name | `string` | `Berhampur Phoda Kumbha Saree & Joda` |
| GI Application Number | `string` | `220` |
| GI Certificate Number | `string` | `178` |
| Category | `string` | `Handicraft / Textile` |
| State | `string` | `Odisha` |
| District | `string` | `Ganjam` |
| GI Registration Date | `string` | `17 July 2012` |
| GI Applicant | `string` | `Directorate of Textiles & Handloom, Government of Odisha` |
| Warp Material / Weft Material | `string` | `Silk` / `Silk` |
| Signature Design | `string` | `Phoda Kumbha` |
| Traditional Dye Type | `string` | `Synthetic Dyes (verify actual batch dye)` |

## Required fields at a glance

| Process / section | Required values |
|---|---|
| Unit registration | Unit name and unit location; profile location must indicate Ganjam, Odisha; unit location must indicate Ganjam, Odisha. |
| Producer / Weaver | Weaver Name, Weaver ID, Organization Type, Contact Number, Address; Organization Name when Organization Type is `Other`. |
| Silk & Raw Material | Fabric Type, Silk Type, Yarn Source, Warp Yarn Details, Weft Yarn Details, Zari Used, Dye Type; Zari Type when Zari Used is `Yes`; `Berhampur Raw Material` evidence. |
| Weaving & Production | Product Type, conditional custom type, Loom Type, Weaving Technique, Weaving Arrangement, Design Pattern, Kumbha Motif, Pallu Design, Reversible Weave, Color Combination, Production Date, Expected Completion Date, Number of Weavers; `Berhampur Production` evidence. |
| Batch Identity & Verification | Batch Number, QR Verification Code, Production Unit ID, Weaver ID, GI Product Name, Inspection Status (auto-filled). |
| Product & Marketplace | Available Stock, Marketplace Visibility; `Berhampur Product` evidence. |
| Monitoring | Date, Input Type, selected product in UI. |
| Verification | Inspection Date, Product Health / Status, selected product in UI, Production Completion Approval in UI. |
| Production Completion | Date, selected product in UI, Total Pieces Produced. |
| Packing | Date, selected completion record, Package Size, Net Weight. API/database additionally require Number of Packages. |

## Storage and implementation references

- Field labels, datatypes, fixed values, and product dropdown options: `frontend/src/pages/BerhampurPattaProduction.jsx`.
- Section validation, evidence requirements, Ganjam location checks, and process dropdowns: `frontend/src/components/Others.jsx`.
- Demo-only prefilled values: `frontend/src/pages/BerhampurPattaDemoData.js`.
- Berhampur product details table: `backend/sql/migrations/007_berhampur_patta_production.sql`.
- Common workflow database types: `backend/sql/migrations/001_initial_schema.sql`.
- Shared workflow APIs/models: `backend/src/modules/monitoring`, `backend/src/modules/verification`, `backend/src/modules/harvest`, `backend/src/modules/packing`, and `backend/src/modules/crop`.
