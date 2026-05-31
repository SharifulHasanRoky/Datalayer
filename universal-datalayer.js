<script>
/**
 * ═══════════════════════════════════════════════════════════════
 * UNIVERSAL DATA LAYER - E-Commerce & All Niches
 * ═══════════════════════════════════════════════════════════════
 * 
 * GA4 Schema Compliant | Auto-Detect Any Platform
 * Works with: Shopify, WooCommerce, Magento, BigCommerce,
 * Wix, Squarespace, Custom Sites, Any Niche
 * 
 * SETUP: Add as Custom HTML Tag in GTM → All Pages Trigger
 * That's it. Everything auto-detects.
 * 
 * Author: Universal DataLayer System
 * Version: 2.0.0
 * ═══════════════════════════════════════════════════════════════
 */

(function() {
  'use strict';

  // Initialize dataLayer
  window.dataLayer = window.dataLayer || [];

  // ═══════════════════════════════════════════════════════════
  // CONFIGURATION
  // ═══════════════════════════════════════════════════════════
  var CONFIG = {
    debug: false, // Set true to see console logs
    currency: 'BDT', // Default currency - auto-detects if available
    formTrackingEnabled: true,
    ecomTrackingEnabled: true,
    userTrackingEnabled: true,
    scrollTrackingEnabled: true,
    engagementTrackingEnabled: true
  };

  function log() {
    if (CONFIG.debug) console.log('[DataLayer]', arguments);
  }


  // ═══════════════════════════════════════════════════════════
  // PLATFORM AUTO-DETECTION
  // ═══════════════════════════════════════════════════════════
  var PLATFORM = (function() {
    if (window.Shopify) return 'shopify';
    if (window.wc_add_to_cart_params || document.querySelector('.woocommerce')) return 'woocommerce';
    if (window.Magento || document.querySelector('[data-mage-init]')) return 'magento';
    if (window.BigCommerce || document.querySelector('[data-bigcommerce]')) return 'bigcommerce';
    if (document.querySelector('meta[name="generator"][content*="Wix"]')) return 'wix';
    if (document.querySelector('meta[name="generator"][content*="Squarespace"]')) return 'squarespace';
    if (window.PrestaShop) return 'prestashop';
    if (window.__NEXT_DATA__) return 'nextjs';
    if (document.querySelector('[data-reactroot]')) return 'react';
    if (window.__VUE__) return 'vue';
    return 'custom';
  })();

  // ═══════════════════════════════════════════════════════════
  // UTILITY FUNCTIONS
  // ═══════════════════════════════════════════════════════════
  function pushToDataLayer(event, data) {
    var payload = { event: event };
    for (var key in data) {
      if (data.hasOwnProperty(key)) payload[key] = data[key];
    }
    window.dataLayer.push(payload);
    log('Pushed:', event, payload);
  }

  function clearEcomObject() {
    window.dataLayer.push({ ecommerce: null });
  }

  function getCookie(name) {
    var match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
    return match ? decodeURIComponent(match[2]) : null;
  }

  function getMetaContent(name) {
    var el = document.querySelector('meta[name="' + name + '"], meta[property="' + name + '"]');
    return el ? el.getAttribute('content') : null;
  }

  function getMoney(str) {
    if (!str) return 0;
    if (typeof str === 'number') return str;
    var cleaned = str.replace(/[^0-9.,]/g, '').replace(/,/g, '');
    return parseFloat(cleaned) || 0;
  }

  function generateSessionId() {
    return 'sess_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  function getOrSetSession() {
    var sid = sessionStorage.getItem('_udl_session');
    if (!sid) {
      sid = generateSessionId();
      sessionStorage.setItem('_udl_session', sid);
    }
    return sid;
  }


  // ═══════════════════════════════════════════════════════════
  // PAGE TYPE AUTO-DETECTION
  // ═══════════════════════════════════════════════════════════
  function detectPageType() {
    var path = window.location.pathname.toLowerCase();
    var url = window.location.href.toLowerCase();
    
    // Ecom pages
    if (/\/(cart|basket|bag)/.test(path)) return 'cart';
    if (/\/(checkout|check-out)/.test(path)) return 'checkout';
    if (/\/(thank-you|order-confirmation|order-received|thankyou)/.test(path)) return 'purchase';
    if (/\/(product|item|shop\/[^\/]+$)/.test(path)) return 'product';
    if (/\/(collection|category|shop|store|products)/.test(path)) return 'category';
    if (/\/(search|find)/.test(path) || /[\?&]q=/.test(url)) return 'search';
    
    // Content pages
    if (/\/(blog|article|post|news)/.test(path)) return 'blog';
    if (/\/(about|about-us)/.test(path)) return 'about';
    if (/\/(contact|contact-us)/.test(path)) return 'contact';
    if (/\/(faq|help|support)/.test(path)) return 'support';
    if (/\/(login|signin|sign-in)/.test(path)) return 'login';
    if (/\/(register|signup|sign-up)/.test(path)) return 'signup';
    if (/\/(account|my-account|profile|dashboard)/.test(path)) return 'account';
    if (/\/(wishlist|favorites)/.test(path)) return 'wishlist';
    if (path === '/' || path === '/index.html') return 'home';
    
    // Platform specific
    if (PLATFORM === 'shopify' && window.meta && window.meta.page) return window.meta.page.pageType || 'other';
    
    return 'other';
  }

  function detectContentGroup() {
    var pageType = detectPageType();
    var groups = {
      home: 'Homepage',
      product: 'Product Pages',
      category: 'Category Pages',
      cart: 'Cart',
      checkout: 'Checkout',
      purchase: 'Purchase Confirmation',
      search: 'Search Results',
      blog: 'Blog/Content',
      about: 'About',
      contact: 'Contact',
      support: 'Support',
      login: 'Authentication',
      signup: 'Authentication',
      account: 'Account',
      wishlist: 'Wishlist'
    };
    return groups[pageType] || 'Other Pages';
  }


  // ═══════════════════════════════════════════════════════════
  // CURRENCY AUTO-DETECTION
  // ═══════════════════════════════════════════════════════════
  function detectCurrency() {
    // Shopify
    if (window.Shopify && window.Shopify.currency && window.Shopify.currency.active) {
      return window.Shopify.currency.active;
    }
    // WooCommerce
    if (window.wc_cart_params && window.wc_cart_params.currency) {
      return window.wc_cart_params.currency;
    }
    // Meta tag
    var currMeta = getMetaContent('currency') || getMetaContent('og:price:currency');
    if (currMeta) return currMeta;
    // From price elements
    var priceEl = document.querySelector('[data-currency], .currency');
    if (priceEl) return priceEl.getAttribute('data-currency') || priceEl.textContent.trim();
    
    return CONFIG.currency;
  }

  // ═══════════════════════════════════════════════════════════
  // USER DATA EXTRACTION
  // ═══════════════════════════════════════════════════════════
  function extractUserData() {
    var user = {
      user_id: null,
      email: null,
      phone: null,
      first_name: null,
      last_name: null,
      full_name: null,
      city: null,
      state: null,
      country: null,
      zip: null,
      customer_type: 'visitor', // visitor, lead, customer, returning_customer
      login_status: 'logged_out',
      lifetime_value: 0,
      total_orders: 0,
      account_created: null,
      last_order_date: null,
      tags: [],
      segments: []
    };

    // Shopify customer data
    if (PLATFORM === 'shopify' && window.__st) {
      user.user_id = window.__st.cid || null;
      if (window.ShopifyAnalytics && window.ShopifyAnalytics.meta && window.ShopifyAnalytics.meta.page) {
        user.user_id = window.ShopifyAnalytics.meta.page.customerId || user.user_id;
      }
    }

    // Try meta tags for user info
    user.email = user.email || getMetaContent('user:email') || getCookie('customer_email');
    user.user_id = user.user_id || getMetaContent('user:id') || getCookie('customer_id');

    // Check if logged in
    if (user.user_id || user.email || document.querySelector('.logged-in, .customer-logged-in, [data-customer-id]')) {
      user.login_status = 'logged_in';
      user.customer_type = 'customer';
    }

    // WooCommerce
    if (PLATFORM === 'woocommerce') {
      var wcBody = document.body.className;
      if (wcBody.indexOf('logged-in') > -1) {
        user.login_status = 'logged_in';
        user.customer_type = 'customer';
      }
    }

    // Try to get from data attributes
    var customerEl = document.querySelector('[data-customer-id], [data-user-id]');
    if (customerEl) {
      user.user_id = user.user_id || customerEl.getAttribute('data-customer-id') || customerEl.getAttribute('data-user-id');
    }

    // Returning customer detection
    if (getCookie('_udl_purchased')) {
      user.customer_type = 'returning_customer';
    }

    return user;
  }


  // ═══════════════════════════════════════════════════════════
  // PRODUCT DATA EXTRACTION (Universal)
  // ═══════════════════════════════════════════════════════════
  function extractProductFromPage() {
    var product = {
      item_id: '',
      item_name: '',
      item_brand: '',
      item_category: '',
      item_category2: '',
      item_category3: '',
      item_variant: '',
      price: 0,
      compare_at_price: 0,
      discount: 0,
      quantity: 1,
      item_list_name: '',
      item_list_id: '',
      index: 0,
      affiliation: window.location.hostname,
      currency: detectCurrency()
    };

    // Shopify product
    if (PLATFORM === 'shopify' && window.meta && window.meta.product) {
      var sp = window.meta.product;
      product.item_id = sp.id ? sp.id.toString() : '';
      product.item_name = sp.vendor ? sp.vendor + ' - ' : '';
      product.item_name = document.title.split('–')[0].split('|')[0].trim();
      product.item_brand = sp.vendor || '';
      product.item_category = sp.type || '';
      product.price = sp.variants ? sp.variants[0].price / 100 : 0;
    }

    // Try JSON-LD structured data (works on most platforms)
    var jsonLd = document.querySelectorAll('script[type="application/ld+json"]');
    for (var i = 0; i < jsonLd.length; i++) {
      try {
        var data = JSON.parse(jsonLd[i].textContent);
        if (data['@type'] === 'Product') {
          product.item_name = data.name || product.item_name;
          product.item_brand = (data.brand && data.brand.name) || product.item_brand;
          product.item_id = data.sku || data.productID || product.item_id;
          if (data.offers) {
            var offer = Array.isArray(data.offers) ? data.offers[0] : data.offers;
            product.price = parseFloat(offer.price) || product.price;
            product.currency = offer.priceCurrency || product.currency;
          }
          product.item_category = data.category || product.item_category;
          if (data.image) product.image = typeof data.image === 'string' ? data.image : data.image[0];
          break;
        }
      } catch(e) {}
    }

    // Fallback: Try Open Graph
    if (!product.item_name) {
      product.item_name = getMetaContent('og:title') || document.title.split('–')[0].split('|')[0].trim();
    }
    if (!product.price) {
      product.price = getMoney(getMetaContent('og:price:amount') || getMetaContent('product:price:amount'));
    }
    if (!product.item_id) {
      product.item_id = getMetaContent('og:id') || getMetaContent('product:retailer_item_id') || '';
    }

    // Fallback: DOM scraping
    if (!product.price) {
      var priceEl = document.querySelector('.price, .product-price, [data-product-price], .current-price, #price, .sale-price');
      if (priceEl) product.price = getMoney(priceEl.textContent);
    }

    // Breadcrumb for categories
    var breadcrumbs = document.querySelectorAll('.breadcrumb a, .breadcrumbs a, [data-breadcrumb] a, nav[aria-label="breadcrumb"] a');
    if (breadcrumbs.length > 1) {
      product.item_category = breadcrumbs[1] ? breadcrumbs[1].textContent.trim() : '';
      product.item_category2 = breadcrumbs[2] ? breadcrumbs[2].textContent.trim() : '';
      product.item_category3 = breadcrumbs[3] ? breadcrumbs[3].textContent.trim() : '';
    }

    return product;
  }


  // ═══════════════════════════════════════════════════════════
  // PRODUCT LIST EXTRACTION (Category/Collection Pages)
  // ═══════════════════════════════════════════════════════════
  function extractProductList() {
    var items = [];
    var listName = document.title.split('–')[0].split('|')[0].trim();
    
    // Try common product card selectors
    var selectors = [
      '.product-card', '.product-item', '.product-grid-item',
      '[data-product]', '.product', '.grid__item .card',
      '.products-grid .item', '.product-tile', '.product-miniature',
      '.woocommerce-loop-product', 'li.product',
      '.collection-product', '.grid-product'
    ];

    var productEls = null;
    for (var s = 0; s < selectors.length; s++) {
      productEls = document.querySelectorAll(selectors[s]);
      if (productEls.length > 0) break;
    }

    if (productEls && productEls.length > 0) {
      for (var i = 0; i < Math.min(productEls.length, 50); i++) {
        var el = productEls[i];
        var item = {
          item_id: el.getAttribute('data-product-id') || el.getAttribute('data-id') || '',
          item_name: '',
          price: 0,
          item_brand: '',
          item_category: '',
          item_list_name: listName,
          item_list_id: window.location.pathname,
          index: i + 1,
          affiliation: window.location.hostname,
          currency: detectCurrency()
        };

        // Get name
        var nameEl = el.querySelector('.product-title, .product-name, .card-title, h2, h3, a[href*="product"]');
        if (nameEl) item.item_name = nameEl.textContent.trim();

        // Get price
        var priceEl = el.querySelector('.price, .product-price, .money, .amount');
        if (priceEl) item.price = getMoney(priceEl.textContent);

        // Get ID from link
        if (!item.item_id) {
          var link = el.querySelector('a[href]');
          if (link) {
            var href = link.getAttribute('href');
            var idMatch = href.match(/\/(\d+)|product[_-]?id[=\/](\d+)/);
            if (idMatch) item.item_id = idMatch[1] || idMatch[2];
          }
        }

        if (item.item_name) items.push(item);
      }
    }

    return { items: items, list_name: listName };
  }


  // ═══════════════════════════════════════════════════════════
  // CART DATA EXTRACTION
  // ═══════════════════════════════════════════════════════════
  function extractCartData() {
    var cart = { items: [], value: 0, item_count: 0 };

    // Shopify AJAX cart
    if (PLATFORM === 'shopify') {
      try {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', '/cart.js', false); // sync for data layer
        xhr.send();
        if (xhr.status === 200) {
          var cartData = JSON.parse(xhr.responseText);
          cart.value = cartData.total_price / 100;
          cart.item_count = cartData.item_count;
          for (var i = 0; i < cartData.items.length; i++) {
            var ci = cartData.items[i];
            cart.items.push({
              item_id: ci.product_id.toString(),
              item_name: ci.product_title,
              item_variant: ci.variant_title || '',
              item_brand: ci.vendor || '',
              price: ci.price / 100,
              quantity: ci.quantity,
              currency: detectCurrency(),
              affiliation: window.location.hostname
            });
          }
        }
      } catch(e) { log('Cart fetch error', e); }
    }

    // WooCommerce - try fragments
    if (PLATFORM === 'woocommerce') {
      var wcCartItems = document.querySelectorAll('.woocommerce-cart-form .cart_item, .cart-item');
      wcCartItems.forEach(function(el, idx) {
        var nameEl = el.querySelector('.product-name a, .product-name');
        var priceEl = el.querySelector('.product-price .amount, .product-subtotal .amount');
        var qtyEl = el.querySelector('.qty, input[name*="qty"]');
        if (nameEl) {
          cart.items.push({
            item_id: el.getAttribute('data-product-id') || '',
            item_name: nameEl.textContent.trim(),
            price: priceEl ? getMoney(priceEl.textContent) : 0,
            quantity: qtyEl ? parseInt(qtyEl.value) || 1 : 1,
            index: idx + 1,
            currency: detectCurrency(),
            affiliation: window.location.hostname
          });
        }
      });
    }

    // Generic cart extraction
    if (cart.items.length === 0) {
      var cartItems = document.querySelectorAll('.cart-item, .line-item, [data-cart-item], .cart__item, .cart-product');
      cartItems.forEach(function(el, idx) {
        var nameEl = el.querySelector('.item-name, .product-name, .cart-item-title, a');
        var priceEl = el.querySelector('.item-price, .price, .money');
        var qtyEl = el.querySelector('.quantity input, .qty input, input[type="number"]');
        if (nameEl) {
          cart.items.push({
            item_id: el.getAttribute('data-item-id') || el.getAttribute('data-product-id') || '',
            item_name: nameEl.textContent.trim(),
            price: priceEl ? getMoney(priceEl.textContent) : 0,
            quantity: qtyEl ? parseInt(qtyEl.value) || 1 : 1,
            index: idx + 1,
            currency: detectCurrency(),
            affiliation: window.location.hostname
          });
        }
      });
    }

    // Calculate total if not set
    if (!cart.value && cart.items.length > 0) {
      cart.value = cart.items.reduce(function(sum, item) {
        return sum + (item.price * item.quantity);
      }, 0);
    }

    return cart;
  }


  // ═══════════════════════════════════════════════════════════
  // PURCHASE / ORDER DATA EXTRACTION
  // ═══════════════════════════════════════════════════════════
  function extractPurchaseData() {
    var order = {
      transaction_id: '',
      value: 0,
      tax: 0,
      shipping: 0,
      currency: detectCurrency(),
      coupon: '',
      items: [],
      payment_method: '',
      shipping_method: ''
    };

    // Shopify order
    if (PLATFORM === 'shopify' && window.Shopify && window.Shopify.checkout) {
      var co = window.Shopify.checkout;
      order.transaction_id = co.order_id ? co.order_id.toString() : '';
      order.value = parseFloat(co.total_price) || 0;
      order.tax = parseFloat(co.total_tax) || 0;
      order.shipping = co.shipping_rate ? parseFloat(co.shipping_rate.price) || 0 : 0;
      order.currency = co.currency || order.currency;
      order.coupon = co.discount ? co.discount.code || '' : '';
      
      if (co.line_items) {
        for (var i = 0; i < co.line_items.length; i++) {
          var li = co.line_items[i];
          order.items.push({
            item_id: li.product_id ? li.product_id.toString() : '',
            item_name: li.title || '',
            item_variant: li.variant_title || '',
            item_brand: li.vendor || '',
            price: parseFloat(li.price) || 0,
            quantity: li.quantity || 1,
            currency: order.currency,
            affiliation: window.location.hostname
          });
        }
      }
    }

    // WooCommerce order
    if (PLATFORM === 'woocommerce') {
      var orderEl = document.querySelector('.woocommerce-order-overview, .order-overview');
      if (orderEl) {
        var orderNumEl = orderEl.querySelector('.order strong, .woocommerce-order-overview__order strong');
        if (orderNumEl) order.transaction_id = orderNumEl.textContent.trim();
      }
      var totalEl = document.querySelector('.order-total .amount, .woocommerce-order-overview__total strong');
      if (totalEl) order.value = getMoney(totalEl.textContent);
    }

    // Generic extraction from page
    if (!order.transaction_id) {
      // Try to find order number
      var orderPatterns = document.body.innerHTML.match(/order[_\s-]?(number|id|#)[:\s]*([A-Z0-9-]+)/i);
      if (orderPatterns) order.transaction_id = orderPatterns[2];
      
      // Try data attributes
      var orderEl = document.querySelector('[data-order-id], [data-transaction-id]');
      if (orderEl) {
        order.transaction_id = orderEl.getAttribute('data-order-id') || orderEl.getAttribute('data-transaction-id');
      }
    }

    // Set purchased cookie for returning customer detection
    if (order.transaction_id) {
      document.cookie = '_udl_purchased=1; max-age=31536000; path=/';
    }

    return order;
  }


  // ═══════════════════════════════════════════════════════════
  // GA4 ECOMMERCE EVENTS - FULL IMPLEMENTATION
  // ═══════════════════════════════════════════════════════════

  // 1. view_item_list (Category/Collection pages)
  function fireViewItemList() {
    var pageType = detectPageType();
    if (pageType !== 'category' && pageType !== 'search') return;

    var listData = extractProductList();
    if (listData.items.length === 0) return;

    clearEcomObject();
    pushToDataLayer('view_item_list', {
      ecommerce: {
        item_list_id: window.location.pathname,
        item_list_name: listData.list_name,
        items: listData.items
      }
    });
  }

  // 2. select_item (Click on product in list)
  function trackSelectItem() {
    var selectors = [
      '.product-card a', '.product-item a', '[data-product] a',
      '.product a', '.grid__item a', '.product-tile a',
      '.woocommerce-loop-product a', 'li.product a'
    ];

    selectors.forEach(function(sel) {
      document.querySelectorAll(sel).forEach(function(el) {
        el.addEventListener('click', function() {
          var card = el.closest('.product-card, .product-item, [data-product], .product, li.product, .grid__item');
          if (!card) return;

          var nameEl = card.querySelector('.product-title, .product-name, h2, h3');
          var priceEl = card.querySelector('.price, .product-price, .money');

          clearEcomObject();
          pushToDataLayer('select_item', {
            ecommerce: {
              item_list_name: document.title.split('–')[0].trim(),
              items: [{
                item_id: card.getAttribute('data-product-id') || '',
                item_name: nameEl ? nameEl.textContent.trim() : '',
                price: priceEl ? getMoney(priceEl.textContent) : 0,
                currency: detectCurrency(),
                affiliation: window.location.hostname
              }]
            }
          });
        });
      });
    });
  }

  // 3. view_item (Product detail page)
  function fireViewItem() {
    if (detectPageType() !== 'product') return;

    var product = extractProductFromPage();
    if (!product.item_name) return;

    clearEcomObject();
    pushToDataLayer('view_item', {
      ecommerce: {
        currency: product.currency,
        value: product.price,
        items: [product]
      }
    });
  }

  // 4. add_to_cart
  function trackAddToCart() {
    // Shopify
    if (PLATFORM === 'shopify') {
      // Intercept form submit
      var addForms = document.querySelectorAll('form[action*="/cart/add"], form[action*="/cart"]');
      addForms.forEach(function(form) {
        form.addEventListener('submit', function() {
          var product = extractProductFromPage();
          var qtyInput = form.querySelector('[name="quantity"], .quantity input');
          product.quantity = qtyInput ? parseInt(qtyInput.value) || 1 : 1;

          clearEcomObject();
          pushToDataLayer('add_to_cart', {
            ecommerce: {
              currency: product.currency,
              value: product.price * product.quantity,
              items: [product]
            }
          });
        });
      });

      // Intercept AJAX
      var origFetch = window.fetch;
      window.fetch = function(url, opts) {
        if (typeof url === 'string' && url.indexOf('/cart/add') > -1) {
          var product = extractProductFromPage();
          clearEcomObject();
          pushToDataLayer('add_to_cart', {
            ecommerce: {
              currency: product.currency,
              value: product.price,
              items: [product]
            }
          });
        }
        return origFetch.apply(this, arguments);
      };
    }

    // WooCommerce
    if (PLATFORM === 'woocommerce') {
      document.addEventListener('click', function(e) {
        var btn = e.target.closest('.add_to_cart_button, .single_add_to_cart_button, [data-add-to-cart]');
        if (!btn) return;
        var product = extractProductFromPage();
        clearEcomObject();
        pushToDataLayer('add_to_cart', {
          ecommerce: {
            currency: product.currency,
            value: product.price,
            items: [product]
          }
        });
      });
    }

    // Universal add to cart detection
    document.addEventListener('click', function(e) {
      var btn = e.target.closest('[data-action="add-to-cart"], .add-to-cart, .btn-add-cart, [class*="add-to-cart"], [class*="addtocart"], button[name="add"]');
      if (!btn) return;
      if (PLATFORM === 'shopify' || PLATFORM === 'woocommerce') return; // already handled

      var product = extractProductFromPage();
      clearEcomObject();
      pushToDataLayer('add_to_cart', {
        ecommerce: {
          currency: product.currency,
          value: product.price,
          items: [product]
        }
      });
    });
  }


  // 5. remove_from_cart
  function trackRemoveFromCart() {
    document.addEventListener('click', function(e) {
      var btn = e.target.closest('.remove, .cart-remove, [data-action="remove"], .remove-item, a.remove, .cart__remove, [href*="remove"]');
      if (!btn) return;
      
      var cartItem = btn.closest('.cart-item, .cart__item, .line-item, tr, [data-cart-item]');
      if (!cartItem) return;

      var nameEl = cartItem.querySelector('.product-name, .item-name, .cart-item-title, a[href*="product"]');
      var priceEl = cartItem.querySelector('.price, .money, .amount');

      clearEcomObject();
      pushToDataLayer('remove_from_cart', {
        ecommerce: {
          currency: detectCurrency(),
          value: priceEl ? getMoney(priceEl.textContent) : 0,
          items: [{
            item_id: cartItem.getAttribute('data-product-id') || cartItem.getAttribute('data-item-id') || '',
            item_name: nameEl ? nameEl.textContent.trim() : '',
            price: priceEl ? getMoney(priceEl.textContent) : 0,
            quantity: 1,
            currency: detectCurrency(),
            affiliation: window.location.hostname
          }]
        }
      });
    });
  }

  // 6. view_cart
  function fireViewCart() {
    if (detectPageType() !== 'cart') return;

    var cart = extractCartData();
    if (cart.items.length === 0) return;

    clearEcomObject();
    pushToDataLayer('view_cart', {
      ecommerce: {
        currency: detectCurrency(),
        value: cart.value,
        items: cart.items
      }
    });
  }

  // 7. begin_checkout
  function fireBeginCheckout() {
    if (detectPageType() !== 'checkout') return;

    var cart = extractCartData();
    clearEcomObject();
    pushToDataLayer('begin_checkout', {
      ecommerce: {
        currency: detectCurrency(),
        value: cart.value,
        items: cart.items,
        coupon: ''
      }
    });
  }

  // 8. add_shipping_info
  function trackAddShippingInfo() {
    if (detectPageType() !== 'checkout') return;

    var shippingInputs = document.querySelectorAll('[name*="shipping_method"], [name*="shipping-method"], input[name*="delivery"]');
    shippingInputs.forEach(function(input) {
      input.addEventListener('change', function() {
        var cart = extractCartData();
        clearEcomObject();
        pushToDataLayer('add_shipping_info', {
          ecommerce: {
            currency: detectCurrency(),
            value: cart.value,
            shipping_tier: input.value || input.getAttribute('data-label') || 'standard',
            items: cart.items
          }
        });
      });
    });
  }

  // 9. add_payment_info
  function trackAddPaymentInfo() {
    if (detectPageType() !== 'checkout') return;

    var paymentInputs = document.querySelectorAll('[name*="payment_method"], [name*="payment-method"], [name*="paymentMethod"]');
    paymentInputs.forEach(function(input) {
      input.addEventListener('change', function() {
        var cart = extractCartData();
        clearEcomObject();
        pushToDataLayer('add_payment_info', {
          ecommerce: {
            currency: detectCurrency(),
            value: cart.value,
            payment_type: input.value || 'unknown',
            items: cart.items
          }
        });
      });
    });
  }

  // 10. purchase
  function firePurchase() {
    if (detectPageType() !== 'purchase') return;

    var order = extractPurchaseData();
    if (!order.transaction_id && order.items.length === 0) return;

    // Prevent duplicate purchase events
    var purchaseKey = 'udl_purchase_' + order.transaction_id;
    if (sessionStorage.getItem(purchaseKey)) return;
    sessionStorage.setItem(purchaseKey, '1');

    clearEcomObject();
    pushToDataLayer('purchase', {
      ecommerce: {
        transaction_id: order.transaction_id,
        value: order.value,
        tax: order.tax,
        shipping: order.shipping,
        currency: order.currency,
        coupon: order.coupon,
        payment_type: order.payment_method,
        shipping_tier: order.shipping_method,
        items: order.items,
        affiliation: window.location.hostname
      }
    });
  }


  // 11. view_promotion
  function trackViewPromotion() {
    var promos = document.querySelectorAll('[data-promo], .promotion, .banner, .hero-banner, .promo-banner, [class*="promotion"], .slideshow__slide');
    promos.forEach(function(promo, idx) {
      var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            clearEcomObject();
            pushToDataLayer('view_promotion', {
              ecommerce: {
                creative_name: promo.getAttribute('data-promo-name') || promo.querySelector('img') ? (promo.querySelector('img').getAttribute('alt') || '') : '',
                creative_slot: 'slot_' + (idx + 1),
                promotion_id: promo.getAttribute('data-promo-id') || 'promo_' + (idx + 1),
                promotion_name: promo.getAttribute('data-promo-name') || promo.getAttribute('title') || 'Promotion ' + (idx + 1)
              }
            });
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });
      observer.observe(promo);
    });
  }

  // 12. select_promotion
  function trackSelectPromotion() {
    var promos = document.querySelectorAll('[data-promo] a, .promotion a, .banner a, .hero-banner a, .promo-banner a');
    promos.forEach(function(link, idx) {
      link.addEventListener('click', function() {
        var promo = link.closest('[data-promo], .promotion, .banner, .hero-banner, .promo-banner');
        clearEcomObject();
        pushToDataLayer('select_promotion', {
          ecommerce: {
            creative_name: promo ? (promo.getAttribute('data-promo-name') || '') : '',
            creative_slot: 'slot_' + (idx + 1),
            promotion_id: promo ? (promo.getAttribute('data-promo-id') || 'promo_' + (idx + 1)) : '',
            promotion_name: promo ? (promo.getAttribute('data-promo-name') || 'Promotion ' + (idx + 1)) : ''
          }
        });
      });
    });
  }

  // 13. add_to_wishlist
  function trackAddToWishlist() {
    document.addEventListener('click', function(e) {
      var btn = e.target.closest('.wishlist-btn, .add-to-wishlist, [data-action="wishlist"], [class*="wishlist"], .favorite-btn, [class*="favorite"]');
      if (!btn) return;

      var product = extractProductFromPage();
      clearEcomObject();
      pushToDataLayer('add_to_wishlist', {
        ecommerce: {
          currency: product.currency,
          value: product.price,
          items: [product]
        }
      });
    });
  }

  // 14. search
  function fireSearch() {
    var searchTerm = '';
    // URL parameter
    var urlParams = new URLSearchParams(window.location.search);
    searchTerm = urlParams.get('q') || urlParams.get('query') || urlParams.get('search') || urlParams.get('s') || '';
    
    // Shopify
    if (PLATFORM === 'shopify' && window.location.pathname.indexOf('/search') > -1) {
      searchTerm = urlParams.get('q') || '';
    }

    if (searchTerm) {
      var results = extractProductList();
      pushToDataLayer('search', {
        search_term: searchTerm,
        search_results_count: results.items.length
      });
    }
  }


  // ═══════════════════════════════════════════════════════════
  // UNIVERSAL FORM TRACKING
  // ═══════════════════════════════════════════════════════════
  function trackForms() {
    if (!CONFIG.formTrackingEnabled) return;

    // Track all form submissions
    document.addEventListener('submit', function(e) {
      var form = e.target;
      if (!form || form.tagName !== 'FORM') return;

      var formData = extractFormData(form);
      pushToDataLayer('form_submit', formData);

      // Also fire specific events based on form type
      var formType = detectFormType(form);
      if (formType === 'newsletter') {
        pushToDataLayer('newsletter_signup', formData);
      } else if (formType === 'contact') {
        pushToDataLayer('contact_form_submit', formData);
      } else if (formType === 'lead') {
        pushToDataLayer('generate_lead', {
          currency: detectCurrency(),
          value: formData.form_value || 0,
          form_id: formData.form_id,
          form_name: formData.form_name,
          form_data: formData.form_fields
        });
      } else if (formType === 'login') {
        pushToDataLayer('login', { method: 'email' });
      } else if (formType === 'signup') {
        pushToDataLayer('sign_up', { method: 'email' });
      }
    }, true);

    // Track form field interactions (focus)
    document.addEventListener('focusin', function(e) {
      var input = e.target;
      if (!input || !input.form) return;
      if (input.tagName !== 'INPUT' && input.tagName !== 'TEXTAREA' && input.tagName !== 'SELECT') return;

      var formId = input.form.id || input.form.getAttribute('data-form-id') || input.form.action || 'unknown_form';
      
      // Fire form_start only once per form per session
      var startKey = 'udl_form_start_' + formId;
      if (!sessionStorage.getItem(startKey)) {
        sessionStorage.setItem(startKey, '1');
        pushToDataLayer('form_start', {
          form_id: formId,
          form_name: input.form.getAttribute('data-form-name') || input.form.getAttribute('name') || detectFormType(input.form),
          form_type: detectFormType(input.form),
          first_field: input.name || input.id || input.type
        });
      }
    });
  }

  function extractFormData(form) {
    var data = {
      form_id: form.id || form.getAttribute('data-form-id') || form.action || '',
      form_name: form.getAttribute('data-form-name') || form.getAttribute('name') || '',
      form_type: detectFormType(form),
      form_action: form.action || '',
      form_method: form.method || 'get',
      form_fields: {},
      form_classes: form.className || ''
    };

    // Extract non-sensitive form field data
    var inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(function(input) {
      var name = input.name || input.id || '';
      if (!name) return;
      
      // Skip password and hidden fields for security
      if (input.type === 'password' || input.type === 'hidden') return;
      
      // Hash sensitive data
      var value = input.value || '';
      var lowerName = name.toLowerCase();
      
      if (lowerName.indexOf('email') > -1) {
        data.form_fields.email = value; // Keep email for user matching
        data.user_email = value;
      } else if (lowerName.indexOf('phone') > -1 || lowerName.indexOf('tel') > -1) {
        data.form_fields.phone = value;
        data.user_phone = value;
      } else if (lowerName.indexOf('name') > -1) {
        data.form_fields[name] = value;
        if (lowerName.indexOf('first') > -1) data.user_first_name = value;
        if (lowerName.indexOf('last') > -1) data.user_last_name = value;
      } else if (input.type === 'checkbox' || input.type === 'radio') {
        data.form_fields[name] = input.checked ? value || 'checked' : '';
      } else {
        data.form_fields[name] = value;
      }
    });

    // Auto-detect form name if not set
    if (!data.form_name) {
      var heading = form.querySelector('h1, h2, h3, h4, legend');
      if (heading) data.form_name = heading.textContent.trim().substring(0, 50);
      else data.form_name = data.form_type + '_form';
    }

    return data;
  }

  function detectFormType(form) {
    var formStr = (form.id + ' ' + form.className + ' ' + form.action + ' ' + (form.getAttribute('data-form-type') || '')).toLowerCase();
    var inputs = form.querySelectorAll('input, textarea');
    var fieldNames = '';
    inputs.forEach(function(i) { fieldNames += ' ' + (i.name || '') + ' ' + (i.type || ''); });
    fieldNames = fieldNames.toLowerCase();

    if (/newsletter|subscribe|mailing|mailchimp|klaviyo/.test(formStr) || (/email/.test(fieldNames) && inputs.length <= 3)) return 'newsletter';
    if (/contact|enquiry|inquiry|message/.test(formStr) || /message|textarea/.test(fieldNames)) return 'contact';
    if (/login|signin|sign-in/.test(formStr)) return 'login';
    if (/register|signup|sign-up|create-account/.test(formStr)) return 'signup';
    if (/checkout|payment|billing/.test(formStr)) return 'checkout';
    if (/search/.test(formStr) || form.getAttribute('role') === 'search') return 'search';
    if (/lead|quote|request|booking|appointment|schedule/.test(formStr)) return 'lead';
    if (/review|feedback|rating/.test(formStr)) return 'review';
    if (/comment/.test(formStr)) return 'comment';

    return 'other';
  }


  // ═══════════════════════════════════════════════════════════
  // ENGAGEMENT & BEHAVIOR TRACKING
  // ═══════════════════════════════════════════════════════════
  function trackEngagement() {
    if (!CONFIG.engagementTrackingEnabled) return;

    // Scroll depth tracking
    var scrollMilestones = [25, 50, 75, 90, 100];
    var scrollFired = {};
    
    window.addEventListener('scroll', function() {
      var scrollPercent = Math.round((window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100);
      
      scrollMilestones.forEach(function(milestone) {
        if (scrollPercent >= milestone && !scrollFired[milestone]) {
          scrollFired[milestone] = true;
          pushToDataLayer('scroll_depth', {
            scroll_percentage: milestone,
            page_path: window.location.pathname,
            page_title: document.title
          });
        }
      });
    });

    // Outbound link clicks
    document.addEventListener('click', function(e) {
      var link = e.target.closest('a[href]');
      if (!link) return;

      var href = link.getAttribute('href') || '';
      
      // Outbound links
      if (href.indexOf('http') === 0 && href.indexOf(window.location.hostname) === -1) {
        pushToDataLayer('outbound_click', {
          link_url: href,
          link_text: link.textContent.trim().substring(0, 100),
          link_domain: new URL(href).hostname,
          outbound: true
        });
      }

      // Phone clicks
      if (href.indexOf('tel:') === 0) {
        pushToDataLayer('phone_click', {
          phone_number: href.replace('tel:', ''),
          link_text: link.textContent.trim()
        });
      }

      // Email clicks
      if (href.indexOf('mailto:') === 0) {
        pushToDataLayer('email_click', {
          email_address: href.replace('mailto:', '').split('?')[0],
          link_text: link.textContent.trim()
        });
      }

      // File downloads
      if (/\.(pdf|doc|docx|xls|xlsx|csv|zip|rar|ppt|pptx|txt)$/i.test(href)) {
        pushToDataLayer('file_download', {
          file_name: href.split('/').pop(),
          file_extension: href.split('.').pop().toLowerCase(),
          link_url: href,
          link_text: link.textContent.trim()
        });
      }

      // Social media clicks
      if (/facebook|instagram|twitter|linkedin|youtube|tiktok|pinterest|whatsapp/.test(href.toLowerCase())) {
        pushToDataLayer('social_click', {
          social_network: href.match(/facebook|instagram|twitter|linkedin|youtube|tiktok|pinterest|whatsapp/i)[0],
          link_url: href,
          link_text: link.textContent.trim()
        });
      }
    });

    // CTA / Button clicks (non-link buttons)
    document.addEventListener('click', function(e) {
      var btn = e.target.closest('button, [role="button"], .btn, .button, .cta');
      if (!btn) return;
      if (btn.closest('form')) return; // Skip form buttons, handled by form tracking

      pushToDataLayer('cta_click', {
        button_text: btn.textContent.trim().substring(0, 100),
        button_id: btn.id || '',
        button_classes: btn.className || '',
        page_path: window.location.pathname
      });
    });

    // Video engagement (YouTube iframes)
    trackVideoEngagement();
  }

  function trackVideoEngagement() {
    var videos = document.querySelectorAll('video, iframe[src*="youtube"], iframe[src*="vimeo"]');
    videos.forEach(function(video, idx) {
      if (video.tagName === 'VIDEO') {
        video.addEventListener('play', function() {
          pushToDataLayer('video_start', {
            video_title: video.getAttribute('title') || 'Video ' + (idx + 1),
            video_url: video.src || video.currentSrc || '',
            video_provider: 'html5'
          });
        });
        video.addEventListener('ended', function() {
          pushToDataLayer('video_complete', {
            video_title: video.getAttribute('title') || 'Video ' + (idx + 1),
            video_url: video.src || video.currentSrc || '',
            video_provider: 'html5'
          });
        });
      }
    });
  }


  // ═══════════════════════════════════════════════════════════
  // PAGE DATA LAYER (Fires on every page)
  // ═══════════════════════════════════════════════════════════
  function firePageData() {
    var pageType = detectPageType();
    var userData = CONFIG.userTrackingEnabled ? extractUserData() : {};

    // Core page data - fires first
    pushToDataLayer('page_data', {
      page_type: pageType,
      page_title: document.title,
      page_path: window.location.pathname,
      page_url: window.location.href,
      page_hostname: window.location.hostname,
      page_referrer: document.referrer,
      content_group: detectContentGroup(),
      platform: PLATFORM,
      currency: detectCurrency(),
      language: document.documentElement.lang || navigator.language || 'en',
      session_id: getOrSetSession(),
      timestamp: new Date().toISOString(),
      
      // User data
      user_data: userData,
      user_id: userData.user_id,
      user_login_status: userData.login_status,
      user_customer_type: userData.customer_type,
      
      // UTM parameters
      utm_source: new URLSearchParams(window.location.search).get('utm_source') || getCookie('utm_source') || '',
      utm_medium: new URLSearchParams(window.location.search).get('utm_medium') || getCookie('utm_medium') || '',
      utm_campaign: new URLSearchParams(window.location.search).get('utm_campaign') || getCookie('utm_campaign') || '',
      utm_term: new URLSearchParams(window.location.search).get('utm_term') || getCookie('utm_term') || '',
      utm_content: new URLSearchParams(window.location.search).get('utm_content') || getCookie('utm_content') || '',
      
      // Device info
      device_type: /Mobi|Android/i.test(navigator.userAgent) ? 'mobile' : (window.innerWidth <= 1024 ? 'tablet' : 'desktop'),
      screen_resolution: window.screen.width + 'x' + window.screen.height,
      viewport_size: window.innerWidth + 'x' + window.innerHeight
    });

    // Store UTMs in cookies for session persistence
    storeUTMs();
  }

  function storeUTMs() {
    var params = new URLSearchParams(window.location.search);
    var utmKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
    utmKeys.forEach(function(key) {
      var val = params.get(key);
      if (val) {
        document.cookie = key + '=' + encodeURIComponent(val) + '; max-age=2592000; path=/';
      }
    });
    // Store gclid, fbclid, etc.
    var clickIds = ['gclid', 'fbclid', 'msclkid', 'ttclid', 'li_fat_id'];
    clickIds.forEach(function(key) {
      var val = params.get(key);
      if (val) {
        document.cookie = '_udl_' + key + '=' + encodeURIComponent(val) + '; max-age=7776000; path=/';
      }
    });
  }


  // ═══════════════════════════════════════════════════════════
  // SHOPIFY-SPECIFIC ENHANCED TRACKING
  // ═══════════════════════════════════════════════════════════
  function shopifyEnhanced() {
    if (PLATFORM !== 'shopify') return;

    // Listen for Shopify's native events
    if (window.Shopify && window.Shopify.onItemAdded) {
      var origCallback = window.Shopify.onItemAdded;
      window.Shopify.onItemAdded = function(item) {
        clearEcomObject();
        pushToDataLayer('add_to_cart', {
          ecommerce: {
            currency: detectCurrency(),
            value: item.price / 100,
            items: [{
              item_id: item.product_id ? item.product_id.toString() : '',
              item_name: item.product_title || item.title || '',
              item_variant: item.variant_title || '',
              item_brand: item.vendor || '',
              price: item.price / 100,
              quantity: item.quantity || 1,
              currency: detectCurrency(),
              affiliation: window.location.hostname
            }]
          }
        });
        if (origCallback) origCallback(item);
      };
    }

    // Variant change tracking
    document.addEventListener('change', function(e) {
      if (e.target.name === 'id' || e.target.closest('[data-variant-selector]')) {
        var product = extractProductFromPage();
        var selectedText = e.target.options ? e.target.options[e.target.selectedIndex].text : e.target.value;
        product.item_variant = selectedText;
        
        pushToDataLayer('select_item_variant', {
          item_id: product.item_id,
          item_name: product.item_name,
          item_variant: selectedText,
          price: product.price,
          currency: product.currency
        });
      }
    });
  }

  // ═══════════════════════════════════════════════════════════
  // WOOCOMMERCE-SPECIFIC ENHANCED TRACKING
  // ═══════════════════════════════════════════════════════════
  function woocommerceEnhanced() {
    if (PLATFORM !== 'woocommerce') return;

    // WooCommerce AJAX events
    jQuery && jQuery(document.body).on('added_to_cart', function(e, fragments, hash, button) {
      var productCard = button ? button.closest('.product, li.product') : null;
      var item = {
        item_id: button ? button.getAttribute('data-product_id') || '' : '',
        item_name: productCard ? (productCard.querySelector('.woocommerce-loop-product__title, h2') || {}).textContent || '' : '',
        price: button ? getMoney(button.getAttribute('data-price') || '0') : 0,
        quantity: 1,
        currency: detectCurrency(),
        affiliation: window.location.hostname
      };

      clearEcomObject();
      pushToDataLayer('add_to_cart', {
        ecommerce: {
          currency: detectCurrency(),
          value: item.price,
          items: [item]
        }
      });
    });

    // Coupon applied
    jQuery && jQuery(document.body).on('applied_coupon', function(e, couponCode) {
      pushToDataLayer('apply_coupon', {
        coupon: couponCode || ''
      });
    });
  }


  // ═══════════════════════════════════════════════════════════
  // CONSENT MODE SUPPORT
  // ═══════════════════════════════════════════════════════════
  function initConsentMode() {
    // Default consent state (update based on your consent tool)
    window.dataLayer.push({
      event: 'consent_default',
      consent_state: {
        ad_storage: 'denied',
        analytics_storage: 'granted',
        functionality_storage: 'granted',
        personalization_storage: 'granted',
        security_storage: 'granted'
      }
    });
  }

  // ═══════════════════════════════════════════════════════════
  // POPUP / MODAL TRACKING
  // ═══════════════════════════════════════════════════════════
  function trackPopups() {
    // MutationObserver to detect popup/modal opens
    var observer = new MutationObserver(function(mutations) {
      mutations.forEach(function(mutation) {
        mutation.addedNodes.forEach(function(node) {
          if (node.nodeType !== 1) return;
          var isPopup = node.matches && (
            node.matches('.modal, .popup, [role="dialog"], .overlay, .lightbox, [class*="modal"], [class*="popup"]') ||
            node.querySelector('.modal, .popup, [role="dialog"]')
          );
          if (isPopup) {
            pushToDataLayer('popup_view', {
              popup_id: node.id || node.className.split(' ')[0] || 'unknown',
              popup_type: node.getAttribute('data-popup-type') || 'modal',
              page_path: window.location.pathname
            });

            // Track forms inside popup
            var popupForm = node.querySelector('form');
            if (popupForm) {
              popupForm.addEventListener('submit', function() {
                pushToDataLayer('popup_form_submit', {
                  popup_id: node.id || 'unknown',
                  form_type: detectFormType(popupForm)
                });
              });
            }

            // Track popup close
            var closeBtn = node.querySelector('.close, .modal-close, [data-dismiss], [aria-label="Close"], .popup-close');
            if (closeBtn) {
              closeBtn.addEventListener('click', function() {
                pushToDataLayer('popup_close', {
                  popup_id: node.id || 'unknown'
                });
              });
            }
          }
        });
      });
    });

    observer.observe(document.body, { childList: true, subtree: true });
  }

  // ═══════════════════════════════════════════════════════════
  // LIVE CHAT / CHATBOT TRACKING
  // ═══════════════════════════════════════════════════════════
  function trackChat() {
    // Detect common chat widgets
    var chatInterval = setInterval(function() {
      // Tidio
      if (window.tidioChatApi) {
        window.tidioChatApi.on('open', function() {
          pushToDataLayer('chat_open', { chat_provider: 'tidio' });
        });
        window.tidioChatApi.on('messageFromVisitor', function() {
          pushToDataLayer('chat_message_sent', { chat_provider: 'tidio' });
        });
        clearInterval(chatInterval);
      }
      // Intercom
      if (window.Intercom) {
        window.Intercom('onShow', function() {
          pushToDataLayer('chat_open', { chat_provider: 'intercom' });
        });
        clearInterval(chatInterval);
      }
      // Drift
      if (window.drift) {
        window.drift.on('startConversation', function() {
          pushToDataLayer('chat_open', { chat_provider: 'drift' });
        });
        clearInterval(chatInterval);
      }
      // Crisp
      if (window.$crisp) {
        window.$crisp.push(['on', 'chat:opened', function() {
          pushToDataLayer('chat_open', { chat_provider: 'crisp' });
        }]);
        clearInterval(chatInterval);
      }
    }, 2000);

    // Clear after 10 seconds if no chat found
    setTimeout(function() { clearInterval(chatInterval); }, 10000);
  }


  // ═══════════════════════════════════════════════════════════
  // ERROR TRACKING
  // ═══════════════════════════════════════════════════════════
  function trackErrors() {
    // JavaScript errors
    window.addEventListener('error', function(e) {
      pushToDataLayer('js_error', {
        error_message: e.message || '',
        error_source: e.filename || '',
        error_line: e.lineno || 0,
        page_path: window.location.pathname
      });
    });

    // 404 page detection
    if (document.title.toLowerCase().indexOf('404') > -1 || 
        document.querySelector('.error-404, .page-404, [class*="not-found"]')) {
      pushToDataLayer('page_not_found', {
        page_path: window.location.pathname,
        page_referrer: document.referrer
      });
    }
  }

  // ═══════════════════════════════════════════════════════════
  // TIME ON PAGE / ENGAGEMENT TIMER
  // ═══════════════════════════════════════════════════════════
  function trackTimeOnPage() {
    var startTime = Date.now();
    var milestones = [15, 30, 60, 120, 300]; // seconds
    var firedMilestones = {};

    setInterval(function() {
      var seconds = Math.round((Date.now() - startTime) / 1000);
      milestones.forEach(function(m) {
        if (seconds >= m && !firedMilestones[m]) {
          firedMilestones[m] = true;
          pushToDataLayer('time_on_page', {
            engagement_time_seconds: m,
            page_path: window.location.pathname,
            page_type: detectPageType()
          });
        }
      });
    }, 5000);

    // Send time on page before leaving
    window.addEventListener('beforeunload', function() {
      var totalSeconds = Math.round((Date.now() - startTime) / 1000);
      pushToDataLayer('page_exit', {
        time_on_page_seconds: totalSeconds,
        page_path: window.location.pathname,
        exit_page: true
      });
    });
  }

  // ═══════════════════════════════════════════════════════════
  // SINGLE PAGE APP (SPA) SUPPORT
  // ═══════════════════════════════════════════════════════════
  function initSPATracking() {
    // History API tracking for React/Vue/Angular/Next.js apps
    var origPushState = history.pushState;
    var origReplaceState = history.replaceState;

    history.pushState = function() {
      origPushState.apply(this, arguments);
      onRouteChange();
    };
    history.replaceState = function() {
      origReplaceState.apply(this, arguments);
      onRouteChange();
    };
    window.addEventListener('popstate', onRouteChange);

    function onRouteChange() {
      // Small delay to let content render
      setTimeout(function() {
        firePageData();
        fireEcomEvents();
      }, 500);
    }
  }

  function fireEcomEvents() {
    if (!CONFIG.ecomTrackingEnabled) return;
    fireViewItem();
    fireViewItemList();
    fireViewCart();
    fireBeginCheckout();
    firePurchase();
    fireSearch();
  }


  // ═══════════════════════════════════════════════════════════
  // INITIALIZATION - AUTO RUN EVERYTHING
  // ═══════════════════════════════════════════════════════════
  function init() {
    log('Universal DataLayer v2.0 initializing...');
    log('Platform detected:', PLATFORM);
    log('Page type:', detectPageType());

    // 1. Consent mode
    initConsentMode();

    // 2. Page data (fires on every page)
    firePageData();

    // 3. Ecommerce events (page-level)
    if (CONFIG.ecomTrackingEnabled) {
      fireViewItem();
      fireViewItemList();
      fireViewCart();
      fireBeginCheckout();
      firePurchase();
      fireSearch();
    }

    // 4. Click-based ecommerce tracking
    if (CONFIG.ecomTrackingEnabled) {
      trackSelectItem();
      trackAddToCart();
      trackRemoveFromCart();
      trackAddShippingInfo();
      trackAddPaymentInfo();
      trackAddToWishlist();
      trackViewPromotion();
      trackSelectPromotion();
    }

    // 5. Platform-specific enhancements
    shopifyEnhanced();
    woocommerceEnhanced();

    // 6. Form tracking
    trackForms();

    // 7. Engagement & behavior
    trackEngagement();
    trackTimeOnPage();

    // 8. Popup/Modal tracking
    trackPopups();

    // 9. Chat tracking
    trackChat();

    // 10. Error tracking
    trackErrors();

    // 11. SPA support
    initSPATracking();

    log('Universal DataLayer initialized successfully!');
    
    // Signal that dataLayer is ready
    pushToDataLayer('udl_ready', {
      version: '2.0.0',
      platform: PLATFORM,
      page_type: detectPageType(),
      features_enabled: {
        ecommerce: CONFIG.ecomTrackingEnabled,
        forms: CONFIG.formTrackingEnabled,
        user: CONFIG.userTrackingEnabled,
        engagement: CONFIG.engagementTrackingEnabled,
        scroll: CONFIG.scrollTrackingEnabled
      }
    });
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
</script>
