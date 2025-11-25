import CiExchangePaySDK, {
	type PaymentCreationOrModificationDataType,
} from "ciexchange-pay";
import { constants } from "./constant";

export const payWithCrypto = async (
	paymentData: Omit<
		PaymentCreationOrModificationDataType,
		"merchantId" | "payoutAddress"
	>,
) => {
	const ciExchangePaySdk = new CiExchangePaySDK({
		apiKey: constants.ciexchangeApiKey,
		environment: constants.ciexchangePayEnvironment,
	});

	const paymentPage = await ciExchangePaySdk.createPayment({
		...paymentData,
		isTest: false,
		merchantId: constants.ciexchangePayMerchantId,
		payoutAddress: constants.payoutAddress,
	});

	return paymentPage;
};
