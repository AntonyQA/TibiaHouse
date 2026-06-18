# Imagens de criaturas (opcional)

Por padrão, cada criatura usa um **avatar SVG original** gerado pelo app
(tematizado pelo elemento) — funciona offline e respeita a direção visual de
"assets 100% originais".

Se você quiser usar **imagens reais**, há duas opções:

### 1. Arquivo local (recomendado)
Coloque a imagem aqui com o nome `<slug>.gif` (ou `.png`) e aponte no dado da
criatura em `src/data/creatures.ts`:

```ts
{
  slug: "demon",
  // ...
  imageUrl: "/creatures/demon.gif",
}
```

### 2. URL remota
```ts
imageUrl: "https://exemplo.com/imagem.gif",
```

> ⚠️ Sprites oficiais do Tibia são propriedade da CipSoft e muitos hosts
> bloqueiam hotlink (HTTP 403). Use imagens que você tenha direito de usar.
> Se a imagem falhar ao carregar, o app volta automaticamente para o avatar.
