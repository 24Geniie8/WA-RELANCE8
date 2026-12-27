/* RELANCIA — configuration Appwrite.
   L'identifiant de projet et l'endpoint sont publics. Ne jamais ajouter de clé API secrète ici.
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
  window.RELANCIA = { client, account, ID: Appwrite.ID };
})();
