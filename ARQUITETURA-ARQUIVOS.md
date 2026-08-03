# 📁 Arquitetura de Arquivos - Portfólio Next.js

## Estrutura de Pastas Recomendada

No Next.js com static export, a pasta `public/` é o local correto para todos os arquivos estáticos (imagens, PDFs, documentos, etc.).

### Estrutura Atual e Recomendada:

```
public/
├── cv.pdf                    ← Currículo (deve estar aqui na raiz)
├── technologies/             ← Imagens das tecnologias
│   ├── Python.png
│   ├── javascript.png
│   ├── MySQl.png
│   ├── Tailwind.png
│   ├── react.png
│   └── GitHub.png
└── projects/                 ← Imagens dos projetos (opcional)
    └── projeto1.jpg
```

## 📄 Sobre o Currículo

### Situação Atual:
- Seu currículo está em: `public/technologies/Currículo Kauã Tangari Campos Desenvolvedor.docx`
- O componente espera: `public/cv.pdf`

### ⚠️ Problema:
O arquivo está em formato `.docx`, mas o componente está configurado para buscar um arquivo `.pdf`.

### ✅ Solução:

**Opção 1: Converter para PDF (Recomendado)**
1. Abra o arquivo `.docx` no Word ou Google Docs
2. Salve como PDF
3. Renomeie para `cv.pdf`
4. Mova para `public/cv.pdf`

**Opção 2: Manter .docx (Temporário)**
Se quiser manter o formato .docx temporariamente, você pode:
1. Renomear o arquivo para `cv.docx`
2. Mover para `public/cv.docx`
3. Atualizar o componente Contact.tsx para usar `/cv.docx`

## 🔗 Como os Arquivos são Referenciados

### No Next.js:
- Arquivos em `public/` são servidos na raiz do site
- `public/cv.pdf` → acessível como `/cv.pdf`
- `public/technologies/Python.png` → acessível como `/technologies/Python.png`

### Exemplo de Uso nos Componentes:

```tsx
// ✅ Correto - arquivo em public/
<Image src="/technologies/Python.png" alt="Python" />

// ✅ Correto - arquivo em public/
<a href="/cv.pdf" download>Download CV</a>

// ❌ Errado - não funciona assim
<Image src="/components/images/Python.png" />
```

## 📋 Checklist de Organização

- [x] Imagens das tecnologias em `public/technologies/`
- [ ] Currículo convertido para PDF
- [ ] Currículo renomeado para `cv.pdf`
- [ ] Currículo movido para `public/cv.pdf`
- [ ] Links de contato atualizados
- [ ] Testar download do CV no navegador

## 🚀 Após Organizar

Depois de mover o currículo para `public/cv.pdf`, o botão de download funcionará automaticamente em:
- Seção Hero (botão "Download CV")
- Seção Contato (botão "Download CV (PDF)")

## 📝 Notas Importantes

1. **Nunca coloque arquivos estáticos em `components/`** - eles não serão servidos corretamente
2. **Use sempre caminhos relativos a `public/`** - comece com `/` nos componentes
3. **Para static export**, todos os arquivos em `public/` serão copiados para `out/` durante o build
4. **Nomes de arquivos**: Evite espaços e caracteres especiais. Use hífens: `cv-kaua-tangari.pdf`

