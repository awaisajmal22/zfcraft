// Integration boundary: merchant-specific JazzCash/Easypaisa APIs must be configured
// using the merchant's current signed contract and sandbox documentation.
// Never accept a client-side redirect or success query string as payment proof.
export async function initiatePayment(order){
 if(order.paymentMethod==='jazzcash' && process.env.JAZZCASH_ENABLED!=='true')throw new Error('JazzCash gateway is not configured');
 if(order.paymentMethod==='easypaisa' && process.env.EASYPAISA_ENABLED!=='true')throw new Error('Easypaisa gateway is not configured');
 throw new Error('Live gateway adapter not yet configured: verify merchant credentials and provider API contract');
}
export async function verifyPaymentNotification(){throw new Error('Gateway notification verification must be implemented with provider-issued credentials before enabling payments')}
