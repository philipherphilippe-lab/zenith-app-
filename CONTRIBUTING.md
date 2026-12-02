# Contribuer à ZENITH

Merci de contribuer à ZENITH, l’assistant vocal en français.

## Développement local

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python -m compileall -q .
pip check
```

Pour lancer l’application, définissez `GEMINI_API_KEY` dans votre environnement puis exécutez `python main.py`.

## Pull requests

1. Créez une branche courte et descriptive.
2. Ne commitez jamais de clé API, secret ou donnée personnelle.
3. Décrivez le besoin, le changement et les vérifications effectuées.
4. Attendez le passage de la CI et de CodeQL.
5. Gardez les pull requests ciblées et faciles à relire.

Les versions publiées utilisent des tags au format `vMAJEUR.MINEUR.PATCH`, par exemple `v1.0.0`.
