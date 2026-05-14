// ================= PALAVRAS =================

var lista_palavras = [

    // 5 letras
    "farol", "corpo", "nuvem", "letra", "pedra", "sonho", "vidro", "campo", "praia", "barco",
    "folha", "chuva", "verde", "grama", "piano", "fruta", "trigo", "cobra", "morro", "noite",
    "caixa", "porta", "livro", "velho", "jovem", "areia", "tinta", "ponta", "vento", "carne",
    "linha", "plano", "senha", "culpa", "magia", "poder", "rodas", "lente", "fonte", "ronda",
    "claro", "curto", "longo", "firme", "brisa", "curva", "lindo", "marca", "pomar", "serra",
    "torre", "zebra", "bloco", "canto", "dados", "elite", "festa", "honra", "ideal", "jantar",
    "lapis", "metal", "navio", "oasis", "pasta", "queda", "resto", "sinal", "troca", "unico",
    "valor", "amigo", "botas", "clima", "dente", "fluir", "ganso", "hotel", "igual", "karma",
    "limpo", "massa", "nobre", "opera", "quente", "rosto", "sorte", "terno", "vazio", "zelar",
    "abuso", "beijo", "ciclo", "drama", "etapa", "faixa", "gasto", "horta", "lazer", "manta",
    "nervo", "prado", "ritmo", "saude", "temas", "unido", "vapor", "anexo", "bravo", "ceifa",
    "disco", "grupo", "haste", "imune", "jarra", "lenda", "mover", "ninho", "ossos", "pacto",
    "quilo", "ronda", "surto", "traje", "urina", "zebra", "acido", "bando", "corte", "dedos",
    "etnia", "farpa", "gosto", "harpa", "icone", "janta", "koala", "lousa", "milho", "norma",
    "ostra", "prato", "quina", "raiva", "tampa", "usina", "verbo", "xaxim", "zinco", "ardor",
    "bolso", "canto", "dardo", "fluxo", "garra", "hotel", "ideia", "juras", "louco", "manga",
    "norte", "pausa", "quilo", "rumos", "salsa", "terra", "ursos", "vigor", "zumbi", "anjos",
    "bruma", "cinza", "dupla", "ecoar", "farpa", "girar", "humor", "istmo", "jogar", "labor",
    "molde", "nevar", "ondas", "pista", "queda", "ramos", "sabio", "tacos", "urdir", "vulto",
    "altar", "bicho", "cerca", "denso", "ervas", "forno", "gotas", "heroi", "irmao", "justa",
    "limao", "molho", "ordem", "papai", "redes", "tocha", "unido", "vivos", "amora", "bloco",
    "cravo", "dedos", "fauna", "gente", "honra", "janta", "livra", "neves", "prazo", "queijo",
    "regra", "susto", "trama", "venda", "zonzo", "areia", "broto", "danca", "brilho", "cesta",
    "espuma", "falha", "genio", "hinos", "jovem", "limbo", "naval", "ossos", "perna", "queda",
    "raiva", "susto", "tampa", "urubu", "vozes", "amplo", "burro", "desce", "fardo", "galho",
    "haste", "jegue", "lacre", "maior", "nasal", "ostra", "pneus", "quinta", "risos", "selva",
    "teias", "urros", "valsa", "zanga", "apito", "barro", "caldo", "danos", "eleito", "ginga",

    // 6 letras
    "amigos", "janela", "cidade", "escola", "futuro", "cabelo", "estrada", "animal", "camisa", "garoto",
    "praias", "jardim", "mestre", "famoso", "pedido", "quarto", "igreja", "tempoo", "viagem", "flores",
    "planos", "coruja", "frutas", "marido", "mulher", "pontes", "dormir", "brilho", "musica", "pessoa",
    "teclado", "filtro", "colega", "noticia", "mercado", "coisas", "sabado", "domingo", "segunda", "termos",
    "bolsas", "doces", "tarefa", "esfera", "janela", "xadrez", "amoras", "batata", "cenour", "dinhei",
    "estrela", "fornal", "gelado", "humano", "inverno", "jogada", "kitnet", "lareira", "macaco", "navios",
    "oculos", "parque", "queijo", "roupas", "sapato", "tesour", "ultimo", "ventos", "xadrez", "zangao",
    "abismo", "beleza", "cavalo", "descer", "efeito", "flauta", "gaiola", "herois", "idioma", "jornal",
    "labios", "madeira", "neblina", "orques", "pintor", "quente", "regras", "sombra", "tijolo", "universo",
    "valent", "xadrez", "zeloso", "acordo", "branco", "chuvas", "danado", "escuro", "famila", "gigant",
    "hortas", "imenso", "joelho", "lixeir", "morango", "nativo", "ovelha", "pronto", "quebra", "risada",
    "seguir", "tartar", "utopia", "viajar", "xadrez", "zumbis", "alegre", "bateria", "cereja", "divino",
    "espada", "futsal", "girafa", "humild", "isento", "jarros", "lendas", "moedas", "nuvens", "origem",
    "pastel", "querer", "retorno", "sonhar", "talher", "urbano", "verdad", "xadrez", "zoolog", "abacax",
    "bordas", "cintos", "detalhe", "enviar", "fardos", "grande", "honest", "imovel", "janeir", "laguna",
    "manter", "normal", "ouvido", "perigo", "quadro", "reparo", "saindo", "tomate", "urgente", "vulcao",
    "xadrez", "zebras", "alface", "brilho", "casaco", "desvio", "estilo", "formar", "ganhar", "humano",
    "ideias", "jantar", "limite", "melhor", "nobres", "opcoes", "perder", "queima", "retina", "segredo",

    // 7 letras
    "abacate", "amizade", "cadeira", "caderno", "canetas", "castelo", "cimento", "circulo", "cozinha", "cristal",
    "desenho", "destino", "dinheiro", "escolas", "estrela", "familia", "fazenda", "fogueira", "formiga", "garagem",
    "garrafa", "guitarra", "historia", "jogador", "lavoura", "leitura", "madeira", "marmita", "martelo", "melodia",
    "mercado", "mistura", "montanha", "neblina", "noticia", "palavra", "paraiso", "passaro", "pedidos", "pequeno",
    "perfume", "pescado", "pintura", "planeta", "policia", "procura", "profeta", "programa", "quartzo", "quebrar",
    "receita", "recital", "refugio", "relogio", "retorno", "sabores", "salario", "sapatos", "segredo", "semente",
    "silencio", "sincero", "sistema", "socorro", "sorvete", "sucesso", "teclado", "telefone", "trabalho", "ventura",
    "alegria", "armario", "baleias", "banheiro", "belezas", "brincar", "calcada", "campeao", "carinho", "colinas",
    "comedia", "coragem", "decisao", "embaixo", "encontro", "esforco", "espelho", "fantasia", "foguete", "gerador",
    "girassol", "iceberg", "jornadas", "laminas", "lanterna", "liberta", "madruga", "melancia", "meninas", "minhoca",
    "muralha", "nascente", "novidade", "operacao", "passage", "pastoso", "peixada", "pessoas", "pipocas", "poetisa",
    "quintal", "rapidez", "realeza", "revisao", "rodeios", "salgado", "sapinho", "saudade", "selvagem", "senhora",
    "sintoma", "soleira", "sossego", "sublime", "talento", "tapetes", "ternura", "tesouro", "unidade", "varanda",
    "verdura", "vitoria", "bandeja", "cabides", "caminho", "coberta", "colegas", "domador", "educado", "escrita",
    "festejo", "gravata", "humilde", "inverno", "janotas", "ligeiro", "macarrao", "navegar", "orvalho", "pacotes",
    "queimar", "repolho", "soldado", "tinture", "urgente", "vizinho", "xadrez", "zangado", "audacia", "borboleta",

    // 8 letras
    "abertura", "academia", "acidente", "adivinho", "alimento", "amizades", "armadura", "aventuras", "banheira", "barbeiro",
    "borboleta", "brinquedo", "cachorro", "cadeados", "caminhar", "camiseta", "campanha", "carteiro", "cervejas", "chocolate",
    "cidadela", "cozinhar", "criatura", "desenhar", "diamante", "educacao", "elefante", "embarque", "encontro", "escritor",
    "espelhos", "estudante", "fantasia", "ferreiro", "floresta", "fronteira", "garrafas", "geladeira", "girassol", "habitual",
    "historias", "hospedar", "importar", "lavrador", "leituras", "mensagem", "mercador", "morangos", "natureza", "nevoeiro",
    "notebook", "ocupacao", "operador", "palhacos", "parafuso", "passagem", "pedreiro", "perfumes", "pescador", "pinturas",
    "planejar", "policial", "portaria", "presente", "primeiro", "princesa", "problema", "professor", "quarteto", "quintais",
    "receitas", "reformas", "relogios", "resposta", "restaurar", "salgados", "sapateiro", "seguranca", "sementes", "silencio",
    "soldados", "sorvetes", "sucessos", "telefone", "trabalho", "travesse", "universo", "varandas", "vestidos", "violinos",
    "xadrezes", "zangados", "algodaoo", "amizadee", "bicicleta", "campeoes", "dentista", "escalada", "foguetes", "gravador",

    // 9 letras
    "abacateiro", "abastecer", "academico", "acelerado", "aerodromo", "afirmacao", "agricultor", "alimentar", "ambulancia", "americano",
    "animacao", "aparelhos", "apresenta", "arquivada", "assassino", "atencioso", "australia", "automovel", "aventureiro", "avisolegal",
    "barbaridade", "biblioteca", "bicicleta", "brigadeira", "calculado", "caminhada", "carteiras", "celebracao", "chocolate", "cidadania",
    "claridade", "comerciais", "comportar", "conexaoes", "construcao", "consultar", "contrario", "coragemss", "criatividade", "curiosidade",
    "declarado", "defensivo", "democracia", "dependente", "desenvolve", "diretoria", "educacional", "eletronico", "emprestimo", "enfermagem",
    "engracado", "enriquecer", "escritorio", "esperanca", "estudante", "experiencia", "familiares", "fantastico", "ferramenta", "florecente",
    "fundamental", "generacao", "governador", "historico", "humanidade", "identidade", "importante", "informacao", "inovacao", "instituto",
    "inteligente", "jornalismo", "juridico", "legislacao", "liberdade", "literatura", "localizacao", "maquinario", "matematica", "medicacao",
    "mensalidade", "movimento", "nacional", "naturezaa", "necessario", "obrigatorio", "observacao", "operacional", "organizacao", "otimizacao",
    "palavras", "participar", "pensamento", "permanente", "personal", "planejamento", "politica", "populacao", "profissional", "programacao"
]

// ================= CONFIG =================

var nivel = 1
var quantidade_letras = 5

var rodada = 0
var max_rodadas = 6

// ================= PALAVRA =================

function escolherPalavra(){

    var palavras_filtradas =
    lista_palavras.filter(function(p){

        return p.length ==
        quantidade_letras
    })

    palavra_secreta =
    palavras_filtradas[
        Math.floor(
            Math.random() *
            palavras_filtradas.length
        )
    ]

    console.log(palavra_secreta)
}

var palavra_secreta = ""

escolherPalavra()

// ================= BOTÃO =================

var botao =
document.getElementById("btnEnviar")

botao.addEventListener(
    "click",
    verificarPalavra
)

// ENTER
document
.getElementById("inputPalavra")
.addEventListener(
    "keydown",
    function(event){

        if(event.key === "Enter"){

            verificarPalavra()
        }
    }
)

// ================= TABULEIRO =================

function criarTabuleiro(){

    var tabuleiro =
    document.getElementById("tabuleiro")

    tabuleiro.innerHTML = ""

    for(var i = 0; i < max_rodadas; i++){

        var linha =
        document.createElement("div")

        linha.classList.add("linha")

        for(var j = 0; j < quantidade_letras; j++){

            var letra =
            document.createElement("div")

            letra.classList.add("letra")

            letra.id =
            `letra-${i}-${j}`

            linha.appendChild(letra)
        }

        tabuleiro.appendChild(linha)
    }

    // placeholder
    document
    .getElementById("inputPalavra")
    .placeholder =
    `Digite ${quantidade_letras} letras`

    // nível texto
    document
    .getElementById("nivelTexto")
    .innerText =
    `Nível ${nivel} • ${quantidade_letras} letras`
}

criarTabuleiro()

// ================= VERIFICAR =================

function verificarPalavra(){

    if(rodada >= max_rodadas){
        return
    }

    var input =
    document.getElementById("inputPalavra")

    var palavra =
    input.value.toLowerCase()

    // valida tamanho
    if(
        palavra.length !=
        quantidade_letras
    ){

        alert(
            `Digite uma palavra com ${quantidade_letras} letras!`
        )

        return
    }

    // coloca letras
    for(
        var i = 0;
        i < quantidade_letras;
        i++
    ){

        var quadrado =
        document.getElementById(
            `letra-${rodada}-${i}`
        )

        quadrado.innerText =
        palavra[i]

        // correta
        if(
            palavra[i] ==
            palavra_secreta[i]
        ){

            quadrado.classList.add(
                "correta"
            )

        // existe
        }else if(
            palavra_secreta.includes(
                palavra[i]
            )
        ){

            quadrado.classList.add(
                "existe"
            )

        // errada
        }else{

            quadrado.classList.add(
                "errada"
            )
        }
    }

    // ================= VITÓRIA =================

    if(palavra == palavra_secreta){

        // sobe nível
        if(nivel < 5){

            nivel++
            quantidade_letras++

            rodada = 0

            escolherPalavra()

            criarTabuleiro()

            input.value = ""

            // mensagens aleatórias
            var mensagens = [

                "🔥 ACERTOUUUUU!!!",
                "😎 BOAAA!!",
                "🚀 TU É BRABO!",
                "💀 MONSTRO DO TERMO!",
                "👑 ABSURDO!",
                "⚡ TU MANJA!",
                "🧠 500 DE QI!",
                "🎯 PRECISO!",
                "🔥 INSANOOOO!",
                "🏆 MESTRE DO TERMO!"
            ]

            var mensagemAleatoria =
            mensagens[
                Math.floor(
                    Math.random() *
                    mensagens.length
                )
            ]

            document
            .getElementById("mensagem")
            .innerText =
            `${mensagemAleatoria}
Próxima fase: ${nivel}`

            return
        }

        // zerou jogo
        document
        .getElementById("mensagem")
        .innerText =
        "🏆 VOCÊ ZEROU O JOGO!"

        input.disabled = true
        botao.disabled = true

        document
        .getElementById(
            "btnReiniciar"
        )
        .style.display =
        "inline-block"

        return
    }

    rodada++

    // ================= DERROTA =================

    if(rodada >= max_rodadas){

        document
        .getElementById("mensagem")
        .innerText =
        "😢 A palavra era: " +
        palavra_secreta

        input.disabled = true
        botao.disabled = true

        document
        .getElementById(
            "btnReiniciar"
        )
        .style.display =
        "inline-block"
    }

    // limpa input
    input.value = ""
}

// ================= REINICIAR =================

function reiniciarJogo(){

    nivel = 1
    quantidade_letras = 5

    rodada = 0

    escolherPalavra()

    criarTabuleiro()

    document
    .getElementById("mensagem")
    .innerText = ""

    document
    .getElementById("inputPalavra")
    .disabled = false

    document
    .getElementById("inputPalavra")
    .value = ""

    botao.disabled = false

    document
    .getElementById(
        "btnReiniciar"
    )
    .style.display = "none"
}