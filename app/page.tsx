"use client";

import { useState } from "react";
import { z } from "zod";
import SectionDadosOptante, { DadosOptante } from "@/components/SectionDadosOptante";
import SectionDadosIndeferimento, { DadosIndeferimento } from "@/components/SectionDadosIndeferimento";
import SectionRepresentanteLegal, { DadosRepresentante } from "@/components/SectionRepresentanteLegal";
import SectionFatosDireito, { DadosFatosDireito } from "@/components/SectionFatosDireito";

// 1. Definição dos Erros
export type FormErrors = {
    nomeEmpresarial?: string;
    nomeFantasia?: string;
    cnpj?: string;
    logradouro?: string;
    numero?: string;
    complemento?: string;
    bairro?: string;
    distrito?: string;
    cep?: string;
    telefone?: string;
    celular?: string;
    email?: string;

    numeroTermo?: string;
    dataTermo?: string;

    nomeRepresentante?: string;
    cpfRepresentante?: string;

    fatos?: string;
    preliminar?: string;
    merito?: string;
};

// 2. Schema Zod de Validação
const formSchema = z.object({
    nomeEmpresarial: z.string().min(3, "O nome empresarial é obrigatório."),
    cnpj: z.string().min(18, "Informe um CNPJ válido completo."),
    nomeFantasia: z.string().optional(),
    logradouro: z.string().min(2, "O logradouro é obrigatório."),
    numero: z.string().min(1, "O número é obrigatório."),
    complemento: z.string().optional(),
    bairro: z.string().min(2, "O bairro é obrigatório."),
    distrito: z.string().optional(),
    cep: z.string().min(9, "Informe um CEP válido."),
    telefone: z.string().optional(),
    celular: z.string().min(14, "O celular com DDD é obrigatório."),
    email: z.string().email("Informe um e-mail válido."),

    numeroTermo: z.string().min(2, "O número do termo é obrigatório."),
    dataTermo: z.string().min(10, "A data do termo é obrigatória."),

    nomeRepresentante: z.string().min(3, "O nome do representante é obrigatório."),
    cpfRepresentante: z.string().min(14, "Informe um CPF válido para o representante."),

    fatos: z.string().min(10, "Descreva os fatos com pelo menos 10 caracteres."),
    preliminar: z.string().optional(),
    merito: z.string().min(10, "Fundamente o mérito com pelo menos 10 caracteres."),
});

export default function ImpugnacaoSimplesPage() {
    const [errors, setErrors] = useState<FormErrors>({});
    const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

    // 3. Estados
    const [dadosOptante, setDadosOptante] = useState<DadosOptante>({
        nomeEmpresarial: "",
        nomeFantasia: "",
        cnpj: "",
        logradouro: "",
        numero: "",
        complemento: "",
        bairro: "",
        distrito: "",
        cep: "",
        municipio: "PORTO VELHO", // Fixo
        uf: "RO", // Fixo
        telefone: "",
        celular: "",
        email: "",
    });

    const [dadosIndeferimento, setDadosIndeferimento] = useState<DadosIndeferimento>({
        numeroTermo: "",
        dataTermo: "",
    });

    const [dadosRepresentante, setDadosRepresentante] = useState<DadosRepresentante>({
        nomeRepresentante: "",
        cpfRepresentante: "",
    });

    const [dadosFatosDireito, setDadosFatosDireito] = useState<DadosFatosDireito>({
        fatos: "",
        preliminar: "",
        merito: "",
    });

    async function generatePdf() {
        setIsGeneratingPdf(true);

        try {
            // Importações dinâmicas forçadas como 'any' para evitar erro do VFS
            const pdfMakeModule = await import("pdfmake/build/pdfmake") as any;
            const pdfFontsModule = await import("pdfmake/build/vfs_fonts") as any;

            // Garantindo que pegue o construtor certo independente do empacotador
            const pdfMake = pdfMakeModule.default || pdfMakeModule;
            const pdfFonts = pdfFontsModule.default || pdfFontsModule;

            pdfMake.vfs = pdfFonts.pdfMake ? pdfFonts.pdfMake.vfs : pdfFonts.vfs;

            // Importa o nosso template montador oficial
            const { createImpugnacaoSimplesDoc } = await import("@/utils/pdf/pdf-template-simples");

            // Junta todos os estados coletados na tela
            const formData = {
                dadosOptante,
                dadosIndeferimento,
                dadosFatosDireito,
                dadosRepresentante
            };

            // Força a tipagem 'any' na saída para o TS não reclamar
            const docDefinition: any = createImpugnacaoSimplesDoc(formData);

            // Monta o nome do arquivo com o CNPJ limpo
            const safeCnpj = dadosOptante.cnpj.replace(/\D/g, '');
            const fileName = `Impugnacao_SimplesNacional_${safeCnpj}.pdf`;

            // Gera e baixa o PDF
            pdfMake.createPdf(docDefinition).download(fileName);

        } catch (error) {
            console.error("Erro ao gerar PDF:", error);
            alert("Erro ao gerar PDF. Verifique o console para mais detalhes.");
        } finally {
            setIsGeneratingPdf(false);
        }
    }

    function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
        e.preventDefault();

        // Une os dados para validação
        const formData = {
            ...dadosOptante,
            ...dadosIndeferimento,
            ...dadosFatosDireito,
            ...dadosRepresentante,
        };

        const result = formSchema.safeParse(formData);

        if (!result.success) {
            const formattedErrors = result.error.flatten().fieldErrors;
            const firstErrors: Record<string, string> = {};
            for (const key in formattedErrors) {
                firstErrors[key] = formattedErrors[key as keyof typeof formattedErrors]?.[0] || "";
            }
            setErrors(firstErrors);

            // Scroll Automático
            const ordemDosCampos: (keyof FormErrors)[] = [
                // Optante
                "nomeEmpresarial", "nomeFantasia", "cnpj", "logradouro", "numero",
                "complemento", "bairro", "distrito", "cep", "telefone", "celular", "email",
                // Indeferimento
                "numeroTermo", "dataTermo",
                // Fatos e Direito
                "fatos", "preliminar", "merito",
                // Representante
                "nomeRepresentante", "cpfRepresentante"
            ];

            const primeiroCampoComErro = ordemDosCampos.find(campo => firstErrors[campo]);

            if (primeiroCampoComErro) {
                setTimeout(() => {
                    const elemento = document.querySelector(`[name="${primeiroCampoComErro}"]`) as HTMLElement;
                    if (elemento) {
                        elemento.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        elemento.focus();
                    }
                }, 0);
            }
            return;
        }

        setErrors({});
        generatePdf();
    }

    // Data de Hoje para o rodapé (Será usada na geração do PDF depois)
    const meses = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
    const hoje = new Date();
    const dataAtualExtenso = `${hoje.getDate()} de ${meses[hoje.getMonth()]} de ${hoje.getFullYear()}`;

    return (
        <div data-search-root className="container mx-auto px-4 py-8 max-w-4xl relative">

            {/* OVERLAY DE CARREGAMENTO */}
            {isGeneratingPdf && (
                <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/70 backdrop-blur-sm transition-opacity">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-pv-blue-500 mb-6 shadow-lg"></div>
                    <h2 className="text-3xl font-bold text-white mb-3 tracking-wide drop-shadow-md">Gerando Documento...</h2>
                    <p className="text-gray-200 text-lg drop-shadow-sm">Aguarde, o seu PDF será baixado automaticamente.</p>
                </div>
            )}

            <div className="bg-white rounded-lg shadow-lg p-6 md:p-10 border border-gray-200">
                <div className="text-center mb-8">
                    <h4 className="text-pv-green-600 font-bold text-xl md:text-2xl mb-2">
                        IMPUGNAÇÃO DE INFERIMENTO DO SIMPLES NACIONAL
                    </h4>
                    <h2 className="text-gray-700 font-medium text-lg mb-1">
                        Requerimento Específico
                    </h2>
                    <p className="text-gray-500 text-sm">
                        Prefeitura Municipal de Porto Velho - Secretaria Municipal de Economia (SEMEC)
                    </p>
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

                {/* FORMULÁRIO */}
                <form onSubmit={handleSubmit}>

                    <SectionDadosOptante
                        value={dadosOptante}
                        onChange={setDadosOptante}
                        errors={errors}
                    />

                    <SectionDadosIndeferimento
                        value={dadosIndeferimento}
                        onChange={setDadosIndeferimento}
                        errors={errors}
                    />

                    <SectionFatosDireito
                        value={dadosFatosDireito}
                        onChange={setDadosFatosDireito}
                        errors={errors}
                    />

                    <SectionRepresentanteLegal
                        value={dadosRepresentante}
                        onChange={setDadosRepresentante}
                        errors={errors}
                    />

                    <div className="mb-8 border border-gray-200 rounded-lg overflow-hidden shadow-lg">
                        <div className="bg-gray-100 px-4 py-3 rounded-t-md border-b border-gray-200">
                            <h5 className="text-sm md:text-base font-bold text-gray-800">
                                CAMPO V - DATA E ASSINATURA DO REQUERENTE
                            </h5>
                        </div>
                        <div className="p-6">
                            <p className="text-sm text-gray-700 text-justify mb-8 leading-relaxed">
                                À vista de todo exposto, demonstrada a insubsistência e improcedência do termo de indeferimento, espera e requer a impugnante seja acolhida a presente impugnação, resultando em sua inclusão no Regime Especial Unificado de Arrecadação de Tributos e Contribuições devidos pelas Microempresas e Empresas de Pequeno Porte – Simples Nacional.
                            </p>
                            <p className="text-sm text-gray-700leading-relaxed">Termos em que</p>
                            <p className="text-sm text-gray-700 mb-8 leading-relaxed">Pede deferimento.</p>
                            <p className="text-right text-sm font-medium text-gray-800 mb-12 pr-4">
                                Porto Velho/RO, {dataAtualExtenso}.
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

                    {/* === ALERTA DE DOCUMENTOS NECESSÁRIOS === */}
                    <div className="bg-yellow-50 border-l-4 border-yellow-500 p-5 md:p-6 mb-8 rounded-r-md shadow-sm">
                        <div className="flex items-start">
                            <div className="flex-shrink-0 mt-0.5">
                                <svg className="h-7 w-7 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                </svg>
                            </div>
                            <div className="ml-4 w-full">
                                <h3 className="text-lg font-bold text-yellow-800 uppercase tracking-wide border-b border-yellow-200 pb-2 mb-4">
                                    Documentos Necessários
                                </h3>
                                <div className="text-base text-yellow-900 space-y-4">
                                    <p>
                                        Para protocolar o seu processo, será necessário apresentar este formulário preenchido junto com:
                                    </p>
                                    <ul className="list-disc pl-6 space-y-2 font-medium marker:text-yellow-500">
                                        <li>Requerimento Específico de Impugnação;</li>
                                        <li>Cópia do Contrato Social;</li>
                                        <li>Cópia do CNPJ do interessado;</li>
                                        <li>Certidão Negativa Municipal;</li>
                                        <li>Procuração acompanhada dos documentos pessoais do procurador (Cópia do RG e CPF), quando o signatário for procurador;</li>
                                        <li>Cópia do RG e CPF dos sócios;</li>
                                        <li>Alvará Atual;</li>
                                        <li>Taxa de Abertura de Processo.</li>
                                    </ul>
                                </div>
                            </div>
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
        </div>
    );
}