document.addEventListener("DOMContentLoaded", function(){
    // Objetivos:
    // Enviar um etxto de um formulário para uma API do n8n e exibir o resultado do códidgo html, css e colocar a animação no fundo de tela do site.

    // Passos:
    // 1. No JavavaScript, pegar o evento de submit do formulário para evitar o recarregamento da página.

    const formulario = document.querySelector(".form-group");
    const descricaoInput = document.getElementById("description");
    const codigoHtml = document.getElementById("html-code");
    const codigoCss = document.getElementById("css-code");
    const secaoPreview = document.getElementById("preview-section");


    formulario.addEventListener("submit", async function (evento) {
        evento.preventDefault();

        // 2. Obter o valor digitado pelo usuário no campo de texto.
        const descricao = descricaoInput.value.trim();

        if(!descricao){
            return;
        }

        // 3. Exibir um indicador de carregamento enquanto a requisição está sendo processada.
        mostrarCarregamento(true);

         // 4. Fazer uma requisição HTTP (POST) para a API do n8n, enviando o texto do formulário no corpo da requisição em formato JSON.

         try{
            const resposta = await fetch("https://jamilecarvalho.app.n8n.cloud/webhook/fundo-magico", { 
                method: "POST",
                headers: {
                    "content-Type": "application/json"
                },
                body: JSON.stringify({descricao })

         });
            const dados = await resposta.json();
            
            codigoHtml.textContent = dados.html || "";
            codigoCss.textContent = dados.css || "";

            secaoPreview.style.display = "block";
            secaoPreview.innerHTML = dados.html || "";

            let tagEstilo = document.getElementById("estilo-dinamico");
            //se essa tag já existir, remover ela antes de criar uma nova 
            if(tagEstilo){
                tagEstilo.remove();
            }

            if(dados.css){
                tagEstilo = document.createElement("style");
                tagEstilo.id = "estilo-dinamico";
                tagEstilo.textContent = dados.css;
                document.head.appendChild(tagEstilo);
            }

         }catch(error){
            console.error("Erro ao enviar a requisição", error);
            codigoHtml.textContent = "Não consegui gerar o HTML, tente novamente.";
            codigoCss.textContent = "Não consegui gerar o CSS, tente novamente.";
            secaoPreview.innerHTML = "";

         }finally{
            mostrarCarregamento(false);
         }

    });

    function mostrarCarregamento(estaCarregando){
        const botaoEnviar = document.getElementById('generate-btn');
        if(estaCarregando){
            botaoEnviar.textContent = "Carregando Background...";
        }else{
            botaoEnviar.textContent = "Gerar Background Mágico";
        }
    }
    
    // 5. Receber a resposta da API DO N8N (esperando um JSON com o código HTML/CSS do background).
    // 6. Se a resposta for válida, exibir o código HTML/CSS retorando na tela: 
    //   - Mostrar o HTML e CSS gerado em umma área de preview.
    //  - Inserir o CSS retornando dinamicamente na página para aplicar o background.
    // 7. Remover o indicador de carregamento após o recebimento da resposta.ESARET
});