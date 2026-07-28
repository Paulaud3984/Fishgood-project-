# Fish Good MAM — caisse tactile

## 1. Installation locale

```bash
npm install
cp .env.example .env.local
npm run dev
```

Ouvrir http://localhost:3000

## 2. Connexion Supabase

1. Dans Supabase, ouvrir **SQL Editor**.
2. Copier le contenu de `supabase/schema.sql` puis exécuter.
3. Dans **Project Settings > API**, copier l'URL du projet et la clé `anon`.
4. Les placer dans `.env.local`.

## 3. Déploiement Vercel

1. Créer un dépôt GitHub et y envoyer ce dossier.
2. Dans Vercel, choisir **Add New > Project**.
3. Importer le dépôt GitHub.
4. Ajouter les variables :
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Cliquer sur **Deploy**.

## Version actuelle

- sélection du vendeur ;
- catégories et articles ;
- panier tactile ;
- quantités ;
- sur place / à emporter ;
- espèces / carte ;
- enregistrement des ventes dans Supabase.

Cette version utilise encore des produits de démonstration dans le code. L'étape suivante consiste à administrer produits, vendeurs et stocks directement depuis Supabase.
git add .
