# Votação Praça Padrão

Votação secreta para Praça Padrão, publicada na Vercel e com os dados salvos no Upstash Redis.

- **Eleitor** (`/`): informa o NIP, escolhe a sua **divisão** e vota em **1 candidato de cada categoria** (CB/MN, SO/SG, TTC e Servidor Civil).
  - Um NIP que está na relação é identificado pelo nome.
  - Um NIP que não está na relação conta como **Oficial**.
  - Cada NIP vota **uma única vez**.
- **Admin** (`/admin`): usuário `admin`, senha `pracapadrao123`.
  - Resultado por categoria, com o total e a divisão de onde veio cada voto
  - Quem falta votar e quem já votou
  - Cadastro das divisões
  - Abrir ou encerrar a votação
  - Zerar a votação
  - Exportar o resultado em CSV

## Sigilo do voto
O banco guarda duas coisas separadas:
1. **Quem votou**: NIP, divisão e horário, sem o voto.
2. **Contadores anônimos**: `categoria | divisão | candidato → quantidade`.

Não fica registrado em quem cada NIP votou, então nem o admin consegue ver isso.
O registro do eleitor e a soma dos votos acontecem numa única operação atômica, o que impede voto duplicado mesmo com cliques simultâneos.

## Deploy na Vercel
1. Na Vercel, clique em **Add New → Project** e importe este repositório. Não precisa mudar nenhuma configuração.
2. No projeto, vá em **Storage → Create Database → Upstash (Redis)**, crie o banco (o plano gratuito basta) e conecte-o ao projeto.
   Isso cria as variáveis `KV_REST_API_URL` e `KV_REST_API_TOKEN`.
3. Faça um **Redeploy** para o projeto usar as variáveis novas.
4. Acesse `/admin`, cadastre as **divisões** (uma por linha) e faça um voto de teste.
   Depois use **Zerar votação** antes de liberar o link.

Variáveis opcionais:
- `ADMIN_USER` e `ADMIN_PASS`: trocam o login padrão.
- `SESSION_SECRET`: assina o cookie do admin.

## Rodar localmente
```bash
npm install
npm run dev   # http://localhost:3000  (sem banco: os votos ficam em memória)
```

## Arquivos
- `lib/roster.js`: relação de pessoal e categorias. Para mudar candidatos ou eleitores, edite este arquivo.
- `lib/store.js`: acesso ao banco.
- `api/`: rotas `config`, `check`, `vote` e `admin`.
- `public/`: páginas do eleitor e do admin.
