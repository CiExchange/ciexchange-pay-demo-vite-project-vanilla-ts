export const constants = {
	appOriginUrl: new URL(import.meta.url).origin,
	ciexchangeApiKey: import.meta.env.VITE_CIEXCHANGE_PAY_API_KEY,
	ciexchangePayEnvironment: import.meta.env.VITE_CIEXCHANGE_PAY_ENVIRONMENT,
	ciexchangePayMerchantId: import.meta.env.VITE_CIEXCHANGE_PAY_MERCHANT_ID,
	payoutAddress: import.meta.env.VITE_PAYOUT_ADDRESS,
};
