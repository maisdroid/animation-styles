# Renderizar vídeos no Codex Cloud

Use o checkout em `/workspace/animation-styles` com Node.js 18 ou mais recente, npm, Chromium, FFmpeg e FFprobe. A instalação usa o lockfile. A renderização usa o Chromium da instância e os arquivos WOFF2 de `public/fonts/`, sem acesso externo para carregar fontes e sem API paga.

```bash
cd /workspace/animation-styles
npm ci
npm run check
npm run list
```

## Renderizar e validar o teste em Pixel Art

```bash
export ANIMATION_STYLES_BROWSER=/usr/bin/chromium
npm run render -- 64 --out out/codex-pixel-art-5s.mp4
ffprobe -v error -select_streams v:0 \
  -show_entries stream=codec_name,pix_fmt,width,height,r_frame_rate,nb_frames:format=duration \
  -of json out/codex-pixel-art-5s.mp4
ffmpeg -nostdin -v error -xerror -i out/codex-pixel-art-5s.mp4 -f null -
```

Espere um MP4 H.264 em 720 × 900, com 30 fps, 150 quadros e duração de cinco segundos. O FFmpeg deve decodificar o arquivo inteiro sem erro. Nas entregas, confira quadros da entrada, da ação e do desfecho e compartilhe o caminho do MP4 como link no Codex.

## Criar o próximo vídeo

Consulte o catálogo com `npm run list`. Para renderizar uma composição pronta, troque o número ou use o ID da composição. Para uma história própria, use o gerador e siga os seis movimentos descritos no [SKILL.md](SKILL.md).

```bash
cd /workspace/animation-styles
npm run new -- /workspace/animation-films
cd /workspace/animation-films
npm ci
```

Se a pasta de filmes já existir, reutilize-a. Coloque a história e sua composição em `src/films/`, registre o ID em `src/films/index.ts` e use os comandos abaixo com o ID escolhido. O gerador copia as fontes locais, as licenças e as instruções do Codex com o código.

```bash
export ANIMATION_STYLES_BROWSER=/usr/bin/chromium
npm run studio -- --port=3000 --no-open --ipv4
```

O Studio é opcional para editar ou conferir a composição. Em outro terminal, no diretório do filme, verifique que `curl -fsS http://127.0.0.1:3000/` retorna a página do Studio e que `/bundle.js` responde. Para conferir e exportar um filme com ID `meu-filme`, rode:

```bash
export ANIMATION_STYLES_BROWSER=/usr/bin/chromium
npm run check
npm run render -- meu-filme --frames
npm run render -- meu-filme --final
```

Revise os seis quadros de referência antes da exportação final de 2160 × 2700. Valide o MP4 final com FFprobe e FFmpeg, usando o caminho `out/meu-filme.mp4`. Para outra versão do mesmo filme, registre um novo ID e mantenha as versões anteriores.
