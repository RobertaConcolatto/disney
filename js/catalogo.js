const filmes = [
    {id:1, pag:"viva.html", titulo:"Viva - A Vida é uma Festa", img:"img/viva.jpg", ano: 2017, descricao: "Apesar das proibições da família, o jovem Miguel Rivera deseja mais do que tudo se tornar músico. Influenciado pelo seu grande ídolo, Ernesto de La Cruz, ele vai desobedecer os conselhos da família no Dia de los Muertos e, como mágica, vai acabar sendo transportado para o mundo dos mortos. Neste novo ambiente, ele vai encontrar diversos membros de sua família que já partiram e vai unir forças com Hector, um homem que vai ajudá-lo a retornar para casa e revelar grandes segredos sobre a sua família.", nota:5},
    {id:2, pag:"zootopia.html", titulo:"Zootopia", img:"img/zootopia.jpg", ano: 2016, descricao:"Judy Hopps é uma coelhinha do campo que tem o grande sonho de trabalhar na cidade grande chamada Zootopia. Eventualmente, ela consegue se tornar policial e ir morar na idílica cidade, onde elefantes, esquilos e leões vivem de forma civilizada. Sendo a única coelha na equipe de polícia, ela vai precisar vencer o preconceito de seus colegas para mostrar o seu valor.", nota:4.5},
    {id:3, pag:"up.html",titulo:"Up - Altas Aventuras", img:"img/up.jpg", ano:2009, descricao:"Em “Up - Altas Aventuras”, acompanhamos a vida de Carl, um senhor aposentado que teve uma vida feliz ao lado de sua esposa Ellie. Os dois sempre tiveram o sonho de embarcar em uma grande aventura pelas florestas da América do Sul, mas nunca conseguiram realizá-lo. Sozinho e sendo obrigado a se mudar para um asilo, Carl decide tomar uma grande decisão: viajar com a sua casa e milhares de balões para a tão sonhada aventura. O que ele não sabia era que teria uma companhia nada esperada, um jovem escoteiro de oito anos de idade chamado Russell.", nota:4.7},
    {id:4, pag:"incriveis.html",titulo:"Os Incríveis", img:"img/incriveis.jpg", ano:2004, descricao:"Um dos filmes mais aclamados da Disney Pixar, “Os Incríveis” conta a história de uma família de super-heróis que, após um incidente, são obrigados a viver no anonimato. No entanto, quando uma nova proposta de salvar o mundo aparece para Beto Pera, o patriarca da família não pensa duas vezes e embarca em uma perigosa missão em uma ilha deserta. Contudo, a ajuda de sua família será fundamental para que ele consiga sair vivo desta missão.", nota:4},
    {id:5, pag:"bighero.html",titulo:"Operação Big Hero", img:"img/bighero.jpg", ano:2014, descricao:"Na evoluída e tecnológica cidade de San Fransokyo, Hiro Hamada é um jovem gênio da robótica. Influenciado pelo seu irmão, ele tenta entrar em uma prestigiada escola de tecnologia, mas diversos desafios vão entrar em sua vida. Hamada, no entanto, vai encontrar conforto e amizade em Baymax, um robô inflável criado pelo seu irmão desaparecido.", nota:"4.1"},
    {id:6, pag:"divertida.html", titulo:"Divertida Mente ", img:"img/divertidamente.jpg", ano:2015, descricao:"Em “Divertida Mente”, acompanhamos a vida de Riley, uma jovem de 11 anos que possui cinco emoções em sua mente: a Alegria, a Tristeza, a Raiva, o Nojinho e o Medo. Sua vida é comandada pela Alegria, que tenta colocar ordem em todas as outras emoções de Riley. Quando Riley muda de cidade com os seus pais, a sua vida também muda completamente. Dentro de sua cabeça, a Alegria e a Tristeza acabam indo parar no subconsciente de Riley e, agora, elas devem bolar um plano para retornar à central de comando.", nota:5},
]

function renderizarFilmes(){
    const container = document.getElementById("listacat");
    filmes.forEach(filmes =>{
        const col = document.createElement("div");
        col.className="col-md-3";
        col.innerHTML = `
        <div class="card md-3" >
            <img src="${filmes.img}" class="card-img-top">
            <div class="card-body">
            <h5 class="card-title">${filmes.titulo}</h5>
            
            <p class="card-text">${filmes.descricao}</p>
            <p class="card-text"><b>Ano de lançamento:</b> ${filmes.ano}<br>
            <b>Avaliação:</b> ${filmes.nota}</p>
            <button style="border-radius: 10px;"><a style="text-decoration: none; color: white;" href="${filmes.pag}">Veja mais!</a></button>
            </div>
        </div>
        `;
        container.appendChild(col);
    })
}

renderizarFilmes();