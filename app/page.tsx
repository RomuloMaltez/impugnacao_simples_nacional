"use client";

import { useState } from "react";
export default function ImpugnacaoIptuPage() {

    const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

    const meses = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
    const hoje = new Date();
    const dataAtual = `${hoje.getDate()} de ${meses[hoje.getMonth()]} de ${hoje.getFullYear()}`;


    async function generatePdf() {
        setIsGeneratingPdf(true);
    }

    function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
        throw new Error("Function not implemented.");
    }

    return (
        <div data-search-root className="container mx-auto px-4 py-8 max-w-4xl relative">

            {/* OVERLAY DE CARREGAMENTO */}
            {/* {isGeneratingPdf && (
                <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/70 backdrop-blur-sm transition-opacity">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-green-500 mb-6 shadow-lg"></div>
                    <h2 className="text-3xl font-bold text-white mb-3 tracking-wide drop-shadow-md">Gerando Documento...</h2>
                    <p className="text-gray-200 text-lg drop-shadow-sm">Aguarde, o seu PDF será baixado automaticamente.</p>
                </div>
            )} */}
            <div className="bg-white rounded-lg shadow-lg p-6 md:p-10 border border-gray-200">

                {/* CABEÇALHO */}
                <div className="text-center mb-8">
                    <h1 className="text-gray-800 font-bold text-2xl md:text-3xl mb-1 tracking-tight">
                        REQUERIMENTO ESPECÍFICIO
                    </h1>
                    <h2 className="text-pv-green-600 font-bold text-xl md:text-2xl">
                        IMPUGNAÇÃO DE INDEFERIMENTO DO SIMPLES NACIONAL
                    </h2>
                </div>

                {/* ALERTA DE ATENÇÃO */}
                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-md mb-6 shadow-sm">
                    <div className="flex items-start">
                        <div className="flex-shrink-0">
                            <svg className="h-5 w-5 text-red-500 mt-0.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <div className="ml-3">
                            <h3 className="text-sm font-bold text-red-800 uppercase tracking-wide">Atenção</h3>
                            <div className="mt-1 text-sm text-red-700">
                                <p>Leia atentamente a orientação antes de preencher os campos abaixo e junte a documentação necessária.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-300 my-8" />

                <form onSubmit={handleSubmit}>
                    {/* === CAMPO V - DATA E ASSINATURA (Inserido diretamente aqui) === */}
                    <div className="mb-8 border border-gray-200 rounded-lg overflow-hidden shadow-lg">
                        <div className="bg-gray-100 px-4 py-3 rounded-t-md border-b border-gray-200">
                            <h5 className="text-sm md:text-base font-bold text-gray-800">
                                CAMPO V - DATA E ASSINATURA DO REQUERENTE
                            </h5>
                        </div>
                        <div className="p-6">
                            <p className="text-sm text-gray-700 text-justify mb-8 leading-relaxed">
                                Declaro que todas as informações prestadas são verdadeiras e estou ciente das leis aplicáveis, inclusive sobre crimes contra a ordem tributária.
                                Também autorizo o recebimento de notificações e intimações por meio do Domicílio Tributário Eletrônico (DTEL), WhatsApp e e-mail.
                                Por fim, declaro que tenho acesso ao DTEL. Caso ainda não tenha, <a href="https://gpi-trb.portovelho.ro.gov.br/ServerExec/acessoBase/?idPortal=dbde30ec-cf59-4803-9653-00121a704021" target="_blank" rel="noopener noreferrer" className="text-pv-blue-700 underline font-medium hover:text-pv-blue-900 transition">clique aqui</a> para fazer o credenciamento.
                            </p>

                            <p className="text-right text-sm font-medium text-gray-800 mb-12 pr-4">
                                Porto Velho/RO, {dataAtual}.
                            </p>

                            <div className="text-center mt-12 mb-4">
                                <div className="border-b border-black w-full max-w-md mx-auto mb-2"></div>
                                <span className="text-sm font-bold text-gray-800">
                                    ASSINATURA DO REQUERENTE
                                </span>
                            </div>
                            <div className="bg-blue-50 p-3 mx-auto max-w-2xl rounded-md border border-blue-100 text-center">
                                <p className="text-sm text-blue-800 font-medium">
                                    <span className="font-bold">⚠️ Aviso:</span> A assinatura poderá ser feita de forma digital (via GOV.BR, SEI, ou outro meio certificado) diretamente no PDF gerado.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* CAIXA AMARELA DE ALERTA FINAL */}
                    <div className="bg-yellow-50 border-l-4 border-yellow-500 p-5 mt-8 rounded-r-md shadow-sm">
                        <h4 className="font-bold text-yellow-800 text-lg mb-1">ATENÇÃO</h4>
                        <h4 className="font-bold text-yellow-800 mb-4 uppercase tracking-wide">Exemplo de aba de aviso</h4>

                        <div className="space-y-3 text-sm text-yellow-900">
                            <p>Recolha a custa processual <a href="https://gpi-trb.portovelho.ro.gov.br/ServerExec/acessoBase/?idPortal=dbde30ec-cf59-4803-9653-00121a704021" target="_blank" rel="noopener noreferrer" className="font-bold underline hover:text-yellow-700">Tarifa Abertura Processo</a> junte o comprovante de pagamento ao formulário, em PDF.</p>
                            <p>Processo Eletrônico e-PMPV, envie a documentação em PDF para: <a href="mailto:dtr.serm.impugnacoes@portovelho.ro.gov.br" className="font-bold underline hover:text-yellow-700">dtr.serm.impugnacoes@portovelho.ro.gov.br</a></p>
                            <p>Acompanhamento do Processo Eletrônico e-PMPV, <a href="https://epmpv.portovelho.ro.gov.br/?a=consultaETCDF&f=formPrincipal" target="_blank" rel="noopener noreferrer" className="font-bold underline hover:text-yellow-700">Clique Aqui acompanhar e-Proc</a>.</p>

                            <hr className="border-yellow-300 my-4" />

                            <p>É obrigação do contribuinte informar alterações no imóvel dentro de 60 dias (Art. 227 da LC 878/21).</p>
                            <p>As alterações serão consideradas para cálculo do tributo imobiliário somente para o ano subsequente em diante (Art. 184 da LC 878/21). <a href="https://sapl.portovelho.ro.leg.br/norma/14805?display" target="_blank" rel="noopener noreferrer" className="font-bold underline hover:text-yellow-700">Clique Aqui e acesse a LC 878/21</a>.</p>

                            <hr className="border-yellow-300 my-4" />

                            <p className="font-bold text-red-800 bg-red-100 p-3 rounded border border-red-200">
                                Importante gerar o DAM AVULSO e pagar o valor que considera correto para evitar a incidência de juros e correção monetária. Escolha o menu "EMISSÃO DE TAXAS WEB" e depois "impugnação parcial lanc. IPTU".
                            </p>
                            <p>Se a insatisfação do valor do tributo cobrado é por motivo de desatualização cadastral, formalize o processo de Atualização Cadastral em vez de impugnação. <a href="https://form-padrao.vercel.app/" target="_blank" rel="noopener noreferrer" className="font-bold underline hover:text-yellow-700">Clique Aqui e acesse o requerimento específico</a>.</p>
                        </div>
                    </div>

                    {/* BOTÃO DE GERAR PDF */}
                    <div className="text-center mt-8 mb-12">
                        <button
                            type="submit"
                            disabled={isGeneratingPdf}
                            className={`font-bold py-4 px-12 rounded-full shadow-xl transition-all transform hover:scale-105 flex justify-center items-center mx-auto
                            ${isGeneratingPdf ? 'bg-gray-400 text-gray-700 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 text-white cursor-pointer'}`}
                        >
                            {isGeneratingPdf ? "PROCESSANDO..." : "GERAR PDF"}
                        </button>
                    </div>  

                </form>
            </div>
        </div >
    );
}