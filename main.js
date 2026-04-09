const btn = document.querySelector('.btn');

const campo = document.querySelector('.campo');

const resultado = document.querySelector('.resultado');

btn.addEventListener('click', async function(e) {
    e.preventDefault();

    const cep = campo.value

    const resp = await fetch('https://viacep.com.br/ws/' + cep + '/json/');

    if(resp.status === 200) {
        const data = await resp.json();

        if(data.erro) {
            resultado.innerHTML = `<p>CEP não encontrado</p>`;
            return;
        }

        const { logradouro, bairro, localidade, uf} = data;
        resultado.innerHTML = `<p>Logradouro: ${logradouro}</p>
        <p>Bairro: ${bairro}</p>
        <p>Localidade: ${localidade}</p>
        <p>Uf: ${uf}</p>
        `
    }
})