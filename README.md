# Cute Pets - Site officiel & pages App Store Connect

Site statique (FR / EN, mode clair & sombre, zéro cookie, zéro suivi) hébergé via GitHub Pages pour l'application **Cute Pets** (iPhone, iPad et Mac) (`com.nolansvt.cutepets`).

## URLs à renseigner dans App Store Connect

Une fois GitHub Pages activé sur la branche `main` (`/ (root)`) :

- **Marketing URL** : `https://nolansvt.github.io/cutepets-site/`
- **Support URL** : `https://nolansvt.github.io/cutepets-site/support.html`
- **Privacy Policy URL** : `https://nolansvt.github.io/cutepets-site/privacy.html`
- **Terms of Use / EULA** : `https://nolansvt.github.io/cutepets-site/terms.html` (et CLUF standard Apple)

## Lien d'invitation de l'app iPhone

`https://nolansvt.github.io/cutepets-site/visit.html#CUTE-…` ouvre la visite d'un ami. Le code est placé après `#` : il n'est jamais envoyé à l'hébergeur.
L'app construit ce lien dans `Sources/PetCore/CutePetsWeb.swift` : ne renomme pas `visit.html` ni `privacy.html` sans le changer là aussi.
