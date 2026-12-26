# A Origem dos Guardiões — VTT

Aplicação Next.js + Supabase para tabuleiro de RPG online.

## O que está implementado neste primeiro pacote
- Escolha entre Jogador e Mestre.
- Entrada de jogador sem cadastro.
- Login do mestre validado no servidor e sessão em cookie HttpOnly.
- Limite inicial de cinco tentativas malsucedidas por IP em janela de 15 minutos.
- Criação/troca de cenas, upload de cenário, grade, tokens arrastáveis e ferramentas básicas.
- Névoa armazenada por quadrados; a API não envia tokens cobertos aos jogadores.
- Atualização em tempo real via Supabase Broadcast.
- Layout responsivo para celular e computador.

## Configuração
1. Crie um projeto no Supabase.
2. Execute `supabase/schema.sql` no SQL Editor.
3. Crie um bucket público chamado `scenes` no Storage.
4. Copie `.env.example` para `.env.local` e preencha as chaves.
5. Defina `SESSION_SECRET` com uma string aleatória forte (32+ caracteres). Mantenha `SUPABASE_SERVICE_ROLE_KEY` apenas no servidor.
6. Instale e execute:
   ```bash
   npm install
   npm run dev
   ```
7. Abra `http://localhost:3000`.

## Deploy
Publique o repositório em um host compatível com Next.js (por exemplo Vercel) e configure as mesmas variáveis de ambiente. Configure também a URL pública do Supabase e o bucket.

## Segurança e limites conhecidos desta versão
- A senha padrão solicitada é `Guardian`; em produção, altere `MASTER_PASSWORD` para uma senha forte e privada.
- O bloqueio por IP está implementado no banco, mas para produção pública recomenda-se acrescentar CAPTCHA e rate limit na borda (Upstash/Vercel Firewall) e guardar IP em formato hash com salt, em vez de texto puro.
- O canal Broadcast sincroniza eventos de atualização. Para uma mesa de alta concorrência, implemente presença e tratamento de conflito otimista.
- O upload valida tipo e tamanho, mas a compressão no navegador ainda é uma melhoria pendente.
- A régua, mão para arrastar o mapa, medidor de movimento de 6 m, anel de movimento, ping visual, edição de HP/Mana, troca de senha e gerenciamento completo da névoa precisam de uma segunda etapa de implementação antes de considerar o produto pronto para campanha.
- A névoa atual usa células quadradas e é persistida no servidor. O mestre vê as células com transparência; jogadores não recebem os dados da névoa.
- A sala é identificada pelo slug `origem-dos-guardioes`. Para múltiplas mesas, adicione criação de sala e slugs únicos.

Este pacote é uma base funcional executável, não um serviço já hospedado. Para colocar jogadores acessando por um link público, é necessário configurar o Supabase e publicar a aplicação.
