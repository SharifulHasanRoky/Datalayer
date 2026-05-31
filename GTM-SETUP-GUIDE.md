# GTM Setup Guide - Universal Data Layer

## Step 1: Add the Script

1. Go to **GTM** → **Tags** → **New**
2. Tag Type: **Custom HTML**
3. Copy the FULL content of `universal-datalayer.js`
4. Trigger: **All Pages** (built-in)
5. Tag firing priority: Set to **100** (fires first)

## Step 2: Create GA4 Event Tag

For each event, create a GA4 Event tag OR use a single "GA4 - All Events" approach:

### Option A: Single Tag for All Ecom Events

1. Tag Type: **GA4 Event**
2. Event Name: `{{Event}}`
3. Ecommerce: ✅ Send Ecommerce data
4. Trigger: Custom Event matching regex:
   ```
   view_item|view_item_list|select_item|add_to_cart|remove_from_cart|view_cart|begin_checkout|add_shipping_info|add_payment_info|purchase|add_to_wishlist|view_promotion|select_promotion
   ```

### Option B: Individual Tags (Recommended for control)

Create separate tags for:
- GA4 - Purchase (with enhanced conversions)
- GA4 - Add to Cart
- GA4 - View Item
- GA4 - Begin Checkout
- etc.

## Step 3: User-Provided Data (Enhanced Conversions)

For **Enhanced Conversions**, create a User-Provided Data variable:
- Email: `{{DL - User Email}}`
- Phone: `{{DL - User Phone}}`
- First Name: `{{DL - User First Name}}`
- Last Name: `{{DL - User Last Name}}`

## Step 4: Test with GTM Preview

1. Click **Preview** in GTM
2. Browse your site
3. Check the **Data Layer** tab in GTM debug
4. You should see all events firing automatically!

## 🎯 Pro Tips

- Set `debug: true` in CONFIG to see console logs
- All events follow GA4 recommended schema exactly
- No additional code needed on the website
- Works immediately after GTM publish
