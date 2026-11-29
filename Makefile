# Cibles communes de l'organisation (charte R21) : build, test, lint. Un projet peut en ajouter, pas en retirer.
.PHONY: help install build test lint check

help: ## Liste les commandes
	@grep -E '^[a-z-]+:.*##' $(MAKEFILE_LIST) | sed 's/:.*##/ :/'

install: ## Installe les dépendances
	pnpm install

build: ## Construit le paquet dans dist/
	pnpm build

test: ## Lance les tests des composants
	pnpm test

lint: ## Vérifie le style et les types
	pnpm lint

check: lint test ## Ce qui doit passer avant d'ouvrir une PR (R4)
