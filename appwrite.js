/* Configuration Appwrite de WA-RELANCE
   SDK navigateur officiel chargé depuis le CDN dans chaque page.
   Ne jamais placer une clé API secrète dans ce fichier.
*/
(function () {
  if (!window.Appwrite) {
    console.error("Le SDK Appwrite n'a pas été chargé.");
    return;
  }

  const client = new Appwrite.Client()
    .setEndpoint("https://fra.cloud.appwrite.io/v1")
    .setProject("6b312236003734577119");

  const account = new Appwrite.Account(client);

  window.WAAppwrite = { client, account, ID: Appwrite.ID };
})();
