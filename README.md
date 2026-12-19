# Cineora

App web open-source, gratuito e sem anúncios para descobrir filmes e séries com dados do TMDB.

## Funcionalidades

- Catálogo de filmes e séries em alta
- 15 sessões de catálogo na tela inicial, com lançamentos, gêneros e muito mais
- Área separada de gêneros
- Busca por título
- Detalhes com sinopse, ano, avaliação e gêneros
- Perfis com fotos, listas personalizadas e criação, edição e exclusão de perfis
- Visual escuro com detalhes em vermelho
- Animação de entrada com o nome do site
- Avatares clássico coloridos originais
- Trailers oficiais no player do YouTube
- Filmes completos gratuitos da Blender Foundation com player próprio, qualidade e legendas
- Links para localizar streaming legal no JustWatch
- Layout responsivo

## Como executar

Não há dependências nem etapa de build. Sirva a pasta com qualquer servidor estático. Por exemplo:

```bash
python3 -m http.server 8080
```

Depois acesse `http://localhost:8080`.

## Configurar o TMDB

1. Crie uma conta e gere uma chave da API no [TMDB](https://www.themoviedb.org/settings/api).
2. No app, clique no ícone de configuração no topo.
3. Cole a chave e salve.

A chave fica armazenada somente no navegador do usuário e não é enviada ao repositório.

## Streaming

O TMDB fornece metadados e vídeos promocionais, não os títulos completos. O app reproduz trailers oficiais e direciona para opções legais de streaming. Não inclui streams não autorizados.

## Atribuições

Dados e imagens fornecidos por [TMDB](https://www.themoviedb.org/). Este produto usa a API do TMDB, mas não é endossado ou certificado pelo TMDB.

Vídeos gratuitos fornecidos pela [Blender Foundation](https://www.blender.org/) e publicados no YouTube.


## Licença

MIT. Veja [LICENSE](LICENSE).
