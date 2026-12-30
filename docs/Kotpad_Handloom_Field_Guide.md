# Kotpad Handloom Textile Field Guide

This guide documents the Kotpad handloom production form in TraceConnect. It covers the production unit registration and the six production detail sections. Required fields below follow the current save validation in the frontend.

## Data format

Kotpad production-specific fields are stored in the `details` JSONB column of `kotpad_handloom_details`. The form submits these values as a JSON object; the labels shown in the UI are used as keys by the current details builder. The common record also links to a crop, production unit (`plantation`), and user. Numeric controls and date controls are held as strings by the browser form unless the API transforms them.

| Data type | Meaning / format |
|---|---|
| `string` | Text, option value, or numeric text entered in a number control. |
| `date string` | ISO calendar date, `YYYY-MM-DD` (for example `2026-12-15`). |
| `integer string` | Whole-number text entered in a number control, such as stock count. |
| `decimal string` | Numeric text entered in a price control. |
| `enum string` | One of the listed options. |
| `image evidence` | Uploaded process image record associated with a stage; stored separately from `details`. |

## Production unit registration

These values are entered before the production detail sections and identify the unit/cluster.

| UI field | Data type | Required | Guidance |
|---|---|---:|---|
| Production Category | fixed string | Yes, auto-filled | `Kotpad Handloom Fabric`. |
| Product Name | string | Yes | Name of the product or batch. |
| Cluster / Weaver Location | string | Yes | Kotpad production locations must be in Koraput, Odisha. |
| Production Unit ID | string / generated identifier | Yes, auto-linked | Linked to the registered production unit. |

## Production detail fields

### 1. Producer / Weaver Details

| Field (JSON key) | Type | Required | Notes |
|---|---|---:|---|
| Weaver Name (`Weaver Name`) | string | Yes | May be prefilled from the signed-in profile. |
| Weaver ID (`Weaver ID`) | string | Yes | Generated or profile-linked. Read-only in this section. |
| Organization Type (`Organization Type`) | enum string | Yes | `Individual`, `SHG`, `Cooperative`, `Other`. |
| Organization Name (`Organization Name`) | string | Conditional | Required when Organization Type is `Other`. |
| Contact Number (`Contact Number`) | string | Yes | May be prefilled from profile. |
| Address (`Address`) | string | Yes | Weaver / producer address. |
| Community Name (`Community Name`) | string | No | Optional community detail. |

### 2. Raw Material Details

| Field (JSON key) | Type | Required | Notes |
|---|---|---:|---|
| Fabric Type (`Fabric Type`) | string | Yes | Defaults to `Cotton`; editable in the form. |
| Yarn Source (`Yarn Source`) | string | Yes | Supplier, locality, or source description. |
| Natural Dye Used (`Natural Dye Used`) | string | Yes | Defaults to `Aal bark`; editable. |
| Dye Preparation Method (`Dye Preparation Method`) | string | No | Describe preparation process. |
| Water Source (`Water Source`) | string | No | Source used during dyeing / production. |
| Chemical-Free Status (`Chemical-Free Status`) | enum string | No | `Yes` or `No`. |
| Eco-Friendly Certification (`Eco-Friendly Certification`) | string | No | Certification reference or link, if available. |

### 3. Weaving & Production Details

| Field (JSON key) | Type | Required | Notes |
|---|---|---:|---|
| Product Type (`Product Type`) | enum string | Yes | `Saree`, `Stole`, `Fabric Roll`, `Shawl`, `Dupatta`, `Dress Material`, `Home Textile`, `Other`. |
| Custom Product Type (`Product Type`) | string | Conditional | Required if Product Type is `Other`; saved as the product type value. |
| Loom Type (`Loom Type`) | string | Yes | Defaults to `Pit Loom`; editable. |
| Weaving Technique (`Weaving Technique`) | string | Yes | Defaults to `Traditional Handloom`; editable. |
| Design Pattern (`Design Pattern`) | enum string | Yes | `Tribal Motif`, `Temple Border`, `Diamond Pattern`, `Stripe Border`, `Plain Weave`, `Custom`. |
| Colour Combination (`Color Combination`) | enum string | Yes | `Maroon + Black`, `Maroon + Brown`, `Black + Brown`, `Natural Brown`, `Custom`. |
| Design / Fabric Details (`Design / Fabric Details`) | string | No | Additional design or construction details. |
| Production Start Date (`Production Date`) | date string | Yes | Entered as `YYYY-MM-DD`. |
| Production Completion Date (`Expected Completion Date`) | date string | Yes | Must not be earlier than the start date. |
| Time Taken Per Fabric (`Time Taken Per Fabric`) | string | No | Example: `7 days`. |
| Production image | image evidence | Yes | At least one image with stage `Kotpad Production` must be uploaded before saving this section. |

### 4. Batch Identity & Verification

| Field (JSON key) | Type | Required | Notes |
|---|---|---:|---|
| Batch Number (`Batch Number`) | string | Yes | Generated automatically; read-only. |
| QR Verification Code (`QR Verification Code`) | string | Yes | Generated automatically; read-only. |
| Production Unit ID (`Production Unit ID`) | string | Yes | Auto-linked from the production unit. |
| Weaver ID (`Weaver ID`) | string | Yes | Auto-filled/generated; read-only. |
| Inspection Status (`Inspection Status`) | string | Yes | Initially `Pending`; read-only here. |
| Verification Level (`Verification Level`) | string | No | Initially `Artisan-declared`; read-only here. |
| Quality Grade (`Quality Grade`) | string | No | Inspector-provided; shown when available. |
| Authenticity Certificate (`Authenticity Certificate`) | string | No | Shown when available. |
| GI Registration Evidence (`GI Registration Evidence`) | string | No | Shown when available. |

### 5. Product & Marketplace Details

| Field (JSON key) | Type | Required | Notes |
|---|---|---:|---|
| Selling Price (`Selling Price`) | decimal string | No | Enter a numeric amount. Currency is not specified by this field. |
| Wholesale Price (`Wholesale Price`) | decimal string | No | Enter a numeric amount. Currency is not specified by this field. |
| Available Stock (`Available Stock`) | integer string | Yes | Number of items / units available. |
| Minimum Order Quantity (`Minimum Order Quantity`) | integer string | No | Whole-number quantity. |
| Export Availability (`Export Availability`) | enum string | No | `Yes` or `No`. |
| Packaging Type (`Packaging Type`) | enum string | No | `Eco Packaging`, `Cloth Wrap`, `Paper Packaging`, `Standard`. |
| Shipping Time (`Shipping Time`) | string | No | Free-text delivery estimate. |
| Marketplace Visibility (`Marketplace Visibility`) | enum string | Yes | `Public` or `Private`. |
| Product image | image evidence | Yes | At least one image with stage `Kotpad Product` must be uploaded before saving this section. |

### 6. Registry / fixed reference values

The following values are included in the details object and are fixed by the form. They are not manually required from the user.

| Field | Type | Default |
|---|---|---|
| Product Name (`Product Name`) | string | `Kotpad Handloom Fabric` |
| GI Application Number (`GI Application Number`) | string | `10` |
| Category (`Category`) | string | `Handloom / Textile` |
| State (`State`) | string | `Odisha` |
| District (`District`) | string | `Koraput` |
| Region / Cluster (`Region / Cluster`) | string | `Kotpad Village` (registration location is used in the submitted detail object) |
| GI Registration Date (`GI Registration Date`) | string | `June 2, 2005` |
| Fabric Type (`Fabric Type`) | string | `Cotton` |
| Loom Type (`Loom Type`) | string | `Pit Loom` |
| Weaving Technique (`Weaving Technique`) | string | `Traditional Handloom` |

## Required fields at a glance

| Section | Required values |
|---|---|
| Producer / Weaver | Weaver Name, Weaver ID, Organization Type, Contact Number, Address; Organization Name when Organization Type is `Other`. |
| Raw Material | Fabric Type, Yarn Source, Natural Dye Used. |
| Weaving & Production | Product Type (and custom type when `Other`), Loom Type, Weaving Technique, Design Pattern, Colour Combination, Production Start Date, Production Completion Date, plus a `Kotpad Production` image. |
| Batch Identity & Verification | Batch Number, QR Verification Code, Production Unit ID, Weaver ID, Inspection Status. |
| Product & Marketplace | Available Stock, Marketplace Visibility, plus a `Kotpad Product` image. |

The form validates required fields when each section is saved. Empty strings are treated as missing. The production dates are also checked so the completion date is not before the start date.

## Implementation references

- Form fields, option values, defaults, and displayed labels: `frontend/src/pages/KotpadHandloomProduction.jsx`
- Required-field validation and date ordering: `frontend/src/components/Others.jsx` (`CropsStep`)
- Kotpad details table and JSONB storage: `backend/sql/migrations/003_production_detail_tables.sql`
