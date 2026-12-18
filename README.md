# Referência e decisões de design

A Brasa da Maré é um conceito de churrascaria fictícia inspirado na experiência de uma unidade real em Candeias. Esta pesquisa combina fotografias indexadas, informações públicas e uma amostra de opiniões. A galeria integral e o conjunto completo de avaliações do Google Maps ficaram fora do alcance da consulta.

| Aspecto | Boi e Brasa Candeias | Aplicação na Brasa da Maré |
| --- | --- | --- |
| Fachada e marca | A foto da unidade exibe a marca em escala grande sobre fachada clara, envidraçada e com pedra na entrada. O material promocional usa contraste forte, fotografia de carne e foco em preço. | Marca tipográfica própria. Preto e cinza estruturam as áreas escuras. Branco nas áreas claras, vermelho nas ações e laranja e amarelo nos destaques. |
| Salão e estrutura | A implantação junto à orla dá destaque à localização. As fontes descrevem salão climatizado, espaço para eventos, área infantil e estacionamento com manobrista. | Salão fictício voltado para o mar, com mesas para grupos. A página de visita reúne região e horários. |
| Comida e serviço | Fotos mostram cortes em espetos e buffet em várias estações. As fontes citam saladas, frios, guarnições, frutos do mar e sushi. O Tripadvisor menciona rodízio e opção a quilo. | A experiência do site foca no rodízio à mesa e em acompanhamentos brasileiros. As duas ofertas aparecem logo após a abertura. |
| Avaliações | O Restaurant Guru exibia 4,2/5 a partir do Google. Os relatos consultados elogiam variedade, localização e custo-benefício. Há relatos pontuais sobre climatização, reposição do buffet, ritmo do rodízio e dificuldade para estacionar. | Os depoimentos do protótipo são fictícios e identificados. A identidade fictícia tem horários e contato ilustrativos. |
| Localização e contato | O Tripadvisor informa Av. Beira Mar, 630, Jaboatão dos Guararapes, e telefone (81) 3080-0400. | O site usa apenas a orla de Candeias como contexto e um endereço de e-mail no domínio reservado .example. |

## Fontes consultadas

- [Localização indicada no Google Maps](https://www.google.com/maps/search/?api=1&query=Boi+e+Brasa+Churrascaria+Candeias)
- [Foto oficial da fachada de Candeias](https://www.boiebrasa.com.br/smart/modulos/unidades/imagens/grande/candeias_7-43.jpg)
- [Galeria, cardápio e avaliações exibidas pelo Restaurant Guru](https://restaurantguru.com.br/Boi-and-Brasa-Churrascaria-Jaboatao-dos-Guararapes)
- [Fotos de viajantes, telefone e avaliações no Tripadvisor](https://www.tripadvisor.com.br/Restaurant_Review-g303460-d27383090-Reviews-Boi_E_Brasa_Candeias-Jaboatao_dos_Guararapes_State_of_Pernambuco.html)
- [Estrutura e buffet descritos pelo Nordeste Mais](https://nordestemais.com.br/public/gastronomia/boi-e-brasa-candeias-jaboatao)
- [Foto do rodízio e descrição do serviço na Difusão Brasil](https://www.difusaobrasil.com.br/noticia/902/boi-e-brasa-conquista-preferencia-do-publico-da-zona-sul)
- [Relato individual sobre o serviço no Reclame Aqui](https://www.reclameaqui.com.br/churrascaria-boi-e-brasa/atendimento-ruim-falta-de-carnes-no-rodizio-e-propaganda-enganosa-de-chopp-no-boi-e-brasa-candeias_fUWMQ06zjvBZiJVl/)

## Como abrir e editar

Abra **index.html** no navegador. O site roda localmente e os arquivos podem ser hospedados juntos em qualquer serviço de hospedagem estática.

- **index.html** contém as seções, textos e avaliações ilustrativas.
- **styles.css** contém a paleta, a tipografia, as composições responsivas, a entrada da abertura e o movimento das fotos durante a rolagem.
- **app.js** contém a galeria ampliável e o formulário de reserva demonstrativo. A simulação funciona na página e não envia dados.
- **assets/** contém as imagens geradas para o conceito fictício, armazenadas localmente.



## Comparação com o site institucional

A página inicial do Boi & Brasa abre com uma sequência de banners em toda a largura. Depois, a história da empresa divide a página com os diferenciais fotografados, o rodízio, os eventos e o acesso às unidades. A navegação leva direto às informações de cada unidade. A referência tem, assim, uma hierarquia baseada no que o público procura de uma churrascaria. [Site oficial do Boi & Brasa](https://www.boiebrasa.com.br/)

Na versão anterior da Brasa da Maré, a abertura dividida, o cardápio escondido em abas e as grades sucessivas davam às seções um peso parecido. Na revisão, a foto abre em toda a largura, a apresentação da casa tem uma faixa própria e os pratos ficam à vista em três colunas. O salão, a galeria e os eventos ganham composições fotográficas diferentes.

A fotografia e o texto da abertura entram em sequência. As fotos da seção de rodízio e buffet mudam de escala com o avanço e o retorno da rolagem em navegadores compatíveis. A galeria tem abertura animada. A preferência de movimento reduzido preserva todo o conteúdo e as interações.

## Movimento, fotos dos pratos e marca

A barra de marca e reserva fica fixa no topo. A navegação fica abaixo dela e sai com a rolagem. A hero alterna quatro fotos e inclui controles de pausa e troca manual. Os cartazes podem ser percorridos lateralmente por gesto, teclado ou botões. Cada um dos 11 itens do cardápio tem uma imagem ilustrativa própria, com ampliação ao selecionar. O símbolo novo combina uma chama com ondas, no arquivo **assets/marca.png**. As seções claras usam branco.


## Paleta e tipografia

As superfícies usam preto, cinza e branco. Vermelho identifica as ações principais, laranja destaca a abertura e amarelo aparece em detalhes como as estrelas das avaliações. Barlow Condensed ExtraBold dá aos títulos o peso de um letreiro de churrascaria. Barlow é usada nos textos corridos, nas descrições do cardápio e nos controles. As fontes ficam em **assets/fonts/**, com as licenças, e funcionam localmente.



## Abertura fotográfica e animação de entrada

O arquivo **hero.js** controla o carrossel fotográfico da abertura. A referência anexada orientou a expansão inicial do quadro, a chegada do título e a revelação lateral da segunda linha. A abertura está integrada ao site em HTML, CSS e JavaScript e continua com as fotos de churrasco, do salão e do buffet. A troca automática pausa quando a abertura sai de vista e vem desativada quando o navegador indica preferência por movimento reduzido.

Na sequência por rolagem, a apresentação inicial recua, um quadro com o rodízio sobe e ocupa a abertura, os destaques da casa entram sobre a foto e o quadro volta a recuar para dar lugar ao convite ao cardápio. A cena fica fixa durante esse trecho e segue o progresso da rolagem nos dois sentidos. A preferência por movimento reduzido exibe a abertura fotográfica diretamente, sem alongar a página.
