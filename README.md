# Databricks Academy

🌎 **Idioma / Language:** [🇧🇷 Português](#-português) | [🇺🇸 English](#-english)

---

## 🇧🇷 Português

**Databricks Academy** é uma apostila interativa e plataforma de estudos focada no ecossistema **Databricks**, construída inteiramente em HTML, CSS e JavaScript puro (sem dependências de build).

O projeto combina aulas estruturadas (Lakehouse, Delta Lake, PySpark, Spark SQL, Auto Loader, Unity Catalog e Workflows) com exercícios práticos corrigidos em tempo real, laboratório de dados e um tutor de IA integrado (*Datrics*) com suporte a múltiplos provedores gratuitos via BYOK (*Bring Your Own Key*).

🔗 **Demo / Acesso:** [https://rehkkj.github.io/Databricks-Project-Academy/](https://rehkkj.github.io/Databricks-Project-Academy/)

### Principais Recursos

* **Página Inicial & Navegação:** Apresenta os principais recursos da plataforma com atalhos diretos para a trilha de estudos, Radar de Skills, IDE de limpeza de dados com SQL/SQLite e Python/pandas, resultados em grade e aplicação das transformações, Datrics, modo *Ensine o Estagiário*, mapas mentais e Editor.
* **Trilha de Estudos & Prática:** 4 módulos e 12 aulas aprofundadas contendo cards de estudo, questões de múltipla escolha e desafios de código com execução em Python isolado no navegador (via Pyodide / Web Worker).
* **Tutor de IA (Datrics):** Chat flutuante contextualizado com um único estilo adaptativo de explicação, sem seletor de nível, diagnóstico de erros, geração de questões e *fallback* automático entre múltiplos provedores (Gemini, OpenRouter, Groq, Cloudflare Workers AI, NVIDIA NIM, Cohere, Z.AI, SambaNova Cloud e Mistral Studio).
* **Mapas Mentais com Pesquisa Web:** Criador de mapas mentais interativos exportáveis em SVG/PNG. Consulta a web antes de cada criação ou alteração para fundamentar afirmações factuais, salvando e exibindo os links e trechos na seção *"Fontes consultadas na web"*.
* **Ferramentas de Estudo:** Matriz e Radar de *Skills* com mapa de calor por aula, laboratório de limpeza de dados sujos, dinâmica *Ensine o Estagiário* e sistema de marcação para trechos e questões.
* **Personalização & Editor Visual:** Editor integrado para gerenciar aulas, identidade visual (temas claro/escuro, paletas de cores e tipografia) e backup local/criptografado das configurações e chaves de API.

### Atualizações Recentes (Changelog)

#### 20/11/2026 — Nova Trilha e Melhorias no Datrics
* **Reestruturação da Trilha:** A trilha padrão foi recriada em **4 módulos e 12 aulas** (totalizando 48 questões, sendo 36 objetivas e 12 desafios de código, e 24 cards de estudo) seguindo o formato estruturado do Datrics. Na primeira abertura desta versão, o progresso antigo é migrado/substituído uma única vez, preservando temas, configurações, chaves de API e backups.
* **Geração de Módulos e Questões:** o padrão agora é **automático e misto**: sem o usuário especificar nada, cada conjunto gerado tem objetivas e pelo menos 1 exercício de código (IDE) a cada 5 questões, em posições variadas. Se o modelo falhar ao gerar o código, o Datrics tenta até 3 vezes antes de usar uma objetiva no lugar. Os testes gerados pela IA só são aceitos se a solução de referência passar neles e o código inicial falhar. Pedidos explícitos (por exemplo, só conceitual) continuam sendo respeitados. Reconhecimento de Python/Pandas/NumPy/Matplotlib/Jupyter como domínio próprio (sem forçar contexto Databricks) e parser/validação mais flexíveis, garantindo o salvamento da aula mesmo se a API falhar na geração de questões.
* **Mapas Mentais Verificados:** Inclusão de pesquisa web obrigatória antes da geração/edição de mapas mentais, compartilhando o contexto com os provedores de *fallback* e bloqueando a criação caso nenhuma fonte confiável seja recuperada.
* **Interface:** Área de toque ampliada e melhor alinhamento no botão de fechar do Datrics em telas estreitas, além de avisos recomendando backup antes de edições estruturais no Editor.

---

## 🇺🇸 English

**Databricks Academy** is an interactive study guide and learning platform focused on the **Databricks** ecosystem, built entirely with vanilla HTML, CSS, and JavaScript (zero build steps required).

It pairs structured lessons (Lakehouse, Delta Lake, PySpark, Spark SQL, Auto Loader, Unity Catalog, and Workflows) with instant-feedback exercises, a data cleaning lab, and an integrated AI tutor (*Datrics*) supporting multiple free-tier providers via BYOK (*Bring Your Own Key*).

🔗 **Live Demo:** [https://rehkkj.github.io/Databricks-Project-Academy/](https://rehkkj.github.io/Databricks-Project-Academy/)

### Key Features

* **Home Dashboard & Navigation:** Showcases core platform capabilities with direct shortcuts to the learning path, Skill Radar, SQL & Python data cleaning lab, Datrics, *Teach the Intern* mode, mind maps, and the built-in Editor.
* **Learning Path & Hands-on Practice:** 4 modules and 12 in-depth lessons featuring study cards, multiple-choice questions, and coding challenges executed safely in the browser using an isolated Python environment (Pyodide via Web Worker).
* **AI Tutor (Datrics):** Context-aware floating assistant with unified adaptive explanation style (no visible level selector), error diagnostics, custom question generation, and automatic fallback across multiple providers (Gemini, OpenRouter, Groq, Cloudflare Workers AI, NVIDIA NIM, Cohere, Z.AI, SambaNova Cloud, and Mistral Studio).
* **Web-Grounded Mind Maps:** Interactive mind map generator exportable to SVG/PNG. Queries the web prior to every creation or edit to ground factual claims, saving and displaying source links and snippets under *"Web Sources Consulted"*.
* **Study Tools:** Skill Radar and lesson heatmaps, a dirty-data cleaning laboratory, *Teach the Intern* active-recall mode, and bookmarking for code snippets and exercises.
* **Customization & Built-in Editor:** Live content and visual identity editor (light/dark modes, color palettes, typography) with encrypted local backup support for API keys, custom lessons, and progress.

### Recent Updates (Changelog)

#### 2026-11-20 — New Curriculum & Datrics Improvements
* **Curriculum Overhaul:** Recreated the default learning path into **4 modules and 12 lessons** (36 questions and 24 study cards total) matching Datrics' structured format. On first launch of this version, legacy progress and bookmarks are reset once while preserving saved themes, settings, API keys, and backups.
* **Module & Question Generation:** Set multiple-choice as the default format to prevent validation failures in auto-generated coding tasks. Added native domain recognition for Python/Pandas/NumPy/Matplotlib/Jupyter (without forcing Databricks context), broadened JSON parser/validation rules, and ensured lessons save safely with a warning even if question generation fails after retries.
* **Fact-Checked Mind Maps:** Enforced mandatory web search prior to generating or updating mind maps, sharing retrieved context across fallback providers and halting generation if no verifiable sources can be retrieved.
* **UI & UX Refinements:** Enlarged touch target and fixed header alignment for the Datrics close button on narrow screens, and added backup recommendations before major changes in the Editor.

## Questões padrão e gabarito

As 36 questões objetivas da trilha têm o gabarito distribuído por igual entre A, B, C e D (9 de cada), com alternativas erradas plausíveis e de tamanho parecido, para que a resposta não possa ser deduzida pela posição nem pelo tamanho do texto. Cada aula tem ainda 1 desafio de código em Python com testes executáveis. Quem já usava a versão anterior recebe as questões novas automaticamente, uma única vez (`dbAcademyQuestoesBalanceadasV2`): questões criadas por você ou pela IA são preservadas, e o progresso é zerado apenas nas aulas cujas questões mudaram.

## Adicionar questões a um módulo existente

No chat do Datrics, pedidos como `adicione 2 questões no módulo Delta Lake` ou `crie 3 questões no módulo 2` são direcionados ao módulo indicado. As questões são anexadas à aula atualmente aberta dentro desse módulo; se nenhuma aula desse módulo estiver aberta, são anexadas à primeira aula. Se o módulo ainda não tiver aulas, o sistema cria uma aula chamada **Questões adicionais** dentro do próprio módulo. O sistema não cria o módulo genérico **Questões geradas por IA** quando um módulo de destino foi identificado. Se o nome/número do módulo não puder ser identificado com segurança, o conteúdo não é alterado e o Datrics pede que o usuário esclareça o destino.


## Laboratório de dados sujos (SQL e Python)

A página **Dados** virou um laboratório de **missões**. Você escolhe um banco de dados sujo (Pagamentos, Vendas da loja, Funcionários, Logs de acesso, Notas escolares ou Estoque) e um objetivo:

* **Limpar + responder:** limpar a tabela e imprimir uma resposta (por exemplo, o maior valor pago do ano).
* **Só responder:** limpar o suficiente para acertar uma pergunta de negócio.
* **Só limpar:** deixar a tabela exatamente como a versão limpa.

O **nome da tabela** aparece em destaque (com botão de copiar), junto com as colunas, nos cabeçalhos dos editores e nos códigos iniciais. Em SQL use `FROM <tabela>`; em Python use `rows`, `COLUNAS` e `TABELA`. O botão **Verificar objetivo** compara a tabela com a versão limpa (duplicatas, linhas inválidas, registros faltando, células fora do padrão) e procura a resposta esperada na saída do `print` ou do resultado SQL. Também há dica e resposta de referência.

**Assistente do laboratório (IA restrita):** peça um tipo de banco e, se quiser, um objetivo; se você não pedir objetivo, a IA cria um. A solução de referência gerada pela IA é executada no navegador e só é aceita se produzir a tabela limpa e a resposta esperada. O assistente só cria bancos para este laboratório e responde dúvidas sobre eles; qualquer outro pedido é recusado (filtro local mais regras no prompt). Nesta página o Datrics geral fica oculto, e o botão “Conversar com o Datrics” leva ao assistente do laboratório. É preciso ter uma chave de IA cadastrada (IA → Criar questões); sem ela, os seis bancos locais continuam funcionando.

**Execução Python:** o console mostra os `print` mesmo quando há erro ou teste falhando, e os erros indicam a linha do seu código. Nos desafios de código, cada teste aponta a condição que falhou e o que sua função devolveu.

**Limite técnico importante:** o navegador executa SQLite e Python/pandas localmente; isso não é um cluster Apache Spark/Databricks real. PySpark distribuído exige conexão com um workspace e compute/SQL Warehouse. O editor usa CodeMirror por CDN e mantém fallback em textarea se a CDN estiver indisponível.
