# Dekrou Cash

Carnet de crédits clients pour boutiques et commerçants. Fonctionne sans connexion après la première ouverture. Les données restent sur le téléphone de l'utilisateur : aucun compte, aucun serveur.

## Utilisation

- **À l'ouverture** : la liste « À relancer aujourd'hui » montre les clients dont l'échéance est dépassée ou tombe aujourd'hui, avec le montant dû. Les plus en retard sont en haut.
- **+ Mouvement** (toujours en bas de l'écran) : *Crédit accordé* (échéance par défaut dans 7 jours, modifiable) ou *Avance reçue* (diminue ce que doit le client, ou reste en sa faveur).
- **Encaisser** : paiement partiel ou total. Les paiements soldent d'abord les crédits les plus anciens. À 0 FCFA, le client quitte les relances et passe « Soldé ».
- **WhatsApp / SMS** : un toucher ouvre le message déjà rédigé (nom, montant dû, échéance). La date de la dernière relance est notée sur la fiche.

## Contenu du dépôt

| Fichier | Rôle |
|---|---|
| `index.html` | L'application |
| `manifest.webmanifest` | Nom, couleurs et icônes pour l'installation sur l'écran d'accueil |
| `sw.js` | Service worker : fonctionnement hors-ligne et mises à jour |
| `icons/` | Icônes de l'application |
| `admin-licences/index.html` | Atelier du propriétaire pour créer les clés PRO (voir ci-dessous) |

## Publier une nouvelle version

1. Modifier l'application.
2. **Changer `VERSION` en haut de `sw.js`** (par exemple `2.0.0` devient `2.0.1`). Sans cela, les téléphones ne voient pas la mise à jour.
3. Publier. Les utilisateurs voient « Une nouvelle version est disponible » et touchent Actualiser. Leurs données ne sont pas touchées.

## Licence PRO

- Gratuit jusqu'à 5 clients. PRO : clients illimités, paiement unique.
- Une clé PRO est une signature numérique liée à l'identifiant d'un téléphone. Elle ne peut pas être fabriquée sans la clé privée du propriétaire.
- L'**atelier de licences** (`admin-licences/`) fabrique la paire de clés dans le navigateur du propriétaire. La clé privée n'est jamais envoyée nulle part : elle est chiffrée avec un mot de passe, et un fichier de sauvegarde chiffré est à conserver.
- La **clé publique** (sans danger) se colle dans `index.html`, à la ligne `LICENCE_PUBLIC_KEY`.
- Tant que cette ligne vaut `null`, l'activation PRO est fermée.

### Donner une clé à un client

1. Le client ouvre l'appli, menu, Passer à PRO, et envoie son identifiant (forme `DKC-XXXX-XXXX`) après paiement.
2. Le propriétaire ouvre l'atelier, saisit le nom, l'identifiant et son mot de passe, puis envoie la clé obtenue sur WhatsApp.
3. Si le client a effacé ses données ou changé de téléphone, son identifiant change : refaire une clé avec le nouvel identifiant (le registre de l'atelier permet de vérifier l'ancien).

## Limites à connaître

- Une appli hors-ligne ne peut pas empêcher un utilisateur très technique de modifier son propre exemplaire. La protection rend le contournement pénible, pas impossible.
- Les données sont dans le stockage du navigateur : sans sauvegarde, effacer les données du navigateur ou perdre le téléphone fait disparaître le carnet. L'appli rappelle de sauvegarder.

## Confidentialité

Ce dépôt est public. Ne jamais y ajouter de données de clients, de numéros réels ou de clés privées.
