// ATENÇÃO: Altere a data abaixo para sua data de nascimento no formato (ano, mês-1, dia)
// O mês em JavaScript começa em 0 (janeiro = 0, fevereiro = 1, etc.)
const dataNascimento = new Date(2010, 0, 31);

function atualizarRelogioDaVida() {
    const agora = new Date();
    const diferencaEmMiliSegundos = agora.getTime() - dataNascimento.getTime();

    // Converte milissegundos para os diferentes formatos de tempo
    const segundos = Math.floor(diferencaEmMiliSegundos / 1000);
    const minutos = Math.floor(segundos / 60);
    const horas = Math.floor(minutos / 60);
    const dias = Math.floor(horas / 24);
    const anos = Math.floor(dias / 365.25); // Usando 365.25 para considerar anos bissextos

    // Calcula o restante do tempo
    const anosRestantes = anos;
    const diasRestantes = Math.floor(dias % 365.25);
    const horasRestantes = horas % 24;
    const minutosRestantes = minutos % 60;
    const segundosRestantes = segundos % 60;

    // Atualiza o texto na página
    const relogioElemento = document.getElementById('relogio-vida');
    relogioElemento.innerHTML = 
        `Anos: ${anosRestantes}<br>` +
        `Dias: ${diasRestantes}<br>` +
        `Horas: ${horasRestantes}<br>` +
        `Minutos: ${minutosRestantes}<br>` +
        `Segundos: ${segundosRestantes}`;
}

// Atualiza o relógio a cada segundo
setInterval(atualizarRelogioDaVida, 1000);

// Chama a função uma vez para evitar um atraso inicial
atualizarRelogioDaVida();