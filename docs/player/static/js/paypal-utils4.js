// All subscriptions can be managed by p**@speech***.com from the PayPal dashboard
// https://www.paypal.com/billing/subscriptions/list/all

// The plan starts with 3 free days, then $10.99 per month.
// Not random: ttsreader's webhook (handlePayPalWebhook) reads "<SKU>__<uid>" from custom_id and grants that plan to that
// account. It also knows this plan_id, to give the free days. The client-id in index.html is ttsreader's PayPal app.
// uid is a ttsreader Firebase uid, the same account the mobile apps use.
const SKU_ID = "SKU_TTSREADER_PREMIUM_MONTHLY__";

function resetPayPalButton(sum, uid, containerId, onApprove, onCancel) {
  if (!uid) {
    return;
  }

  document.getElementById(containerId).innerHTML = "";

  paypal.Buttons({
    style: {
      shape: 'pill',
      color: 'gold',
      layout: 'vertical',
      label: 'paypal'
    },
    createSubscription: function(data, actions) {
      return actions.subscription.create({
        /* Creates the subscription */
        plan_id: 'P-6RL49467PV618914WNMSAAQA',
        custom_id: SKU_ID + uid
      });
    },
    onApprove: function(data, actions) {
      alert('Thank you! Your 3 free days start now. Premium turns on here in a moment.');
      console.log('subscriptionID: ' + data.subscriptionID); // You can add optional success message for the subscriber here
      AppAnalytics.sendEvent('purchase_success');
      if (onApprove && onApprove instanceof Function) {
        onApprove(data.subscriptionID, uid);
      }
    },
    onCancel: function(data) {
      AppAnalytics.sendEvent('purchase_canceled');

      if (onCancel && onCancel instanceof Function) {
        onCancel(data);
      }
    },
  }).render('#'+containerId); // Renders the PayPal button
}
