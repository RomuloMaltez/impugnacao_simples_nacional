// src/utils/pdf/pdf-template-simples.ts

import { PDF_COLORS, PDF_STYLES } from './pdf-styles';
import { makeSectionBlock, makeSectionBlockBreakable, makeField, makeFieldGrid, makeSingleSignatureBlock, makeDocFooter } from './pdf-utils';

function _makeHeaderInstitucional() {
    return {
        margin: [0, 0, 0, 15],
        table: {
            widths: ['*'],
            body: [[{
                stack: [
                    { text: 'PREFEITURA DO MUNICÍPIO DE PORTO VELHO', style: 'headerTitle' },
                    { text: 'SECRETARIA MUNICIPAL DE ECONOMIA', style: 'headerSubtitle' },
                    { text: 'COORDENADORIA DE FISCALIZAÇÃO', style: 'headerCaption' },
                    { text: 'DEPARTAMENTO DE FISCALIZAÇÃO', style: 'headerCaption', margin: [0, 0, 0, 4] },
                    { text: 'COMISSÃO GESTORA DO SIMPLES NACIONAL E DO MEI – CGSM', fontSize: 9, bold: true, color: PDF_COLORS.accentGreen, alignment: 'center' as const }
                ],
                fillColor: PDF_COLORS.backgroundSection,
                border: [false, false, false, true],
                borderColor: [null, null, null, PDF_COLORS.accentGreen],
                margin: [0, 10, 0, 10],
            }]],
        },
        layout: { hLineColor: () => PDF_COLORS.accentGreen, vLineColor: () => 'transparent' },
    };
}

export function createImpugnacaoSimplesDoc(data: any): any {
    // Helper: Formatar Data Formal (Ex: 2024-10-15 -> 15 de Outubro de 2024)
    const formatarDataFormal = (dataStr: string) => {
        if (!dataStr) return "___/___/_____";
        const [ano, mesStr, dia] = dataStr.split('-');
        const meses = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
        const mesIndex = parseInt(mesStr, 10) - 1;
        const dia2 = parseInt(dia, 10);
        return `${dia2} de ${meses[mesIndex]} de ${ano}`;
    };

    const hojeObj = new Date();
    const hojeDataExtenso = formatarDataFormal(hojeObj.toISOString().split('T')[0]);
    const dataTermoFormatada = formatarDataFormal(data.dadosIndeferimento.dataTermo);

    return {
        pageSize: 'A4',
        pageMargins: [40, 40, 40, 70],
        footer: function (currentPage: number, pageCount: number) {
            return makeDocFooter(currentPage, pageCount, hojeDataExtenso, 'Impugnação - Indeferimento Simples Nacional');
        },
        styles: PDF_STYLES,
        defaultStyle: { font: 'Roboto', fontSize: 9 },
        content: [
            _makeHeaderInstitucional(),
            { text: 'IMPUGNAÇÃO ADMINISTRATIVA AO TERMO DE INDEFERIMENTO DA OPÇÃO PELO SIMPLES NACIONAL', style: 'docTitle', margin: [0, 5, 0, 15] },

            // DADOS DO OPTANTE
            makeSectionBlock('DADOS DO OPTANTE', [
                makeField('Nome Empresarial', data.dadosOptante.nomeEmpresarial),
                ...makeFieldGrid([
                    { label: 'Nome Fantasia', value: data.dadosOptante.nomeFantasia },
                    { label: 'CNPJ', value: data.dadosOptante.cnpj },
                    { label: 'Logradouro', value: data.dadosOptante.logradouro },
                    { label: 'Nº', value: data.dadosOptante.numero },
                    { label: 'Complemento', value: data.dadosOptante.complemento },
                    { label: 'Bairro', value: data.dadosOptante.bairro },
                    { label: 'Distrito', value: data.dadosOptante.distrito },
                    { label: 'CEP', value: data.dadosOptante.cep },
                    { label: 'Município/UF', value: `${data.dadosOptante.municipio}/${data.dadosOptante.uf}` },
                    { label: 'Celular', value: data.dadosOptante.celular },
                    { label: 'Telefone', value: data.dadosOptante.telefone },
                    { label: 'E-mail', value: data.dadosOptante.email },
                ])
            ]),

            // CONSIDERAÇÕES INICIAIS
            makeSectionBlock('CONSIDERAÇÕES INICIAIS', [
                {
                    text: [
                        'O contribuinte acima qualificado, por seu representante legal, não se conformando com o Termo de Indeferimento da Opção pelo Simples Nacional nº ',
                        { text: data.dadosIndeferimento.numeroTermo, bold: true },
                        ' datado de ',
                        { text: dataTermoFormatada, bold: true },
                        ', vem, respeitosamente, no prazo legal, com amparo no que dispõem o § 1º do artigo 8º da Resolução CGSN nº 04, de 30 de maio de 2007, apresentar sua impugnação, pelos motivos de fato e de direito que se seguem:'
                    ],
                    style: 'fieldValue',
                    alignment: 'justify',
                    lineHeight: 1.3,
                    margin: [0, 2, 0, 2]
                }
            ]),

            // I - DOS FATOS
            makeSectionBlockBreakable('I - DOS FATOS', [
                { text: data.dadosFatosDireito.fatos, style: 'fieldValue', alignment: 'justify', margin: [0, 0, 0, 4] }
            ]),

            // II - DO DIREITO
            makeSectionBlockBreakable('II - DO DIREITO', [
                // Exibe preliminar apenas se o usuário tiver preenchido
                ...(data.dadosFatosDireito.preliminar ? [
                    { text: 'II. 1 - PRELIMINAR', style: 'fieldLabel', margin: [0, 0, 0, 4] },
                    { text: data.dadosFatosDireito.preliminar, style: 'fieldValue', alignment: 'justify', margin: [0, 0, 0, 10] }
                ] : []),

                { text: 'II. 2 - MÉRITO', style: 'fieldLabel', margin: [0, 0, 0, 4] },
                { text: data.dadosFatosDireito.merito, style: 'fieldValue', alignment: 'justify', margin: [0, 0, 0, 4] },
            ]),

            // CONCLUSÃO E ASSINATURA
            makeSectionBlockBreakable('CONCLUSÃO E ASSINATURA', [
                { 
                    text: 'À vista de todo exposto, demonstrada a insubsistência e improcedência do termo de indeferimento, espera e requer a impugnante seja acolhida a presente impugnação, resultando em sua inclusão no Regime Especial Unificado de Arrecadação de Tributos e Contribuições devidos pelas Microempresas e Empresas de Pequeno Porte - Simples Nacional.', 
                    style: 'fieldValue', 
                    alignment: 'justify', 
                    lineHeight: 1.3,
                    margin: [0, 4, 0, 15] 
                },
                { text: 'Termos em que\nPede deferimento.', style: 'fieldValue', alignment: 'center', margin: [0, 0, 0, 20] },
                
                { text: `Porto Velho/RO, ${hojeDataExtenso}.`, style: 'fieldValue', alignment: 'right', margin: [0, 0, 0, 15] },
                
                // Bloco de Assinatura renderizando o Nome e CPF do representante legal
                makeSingleSignatureBlock(data.dadosRepresentante.nomeRepresentante, data.dadosRepresentante.cpfRepresentante)
            ])
        ],
    };
}