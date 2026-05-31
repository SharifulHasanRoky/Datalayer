# 🌐 Universal Data Layer - E-Commerce & All Niches

## GA4 Schema Compliant | Auto-Detect Any Platform | Zero Config

**Just add to GTM as Custom HTML → All Pages Trigger → Done!**

---

## 🚀 Quick Setup (2 Minutes)

1. Open **Google Tag Manager**
2. Create a new **Tag** → Type: **Custom HTML**
3. Copy-paste the entire `universal-datalayer.js` content
4. Set Trigger: **All Pages**
5. **Publish** → Done!

---

## ✅ What It Tracks Automatically

### 📦 E-Commerce Events (GA4 Schema)

| Event | When It Fires |
|-------|---------------|
| `view_item_list` | Category/Collection pages |
| `select_item` | Click product in list |
| `view_item` | Product detail page |
| `add_to_cart` | Add to cart button click |
| `remove_from_cart` | Remove item from cart |
| `view_cart` | Cart page view |
| `begin_checkout` | Checkout page view |
| `add_shipping_info` | Shipping method selected |
| `add_payment_info` | Payment method selected |
| `purchase` | Order confirmation page |
| `add_to_wishlist` | Wishlist button click |
| `view_promotion` | Banner/promo viewed |
| `select_promotion` | Banner/promo clicked |
| `search` | Site search performed |

### 👤 User Data

| Parameter | Description |
|-----------|-------------|
| `user_id` | Customer ID |
| `email` | Customer email |
| `phone` | Phone number |
| `first_name` / `last_name` | Name |
| `login_status` | logged_in / logged_out |
| `customer_type` | visitor / lead / customer / returning_customer |
| `lifetime_value` | Total spend |
| `total_orders` | Order count |

### 📝 Form Tracking

| Event | Description |
|-------|-------------|
| `form_start` | User begins filling form |
| `form_submit` | Form submitted |
| `newsletter_signup` | Email subscribe forms |
| `contact_form_submit` | Contact forms |
| `generate_lead` | Lead/quote forms |
| `login` | Login form submit |
| `sign_up` | Registration form submit |

### 🎯 Engagement Events

| Event | Description |
|-------|-------------|
| `scroll_depth` | 25%, 50%, 75%, 90%, 100% |
| `outbound_click` | External link clicks |
| `phone_click` | Phone number clicks |
| `email_click` | Email link clicks |
| `file_download` | PDF, DOC, etc. downloads |
| `social_click` | Social media link clicks |
| `cta_click` | Button/CTA clicks |
| `video_start` | Video play |
| `video_complete` | Video finished |
| `popup_view` | Modal/popup opened |
| `popup_form_submit` | Form inside popup |
| `chat_open` | Live chat opened |
| `time_on_page` | 15s, 30s, 60s, 2min, 5min |
| `page_exit` | User leaving page |
| `js_error` | JavaScript errors |
| `page_not_found` | 404 pages |

### 📊 Page-Level Data (Every Page)

| Parameter | Description |
|-----------|-------------|
| `page_type` | home, product, category, cart, checkout, purchase, blog, etc. |
| `content_group` | Auto-grouped content |
| `platform` | shopify, woocommerce, magento, custom, etc. |
| `currency` | Auto-detected |
| `device_type` | mobile / tablet / desktop |
| `utm_source/medium/campaign/term/content` | Auto-captured & persisted |
| `session_id` | Unique session identifier |
| `gclid / fbclid / msclkid` | Click IDs stored in cookies |

---

## 🏪 Supported Platforms (Auto-Detected)

- ✅ Shopify / Shopify Plus
- ✅ WooCommerce
- ✅ Magento
- ✅ BigCommerce
- ✅ Wix
- ✅ Squarespace
- ✅ PrestaShop
- ✅ Next.js / React / Vue
- ✅ Any Custom Website

---

## 🔧 Configuration

Edit the `CONFIG` object at the top of the script:

```javascript
var CONFIG = {
  debug: false,              // Set true for console logs
  currency: 'BDT',          // Default currency (auto-detects if possible)
  formTrackingEnabled: true, // Track all forms
  ecomTrackingEnabled: true, // Track ecommerce
  userTrackingEnabled: true, // Track user data
  scrollTrackingEnabled: true,
  engagementTrackingEnabled: true
};
```

---

## 🏷️ GTM Variable Setup

In GTM, create these **Data Layer Variables** to use the data:

### Essential Variables
- `{{DL - Page Type}}` → `page_type`
- `{{DL - User ID}}` → `user_data.user_id`
- `{{DL - User Email}}` → `user_data.email`
- `{{DL - Ecommerce Items}}` → `ecommerce.items`
- `{{DL - Ecommerce Value}}` → `ecommerce.value`
- `{{DL - Transaction ID}}` → `ecommerce.transaction_id`
- `{{DL - Currency}}` → `ecommerce.currency`

### Form Variables
- `{{DL - Form ID}}` → `form_id`
- `{{DL - Form Name}}` → `form_name`
- `{{DL - Form Type}}` → `form_type`
- `{{DL - Form Email}}` → `user_email`
- `{{DL - Form Phone}}` → `user_phone`

---

## 🎯 GTM Trigger Setup

Create **Custom Event** triggers:

| Trigger Name | Event Name |
|-------------|------------|
| CE - View Item | `view_item` |
| CE - Add To Cart | `add_to_cart` |
| CE - Purchase | `purchase` |
| CE - Form Submit | `form_submit` |
| CE - Lead Generated | `generate_lead` |
| CE - Newsletter | `newsletter_signup` |
| CE - Scroll Depth | `scroll_depth` |

---

## 💡 Features

- **Zero Configuration** - Works out of the box
- **Auto Platform Detection** - Identifies your platform automatically
- **Duplicate Prevention** - Purchase events fire only once per order
- **SPA Support** - Works with React, Vue, Next.js single-page apps
- **Session Persistence** - UTMs & click IDs stored in cookies
- **Consent Mode Ready** - GA4 consent mode built-in
- **Chat Widget Support** - Tidio, Intercom, Drift, Crisp
- **Non-Ecom Ready** - Works for service sites, blogs, lead gen, any niche

---

## 📋 Version History

- **v2.0.0** - Universal release with full GA4 schema compliance
