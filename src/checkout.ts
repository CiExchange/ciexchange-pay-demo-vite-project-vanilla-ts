import { payWithCrypto } from "./services/ciexchange-pay";
import { constants } from "./services/constant";

// Hardcoded product details
const product = {
	name: "Produit Exemple",
	description: "Ceci est une description détaillée du produit à acheter.",
	price: 20000,
	currency: "FCFA",
	image:
		"https://images.unsplash.com/photo-1510267222691-b90c3f0494d6?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
};

document.addEventListener("DOMContentLoaded", () => {
	const payButton = document.getElementById("payButton") as HTMLButtonElement;
	const messageElement = document.getElementById(
		"message",
	) as HTMLParagraphElement;
	const productNameElement = document.getElementById(
		"product-name",
	) as HTMLParagraphElement;
	const productDescriptionElement = document.getElementById(
		"product-description",
	) as HTMLParagraphElement;
	const productPriceElement = document.getElementById(
		"product-price",
	) as HTMLSpanElement;
	const productImageElement = document.getElementById(
		"product-image",
	) as HTMLImageElement;

	if (
		payButton &&
		messageElement &&
		productNameElement &&
		productDescriptionElement &&
		productPriceElement &&
		productImageElement
	) {
		// Display product details
		productNameElement.textContent = product.name;
		productDescriptionElement.textContent = product.description;
		productPriceElement.textContent = `${product.price} ${product.currency}`;
		productImageElement.src = product.image;

		payButton.addEventListener("click", async () => {
			const selectedPaymentMethod = document.querySelector<HTMLInputElement>(
				'input[name="paymentMethod"]:checked',
			);

			if (selectedPaymentMethod?.value) {
				messageElement.textContent = `Traitement du paiement avec ${selectedPaymentMethod.value.toUpperCase()}...`;
				messageElement.style.color = "green";

				if (selectedPaymentMethod.value === "crypto") {
					const { paymentId, paymentPageUrl } = await payWithCrypto({
						fiatAmount: product.price,
						fiatCurrency: "XOF",
						redirectUrlOnPaymentSuccess: `${constants.appOriginUrl}/success.html`,
						redirectUrlOnPaymentFailure: `${constants.appOriginUrl}/failure.html`,
						acceptedCryptoType: "stablecoins",
						orderId: "123456",
					});
					localStorage.setItem("paymentId", paymentId);
					window.location.replace(paymentPageUrl);
				} else {
					// Simulate payment success/failure for other methods
					const isPaymentSuccessful = Math.random() > 0.5; // 50% chance of success

					if (isPaymentSuccessful) {
						messageElement.textContent = `Paiement avec ${selectedPaymentMethod.value.toUpperCase()} réussi ! Redirection...`;
						messageElement.style.color = "green";
						setTimeout(() => {
							window.location.href = "success.html";
						}, 2000);
					} else {
						messageElement.textContent = `Échec du paiement avec ${selectedPaymentMethod.value.toUpperCase()} ! Redirection...`;
						messageElement.style.color = "red";
						setTimeout(() => {
							window.location.href = "failure.html";
						}, 2000);
					}
				}
			} else {
				messageElement.textContent =
					"Veuillez sélectionner une méthode de paiement.";
				messageElement.style.color = "red";
			}
		});
	} else {
		console.error("Éléments de paiement introuvables !");
	}
});
