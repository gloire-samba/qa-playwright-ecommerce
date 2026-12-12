// Contrat TypeScript pour les informations de carte bancaire de test
export interface PaymentCard {
  nameOnCard: string;
  cardNumber: string;
  cvc: string;
  expiryMonth: string;
  expiryYear: string;
}

// Données de paiement factices externalisées (jamais en dur dans les fichiers *.spec.ts)
export const TEST_PAYMENT_CARD: PaymentCard = {
  nameOnCard: 'Jean Testeur',
  cardNumber: '4242424242424242',
  cvc: '311',
  expiryMonth: '12',
  expiryYear: '2029',
};

export const CHECKOUT_COMMENT = 'Livraison test QA automatisé - Merci de sonner.';