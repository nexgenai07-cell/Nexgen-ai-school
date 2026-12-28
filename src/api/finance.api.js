/**
 * API requests for the finance feature.
 */

import api from "@/lib/axiosInstance";

/**
 * Loads expenses.
 * Endpoint: GET /finance/expenses/
 */
export const fetchExpenses = (...args) =>
  api.get("/finance/expenses/", ...args);

/**
 * Creates expenses.
 * Endpoint: POST /finance/expenses/
 */
export const createExpenses = (...args) =>
  api.post("/finance/expenses/", ...args);

/**
 * Updates expenses by id.
 * Endpoint: PATCH /finance/expenses/{id}/
 */
export const updateExpensesById = (id, ...args) =>
  api.patch(`/finance/expenses/${id}/`, ...args);

/**
 * Removes expenses by id.
 * Endpoint: DELETE /finance/expenses/{id}/
 */
export const removeExpensesById = (id, ...args) =>
  api.delete(`/finance/expenses/${id}/`, ...args);

/**
 * Loads fee structures.
 * Endpoint: GET /finance/fee-structures/
 */
export const fetchFeeStructures = (...args) =>
  api.get("/finance/fee-structures/", ...args);

/**
 * Loads fees.
 * Endpoint: GET /finance/fees/
 */
export const fetchFees = (...args) =>
  api.get("/finance/fees/", ...args);

/**
 * Creates fees.
 * Endpoint: POST /finance/fees/
 */
export const createFees = (...args) =>
  api.post("/finance/fees/", ...args);

/**
 * Updates fees by id.
 * Endpoint: PATCH /finance/fees/{id}/
 */
export const updateFeesById = (id, ...args) =>
  api.patch(`/finance/fees/${id}/`, ...args);

/**
 * Removes fees by id.
 * Endpoint: DELETE /finance/fees/{id}/
 */
export const removeFeesById = (id, ...args) =>
  api.delete(`/finance/fees/${id}/`, ...args);

/**
 * Loads payments.
 * Endpoint: GET /finance/payments/
 */
export const fetchPayments = (...args) =>
  api.get("/finance/payments/", ...args);

/**
 * Creates payments.
 * Endpoint: POST /finance/payments/
 */
export const createPayments = (...args) =>
  api.post("/finance/payments/", ...args);

/**
 * Creates fee history.
 * Endpoint: POST /finance/fee-history/
 */
export const createFeeHistory = (...args) =>
  api.post("/finance/fee-history/", ...args);

/**
 * Updates payments by id.
 * Endpoint: PATCH /finance/payments/{id}/
 */
export const updatePaymentsById = (id, ...args) =>
  api.patch(`/finance/payments/${id}/`, ...args);

/**
 * Removes payments by id.
 * Endpoint: DELETE /finance/payments/{id}/
 */
export const removePaymentsById = (id, ...args) =>
  api.delete(`/finance/payments/${id}/`, ...args);

/**
 * Creates payments by id send receipt.
 * Endpoint: POST /finance/payments/{id}/send-receipt/
 */
export const createPaymentsByIdSendReceipt = (id, ...args) =>
  api.post(`/finance/payments/${id}/send-receipt/`, ...args);

/**
 * Creates generate challans.
 * Endpoint: POST /finance/generate-challans/
 */
export const createGenerateChallans = (...args) =>
  api.post("/finance/generate-challans/", ...args);

/**
 * PAYMENT SERVICE
 *
 * Purpose: Handles all payment-related API calls
 * Used by: paymentThunks and payment components
 *
 * Features:
 * - Stripe payment intent creation
 * - Secure payment processing
 * - Fee payment handling
 *
 * Dependencies:
 * - @/services/api for HTTP requests
 *
 * API Endpoints:
 * - /finance/stripe/create-payment-intent
 *
 * Usage:
 * import paymentService from '@/modules/payments/services/paymentService';
 *
 * const intent = await paymentService.createPaymentIntent({ fee_id: 1 });
*/


/**
 * PAYMENT SERVICE
 *
 * Service object containing all payment-related API methods
*/
const paymentService = {
  /**
   * CREATE PAYMENT INTENT
   *
   * Creates a Stripe payment intent for processing a fee payment
   *
   * @param {Object} paymentData - Payment data
   * @param {number} paymentData.fee_id - ID of the fee being paid
   * @param {number} paymentData.amount - Optional amount (defaults to fee amount)
   * @param {string} paymentData.currency - Currency code (default: 'usd')
   * @param {string} paymentData.payment_method_types - Array of payment method types
   * @returns {Promise<Object>} Payment intent with client_secret and id
   * @throws {Error} If the request fails
   *
   * @example
   * // Create payment intent for a fee
   * const intent = await paymentService.createPaymentIntent({
   *   fee_id: 1,
   *   amount: 5000,
   *   currency: 'usd'
   * });
   *
   * console.log(intent.client_secret); // Used for Stripe confirmation
   * console.log(intent.id); // Payment intent ID
   *
   * @example
   * // Using with Redux thunk
   * dispatch(createPaymentIntent({ fee_id: 1 }))
   *   .unwrap()
   *   .then(intent => {
   *     // Open Stripe modal with client_secret
   *     setClientSecret(intent.client_secret);
   *   })
   *   .catch(error => console.error(error));
*/
  createPaymentIntent: async (paymentData) => {

    const { data } = await api.post(
      "/finance/stripe/create-payment-intent",
      paymentData
    );


    return data;
  },
};

export default paymentService;
