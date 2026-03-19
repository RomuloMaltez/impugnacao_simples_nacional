"use client";

import React from "react";
import { FormErrors } from "../app/page"; // Ajuste o caminho conforme a sua estrutura

export type DadosOptante = {
    nomeEmpresarial: string;
    nomeFantasia: string;
    cnpj: string;
    logradouro: string;
    numero: string;
    complemento: string;
    bairro: string;
    distrito: string;
    cep: string;
    municipio: string;
    uf: string;
    telefone: string;
    celular: string;
    email: string;
};

type Props = {
    value: DadosOptante;
    onChange: (value: DadosOptante) => void;
    errors: FormErrors;
};

export default function SectionDadosOptante({ value, onChange, errors }: Props) {

    // --- MÁSCARAS ---
    function formatCnpj(v: string) {
        return v
            .replace(/\D/g, "")
            .replace(/^(\d{2})(\d)/, "$1.$2")
            .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
            .replace(/\.(\d{3})(\d)/, ".$1/$2")
            .replace(/(\d{4})(\d)/, "$1-$2")
            .slice(0, 18);
    }

    function formatCep(v: string) {
        return v.replace(/\D/g, "")
                .replace(/^(\d{5})(\d)/, "$1-$2")
                .slice(0, 9);
    }

    function formatTelefone(v: string) {
        return v.replace(/\D/g, "")
                .replace(/(\d{2})(\d)/, "($1) $2")
                .replace(/(\d{4,5})(\d{4})$/, "$1-$2")
                .slice(0, 15);
    }

    // --- MANIPULADOR DE ESTADO ---
    function handleChange(field: keyof DadosOptante, fieldValue: string) {
        let finalValue = fieldValue;

        if (field === "cnpj") finalValue = formatCnpj(fieldValue);
        else if (field === "cep") finalValue = formatCep(fieldValue);
        else if (field === "telefone" || field === "celular") finalValue = formatTelefone(fieldValue);

        onChange({ ...value, [field]: finalValue });
    }

    const inputClasses = (hasError: boolean | undefined, readOnly?: boolean) => 
        `w-full p-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-pv-blue-900 transition 
        ${hasError ? "border-red-500" : "border-gray-300"} 
        ${readOnly ? "bg-gray-100 text-gray-600 cursor-not-allowed" : "bg-white"}`;

    return (
        <div className="mb-8 border border-gray-200 rounded-lg overflow-hidden shadow-lg">
            
            <div className="bg-gray-100 px-4 py-3 rounded-t-md border-b border-gray-200">
                <h5 className="text-sm md:text-base font-bold text-gray-800 uppercase">
                    DADOS DO OPTANTE
                </h5>
            </div>

            <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    
                    {/* Nome Empresarial */}
                    <div className="md:col-span-12">
                        <label className="block font-semibold mb-1 text-sm text-gray-700">
                            NOME EMPRESARIAL (Razão Social): <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="nomeEmpresarial"
                            value={value.nomeEmpresarial}
                            onChange={(e) => handleChange("nomeEmpresarial", e.target.value.toUpperCase())}
                            placeholder="Razão Social completa"
                            className={inputClasses(!!errors.nomeEmpresarial)}
                        />
                        {errors.nomeEmpresarial && <p className="text-red-600 text-xs mt-1">{errors.nomeEmpresarial}</p>}
                    </div>

                    {/* Nome de Fantasia */}
                    <div className="md:col-span-8">
                        <label className="block font-semibold mb-1 text-sm text-gray-700">
                            NOME DE FANTASIA:
                        </label>
                        <input
                            type="text"
                            name="nomeFantasia"
                            value={value.nomeFantasia}
                            onChange={(e) => handleChange("nomeFantasia", e.target.value.toUpperCase())}
                            placeholder="Nome fantasia (se houver)"
                            className={inputClasses(!!errors.nomeFantasia)}
                        />
                    </div>

                    {/* CNPJ */}
                    <div className="md:col-span-4">
                        <label className="block font-semibold mb-1 text-sm text-gray-700">
                            CNPJ: <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="cnpj"
                            value={value.cnpj}
                            onChange={(e) => handleChange("cnpj", e.target.value)}
                            placeholder="00.000.000/0000-00"
                            className={inputClasses(!!errors.cnpj)}
                        />
                        {errors.cnpj && <p className="text-red-600 text-xs mt-1">{errors.cnpj}</p>}
                    </div>

                    {/* Logradouro */}
                    <div className="md:col-span-9">
                        <label className="block font-semibold mb-1 text-sm text-gray-700">
                            LOGRADOURO: <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="logradouro"
                            value={value.logradouro}
                            onChange={(e) => handleChange("logradouro", e.target.value.toUpperCase())}
                            placeholder="Rua, Avenida, Travessa..."
                            className={inputClasses(!!errors.logradouro)}
                        />
                        {errors.logradouro && <p className="text-red-600 text-xs mt-1">{errors.logradouro}</p>}
                    </div>

                    {/* Número */}
                    <div className="md:col-span-3">
                        <label className="block font-semibold mb-1 text-sm text-gray-700">
                            NÚMERO: <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="numero"
                            value={value.numero}
                            onChange={(e) => handleChange("numero", e.target.value)}
                            placeholder="S/N ou Número"
                            className={inputClasses(!!errors.numero)}
                        />
                        {errors.numero && <p className="text-red-600 text-xs mt-1">{errors.numero}</p>}
                    </div>

                    {/* Complemento e Bairro */}
                    <div className="md:col-span-6">
                        <label className="block font-semibold mb-1 text-sm text-gray-700">
                            COMPLEMENTO:
                        </label>
                        <input
                            type="text"
                            name="complemento"
                            value={value.complemento}
                            onChange={(e) => handleChange("complemento", e.target.value.toUpperCase())}
                            placeholder="Sala, Andar, Galpão..."
                            className={inputClasses(!!errors.complemento)}
                        />
                    </div>
                    <div className="md:col-span-6">
                        <label className="block font-semibold mb-1 text-sm text-gray-700">
                            BAIRRO: <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="bairro"
                            value={value.bairro}
                            onChange={(e) => handleChange("bairro", e.target.value.toUpperCase())}
                            placeholder="Bairro"
                            className={inputClasses(!!errors.bairro)}
                        />
                        {errors.bairro && <p className="text-red-600 text-xs mt-1">{errors.bairro}</p>}
                    </div>

                    {/* Distrito e CEP */}
                    <div className="md:col-span-6">
                        <label className="block font-semibold mb-1 text-sm text-gray-700">
                            DISTRITO:
                        </label>
                        <input
                            type="text"
                            name="distrito"
                            value={value.distrito}
                            onChange={(e) => handleChange("distrito", e.target.value.toUpperCase())}
                            placeholder="Se houver"
                            className={inputClasses(!!errors.distrito)}
                        />
                    </div>
                    <div className="md:col-span-6">
                        <label className="block font-semibold mb-1 text-sm text-gray-700">
                            CEP: <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="cep"
                            value={value.cep}
                            onChange={(e) => handleChange("cep", e.target.value)}
                            placeholder="00000-000"
                            className={inputClasses(!!errors.cep)}
                        />
                        {errors.cep && <p className="text-red-600 text-xs mt-1">{errors.cep}</p>}
                    </div>

                    {/* Município e UF (Travados) */}
                    <div className="md:col-span-9">
                        <label className="block font-semibold mb-1 text-sm text-gray-700">
                            MUNICÍPIO:
                        </label>
                        <input
                            type="text"
                            value={value.municipio}
                            readOnly
                            className={inputClasses(false, true)}
                        />
                    </div>
                    <div className="md:col-span-3">
                        <label className="block font-semibold mb-1 text-sm text-gray-700">
                            UF:
                        </label>
                        <input
                            type="text"
                            value={value.uf}
                            readOnly
                            className={inputClasses(false, true)}
                        />
                    </div>

                    {/* Telefones e Email */}
                    <div className="md:col-span-4">
                        <label className="block font-semibold mb-1 text-sm text-gray-700">
                            TELEFONE:
                        </label>
                        <input
                            type="tel"
                            name="telefone"
                            value={value.telefone}
                            onChange={(e) => handleChange("telefone", e.target.value)}
                            placeholder="(00) 0000-0000"
                            className={inputClasses(!!errors.telefone)}
                        />
                        {errors.telefone && <p className="text-red-600 text-xs mt-1">{errors.telefone}</p>}
                    </div>
                    <div className="md:col-span-4">
                        <label className="block font-semibold mb-1 text-sm text-gray-700">
                            CELULAR: <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="tel"
                            name="celular"
                            value={value.celular}
                            onChange={(e) => handleChange("celular", e.target.value)}
                            placeholder="(00) 00000-0000"
                            className={inputClasses(!!errors.celular)}
                        />
                        {errors.celular && <p className="text-red-600 text-xs mt-1">{errors.celular}</p>}
                    </div>
                    <div className="md:col-span-4">
                        <label className="block font-semibold mb-1 text-sm text-gray-700">
                            E-MAIL: <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={value.email}
                            onChange={(e) => handleChange("email", e.target.value)}
                            placeholder="empresa@email.com"
                            className={inputClasses(!!errors.email)}
                        />
                        {errors.email && <p className="text-red-600 text-xs mt-1">{errors.email}</p>}
                    </div>

                </div>
            </div>
        </div>
    );
}