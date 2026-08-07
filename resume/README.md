# Versionamento do currículo

Isto é interno — o visitante do site nunca vê esta pasta nem escolhe entre versões. Ele só vê os botões de download (PT/EN, PDF/Word) no site, que sempre apontam para a versão **atual**.

## Estrutura

```
resume/
├── versions/
│   └── 2026-07-31/        ← snapshot datado (mesmo nome dos arquivos da pasta de currículos no Desktop)
│       ├── Curriculo-Principal-PT_2026-07-31.pdf
│       ├── Curriculo-Principal-PT_2026-07-31.docx
│       ├── Resume-Principal-EN_2026-07-31.pdf
│       └── Resume-Principal-EN_2026-07-31.docx
└── README.md               ← este arquivo

public/resume/               ← o que o site realmente linka (nomes fixos, sempre a versão atual)
├── curriculo-pt.pdf
├── curriculo-pt.docx
├── resume-en.pdf
└── resume-en.docx
```

## Como atualizar quando o currículo mudar

1. Gere a nova versão datada na pasta de currículos de sempre (`Desktop/Curriculos-Kaua-Tangari_.../01-Principal_Base-Perpetua`).
2. Copie os 4 arquivos (PT pdf/docx, EN pdf/docx) para uma nova pasta em `resume/versions/AAAA-MM-DD/` aqui no repo — isso mantém o histórico.
3. Sobrescreva os 4 arquivos de `public/resume/` (mesmos nomes fixos: `curriculo-pt.pdf`, `curriculo-pt.docx`, `resume-en.pdf`, `resume-en.docx`) com a versão nova.
4. Commit + push. O histórico do Git já registra quando cada versão passou a ser "atual"; a pasta `resume/versions/` guarda os arquivos originais lado a lado, caso precise recuperar uma versão antiga específica.

Se o currículo em inglês só existir em `.docx`, gere o PDF antes do passo 2 (Word: Salvar como → PDF, ou automação COM/pandoc).
