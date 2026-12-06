# 🏃‍♂️ AntSound — Faixa Esportiva de Filtragem Sonora com Microprocessador IA

Protótipo interativo completo de alta fidelidade desenvolvido em **HTML5**, **Vanilla CSS3** e **JavaScript**, criado para a demonstração e validação do aplicativo de personalização da **Faixa Esportiva AntSound** (dispositivo acústico inteligente voltado para corrida, ciclismo, treinos e foco com microprocessador e IA integrados).

---

## ✨ Funcionalidades Implementadas

1. **Faixa Esportiva com Microprocessador e IA**:
   - O dispositivo é uma **faixa esportiva ergonômica** desenvolvida em tecido técnico respirável, com microfones MEMS de alta precisão e microprocessador neural Cortex-S1 integrado.
   - Foco no ambiente esportivo, protegendo a audição e filtrando ruídos de vento e deslocamento, mantendo alertas de segurança essenciais.

2. **Tela de Autenticação (Login & Cadastro)**:
   - Identidade visual com o logotipo de **equalizador de ondas sonoras animado** (barras neon verdes, letra estilizada **S** em gradiente e barras brancas).
   - Alternância fluida entre as abas **Entrar** e **Criar Conta**.
   - Credenciais de demonstração pré-preenchidas para testes rápidos.

3. **Fluxo Realista de Desconexão Inicial**:
   - Ao fazer o login, o sistema inicia intencionalmente no estado **🔴 Desconectado** ("Nenhuma Faixa Conectada", bateria inativa).
   - Botão em destaque com pulso dinâmico: **"Buscar & Conectar Faixa Esportiva"**.

4. **Radar Visual de Escaneamento Bluetooth (BLE)**:
   - Modal com radar circular e feixe giratório de sonar de alta precisão.
   - Detecção visual de sinal da **Faixa AntSound Pro** a 0.8m (-42 dBm).
   - Barra de progresso de pareamento com etapas de calibração acústica e sinal sonoro de confirmação.

5. **Painel Conectado, Bateria & Latência**:
   - Status: **🟢 Conectada**.
   - Bateria em destaque: **84% Bateria da Faixa** (~18h estimadas de autonomia).
   - **Alinhamento na mesma linha:** A caixa **Latência 1.2ms** e o botão **Desconectar** ficam posicionados lado a lado na mesma linha horizontal.

6. **Nível de Filtragem (Nível de Abafamento)**:
   - Exibição tipográfica brilhante em verde neon (**65%** com glow).
   - Slider customizado variando entre **Transparente (0%)** e **Isolamento Total (100%)**.
   - **Simulador de Espectro Acústico em Tempo Real (Canvas)**: Desenha a onda sonora captada do ambiente (azul ciano) contra a onda atenuada pela IA que chega ao tímpano (verde neon).

7. **Modos de Uso Otimizados**:
   - 🏃‍♂️ **Esporte**: Redução inteligente de vento e atrito de movimento, mantendo trânsito e sirenes liberados para segurança.
   - 🎓 **Escolar / Estudos**: Isola ruídos e conversas paralelas da sala, focando na inteligibilidade da voz do professor/apresentador.
   - 🌲 **Ambiente**: Calibração adaptativa contínua conforme os decibéis medidos em tempo real.

8. **Filtragem Seletiva Totalmente Personalizável**:
   - **Alternância Individual**: O usuário pode clicar na tag de cada som para escolher se a faixa deve **Bloquear (Filtrar)** ou **Permitir (Passar)**, além do interruptor geral liga/desliga.
   - **+ Adicionar Novo Som para Filtragem**: Se houver qualquer som que o usuário queira e não estiver na lista (ex: *Apito de Juiz*, *Campainha de Bicicleta*, *Impacto de Halteres*, *Voz do Treinador*, *Latidos de Cães*, *Música Alta de Ginásio*, etc.):
     - O usuário clica no botão dedicado para abrir o modal.
     - Pode escolher uma sugestão rápida ou digitar o nome do som.
     - Define se a IA deve **Bloquear** ou **Permitir**.
     - Ajusta a sensibilidade de reconhecimento.
     - O som é inserido dinamicamente na lista, podendo ser alternado ou excluído a qualquer momento!

9. **Abas Completas de Navegação**:
   - 🏠 **Home**: Painel central de controle.
   - 📊 **Status**: Foto renderizada da faixa esportiva, medidor de decibéis ao vivo, saúde da bateria (100%) e analisador de espectro de frequências.
   - ⚙️ **Ajustes**: Versão do firmware da IA (v2.4.1), modo gamer de baixa latência e sensibilidade microfônica.
   - 👤 **Perfil**: Usuário João Silva, estatísticas e botão para deslogar.

10. **Barra de Apresentação Superior**:
    - **Modo Celular / Tela Cheia**: Permite ver o app em um mockup de smartphone ou em tela inteira responsiva.
    - **Áudio UI**: Sintetizador via *Web Audio API* (bips de clique, sonar de radar, acorde de conexão).
    - **Reiniciar Demo**: Reseta o fluxo para a tela de Login a qualquer momento.

---

## 🚀 Como Executar

Basta abrir o arquivo [index.html](file:///c:/Users/jaislon/Documents/code/ANT%20SOUND/index.html) diretamente no navegador ou iniciar via servidor local:
```bash
python -m http.server 3000
```
Acesse `http://localhost:3000`.
