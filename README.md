# PhotoHub Event 📸

O **PhotoHub Event** é uma aplicação web robusta voltada para a coleta e armazenamento em tempo real de fotografias enviadas por convidados durante eventos sociais (como casamentos e festas), acessada diretamente através de um QR Code.

O grande diferencial do projeto é o **armazenamento local privado de alta performance**, garantindo que as imagens fiquem salvas diretamente no servidor físico do organizador, operando de forma independente de nuvens terceiras (como Google Drive ou AWS).

## 🚀 Arquitetura e Tecnologias

- **Backend:** Node.js, TypeScript, Express, Prisma ORM.
- **Banco de Dados:** PostgreSQL 17 rodando via Docker.
- **Ambiente:** Docker & Docker Compose para isolamento e persistência de dados.
- **Exposição de Rede:** Cloudflare Tunnel (`cloudflared`) para conexões externas via HTTPS sem telas de aviso (intersticiais).

## 📂 Estrutura de Armazenamento Local

O projeto utiliza volumes do Docker para espelhar a pasta de arquivos do container para o disco rígido real da máquina de infraestrutura (Ubuntu):

- **Caminho Interno no Docker:** `/app/uploads`
- **Caminho Físico no Ubuntu:** `/event-photo/uploads`
- **Acesso na Rede Local (Samba):** `\\<IP-DO-UBUNTU>\ProjetoEventPhoto`

## ⚙️ Como Executar o Projeto

1. **Subir os containers do banco e da API:**
   ```bash
   docker compose down && docker compose up -d
Iniciar o Túnel Público da Cloudflare para os Convidados:

Bash
cloudflared tunnel --url http://localhost:3000
Gerar o Link do QR Code:
Utilize a URL gerada pelo terminal terminando em .trycloudflare.com e anexe o caminho do seu evento:
https://<SUBDOMINIO>.trycloudflare.com/e/event.html?code=casamento2026

🛡️ Segurança e Privacidade
O Express está configurado para salvar as fotos de forma cega. A pasta /uploads não possui rotas públicas estáticas habilitadas, de modo que os convidados externos conseguem enviar fotos, mas não conseguem listar ou visualizar arquivos de terceiros no navegador. O acesso às fotos tratadas é exclusivo do administrador via SSH ou compartilhamento de rede interna (Samba).
