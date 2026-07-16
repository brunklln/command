const shellData = [
    {
        category: "Navegação e Diretórios",
        icon: "📁",
        commands: [
            { name: "ls", desc: "Lista arquivos e diretórios no caminho atual.", example: "ls -la" },
            { name: "cd", desc: "Muda o diretório de trabalho atual.", example: "cd /var/www/html" },
            { name: "pwd", desc: "Mostra o caminho completo do diretório atual.", example: "pwd" },
            { name: "mkdir", desc: "Cria um ou mais diretórios novos.", example: "mkdir -p src/components" },
            { name: "tree", desc: "Exibe a estrutura de diretórios em formato de árvore.", example: "tree -L 2" }
        ]
    },
    {
        category: "Manipulação de Arquivos",
        icon: "📄",
        commands: [
            { name: "cp", desc: "Copia arquivos ou diretórios.", example: "cp -r pasta_origem pasta_destino" },
            { name: "mv", desc: "Move ou renomeia arquivos e diretórios.", example: "mv app.js src/app.js" },
            { name: "rm", desc: "Remove arquivos ou diretórios.", example: "rm -rf node_modules/" },
            { name: "touch", desc: "Cria um arquivo vazio ou atualiza sua data de modificação.", example: "touch .env" }
        ]
    },
    {
        category: "Visualização e Edição",
        icon: "👁️",
        commands: [
            { name: "cat", desc: "Lê e exibe todo o conteúdo de um arquivo.", example: "cat package.json" },
            { name: "less", desc: "Visualiza o conteúdo de arquivos página por página.", example: "less /var/log/syslog" },
            { name: "tail", desc: "Exibe as últimas linhas de um arquivo (útil para logs).", example: "tail -f server.log" },
            { name: "nano", desc: "Editor de texto simples, amigável para iniciantes.", example: "nano nginx.conf" },
            { name: "vim", desc: "Editor de texto avançado e altamente configurável no terminal.", example: "vim index.html" }
        ]
    },
    {
        category: "Busca e Filtro",
        icon: "🔍",
        commands: [
            { name: "grep", desc: "Busca padrões de texto dentro de arquivos.", example: "grep -ri 'TODO' src/" },
            { name: "find", desc: "Procura arquivos e diretórios na hierarquia do sistema.", example: "find . -name '*.css' -type f" },
            { name: "awk", desc: "Linguagem poderosa para processamento de padrões em texto.", example: "awk '{print $1, $3}' log.txt" },
            { name: "sed", desc: "Editor de fluxo para filtrar e substituir texto.", example: "sed 's/localhost/127.0.0.1/g' config.js" }
        ]
    },
    {
        category: "Sistema e Processos",
        icon: "⚙️",
        commands: [
            { name: "top / htop", desc: "Monitora processos do sistema em tempo real.", example: "htop" },
            { name: "ps", desc: "Exibe um snapshot dos processos ativos no momento.", example: "ps aux | grep node" },
            { name: "kill", desc: "Envia um sinal para terminar um processo específico.", example: "kill -9 1234" },
            { name: "df", desc: "Informa o uso de espaço em disco nos sistemas de arquivos.", example: "df -h" },
            { name: "chmod", desc: "Altera as permissões de acesso a arquivos e diretórios.", example: "chmod 755 script.sh" },
            { name: "chown", desc: "Muda o proprietário (owner) de um arquivo ou diretório.", example: "chown user:group file.txt" }
        ]
    },
    {
        category: "Rede",
        icon: "🌐",
        commands: [
            { name: "ping", desc: "Testa a conectividade com outro host na rede.", example: "ping 8.8.8.8" },
            { name: "curl", desc: "Transfere dados por URLs (testar APIs, baixar arquivos).", example: "curl -X POST https://api.exemplo.com/dados" },
            { name: "wget", desc: "Baixa arquivos da web pelo terminal.", example: "wget -c https://exemplo.com/arquivo.zip" },
            { name: "ssh", desc: "Conecta remotamente a outro computador com segurança.", example: "ssh user@192.168.1.10" }
        ]
    }
];

const container = document.getElementById('commandsContainer');
const searchInput = document.getElementById('searchInput');

function renderCommands(filterText = '') {
    container.innerHTML = '';
    const lowerFilter = filterText.toLowerCase();

    shellData.forEach((categoryData, index) => {
        const filteredCommands = categoryData.commands.filter(cmd => 
            cmd.name.toLowerCase().includes(lowerFilter) || 
            cmd.desc.toLowerCase().includes(lowerFilter) ||
            cmd.example.toLowerCase().includes(lowerFilter)
        );

        if (filteredCommands.length > 0) {
            const categoryEl = document.createElement('div');
            categoryEl.className = 'category';
            categoryEl.style.animationDelay = `${index * 0.1}s`;
            
            const titleEl = document.createElement('h2');
            titleEl.innerHTML = `<span>${categoryData.icon}</span> ${categoryData.category}`;
            categoryEl.appendChild(titleEl);

            const gridEl = document.createElement('div');
            gridEl.className = 'commands-grid';

            filteredCommands.forEach(cmd => {
                const card = document.createElement('div');
                card.className = 'command-card';
                card.innerHTML = `
                    <div class="cmd-name">${cmd.name}</div>
                    <div class="cmd-desc">${cmd.desc}</div>
                    <div class="cmd-example">${cmd.example}</div>
                `;
                gridEl.appendChild(card);
            });

            categoryEl.appendChild(gridEl);
            container.appendChild(categoryEl);
        }
    });

    if (container.innerHTML === '') {
        container.innerHTML = `
            <div style="text-align:center; padding: 4rem 2rem;">
                <svg style="width: 64px; height: 64px; color: var(--text-muted); margin-bottom: 1rem;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                <h3 style="color: var(--text-main); font-size: 1.5rem; margin-bottom: 0.5rem;">Nenhum comando encontrado</h3>
                <p style="color: var(--text-muted);">Tente buscar por outro termo ou descrição.</p>
            </div>
        `;
    }
}

// Initial render
document.addEventListener('DOMContentLoaded', () => {
    renderCommands();
});

// Search functionality with simple debounce
let timeout;
searchInput.addEventListener('input', (e) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
        renderCommands(e.target.value);
    }, 150);
});
