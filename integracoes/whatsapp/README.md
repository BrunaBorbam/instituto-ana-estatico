# Piloto de atendimento WhatsApp — Instituto ANA (2027)

**Desativado.** Não envia mensagens, não recebe webhooks, não grava dados. Sem integração ativa com a Meta.

Escopo: Designer de Interiores e Identidade das Cidades. Respostas baseadas nas páginas oficiais do commit 3d669972c16a5a0958b79a65c4825c4f7e57053b. Preço de Designer: consultar guia. Sem inventar disponibilidade. O estado pausado deve ser persistido pelo futuro integrador; somente a secretaria pode retomar.

Teste: node integracoes/whatsapp/respostas.test.mjs

Antes de ativar: confirmar WhatsApp Business e elegibilidade de coexistência, sem migrar ou desconectar número; testar com número de teste da Meta; confirmar custos e limites. Implementar webhook com HMAC de corpo bruto, verificação de conta e número, deduplicação persistente, limites, filas e desligamento. Responder apenas a mensagens recebidas dentro da janela permitida. Não enviar campanhas ou cobranças. Implementar handoff real, fila privada e retomada manual. Definir aviso de privacidade, retenção, dados mínimos e RLS antes de salvar informações. Chaves somente em ambiente seguro, nunca no repo. Conferir links dos PDFs em produção. Nenhuma contratação paga autorizada.
