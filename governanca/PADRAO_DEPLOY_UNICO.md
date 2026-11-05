# Freitas Corp — política oficial de release controlado
Válida para projetos já criados e como checklist obrigatório em todo novo projeto GitHub + Vercel.

## O que já foi aplicado (05/11/2026)
Os projetos Vercel existentes foram configurados para ignorar commits comuns, desabilitar previews automáticos e **liberar o build de produção somente com** `[release]` na mensagem de commit de `main`.
Concluído em 36 de 37 projetos; `study-ai` retornou bloqueio de segurança e exige revisão manual. A regra não desativa sites já publicados.

### Comando Ignored Build Step
```sh
sh -c 'if [ "$VERCEL_ENV" = "production" ] && printf "%s" "$VERCEL_GIT_COMMIT_MESSAGE" | grep -q "\[release\]"; then exit 1; fi; exit 0'
```
O retorno 0 ignora o build; o retorno 1 permite construir. Um commit normal (`feat:`, `fix:`) não publica. Um commit `[release] versão 1.2.0` publica uma vez pelo Git.

## Processo para todo projeto
1. Abrir branch `feat/*` e implementar as mudanças. Não publicar produção nem testar banco real com dados de cliente.
2. Executar testes unitários, verificação de tipos, lint e build **em GitHub Actions ou ambiente local** (CI ≠ deploy Vercel). Testar com pelo menos dois clientes em sistemas multiempresa.
3. Para bancos: usar migrações aditivas versionadas; executar em QA/Neon branch isolado. Fazer backup e ensaiar recuperação.
4. Revisar CI, permissões, desempenho, pagamentos, emails, observabilidade, estados e regras de negócio. Aprovar o PR.
5. **Somente então** mesclar uma release em `main`, com título começando por `[release]`, para disparar uma tentativa de build em produção. Revisar o resultado Vercel READY e sinais de erro.
6. Se o build falhar, não criar novos deploys de tentativa e erro: diagnosticar primeiro em CI, corrigir na branch, aprovar e planejar o novo release. Site anterior continua publicado se o novo build falhar.
7. Monitorar os logs e confirmar rollback da aplicação e recuperação de dados.

## Como criar um novo projeto
- Começar copiando o `templates/novo-projeto-vercel/vercel.json` e adaptar a configuração do framework.
- Na Vercel, abrir o projeto > Settings > Build & Deployment: inserir o comando acima em Ignored Build Step e definir `previewDeploymentsDisabled=true` quando não usar previews.
- Configurar GitHub Actions com os testes e comandos adequados ao stack. Usar o workflow de exemplo deste diretório.
- Configurar proteções de branch/checks exigidos na interface do GitHub quando o plano permitir.
- Não criar nem guardar credenciais bancárias, Pix, SMTP ou Stripe em arquivos versionados.
- Testar se um commit normal **não** cria um deploy; só então autorizar releases.

**Limitação:** a Vercel não herda automaticamente essa configuração para projetos futuros por causa dos projetos antigos. É obrigatório aplicar estas etapas ao criar cada novo projeto. Deploy manual/redeploy pode ignorar o gatilho e deve exigir revisão do responsável.

## Integrações multiempresa
Os pagamentos das operações de cada cliente pertencem ao próprio estabelecimento; Stripe/assinatura SaaS usa conta central distinta. Sempre validar tenant e banco isolado; nunca reaproveitar chave Pix da plataforma como padrão de novas empresas.

## Acompanhamento
A liberação do AquaFlow acompanha PR #81 e issues #77/#79 no repositório `Raphaeljdk/aquaflow-gestao`.
