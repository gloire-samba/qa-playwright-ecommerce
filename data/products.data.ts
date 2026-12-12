// Jeux de données externalisés pour les scénarios liés au catalogue produits.
// Centraliser ces valeurs évite les "magic strings" éparpillées dans les tests.

export const PRODUCT_SEARCH_DATA = {
  // Mot-clé valide qui doit retourner plusieurs articles du catalogue
  validKeyword: 'Top',

  // Mot-clé volontairement inexistant pour tester le comportement en cas de recherche vide (test négatif)
  invalidKeyword: 'ProduitInexistantXYZ999',

  // Marque présente dans la barre latérale du site pour tester le filtrage
  brandName: 'Polo',
} as const;